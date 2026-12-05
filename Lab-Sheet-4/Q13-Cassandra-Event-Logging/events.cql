-- Run using cqlsh
CREATE KEYSPACE IF NOT EXISTS EventDB
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
USE EventDB;

CREATE TABLE IF NOT EXISTS UserEvents (
    user_id text,
    event_time timestamp,
    event_id text,
    event_type text,
    status text,
    PRIMARY KEY ((user_id), event_time, event_id)
) WITH CLUSTERING ORDER BY (event_time DESC);

INSERT INTO UserEvents (user_id,event_time,event_id,event_type,status)
VALUES ('U101','2026-12-01T10:00:00Z','EV101','LOGIN','SUCCESS');
INSERT INTO UserEvents (user_id,event_time,event_id,event_type,status)
VALUES ('U101','2026-12-01T10:15:00Z','EV102','FILE_UPLOAD','SUCCESS');
INSERT INTO UserEvents (user_id,event_time,event_id,event_type,status)
VALUES ('U101','2026-12-02T11:00:00Z','EV103','LOGIN','FAILED');
INSERT INTO UserEvents (user_id,event_time,event_id,event_type,status)
VALUES ('U102','2026-12-02T12:00:00Z','EV104','LOGIN','SUCCESS');

-- Query a user within a time range (partition key + clustering column)
SELECT * FROM UserEvents
WHERE user_id = 'U101'
AND event_time >= '2026-12-01T00:00:00Z'
AND event_time < '2026-12-03T00:00:00Z';
