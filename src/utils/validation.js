export const ensureString = (value, name) => {
    if (typeof value !== 'string' || value.trim().length === 0) {
        throw new TypeError(`${name} must be a non-empty string.`);
    }
};

export const ensurePositiveInteger = (value, name) => {
    if (!Number.isInteger(value) || value <= 0) {
        throw new TypeError(`${name} must be a positive integer.`);
    }
};

export const ensureObject = (value, name) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new TypeError(`${name} must be a plain object.`);
    }
};
