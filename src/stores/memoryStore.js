class MemoryStore {
  constructor() {
    this.values = [];
    this.nextId = 1;
  }

  add(data) {
    const newObject = { 
      id: this.nextId++,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
      };
    this.values.push(newObject);
    return newObject;
  }

  update(id, data) {
    const obj = Array.from(this.values).find(item => item.id === parseInt(id));
    if (obj) {
      const updatedObject = { 
        ...obj, 
        ...data, 
        updatedAt: new Date().toISOString() 
      };
      this.values[id - 1] = updatedObject;
      return updatedObject;
    }
  }

  delete(id) {
    const idx = Array.from(this.values).findIndex(item => item.id === parseInt(id));
    if (idx !== -1) {
      this.values.splice(idx, 1);
      return true;
    }
    return false;
  }

}

module.exports = MemoryStore;