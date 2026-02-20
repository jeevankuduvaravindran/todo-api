const { TodoService } = require('../src/services/todoService');
const { AppError } = require('../src/utils/appError');

describe('TodoService', () => {
  let repository;
  let service;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      updateById: jest.fn(),
      deleteById: jest.fn(),
    };

    service = new TodoService(repository);
  });

  it('should create todo when title is valid', async () => {
    const now = new Date('2026-01-01T00:00:00.000Z');
    repository.create.mockResolvedValue({
      _id: { toString: () => '507f1f77bcf86cd799439011' },
      title: 'Buy milk',
      completed: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });

    const result = await service.createTodo({ title: 'Buy milk' });

    expect(result).toEqual({
      id: '507f1f77bcf86cd799439011',
      title: 'Buy milk',
      completed: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });
  });

  it('should throw 400 when title is missing', async () => {
    await expect(service.createTodo({})).rejects.toEqual(new AppError('title is required', 400));
  });

  it('should return mapped todo list', async () => {
    const now = new Date('2026-01-01T00:00:00.000Z');
    repository.findAll.mockResolvedValue([
      {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        title: 'Buy milk',
        completed: false,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      },
    ]);

    const result = await service.getTodos();

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('507f1f77bcf86cd799439011');
  });

  it('should throw 404 when todo not found by id', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(service.getTodoById('507f1f77bcf86cd799439011')).rejects.toEqual(
      new AppError('Todo not found', 404)
    );
  });

  it('should throw 400 when id format is invalid', async () => {
    await expect(service.getTodoById('bad-id')).rejects.toEqual(new AppError('Invalid todo id', 400));
  });

  it('should return todo by id when found', async () => {
    const now = new Date('2026-01-01T00:00:00.000Z').toISOString();
    repository.findById.mockResolvedValue({
      _id: { toString: () => '507f1f77bcf86cd799439011' },
      title: 'Buy milk',
      completed: false,
      createdAt: now,
      updatedAt: now,
    });

    const result = await service.getTodoById('507f1f77bcf86cd799439011');

    expect(result.id).toBe('507f1f77bcf86cd799439011');
  });

  it('should throw 400 for empty update payload', async () => {
    await expect(service.updateTodoById('507f1f77bcf86cd799439011', {})).rejects.toEqual(
      new AppError('No fields provided for update', 400)
    );
  });

  it('should throw 404 when update target does not exist', async () => {
    repository.updateById.mockResolvedValue(null);

    await expect(service.updateTodoById('507f1f77bcf86cd799439011', { completed: true })).rejects.toEqual(
      new AppError('Todo not found', 404)
    );
  });

  it('should throw 400 when update title is empty', async () => {
    await expect(service.updateTodoById('507f1f77bcf86cd799439011', { title: '   ' })).rejects.toEqual(
      new AppError('title must be a non-empty string', 400)
    );
  });

  it('should throw 400 when update completed is not boolean', async () => {
    await expect(service.updateTodoById('507f1f77bcf86cd799439011', { completed: 'yes' })).rejects.toEqual(
      new AppError('completed must be a boolean', 400)
    );
  });

  it('should update and return todo', async () => {
    const now = new Date('2026-01-01T00:00:00.000Z').toISOString();
    repository.updateById.mockResolvedValue({
      _id: { toString: () => '507f1f77bcf86cd799439011' },
      title: 'Updated',
      completed: true,
      createdAt: now,
      updatedAt: now,
    });

    const result = await service.updateTodoById('507f1f77bcf86cd799439011', { title: 'Updated', completed: true });

    expect(result).toEqual({
      id: '507f1f77bcf86cd799439011',
      title: 'Updated',
      completed: true,
      createdAt: now,
      updatedAt: now,
    });
  });

  it('should delete todo by id', async () => {
    repository.deleteById.mockResolvedValue({ id: '507f1f77bcf86cd799439011' });

    await expect(service.deleteTodoById('507f1f77bcf86cd799439011')).resolves.toBeUndefined();
  });

  it('should throw 404 when delete target does not exist', async () => {
    repository.deleteById.mockResolvedValue(null);

    await expect(service.deleteTodoById('507f1f77bcf86cd799439011')).rejects.toEqual(
      new AppError('Todo not found', 404)
    );
  });
});
