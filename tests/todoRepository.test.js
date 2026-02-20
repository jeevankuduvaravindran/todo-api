const { TodoRepository } = require('../src/repositories/todoRepository');

describe('TodoRepository', () => {
  let collection;
  let repository;

  beforeEach(() => {
    collection = {
      insertOne: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
      findOneAndUpdate: jest.fn(),
      deleteOne: jest.fn(),
    };

    repository = new TodoRepository(collection);
  });

  it('should create todo', async () => {
    const todo = { title: 'A', completed: false };
    collection.insertOne.mockResolvedValue({ insertedId: 'id-1' });

    const result = await repository.create(todo);

    expect(collection.insertOne).toHaveBeenCalledWith(todo);
    expect(result).toEqual({ _id: 'id-1', ...todo });
  });

  it('should return all todos sorted by createdAt desc', async () => {
    const toArray = jest.fn().mockResolvedValue([{ _id: '1' }]);
    const sort = jest.fn().mockReturnValue({ toArray });
    collection.find.mockReturnValue({ sort });

    const result = await repository.findAll();

    expect(collection.find).toHaveBeenCalledWith({});
    expect(sort).toHaveBeenCalledWith({ createdAt: -1 });
    expect(result).toEqual([{ _id: '1' }]);
  });

  it('should find todo by id', async () => {
    collection.findOne.mockResolvedValue({ _id: '1' });

    const result = await repository.findById('1');

    expect(collection.findOne).toHaveBeenCalledWith({ _id: '1' });
    expect(result).toEqual({ _id: '1' });
  });

  it('should update todo by id and return updated record', async () => {
    collection.findOneAndUpdate.mockResolvedValue({ _id: '1', title: 'B' });

    const result = await repository.updateById('1', { title: 'B' });

    expect(collection.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: '1' },
      { $set: { title: 'B', updatedAt: expect.any(String) } },
      { returnDocument: 'after' }
    );
    expect(result).toEqual({ _id: '1', title: 'B' });
  });

  it('should return true when delete succeeds', async () => {
    collection.deleteOne.mockResolvedValue({ deletedCount: 1 });

    const result = await repository.deleteById('1');

    expect(collection.deleteOne).toHaveBeenCalledWith({ _id: '1' });
    expect(result).toBe(true);
  });

  it('should return false when delete does not remove any record', async () => {
    collection.deleteOne.mockResolvedValue({ deletedCount: 0 });

    const result = await repository.deleteById('1');

    expect(result).toBe(false);
  });
});
