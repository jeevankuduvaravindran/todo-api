const request = require('supertest');
const { createApp } = require('../src/app');
const { AppError } = require('../src/utils/appError');

describe('Todo API endpoints', () => {
  const mockTodo = {
    id: '507f1f77bcf86cd799439011',
    title: 'Buy milk',
    completed: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };

  let app;
  let todoService;

  beforeEach(() => {
    todoService = {
      createTodo: jest.fn(),
      getTodos: jest.fn(),
      getTodoById: jest.fn(),
      updateTodoById: jest.fn(),
      deleteTodoById: jest.fn(),
    };

    app = createApp(todoService);
  });

  it('GET /health should return healthy status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'healthy' });
  });

  it('GET / should return todo-api message', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'todo-api' });
  });

  it('POST /todos should create a todo', async () => {
    todoService.createTodo.mockResolvedValue(mockTodo);

    const response = await request(app).post('/todos').send({ title: 'Buy milk' });

    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockTodo);
  });

  it('GET /todos should return all todos', async () => {
    todoService.getTodos.mockResolvedValue([mockTodo]);

    const response = await request(app).get('/todos');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([mockTodo]);
  });

  it('GET /todos/:id should return a todo', async () => {
    todoService.getTodoById.mockResolvedValue(mockTodo);

    const response = await request(app).get('/todos/507f1f77bcf86cd799439011');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockTodo);
  });

  it('PUT /todos/:id should update a todo', async () => {
    todoService.updateTodoById.mockResolvedValue({ ...mockTodo, completed: true });

    const response = await request(app)
      .put('/todos/507f1f77bcf86cd799439011')
      .send({ completed: true });

    expect(response.status).toBe(200);
    expect(response.body.completed).toBe(true);
  });

  it('DELETE /todos/:id should delete a todo', async () => {
    todoService.deleteTodoById.mockResolvedValue();

    const response = await request(app).delete('/todos/507f1f77bcf86cd799439011');

    expect(response.status).toBe(204);
  });

  it('should return 500 when createTodo throws unknown error', async () => {
    todoService.createTodo.mockRejectedValue(new Error('db down'));

    const response = await request(app).post('/todos').send({ title: 'Buy milk' });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Internal Server Error' });
  });

  it('should return 500 when getTodos throws unknown error', async () => {
    todoService.getTodos.mockRejectedValue(new Error('db down'));

    const response = await request(app).get('/todos');

    expect(response.status).toBe(500);
  });

  it('should return 500 when updateTodoById throws unknown error', async () => {
    todoService.updateTodoById.mockRejectedValue(new Error('db down'));

    const response = await request(app)
      .put('/todos/507f1f77bcf86cd799439011')
      .send({ completed: true });

    expect(response.status).toBe(500);
  });

  it('should return 500 when deleteTodoById throws unknown error', async () => {
    todoService.deleteTodoById.mockRejectedValue(new Error('db down'));

    const response = await request(app).delete('/todos/507f1f77bcf86cd799439011');

    expect(response.status).toBe(500);
  });

  it('should return typed app errors from service', async () => {
    todoService.getTodoById.mockRejectedValue(new AppError('Todo not found', 404));

    const response = await request(app).get('/todos/507f1f77bcf86cd799439011');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Todo not found' });
  });

  it('should return 404 for unknown routes', async () => {
    const response = await request(app).get('/unknown');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Not Found' });
  });
});
