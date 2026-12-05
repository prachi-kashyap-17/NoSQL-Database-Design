
// Create Customer nodes
CREATE
  (c1:Customer {id: 1, name: "Prachi"}),
  (c2:Customer {id: 2, name: "Rahul"})

// Create Product nodes
CREATE
  (p1:Product {id: 101, name: "Laptop", price: 50000}),
  (p2:Product {id: 102, name: "Mobile", price: 20000})

// Create Category node
CREATE (cat:Category {name: "Electronics"})

// Create Order nodes
CREATE
  (o1:Order {order_id: 1001, date: "2026-12-05"}),
  (o2:Order {order_id: 1002, date: "2026-12-05"})

// Connect customers with orders
MATCH (c:Customer {id: 1}), (o:Order {order_id: 1001})
CREATE (c)-[:PLACED]->(o)

MATCH (c:Customer {id: 2}), (o:Order {order_id: 1002})
CREATE (c)-[:PLACED]->(o)

// Connect orders with products
MATCH (o:Order {order_id: 1001}), (p:Product {id: 101})
CREATE (o)-[:CONTAINS]->(p)

MATCH (o:Order {order_id: 1002}), (p:Product {id: 102})
CREATE (o)-[:CONTAINS]->(p)

// Connect products with category
MATCH (p:Product), (cat:Category {name: "Electronics"})
CREATE (p)-[:BELONGS_TO]->(cat)

// Find products purchased by Prachi
MATCH (c:Customer {name: "Prachi"})-[:PLACED]->(:Order)-[:CONTAINS]->(p:Product)
RETURN p

// Display complete e-commerce graph
MATCH (n)
RETURN n
