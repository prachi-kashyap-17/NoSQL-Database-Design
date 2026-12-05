-- Q1: Create the relational Student table and insert five records.
CREATE DATABASE IF NOT EXISTS CollegeRDBMS;
USE CollegeRDBMS;

CREATE TABLE IF NOT EXISTS Student (
    Student_ID INT PRIMARY KEY,
    Name VARCHAR(60) NOT NULL,
    Course VARCHAR(40) NOT NULL,
    Semester INT NOT NULL,
    Marks DECIMAL(5,2) NOT NULL
);

INSERT INTO Student (Student_ID, Name, Course, Semester, Marks) VALUES
(101, 'Aarav', 'BCA', 3, 85.50),
(102, 'Diya', 'BCA', 3, 91.00),
(103, 'Kabir', 'BBA', 2, 78.00),
(104, 'Meera', 'BCA', 4, 88.50),
(105, 'Rohan', 'BCom', 2, 81.00)
ON DUPLICATE KEY UPDATE
Name=VALUES(Name), Course=VALUES(Course),
Semester=VALUES(Semester), Marks=VALUES(Marks);

SELECT * FROM Student;
