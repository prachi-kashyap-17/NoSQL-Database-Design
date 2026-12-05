
// Create Person nodes
CREATE
  (p1:Person {name: "Prachi"}),
  (p2:Person {name: "Rahul"}),
  (p3:Person {name: "Neha"}),
  (p4:Person {name: "Amit"})

// Create FRIENDS_WITH relationships
MATCH (p1:Person {name: "Prachi"}),
      (p2:Person {name: "Rahul"})
CREATE (p1)-[:FRIENDS_WITH]->(p2)

MATCH (p1:Person {name: "Prachi"}),
      (p3:Person {name: "Neha"})
CREATE (p1)-[:FRIENDS_WITH]->(p3)

// Create FOLLOWS relationships
MATCH (p2:Person {name: "Rahul"}),
      (p4:Person {name: "Amit"})
CREATE (p2)-[:FOLLOWS]->(p4)

// Create WORKS_AT relationship
CREATE (company:Company {name: "Tech Solutions"})

MATCH (p1:Person {name: "Prachi"}),
      (company:Company {name: "Tech Solutions"})
CREATE (p1)-[:WORKS_AT]->(company)

// Find Prachi's friends
MATCH (p:Person {name: "Prachi"})-[:FRIENDS_WITH]->(friend)
RETURN friend

// Find people followed by Rahul
MATCH (p:Person {name: "Rahul"})-[:FOLLOWS]->(person)
RETURN person

// Display complete social network
MATCH (n)
RETURN n
