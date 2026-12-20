from itertools import product
import sqlite3

def compile_rule(line):
    scope, pick, allow = line.split()
    if scope not in ("head", "carry") or pick not in ("last", "any"):
        raise ValueError(line)
    if allow not in ("P", "PS"):
        raise ValueError(line)
    def job(name):
        cols = [name + str(i) for i in (3, 2, 1, 0)]
        if scope == "head":
            cols = cols[:2]
        def ok(expr):
            return f"instr('{allow}', {expr}) > 0"
        if pick == "any":
            return "(" + " OR ".join(map(ok, cols)) + ")"
        vals = ",".join(f"nullif({x}, '-')" for x in cols)
        return ok("coalesce(" + vals + ",'-')")
    return "(" + job("b") + " AND " + job("t") + ")"

def reference(row):
    for pair in (row[2:4], row[6:8]):
        seen = [s for s in pair if s != "-"]
        if not seen or seen[-1] != "P":
            return 0
    return 1

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE runs(b0,b1,b2,b3,t0,t1,t2,t3,truth)")
rows = (r + (reference(r),) for r in product("-WPFS", repeat=8))
db.executemany("INSERT INTO runs VALUES(?,?,?,?,?,?,?,?,?)", rows)
print(sqlite3.sqlite_version)
for rule in ("head last P", "carry last P", "head any P",
             "head last PS", "carry any PS"):
    sql = ("SELECT count(*),sum(g),sum(g AND NOT truth),"
           "sum(truth AND NOT g) FROM (SELECT truth,"
           + compile_rule(rule) + " AS g FROM runs)")
    print(rule, db.execute(sql).fetchone())
