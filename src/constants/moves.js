import {getRandomIndex} from '../utils/random.js';

export const CLASSIC_MOVES = [
    {id: 'rock', name: 'Rock'},
    {id: 'paper', name: 'Paper'},
    {id: 'scissors', name: 'Scissors'},
];

export const getRandomMove = (moves) => moves[getRandomIndex(moves.length)];

export const getResult = (moves, playerMove, computerMove) => {
    const count = moves.length;
    const playerIndex = moves.findIndex((move) => move.id === playerMove.id);
    const computerIndex = moves.findIndex((move) => move.id === computerMove.id);
    const distance = (computerIndex - playerIndex + count) % count;

    if (distance === 0) return 'draw';
    return distance <= (count - 1) / 2 ? 'lose' : 'win';
};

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
