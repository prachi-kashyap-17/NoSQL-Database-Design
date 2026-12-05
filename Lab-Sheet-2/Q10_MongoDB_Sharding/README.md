# Q10 – MongoDB sharding demonstration (development lab)

A real sharded cluster requires config servers, one or more shards (normally replica sets), and mongos. Do not run this file against a standalone mongod and claim that data was distributed.

## Example topology
- Config server replica set: cfgRS
- Shard replica sets: shard1RS and shard2RS
- mongos router: localhost:27017

Start each process using MongoDB's official sharded-cluster deployment instructions, with separate data directories and ports. Initialize each replica set with `rs.initiate(...)`, then connect to mongos.

## Run in mongosh connected to mongos
```javascript
sh.addShard("shard1RS/localhost:27101");
sh.addShard("shard2RS/localhost:27201");

sh.enableSharding("ShardLab");
db = db.getSiblingDB("ShardLab");
db.Records.createIndex({ studentId: "hashed" });
sh.shardCollection("ShardLab.Records", { studentId: "hashed" });

for (let i = = 1; i <= 100; i++) {
  db.Records.insertOne({ studentId: i, name: "Student" + i, marks: 60 + (i % 40) });
}
db.Records.countDocuments();
sh.status();
db.Records.getShardDistribution();
```

**Correction before running:** In the loop above, use `for (let i = 1; i <= 100; i++)` (single equals). `sh.status()` and `getShardDistribution()` help inspect placement.

## Explanation
A shard key determines how documents are partitioned. Hashed sharding spreads sequential IDs more evenly. Sharding supports horizontal scale-out, but shard-key choice affects query targeting and performance.
