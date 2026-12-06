// Q14: Delete all student documents belonging to the BCA department.
// Be careful: this removes every matching document.
use StudentDB
db.student.deleteMany({ department: "BCA" })
