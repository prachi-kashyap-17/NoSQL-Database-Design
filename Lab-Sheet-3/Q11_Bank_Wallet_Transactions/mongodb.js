// Q11: Atomic wallet transfer using a MongoDB transaction.
// REQUIREMENT: MongoDB must run as a replica set (even a single-node replica set).
use('WalletDB');

db.Wallets.insertMany([
  { userId: 1, name: 'Aarav', balance: 5000 },
  { userId: 2, name: 'Diya', balance: 2000 }
], { ordered: false });

const session = db.getMongo().startSession();
const walletDb = session.getDatabase('WalletDB');

try {
  session.startTransaction();
  const debit = walletDb.Wallets.updateOne(
    { userId: 1, balance: { $gte: 1000 } },
    { $inc: { balance: -1000 } }
  );
  if (debit.modifiedCount !== 1) {
    throw new Error('Insufficient balance or sender not found');
  }

  const credit = walletDb.Wallets.updateOne(
    { userId: 2 },
    { $inc: { balance: 1000 } }
  );
  if (credit.modifiedCount !== 1) {
    throw new Error('Receiver not found');
  }

  session.commitTransaction();
  print('Transfer completed successfully');
} catch (error) {
  session.abortTransaction();
  print('Transaction aborted: ' + error.message);
} finally {
  session.endSession();
}

db.Wallets.find();
