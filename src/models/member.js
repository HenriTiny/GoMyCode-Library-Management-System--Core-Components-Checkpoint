import { ensureString } from '../utils/validation.js';

export default class Member {
    constructor({ id, name, email }) {
        ensureString(id, 'Member id');
        ensureString(name, 'Member name');
        ensureString(email, 'Member email');

        this.id = id;
        this.name = name;
        this.email = email;
        this.borrowedBooks = new Map();
    }

    borrowBook(bookId, dueDate) {
        if (this.borrowedBooks.has(bookId)) {
            throw new Error(`Member ${this.name} already borrowed book ${bookId}.`);
        }
        this.borrowedBooks.set(bookId, dueDate);
    }

    returnBook(bookId) {
        if (!this.borrowedBooks.has(bookId)) {
            throw new Error(`Member ${this.name} has not borrowed book ${bookId}.`);
        }
        this.borrowedBooks.delete(bookId);
    }

    getBorrowedBooks() {
        return Array.from(this.borrowedBooks.entries()).map(([bookId, dueDate]) => ({ bookId, dueDate }));
    }
}
