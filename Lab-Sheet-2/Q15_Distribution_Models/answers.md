# Q15 – Database distribution models

## 1. Single Server
**Architecture:** Application → One database server → Local storage  
**Data distribution:** All data is stored on one server.  
**Failure handling:** If the server fails, the database becomes unavailable unless backups/recovery are used.  
**Advantage:** Simple setup and administration.  
**Limitation:** Limited horizontal scalability and a single point of failure.  
**Application:** Small college application.

## 2. Sharding
**Architecture:** Application → Router → Shard A / Shard B / Shard C  
**Data distribution:** Different partitions of the dataset are stored on different shards using a shard key.  
**Failure handling:** Sharding alone does not guarantee redundancy; replication is commonly added.  
**Advantage:** Horizontal scale-out for storage and workload.  
**Limitation:** Choosing a poor shard key can create hotspots and unbalanced data.  
**Application:** Large product catalogue.

## 3. Master-Slave (Primary-Secondary) Replication
**Architecture:** Application writes → Primary; data copied to Secondary nodes.  
**Data distribution:** Replicas hold copies of the same dataset.  
**Failure handling:** A secondary may be promoted if the primary fails and election requirements are met.  
**Advantage:** Redundancy and read scaling.  
**Limitation:** Replication lag and primary write bottleneck may occur.  
**Application:** Read-heavy content website.

## 4. Peer-to-Peer Replication
**Architecture:** Node A ↔ Node B ↔ Node C (equal-role nodes).  
**Data distribution:** Data is partitioned and/or replicated among peer nodes according to the database design.  
**Failure handling:** Other nodes can continue serving requests according to replication factor and consistency level.  
**Advantage:** No single permanent master; distributed availability.  
**Limitation:** Consistency and conflict handling can be more complex.  
**Application:** Distributed event logging.

## 5. Sharding + Replication
**Architecture:** Router → Shard A replica set; Router → Shard B replica set.  
**Data distribution:** Dataset is divided across shards, and each shard has replicas.  
**Failure handling:** Replicas can take over when a shard member fails; sharding spreads capacity.  
**Advantage:** Combines horizontal scalability with fault tolerance.  
**Limitation:** More complex deployment, monitoring, and maintenance.  
**Application:** Large e-commerce platform.

## Summary
Single-server systems are simplest. Sharding distributes data to increase capacity. Replication maintains copies for availability and recovery. Peer-to-peer systems use equal-role nodes. Combining sharding and replication provides both scale-out and redundancy but requires careful administration.
