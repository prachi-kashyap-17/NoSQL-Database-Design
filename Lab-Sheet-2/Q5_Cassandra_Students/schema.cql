-- Q5: Create keyspace, table, insert five records, and query.
CREATE KEYSPACE IF NOT EXISTS CollegeDB
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};

USE CollegeDB;

CREATE TABLE IF NOT EXISTS Students (
    student_id int PRIMARY KEY,
    name text,
    course text,
    semester int,
    marks decimal
);

INSERT INTO Students (student_id, name, course, semester, marks) VALUES (101, 'Aarav', 'BCA', 3, 85.5);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES (102, 'Diya', 'BCA', 3, 91.0);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES (103, 'Kabir', 'BBA', 2, 78.0);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES (104, 'Meera', 'BCA', 4, 88.5);
INSERT INTO Students (student_id, name, course, semester, marks) VALUES (105, 'Rohan', 'BCom', 2, 81.0);

SELECT * FROM Students;
-- Cassandra requires a suitable primary-key design for course lookups.
CREATE TABLE IF NOT EXISTS students_by_course (
    course text,
    student_id int,
    name text,
    semester int,
    marks decimal,
    PRIMARY KEY (course, student_id)
);
INSERT INTO students_by_course (course, student_id, name, semester, marks) VALUES ('BCA', 101, 'Aarav', 3, 85.5);
INSERT INTO students_by_course (course, student_id, name, semester, marks) VALUES ('BCA', 102, 'Diya', 3, 91.0);
INSERT INTO students_by_course (course, student_id, name, semester, marks) VALUES ('BBA', 103, 'Kabir', 2, 78.0);
INSERT INTO students_by_course (course, student_id, name, semester, marks) VALUES ('BCA', 104, 'Meera', 4, 88.5);
SELECT * FROM students_by_course WHERE course = 'BCA';

UPDATE Students SET marks = 95 WHERE student_id = 102;
DELETE FROM Students WHERE student_id = 105;
