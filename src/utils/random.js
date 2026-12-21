// Случайный индекс от 0 до length - 1 через криптостойкий генератор
export const getRandomIndex = (length) => {
    const randomNumbers = new Uint32Array(1);
    crypto.getRandomValues(randomNumbers);
    return randomNumbers[0] % length;
};
