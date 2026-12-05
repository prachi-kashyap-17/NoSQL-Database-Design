// Q2: CollegeDB / Students CRUD operations.
use('CollegeDB');

db.Students.insertMany([
  { Student_ID: 201, Name: 'Anaya', Course: 'BCA', Semester: 2, Marks: 82 },
  { Student_ID: 202, Name: 'Vivaan', Course: 'BCA', Semester: 4, Marks: 89 },
  { Student_ID: 203, Name: 'Ishita', Course: 'BBA', Semester: 2, Marks: 76 },
  { Student_ID: 204, Name: 'Arjun', Course: 'BCA', Semester: 3, Marks: 93 },
  { Student_ID: 205, Name: 'Sara', Course: 'BCom', Semester: 1, Marks: 80 }
], { ordered: false });

// 1. Display all documents
db.Students.find();

// 2. Find students from BCA
db.Students.find({ Course: 'BCA' });

// 3. Update marks
db.Students.updateOne({ Student_ID: 201 }, { $set: { Marks: 90 } });

// 4. Delete one student
db.Students.deleteOne({ Student_ID: 205 });

// 5. Count students
db.Students.countDocuments();
