import { ensureString, ensurePositiveInteger } from '../utils/validation.js';

export default class Book {
    constructor({ id, title, author, isbn, category, copies = 1 }) {
        ensureString(id, 'Book id');
        ensureString(title, 'Book title');
        ensureString(author, 'Book author');
        ensureString(isbn, 'Book ISBN');
        ensureString(category, 'Book category');
        ensurePositiveInteger(copies, 'Book copies');

        this.id = id;
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.category = category;
        this.copies = copies;
        this.borrowedCount = 0;
    }

    get isAvailable() {
        return this.borrowedCount < this.copies;
    }

    borrow() {
        if (!this.isAvailable) {
            throw new Error(`Book ${this.title} is not available for borrowing.`);
        }
        this.borrowedCount += 1;
    }

    returnBook() {
        if (this.borrowedCount === 0) {
            throw new Error(`Book ${this.title} has no borrowed copies to return.`);
        }
        this.borrowedCount -= 1;
    }
}
