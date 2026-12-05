
// Create Student nodes
CREATE (s1:Student {id: 1, name: "Prachi"})
CREATE (s2:Student {id: 2, name: "Rahul"})

// Create Course nodes
CREATE (c1:Course {name: "BCA"})
CREATE (c2:Course {name: "BBA"})

// Create Department node
CREATE (d1:Department {name: "Computer Science"})

// Create relationships between students and courses
MATCH (s:Student {id: 1}), (c:Course {name: "BCA"})
CREATE (s)-[:ENROLLED_IN]->(c)

MATCH (s:Student {id: 2}), (c:Course {name: "BBA"})
CREATE (s)-[:ENROLLED_IN]->(c)

// Connect course with department
MATCH (c:Course {name: "BCA"}), (d:Department {name: "Computer Science"})
CREATE (c)-[:BELONGS_TO]->(d)

// Display complete graph
MATCH (n)
RETURN n

// Display students and their courses
MATCH (s:Student)-[:ENROLLED_IN]->(c:Course)
RETURN s, c
