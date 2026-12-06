// Q19: Prepare a student CRUD experiment.
// Insert a student, read the record, update CGPA, then delete the record.
use StudentDB

// Create a sample record.
db.student.insertOne({
  rollNo: 108,
  name: "Prachi",
  department: "BCA",
  semester: 5,
  CGPA: 9.2
})

// Read the inserted record.
db.student.find({ rollNo: 108 })

// Update the CGPA.
db.student.updateOne(
  { rollNo: 108 },
  { $set: { CGPA: 9.43 } }
)

// Verify the update.
db.student.find({ rollNo: 108 })

// Delete the sample record.
db.student.deleteOne({ rollNo: 108 })
