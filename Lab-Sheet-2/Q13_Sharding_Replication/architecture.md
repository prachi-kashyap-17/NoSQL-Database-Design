# Q13 – Sharding + replication architecture

## Architecture
A MongoDB sharded cluster combines:
- `mongos`: query router
- Config server replica set: cluster metadata
- Shard 1 replica set: partition of the dataset with replicas
- Shard 2 replica set: another partition with replicas

## Demonstration
Use the MongoDB sharded-cluster topology described in Q10. Configure each shard as a replica set (as in Q11), add both replica sets to mongos, enable sharding, shard the collection by a suitable key, insert sample records, then run:
```javascript
sh.status();
db.Records.getShardDistribution();
```
Check replica-set health on each shard with `rs.status()` while connected to that shard's replica-set primary.

## Explanation
Sharding distributes different portions of data across shards for horizontal scalability. Replication keeps copies of each shard's data to improve fault tolerance and availability. A failure of one member can be handled by replica-set election if a healthy majority is available. This architecture adds operational complexity and requires careful shard-key selection.
