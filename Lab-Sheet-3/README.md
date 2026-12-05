# NoSQL Database Design – Lab Sheet 3

All 15 practicals are implemented using MongoDB and `mongosh`, following the supplied Lab Sheet 3.

## Run
1. Install and start MongoDB Community Server.
2. Open a terminal and connect: `mongosh`.
3. Open the required question folder and run its script, for example:
   `load("C:/path/to/Q1_Student_Activity/mongodb.js")`
   Alternatively, paste the script into mongosh.
4. Each script selects or creates its own database. Sample data is included.

## Notes
- Scripts use `insertMany(..., { ordered: false })` in some examples. If rerunning, duplicate sample records may be inserted unless the collection is cleared first. For a clean rerun, add `db.collectionName.drop()` before inserts.
- Q11 requires MongoDB running as a replica set; transactions do not work on a standalone server.
- These are educational examples. Use sample data only.
