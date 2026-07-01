const sum = require('../services/sum');

describe('Sum Function', () => {
    test('1 + 2 should equal 3', () => {
        expect(sum(1, 2)).toBe(3);
    });

    test('5 + 5 should equal 10', () => {
        expect(sum(5, 5)).toBe(10);
    });
});