import { EventTypes } from '../events/eventBus.js';
import { logInfo, logWarn } from '../utils/logger.js';

export default class LibraryService {
    constructor({ bookRepository, memberRepository, loanStrategy, eventBus }) {
        if (!bookRepository || !memberRepository || !loanStrategy || !eventBus) {
            throw new Error('LibraryService requires repositories, loan strategy, and event bus to be injected.');
        }

        this.bookRepository = bookRepository;
        this.memberRepository = memberRepository;
        this.loanStrategy = loanStrategy;
        this.eventBus = eventBus;
    }

    addBook(book) {
        const stored = this.bookRepository.add(book);
        logInfo('Book added to library', { book: stored.title, id: stored.id });
        this.eventBus.publish(EventTypes.BOOK_ADDED, stored);
        return stored;
    }

    registerMember(member) {
        return this.memberRepository.add(member);
    }

    borrowBook(bookId, memberId, borrowedDate = new Date()) {
        const book = this.bookRepository.findById(bookId);
        const member = this.memberRepository.findById(memberId);

        if (!book) {
            throw new Error(`Book with id ${bookId} not found.`);
        }
        if (!member) {
            throw new Error(`Member with id ${memberId} not found.`);
        }
        if (!book.isAvailable) {
            logWarn('Borrow attempt failed: no available copies', { bookId, title: book.title });
            throw new Error(`Book ${book.title} is currently unavailable.`);
        }

        const dueDate = this.loanStrategy.calculateDueDate(borrowedDate);

        book.borrow();
        member.borrowBook(book.id, dueDate);

        this.eventBus.publish(EventTypes.BOOK_BORROWED, {
            book,
            member,
            dueDate,
        });

        return { book, member, dueDate };
    }

    returnBook(bookId, memberId) {
        const book = this.bookRepository.findById(bookId);
        const member = this.memberRepository.findById(memberId);

        if (!book) {
            throw new Error(`Book with id ${bookId} not found.`);
        }
        if (!member) {
            throw new Error(`Member with id ${memberId} not found.`);
        }

        book.returnBook();
        member.returnBook(book.id);
        this.eventBus.publish(EventTypes.BOOK_RETURNED, { book, member });

        return { book, member };
    }

    searchBooks(predicate) {
        return this.bookRepository.list().filter(predicate);
    }
}
