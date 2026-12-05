// Q15: Flexible news documents may have different fields.
use('NewsDB');

db.News.insertMany([
  { title: 'Technology Summit', author: 'Aarav', location: 'Delhi', category: 'Technology', tags: ['AI', 'Tech'], images: ['summit.jpg'], source: 'Daily News' },
  { title: 'City Marathon', location: 'Dehradun', category: 'Sports', tags: ['Running'], source: 'City Times' },
  { title: 'Education Update', author: 'Meera', category: 'Education', tags: ['Schools', 'Policy'], publishedAt: ISODate('2026-11-05') },
  { title: 'AI in Education', author: 'Kabir', location: 'Mumbai', category: 'Technology', tags: ['AI', 'Education'], source: 'Tech Journal', images: [] }
], { ordered: false });

// Search by category
db.News.find({ category: 'Technology' });
// Search by tag, even when other fields differ
db.News.find({ tags: 'AI' });
// Search by location
db.News.find({ location: 'Dehradun' });
// Search documents that have an author field
db.News.find({ author: { $exists: true } });
