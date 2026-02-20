const { ObjectId } = require('mongodb');
const { AppError } = require('../utils/appError');

const mapTodo = (todo) => ({
  id: todo._id.toString(),
  title: todo.title,
  completed: todo.completed,
  createdAt: todo.createdAt,
  updatedAt: todo.updatedAt,
});

class TodoService {
  constructor(todoRepository) {
    this.todoRepository = todoRepository;
  }

  async createTodo(payload) {
    if (!payload || typeof payload.title !== 'string' || payload.title.trim().length === 0) {
      throw new AppError('title is required', 400);
    }

    const now = new Date().toISOString();
    const todo = {
      title: payload.title.trim(),
      completed: Boolean(payload.completed),
      createdAt: now,
      updatedAt: now,
    };

    const created = await this.todoRepository.create(todo);
    return mapTodo(created);
  }

  async getTodos() {
    const todos = await this.todoRepository.findAll();
    return todos.map(mapTodo);
  }

  async getTodoById(id) {
    const objectId = this.#parseId(id);
    const todo = await this.todoRepository.findById(objectId);

    if (!todo) {
      throw new AppError('Todo not found', 404);
    }

    return mapTodo(todo);
  }

  async updateTodoById(id, payload) {
    const objectId = this.#parseId(id);

    if (!payload || (payload.title === undefined && payload.completed === undefined)) {
      throw new AppError('No fields provided for update', 400);
    }

    const update = {};

    if (payload.title !== undefined) {
      if (typeof payload.title !== 'string' || payload.title.trim().length === 0) {
        throw new AppError('title must be a non-empty string', 400);
      }

      update.title = payload.title.trim();
    }

    if (payload.completed !== undefined) {
      if (typeof payload.completed !== 'boolean') {
        throw new AppError('completed must be a boolean', 400);
      }

      update.completed = payload.completed;
    }

    const updated = await this.todoRepository.updateById(objectId, update);

    if (!updated) {
      throw new AppError('Todo not found', 404);
    }

    return mapTodo(updated);
  }

  async deleteTodoById(id) {
    const objectId = this.#parseId(id);
    const deleted = await this.todoRepository.deleteById(objectId);

    if (!deleted) {
      throw new AppError('Todo not found', 404);
    }
  }

  #parseId(id) {
    if (!ObjectId.isValid(id)) {
      throw new AppError('Invalid todo id', 400);
    }

    return new ObjectId(id);
  }
}

module.exports = { TodoService };
