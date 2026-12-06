// Q7: Retrieve student documents by applying a department filter.
use StudentDB
db.student.find({ department: "BCA" })
