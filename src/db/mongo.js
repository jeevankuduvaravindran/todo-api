const { MongoClient } = require('mongodb');

let client;

const connectToMongo = async (uri) => {
  if (client) {
    return client;
  }

  client = new MongoClient(uri);
  await client.connect();
  return client;
};

const getDatabase = (dbName) => {
  if (!client) {
    throw new Error('Mongo client is not connected');
  }

  return client.db(dbName);
};

const closeMongoConnection = async () => {
  if (client) {
    await client.close();
    client = undefined;
  }
};

module.exports = {
  connectToMongo,
  getDatabase,
  closeMongoConnection,
};
