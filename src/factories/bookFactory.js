import Book from '../models/book.js';

export default class BookFactory {
    static create({ id, title, author, isbn, category, copies = 1 }) {
        return new Book({ id, title, author, isbn, category, copies });
    }
}
