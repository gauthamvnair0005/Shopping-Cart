
const MongoClient = require('mongodb').MongoClient;
const state = { db: null };

module.exports.connect = function(done) {
    const url = 'mongodb://127.0.0.1:27017'; // Use the IP instead of localhost
    const dbName = 'shopping';

    console.log("1. Connect function called..");

    // We call it without the callback inside the parentheses
    MongoClient.connect(url)
        .then((client) => {
            console.log("2. Connected via Promise!");
            state.db = client.db(dbName);
            console.log("4. ✅ Database state assigned!");
            done(); // This triggers the message in your bin/www
        })
        .catch((err) => {
            console.log("3. ❌ Connection Error:", err);
            done(err);
        });
};

module.exports.get = function() {
    return state.db;
};