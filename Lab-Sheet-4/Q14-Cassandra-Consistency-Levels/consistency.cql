-- Run using cqlsh connected to a Cassandra cluster.
-- Use NetworkTopologyStrategy for a real multi-datacenter deployment.
CREATE KEYSPACE IF NOT EXISTS ConsistencyDB
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 3};
USE ConsistencyDB;

CREATE TABLE IF NOT EXISTS Messages (
    message_id text PRIMARY KEY,
    message text
);

CONSISTENCY ONE;
INSERT INTO Messages (message_id,message) VALUES ('M1','Consistency test at ONE');
SELECT * FROM Messages WHERE message_id = 'M1';

CONSISTENCY QUORUM;
INSERT INTO Messages (message_id,message) VALUES ('M2','Consistency test at QUORUM');
SELECT * FROM Messages WHERE message_id = 'M2';

CONSISTENCY ALL;
INSERT INTO Messages (message_id,message) VALUES ('M3','Consistency test at ALL');
SELECT * FROM Messages WHERE message_id = 'M3';

-- ONE needs one replica response; QUORUM needs a majority; ALL needs every replica.
-- With RF=3, QUORUM requires 2 replicas and ALL requires 3.
