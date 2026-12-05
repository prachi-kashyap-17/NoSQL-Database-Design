-- Q12: Cassandra peer-to-peer replication demonstration.
-- Run on a configured multi-node Cassandra cluster, not a single-node install.

CREATE KEYSPACE IF NOT EXISTS PeerLab
WITH replication = {'class': 'NetworkTopologyStrategy', 'datacenter1': 2};

USE PeerLab;

CREATE TABLE IF NOT EXISTS Students (
  student_id int PRIMARY KEY,
  name text,
  course text
);

INSERT INTO Students (student_id, name, course) VALUES (1, 'Aarav', 'BCA');
INSERT INTO Students (student_id, name, course) VALUES (2, 'Diya', 'BCA');
INSERT INTO Students (student_id, name, course) VALUES (3, 'Kabir', 'BBA');

CONSISTENCY ONE;
SELECT * FROM Students;

-- Run nodetool status from a shell to see cluster nodes.
-- Query the same keyspace from cqlsh connected to another node.
