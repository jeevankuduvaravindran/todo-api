const express = require('express');
const { AppError } = require('./utils/appError');
const { createTodoRouter } = require('./routes/todoRoutes');

const createApp = (todoService) => {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'healthy' });
  });

  app.get('/', (_req, res) => {
    res.status(200).json({ message: 'todo-api' });
  });

  app.use('/todos', createTodoRouter(todoService));

  app.use((_req, _res, next) => {
    next(new AppError('Not Found', 404));
  });

  app.use((error, _req, res, _next) => {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }

    res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
};

module.exports = { createApp };
