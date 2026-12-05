
# from neo4j import GraphDatabase

# # Neo4j database connection
# URI = "bolt://localhost:7687"
# USERNAME = "neo4j"
# PASSWORD = "your_password"  # Replace with your Neo4j password

# driver = GraphDatabase.driver(
#     URI,
#     auth=(USERNAME, PASSWORD)
# )


# # Create student and course
# def create_data(tx):
#     tx.run("""
#         MERGE (s:Student {id: 101})
#         SET s.name = 'Prachi'

#         MERGE (c:Course {name: 'BCA'})

#         MERGE (s)-[:ENROLLED_IN]->(c)
#     """)


# # Read student details
# def read_data(tx):
#     result = tx.run("""
#         MATCH (s:Student)-[:ENROLLED_IN]->(c:Course)
#         RETURN s.name AS student, c.name AS course
#     """)

#     for record in result:
#         print("Student:", record["student"])
#         print("Course:", record["course"])


# # Update student details
# def update_data(tx):
#     tx.run("""
#         MATCH (s:Student {id: 101})
#         SET s.name = 'Prachi Kashyap'
#     """)


# # Delete student and its relationships
# def delete_data(tx):
#     tx.run("""
#         MATCH (s:Student {id: 101})
#         DETACH DELETE s
#     """)


# # Execute application
# try:
#     driver.verify_connectivity()
#     print("Connected to Neo4j successfully!")

#     with driver.session() as session:

#         # Create operation
#         session.execute_write(create_data)
#         print("Student and course created!")

#         # Read operation
#         print("\nStudent Details:")
#         session.execute_read(read_data)

#         # Update operation
#         session.execute_write(update_data)
#         print("\nStudent details updated!")

#         # Read updated data
#         print("\nUpdated Student Details:")
#         session.execute_read(read_data)

#         # Delete operation
#         session.execute_write(delete_data)
#         print("\nStudent deleted successfully!")

# except Exception as e:
#     print("Error:", e)

# finally:
#     driver.close()
