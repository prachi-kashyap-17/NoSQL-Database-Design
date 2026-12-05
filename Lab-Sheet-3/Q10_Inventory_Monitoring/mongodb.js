// Q10: Inventory monitoring and restocking alerts.
use('InventoryDB');

db.Inventory.insertMany([
  { productId: 1, name: 'Mouse', stock: 5, minimumStock: 10, supplier: 'ABC Ltd', restockDate: ISODate('2026-12-10') },
  { productId: 2, name: 'Keyboard', stock: 30, minimumStock: 10, supplier: 'XYZ Ltd', restockDate: ISODate('2026-12-20') },
  { productId: 3, name: 'Monitor', stock: 3, minimumStock: 5, supplier: 'Display Co', restockDate: ISODate('2026-12-08') }
], { ordered: false });

// Products needing immediate restocking
db.Inventory.find({ $expr: { $lte: ['$stock', '$minimumStock'] } });
// Update stock after restocking
db.Inventory.updateOne({ productId: 1 }, { $inc: { stock: 20 } });
