const mockConnect = jest.fn();
const mockClose = jest.fn();
const mockDb = jest.fn();
const mockMongoClient = jest.fn().mockImplementation(() => ({
  connect: mockConnect,
  close: mockClose,
  db: mockDb,
}));

jest.mock('mongodb', () => ({
  MongoClient: mockMongoClient,
}));

describe('mongo db helper', () => {
  let mongo;

  beforeEach(() => {
    jest.resetModules();
    mockConnect.mockReset();
    mockClose.mockReset();
    mockDb.mockReset();
    mockMongoClient.mockClear();
    mongo = require('../src/db/mongo');
  });

  it('should connect and cache mongo client', async () => {
    mockConnect.mockResolvedValue();

    await mongo.connectToMongo('mongodb://mongodb:27017');
    await mongo.connectToMongo('mongodb://mongodb:27017');

    expect(mockMongoClient).toHaveBeenCalledTimes(1);
    expect(mockMongoClient).toHaveBeenCalledWith('mongodb://mongodb:27017');
    expect(mockConnect).toHaveBeenCalledTimes(1);
  });

  it('should return database when connected', async () => {
    mockConnect.mockResolvedValue();
    mockDb.mockReturnValue({ collection: jest.fn() });

    await mongo.connectToMongo('mongodb://mongodb:27017');
    const db = mongo.getDatabase('todo_api');

    expect(mockDb).toHaveBeenCalledWith('todo_api');
    expect(db).toEqual({ collection: expect.any(Function) });
  });

  it('should throw when getting database before connect', () => {
    expect(() => mongo.getDatabase('todo_api')).toThrow('Mongo client is not connected');
  });

  it('should close connection when client exists', async () => {
    mockConnect.mockResolvedValue();
    mockClose.mockResolvedValue();

    await mongo.connectToMongo('mongodb://mongodb:27017');
    await mongo.closeMongoConnection();

    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('should no-op close when client does not exist', async () => {
    await expect(mongo.closeMongoConnection()).resolves.toBeUndefined();
  });
});
