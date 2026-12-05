
// Create a sample account
CREATE (:Account {
    account_id: 101,
    name: "Prachi",
    balance: 5000
})

// Read account details
MATCH (a:Account {account_id: 101})
RETURN a

// Update account balance
MATCH (a:Account {account_id: 101})
SET a.balance = 7000
RETURN a

// Create another account
CREATE (:Account {
    account_id: 102,
    name: "Rahul",
    balance: 3000
})

// Delete account 102
MATCH (a:Account {account_id: 102})
DELETE a

// Verify remaining accounts
MATCH (a:Account)
RETURN a
