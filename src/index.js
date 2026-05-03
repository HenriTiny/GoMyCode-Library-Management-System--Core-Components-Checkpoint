import BookFactory from './factories/bookFactory.js';
import { StandardLoanStrategy, ExtendedLoanStrategy } from './strategies/loanStrategy.js';
import InMemoryRepository from './repositories/inMemoryRepository.js';
import LibraryService from './services/libraryService.js';
import Member from './models/member.js';
import { libraryEventBus, EventTypes } from './events/eventBus.js';
import { logInfo } from './utils/logger.js';

const bookRepository = new InMemoryRepository();
const memberRepository = new InMemoryRepository();

const standardLoan = new StandardLoanStrategy();
const extendedLoan = new ExtendedLoanStrategy();

const libraryService = new LibraryService({
    bookRepository,
    memberRepository,
    loanStrategy: standardLoan,
    eventBus: libraryEventBus,
});

libraryEventBus.subscribe(EventTypes.BOOK_ADDED, ({ title, id }) => {
    logInfo('Observer: A new book has been added', { title, id });
});

libraryEventBus.subscribe(EventTypes.BOOK_BORROWED, ({ book, member, dueDate }) => {
    logInfo('Observer: Book borrowed', {
        book: book.title,
        member: member.name,
        dueDate: dueDate.toISOString(),
    });
});

libraryEventBus.subscribe(EventTypes.BOOK_RETURNED, ({ book, member }) => {
    logInfo('Observer: Book returned', { book: book.title, member: member.name });
});

const cleanCode = BookFactory.create({
    id: 'book-1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '9780132350884',
    category: 'Software Engineering',
    copies: 2,
});

const effectiveJS = BookFactory.create({
    id: 'book-2',
    title: 'Effective JavaScript',
    author: 'David Herman',
    isbn: '9780321812186',
    category: 'Programming',
    copies: 1,
});

libraryService.addBook(cleanCode);
libraryService.addBook(effectiveJS);

const memberAlice = new Member({ id: 'member-1', name: 'Alice Chen', email: 'alice@example.com' });
const memberBob = new Member({ id: 'member-2', name: 'Bob Patel', email: 'bob@example.com' });

libraryService.registerMember(memberAlice);
libraryService.registerMember(memberBob);

const borrowResult = libraryService.borrowBook('book-1', 'member-1');
logInfo('Borrow result', borrowResult);

logInfo('Search results for programming books', libraryService.searchBooks((book) => book.category === 'Programming'));

// Borrow using a second member so the example stays valid while the book has multiple copies
const borrowSecondCopy = libraryService.borrowBook('book-1', 'member-2');
logInfo('Borrow second copy result', borrowSecondCopy);

// Switch strategy for an extended loan period
const extendedLibraryService = new LibraryService({
    bookRepository,
    memberRepository,
    loanStrategy: extendedLoan,
    eventBus: libraryEventBus,
});

const borrowResultExtended = extendedLibraryService.borrowBook('book-2', 'member-2');
logInfo('Extended loan borrow result', borrowResultExtended);

libraryService.returnBook('book-1', 'member-1');
