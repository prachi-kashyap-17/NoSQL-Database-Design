// Modern alternative for MongoDB versions where mapReduce is unavailable.
use('CollegeDB');

db.MapReduceStudents.aggregate([
  { $group: {
      _id: '$Course',
      studentCount: { $sum: 1 },
      averageMarks: { $avg: '$Marks' }
  }},
  { $sort: { _id: 1 } }
]);
