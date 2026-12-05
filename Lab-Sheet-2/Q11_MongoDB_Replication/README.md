# Q11 – Primary-secondary replication

Configure three MongoDB `mongod` instances with the same `--replSet rs0`, each on a different port and with its own data directory. Initialize the replica set using `commands.js` while connected to one member. Wait until one member becomes PRIMARY and the others SECONDARY.

Insert data on the primary. Connect to a secondary and read with secondary read preference. If the primary becomes unavailable, an eligible secondary may be elected primary. Replication is asynchronous; do not assume every write is immediately visible on every secondary.
