# Q11 – Wallet transfer transaction

Transactions require a replica set or sharded cluster. For a local single-machine practice setup, configure MongoDB as a single-node replica set, restart the service, connect with mongosh, and run `rs.initiate()` once. Confirm `rs.status()` reports PRIMARY before running the script. A standalone MongoDB server will reject transaction operations.
