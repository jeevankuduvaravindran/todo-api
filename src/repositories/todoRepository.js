class TodoRepository {
  constructor(collection) {
    this.collection = collection;
  }

  async create(todo) {
    const result = await this.collection.insertOne(todo);
    return { _id: result.insertedId, ...todo };
  }

  async findAll() {
    return this.collection.find({}).sort({ createdAt: -1 }).toArray();
  }

  async findById(id) {
    return this.collection.findOne({ _id: id });
  }

  async updateById(id, update) {
    const result = await this.collection.findOneAndUpdate(
      { _id: id },
      { $set: { ...update, updatedAt: new Date().toISOString() } },
      { returnDocument: 'after' }
    );

    return result;
  }

  async deleteById(id) {
    const result = await this.collection.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}

module.exports = { TodoRepository };
