export const logInfo = (message, context = {}) => {
    console.log(`[INFO] ${message}`, context);
};

export const logWarn = (message, context = {}) => {
    console.warn(`[WARN] ${message}`, context);
};

export const logError = (message, context = {}) => {
    console.error(`[ERROR] ${message}`, context);
};

export const formatEntity = (entity) => {
    return JSON.stringify(entity, null, 2);
};
