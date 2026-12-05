# NoSQL Database Design — Lab Sheet 4

This folder contains separate question-wise practical files for all 15 questions.

## Folder structure
- Q01–Q10: Apache HBase (run `.hbase` files in the HBase shell)
- Q11–Q14: Apache Cassandra (run `.cql` files in `cqlsh`)
- Q15: HBase event-logging application

## How to run
**HBase:** Start your HBase environment, open the HBase shell, then run a file with:
```text
hbase shell
```
Inside the shell, use:
```text
source 'full/path/to/file.hbase'
```
You can also copy and paste the commands from the file into HBase shell.

**Cassandra:** Start Cassandra and open:
```text
cqlsh
```
Then run a file with:
```text
SOURCE 'full/path/to/file.cql';
```
Use the correct local path for your system.

## Important notes
1. These are practical command files; HBase and Cassandra must be installed and running before execution.
2. Q8 uses a short 60-second TTL for demonstration. HBase removes expired cells during compaction, so expiry may not appear immediately.
3. Q10 creates pre-split regions. Region placement and distribution across RegionServers depend on the running cluster.
4. Q14 requires a Cassandra cluster with three replicas for the ONE/QUORUM/ALL comparison to be meaningful. The keyspace uses RF=3; a single-node setup cannot demonstrate replica availability.
5. Q13 uses a primary-key design that supports user-and-time-range queries. Cassandra queries should follow the table's partition and clustering key design.
6. `SimpleStrategy` is suitable for a local lab/demo. For production multi-datacenter deployments, use `NetworkTopologyStrategy`.
7. Run each question in its own database/table context as shown. If you rerun inserts, existing primary-key rows may be overwritten in Cassandra; HBase puts update the cell value.
