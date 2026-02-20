const { getConfig } = require('../src/config');

describe('getConfig', () => {
  const envBackup = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...envBackup };
    delete process.env.PORT;
    delete process.env.MONGODB_URI;
    delete process.env.MONGODB_DB_NAME;
  });

  afterAll(() => {
    process.env = envBackup;
  });

  it('should return defaults when env vars are not set', () => {
    expect(getConfig()).toEqual({
      port: 3000,
      mongodbUri: 'mongodb://localhost:27017',
      mongodbDbName: 'todo_api',
    });
  });

  it('should return env values when provided', () => {
    process.env.PORT = '4000';
    process.env.MONGODB_URI = 'mongodb://mongodb:27017';
    process.env.MONGODB_DB_NAME = 'custom_db';

    expect(getConfig()).toEqual({
      port: 4000,
      mongodbUri: 'mongodb://mongodb:27017',
      mongodbDbName: 'custom_db',
    });
  });
});
