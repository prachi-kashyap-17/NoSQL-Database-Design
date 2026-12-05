// Q1: Student Activity Tracking System
use('StudentActivityDB');

db.Students.insertMany([
  { studentId: 1, name: 'Aarav', courses: ['DBMS', 'Java'], attendance: 92, skills: ['JavaScript', 'MongoDB'], recentActivities: [{ activity: 'Quiz', date: ISODate('2026-11-01') }, { activity: 'Lab', date: ISODate('2026-11-03') }] },
  { studentId: 2, name: 'Diya', courses: ['DBMS', 'Python'], attendance: 78, skills: ['Python'], recentActivities: [{ activity: 'Assignment', date: ISODate('2026-11-02') }] },
  { studentId: 3, name: 'Kabir', courses: ['Java'], attendance: 88, skills: ['Java', 'SQL'], recentActivities: [{ activity: 'Project', date: ISODate('2026-11-04') }] },
  { studentId: 4, name: 'Meera', courses: ['DBMS'], attendance: 95, skills: ['MongoDB', 'Python'], recentActivities: [{ activity: 'Quiz', date: ISODate('2026-11-05') }] },
  { studentId: 5, name: 'Rohan', courses: ['Python'], attendance: 65, skills: ['HTML'], recentActivities: [{ activity: 'Lab', date: ISODate('2026-11-06') }] }
], { ordered: false });

// Students with attendance >= 85
db.Students.find({ attendance: { $gte: 85 } });
// Students enrolled in DBMS
db.Students.find({ courses: 'DBMS' });
// Students having MongoDB skill
db.Students.find({ skills: 'MongoDB' });
// Students who completed a Quiz activity
db.Students.find({ 'recentActivities.activity': 'Quiz' });
