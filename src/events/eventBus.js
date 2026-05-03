export class EventBus {
    constructor() {
        this.listeners = new Map();
    }

    subscribe(eventType, listener) {
        if (!this.listeners.has(eventType)) {
            this.listeners.set(eventType, []);
        }
        this.listeners.get(eventType).push(listener);
    }

    unsubscribe(eventType, listener) {
        const subscribers = this.listeners.get(eventType);
        if (!subscribers) return;
        this.listeners.set(
            eventType,
            subscribers.filter((item) => item !== listener)
        );
    }

    publish(eventType, payload) {
        const subscribers = this.listeners.get(eventType) || [];
        subscribers.forEach((listener) => listener(payload));
    }
}

export const libraryEventBus = new EventBus();

export const EventTypes = {
    BOOK_BORROWED: 'BOOK_BORROWED',
    BOOK_RETURNED: 'BOOK_RETURNED',
    BOOK_ADDED: 'BOOK_ADDED',
};
