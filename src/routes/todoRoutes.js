const express = require('express');

const createTodoRouter = (todoService) => {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const created = await todoService.createTodo(req.body);
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  });

  router.get('/', async (_req, res, next) => {
    try {
      const todos = await todoService.getTodos();
      res.status(200).json(todos);
    } catch (error) {
      next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const todo = await todoService.getTodoById(req.params.id);
      res.status(200).json(todo);
    } catch (error) {
      next(error);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const updated = await todoService.updateTodoById(req.params.id, req.body);
      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await todoService.deleteTodoById(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  return router;
};

module.exports = { createTodoRouter };
