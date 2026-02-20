const { createApp } = require('./app');
const { getConfig } = require('./config');
const { connectToMongo, getDatabase, closeMongoConnection } = require('./db/mongo');
const { TodoRepository } = require('./repositories/todoRepository');
const { TodoService } = require('./services/todoService');

const { port, mongodbUri, mongodbDbName } = getConfig();

let server;

const shutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);

  if (!server) {
    process.exit(0);
  }

  server.close(async (error) => {
    await closeMongoConnection();

    if (error) {
      console.error('Error during shutdown:', error);
      process.exit(1);
      return;
    }

    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

const start = async () => {
  await connectToMongo(mongodbUri);
  const database = getDatabase(mongodbDbName);
  const todoRepository = new TodoRepository(database.collection('todos'));
  const todoService = new TodoService(todoRepository);
  const app = createApp(todoService);

  server = app.listen(port, () => {
    console.log(`Todo API server listening on port ${port}`);
  });
};

start().catch(async (error) => {
  console.error('Failed to start server:', error);
  await closeMongoConnection();
  process.exit(1);
});
