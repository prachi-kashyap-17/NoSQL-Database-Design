# NoSQL Database Design – Lab Sheet 2

This pack contains practical files for all 15 questions from the supplied Lab Sheet 2.

## Folder layout
Each question has its own folder. A question may contain more than one file when it uses more than one database or requires separate setup/architecture files.

## Important
- These are ready-to-edit lab examples using sample data.
- Install and start the relevant database before running its commands.
- Commands are separated by database client: MySQL Workbench/mysql, mongosh, redis-cli, cqlsh, HBase shell, Neo4j Browser, and MongoDB shell.
- Q10–Q13 involve distributed deployments. Their files include configuration/examples and verification commands; a single local database instance cannot demonstrate real multi-node distribution.
- For local-only demonstrations, use the database's standalone mode where noted and clearly state the limitation in your lab record.
- Change sample passwords, ports, and hostnames to match your installation. Do not commit real credentials.

## Requirements by question
| Question | Database / tool |
|---|---|
| Q1 | MySQL + MongoDB |
| Q2, Q3, Q5, Q6, Q8, Q9, Q10, Q11, Q14 | MongoDB |
| Q4 | Redis |
| Q7 | Neo4j |
| Q12, Q13 | Cassandra |
| Q15 | Markdown architecture study |

## Suggested execution order
Run Q1–Q9 first. Q10–Q13 require extra deployment configuration and are best attempted after the basic database exercises.
