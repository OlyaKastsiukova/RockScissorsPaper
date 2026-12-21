import {getRandomMove} from '../constants/moves.js';

const toHex = (bytes) =>
    Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');

const hmacSha256 = async (key, message) => {
    const encode = (text) => new TextEncoder().encode(text);
    const cryptoKey = await crypto.subtle.importKey(
        'raw',
        encode(key),
        {name: 'HMAC', hash: 'SHA-256'},
        false,
        ['sign'],
    );
    return toHex(await crypto.subtle.sign('HMAC', cryptoKey, encode(message)));
};

export const createComputerMove = async (moves) => {
    const move = getRandomMove(moves);
    const key = toHex(crypto.getRandomValues(new Uint8Array(32)));
    const hmac = await hmacSha256(key, move.name);
    return {move, key, hmac};
};
