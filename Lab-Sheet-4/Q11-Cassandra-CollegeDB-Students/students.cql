-- Run using cqlsh
CREATE KEYSPACE IF NOT EXISTS CollegeDB
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};

USE CollegeDB;

CREATE TABLE IF NOT EXISTS Students (
    student_id text PRIMARY KEY,
    name text,
    course text,
    semester int,
    marks double
);

INSERT INTO Students (student_id, name, course, semester, marks) VALUES ('S101','Aarav','BCA',3,85);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES ('S102','Diya','BCA',3,91);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES ('S103','Kabir','BBA',2,78);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES ('S104','Meera','BCA',4,88);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES ('S105','Ishaan','BSc',2,82);

SELECT * FROM Students;
