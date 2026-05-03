export default class InMemoryRepository {
    constructor(initialItems = []) {
        this.items = new Map(initialItems.map((item) => [item.id, item]));
    }

    add(item) {
        if (this.items.has(item.id)) {
            throw new Error(`Item with id ${item.id} already exists in repository.`);
        }
        this.items.set(item.id, item);
        return item;
    }

    remove(id) {
        if (!this.items.has(id)) {
            throw new Error(`Item with id ${id} does not exist in repository.`);
        }
        const removed = this.items.get(id);
        this.items.delete(id);
        return removed;
    }

    findById(id) {
        return this.items.get(id) || null;
    }

    list() {
        return Array.from(this.items.values());
    }
}
