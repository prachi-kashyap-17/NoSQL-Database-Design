# Lab Sheet 1 – MongoDB Practical Work

This folder contains the MongoDB practicals identified from the handwritten Lab Sheet 1 pages in the supplied PDF. Lab Sheet 2's multi-database practical (MongoDB, Cassandra and Neo4j) is intentionally excluded.

## Important notes
- The handwritten pages contain repeated/unclear numbering and a few different student-data examples. The files below are arranged in a clear learning order; this is a normalized order, not a claim that every handwritten original number was unambiguous.
- Run these files in **mongosh**. Open a terminal in this folder and run, for example:
  `mongosh < Q01_create_database.js`
- Some exercises use different field names (`rollNo`, `student_ID`, `studentId`) because the source pages show different examples. Run each practical independently.
- `Q18_mysql_vs_mongodb_comparison.md` is a written comparison, not a MongoDB script.
- These are practice scripts. Review the comments and output in your own MongoDB environment.

## Practical list
1. Create StudentDB and the student collection
2. Create faculty and course collections
3. Insert student records (BCA student example)
4. Show databases and collections
5. Retrieve all student records
6. Retrieve one student by roll number
7. Retrieve students by department
8. Update a student's marks
9. Delete one student by student ID
10. Count student documents
11. Update multiple students by department
12. Replace one student document
13. Delete one student by roll number
14. Delete multiple students by department
15. Drop a collection
16. Drop StudentDB
17. Work with customer orders and nested product documents
18. MySQL vs MongoDB comparison
19. Prepare a student CRUD experiment

## Running
Make sure MongoDB Server is running, then use `mongosh`. You can run each `.js` file separately. Practical 16 drops the database, so run it last if you want to preserve your practice data.
