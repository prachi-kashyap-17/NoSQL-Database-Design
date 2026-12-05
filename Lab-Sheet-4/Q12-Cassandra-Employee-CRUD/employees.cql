-- Run using cqlsh
CREATE KEYSPACE IF NOT EXISTS CompanyDB
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
USE CompanyDB;

CREATE TABLE IF NOT EXISTS Employees (
    employee_id text PRIMARY KEY,
    name text,
    department text,
    salary decimal
);

INSERT INTO Employees (employee_id,name,department,salary) VALUES ('E101','Riya','IT',45000);
INSERT INTO Employees (employee_id,name,department,salary) VALUES ('E102','Arjun','HR',40000);
INSERT INTO Employees (employee_id,name,department,salary) VALUES ('E103','Meera','IT',52000);

SELECT * FROM Employees;
SELECT * FROM Employees WHERE employee_id = 'E101';
UPDATE Employees SET salary = 50000 WHERE employee_id = 'E101';
SELECT * FROM Employees WHERE employee_id = 'E101';
DELETE FROM Employees WHERE employee_id = 'E102';
SELECT * FROM Employees;
