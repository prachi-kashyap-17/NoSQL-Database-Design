// Run this file in mongosh connected to mongos on a configured sharded cluster.
sh.addShard("shard1RS/localhost:27101");
sh.addShard("shard2RS/localhost:27201");

sh.enableSharding("ShardLab");
const labDb = db.getSiblingDB("ShardLab");
labDb.Records.createIndex({ studentId: "hashed" });
sh.shardCollection("ShardLab.Records", { studentId: "hashed" });

for (let i = 1; i <= 100; i++) {
  labDb.Records.insertOne({
    studentId: i,
    name: "Student" + i,
    marks: 60 + (i % 40)
  });
}

print("Total records: " + labDb.Records.countDocuments());
sh.status();
labDb.Records.getShardDistribution();
