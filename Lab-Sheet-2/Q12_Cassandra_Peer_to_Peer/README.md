# Q12 – Peer-to-peer replication using Cassandra

1. Configure at least two Cassandra nodes in the same cluster and datacenter (for example `datacenter1`).
2. Ensure each node has a unique address and token ownership; use the same cluster name and appropriate seed configuration.
3. Start nodes and run `nodetool status` to verify membership.
4. Execute `commands.cql` using `cqlsh` connected to a cluster node.
5. Connect `cqlsh` to another node and query the same data.

Cassandra uses a peer-to-peer architecture: nodes have equal roles and coordinate using replication and consistency levels. This differs from master-slave systems where writes are normally directed to a primary.
