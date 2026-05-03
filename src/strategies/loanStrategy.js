export class LoanStrategy {
    calculateDueDate() {
        throw new Error('LoanStrategy.calculateDueDate must be implemented by a concrete strategy.');
    }
}

export class StandardLoanStrategy extends LoanStrategy {
    calculateDueDate(borrowedDate = new Date()) {
        const due = new Date(borrowedDate);
        due.setDate(due.getDate() + 14);
        return due;
    }
}

export class ExtendedLoanStrategy extends LoanStrategy {
    calculateDueDate(borrowedDate = new Date()) {
        const due = new Date(borrowedDate);
        due.setDate(due.getDate() + 28);
        return due;
    }
}
