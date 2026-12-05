// Q7: Student-Course graph and ENROLLED_IN relationships.
CREATE CONSTRAINT student_id IF NOT EXISTS
FOR (s:Student) REQUIRE s.studentId IS UNIQUE;
CREATE CONSTRAINT course_id IF NOT EXISTS
FOR (c:Course) REQUIRE c.courseId IS UNIQUE;

UNWIND [
 {id:1,name:'Aarav'}, {id:2,name:'Diya'}, {id:3,name:'Kabir'},
 {id:4,name:'Meera'}, {id:5,name:'Rohan'}
] AS row
MERGE (:Student {studentId:row.id, name:row.name});

UNWIND [
 {id:'C1',name:'BCA'}, {id:'C2',name:'BBA'}, {id:'C3',name:'BCom'}
] AS row
MERGE (:Course {courseId:row.id, name:row.name});

MATCH (s:Student {studentId:1}), (c:Course {courseId:'C1'})
MERGE (s)-[:ENROLLED_IN]->(c);
MATCH (s:Student {studentId:2}), (c:Course {courseId:'C1'})
MERGE (s)-[:ENROLLED_IN]->(c);
MATCH (s:Student {studentId:3}), (c:Course {courseId:'C2'})
MERGE (s)-[:ENROLLED_IN]->(c);
MATCH (s:Student {studentId:4}), (c:Course {courseId:'C1'})
MERGE (s)-[:ENROLLED_IN]->(c);
MATCH (s:Student {studentId:5}), (c:Course {courseId:'C3'})
MERGE (s)-[:ENROLLED_IN]->(c);

// Display all students
MATCH (s:Student) RETURN s;

// Find students in BCA
MATCH (s:Student)-[:ENROLLED_IN]->(c:Course {name:'BCA'})
RETURN s.name, c.name;

// Courses taken by Aarav
MATCH (s:Student {name:'Aarav'})-[:ENROLLED_IN]->(c:Course)
RETURN c.name;

// Add and remove a relationship
MATCH (s:Student {studentId:3}), (c:Course {courseId:'C1'})
MERGE (s)-[:ENROLLED_IN]->(c);

MATCH (s:Student {studentId:3})-[r:ENROLLED_IN]->(c:Course {courseId:'C1'})
DELETE r;
