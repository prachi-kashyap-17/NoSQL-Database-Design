// Q11: Replica set demonstration. Run in mongosh connected to the PRIMARY.
// Start three mongod processes with the same replica-set name (rs0),
// distinct ports (27017, 27018, 27019), and distinct dbpaths first.

rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" },
    { _id: 1, host: "localhost:27018" },
    { _id: 2, host: "localhost:27019" }
  ]
});

// Wait for election to complete, then insert on primary.
use('ReplicationLab');
db.Students.insertOne({ studentId: 1, name: 'Aarav', course: 'BCA' });

// Check replica-set status
rs.status();

// Connect to a secondary with mongosh and run:
db.getMongo().setReadPref('secondary');
db.Students.find();
