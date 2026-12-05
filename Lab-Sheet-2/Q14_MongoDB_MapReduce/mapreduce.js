// Q14: MapReduce – count students and calculate average marks by course.
// Note: MongoDB Map-Reduce is deprecated in modern MongoDB versions.
// This legacy demonstration requires a MongoDB version that still supports db.collection.mapReduce().

use('CollegeDB');

db.MapReduceStudents.insertMany([
  { Student_ID: 1, Name: 'Aarav', Course: 'BCA', Marks: 80 },
  { Student_ID: 2, Name: 'Diya', Course: 'BCA', Marks: 90 },
  { Student_ID: 3, Name: 'Kabir', Course: 'BBA', Marks: 70 },
  { Student_ID: 4, Name: 'Meera', Course: 'BCA', Marks: 88 },
  { Student_ID: 5, Name: 'Rohan', Course: 'BBA', Marks: 82 }
], { ordered: false });

const mapFunction = function () {
  emit(this.Course, { count: 1, totalMarks: this.Marks });
};

const reduceFunction = function (course, values) {
  const result = { count: 0, totalMarks: 0 };
  values.forEach(value => {
    result.count += value.count;
    result.totalMarks += value.totalMarks;
  });
  return result;
};

db.MapReduceStudents.mapReduce(
  mapFunction,
  reduceFunction,
  {
    out: 'CourseStatistics',
    finalize: function (course, value) {
      value.averageMarks = value.totalMarks / value.count;
      return value;
    }
  }
);

db.CourseStatistics.find();
