// Q1: Insert equivalent student documents into MongoDB.
use('CollegeDB');

db.Students.insertMany([
  { Student_ID: 101, Name: 'Aarav', Course: 'BCA', Semester: 3, Marks: 85.50 },
  { Student_ID: 102, Name: 'Diya', Course: 'BCA', Semester: 3, Marks: 91.00 },
  { Student_ID: 103, Name: 'Kabir', Course: 'BBA', Semester: 2, Marks: 78.00 },
  { Student_ID: 104, Name: 'Meera', Course: 'BCA', Semester: 4, Marks: 88.50 },
  { Student_ID: 105, Name: 'Rohan', Course: 'BCom', Semester: 2, Marks: 81.00 }
], { ordered: false });

db.Students.find().sort({ Student_ID: 1 });
