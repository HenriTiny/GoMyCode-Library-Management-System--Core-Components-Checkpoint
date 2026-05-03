export class IReadRepository {
    constructor() {
        if (new.target === IReadRepository) {
            throw new Error('IReadRepository is an abstract interface and cannot be instantiated.');
        }
    }

    list() {
        throw new Error('IReadRepository.list must be implemented.');
    }

    findById() {
        throw new Error('IReadRepository.findById must be implemented.');
    }
}

export class IWriteRepository {
    constructor() {
        if (new.target === IWriteRepository) {
            throw new Error('IWriteRepository is an abstract interface and cannot be instantiated.');
        }
    }

    add() {
        throw new Error('IWriteRepository.add must be implemented.');
    }

    remove() {
        throw new Error('IWriteRepository.remove must be implemented.');
    }
}

export class ILibraryService {
    constructor() {
        if (new.target === ILibraryService) {
            throw new Error('ILibraryService is an abstract interface and cannot be instantiated.');
        }
    }

    addBook() {
        throw new Error('ILibraryService.addBook must be implemented.');
    }

    borrowBook() {
        throw new Error('ILibraryService.borrowBook must be implemented.');
    }

    returnBook() {
        throw new Error('ILibraryService.returnBook must be implemented.');
    }
}
