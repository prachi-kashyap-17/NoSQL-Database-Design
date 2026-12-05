// Q13: Course learning platform and student progress.
use('LearningPlatformDB');

db.Courses.insertMany([
  { courseId: 'C1', title: 'MongoDB Basics', instructor: 'Ms Sharma', modules: ['Intro', 'CRUD', 'Aggregation'] },
  { courseId: 'C2', title: 'JavaScript', instructor: 'Mr Kumar', modules: ['Basics', 'DOM'] }
], { ordered: false });

db.Enrollments.insertMany([
  { studentId: 1, studentName: 'Aarav', courseId: 'C1', completedModules: 3, totalModules: 3, completed: true },
  { studentId: 2, studentName: 'Diya', courseId: 'C1', completedModules: 1, totalModules: 3, completed: false },
  { studentId: 3, studentName: 'Kabir', courseId: 'C2', completedModules: 1, totalModules: 2, completed: false }
], { ordered: false });

// Students with at least 50% progress
db.Enrollments.aggregate([
  { $addFields: { progressPercent: { $multiply: [{ $divide: ['$completedModules', '$totalModules'] }, 100] } } },
  { $match: { progressPercent: { $gte: 50 } } }
]);
// Completed students
db.Enrollments.find({ completed: true });
