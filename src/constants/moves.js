import {getRandomIndex} from '../utils/random.js';

export const CLASSIC_MOVES = [
    {id: 'rock', name: 'Rock'},
    {id: 'paper', name: 'Paper'},
    {id: 'scissors', name: 'Scissors'},
];

export const getRandomMove = (moves) => moves[getRandomIndex(moves.length)];

// Правила по кругу. Ход проигрывает половине ходов, которые идут после него,
// и выигрывает у половины ходов перед ним (порядок в массиве замкнут в круг).
export const getResult = (moves, playerMove, computerMove) => {
    const count = moves.length;
    const playerIndex = moves.findIndex((move) => move.id === playerMove.id);
    const computerIndex = moves.findIndex((move) => move.id === computerMove.id);
    const distance = (computerIndex - playerIndex + count) % count;

    if (distance === 0) return 'draw';
    return distance <= (count - 1) / 2 ? 'lose' : 'win';
};

// Добавляет каждому ходу имена тех, кого он бьёт (beats) и кому проигрывает (losesTo).
// Остальные ходы идут по кругу, начиная со следующего за этим ходом.
// Первую половину из них ход проигрывает, вторую бьёт
export const withRelations = (moves) => {
    const half = (moves.length - 1) / 2;
    return moves.map((move, index) => {
        const others = [...moves.slice(index + 1), ...moves.slice(0, index)];
        const names = others.map((item) => item.name);
        return {
            ...move,
            losesTo: names.slice(0, half),
            beats: names.slice(half),
        };
    });
};

// Ошибки черновика настроек. Пустой массив значит, что всё в порядке
export const getMovesErrors = (moves) => {
    const errors = [];
    const names = moves.map((move) => move.name.trim().toLowerCase());

    if (moves.length < 3) {
        errors.push('Add at least 3 moves.');
    } else if (moves.length % 2 === 0) {
        errors.push('The number of moves must be odd.');
    }
    if (names.includes('')) {
        errors.push('Every move needs a name.');
    }
    if (new Set(names).size !== names.length) {
        errors.push('Move names must be unique.');
    }
    return errors;
};
