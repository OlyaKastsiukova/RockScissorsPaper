import {GoogleGenAI} from '@google/genai';

// Описываем правила текущей игры, чтобы бот отвечал по ним, а не по памяти
const buildSystemPrompt = (moves) => {
    // beats и losesTo уже лежат в store вместе с ходами
    const rules = moves.map((move) => (
        `- ${move.name} beats ${move.beats.join(', ')} and loses to ${move.losesTo.join(', ')}.`
    ));

    return [
        'Answer the player\'s questions about the game briefly and in the language of the question.',
        `The game currently has ${moves.length} moves:`,
        ...rules,
        'Equal moves are a draw.',
        'The computer picks its move uniformly at random with a cryptographic generator before the player picks,',
        'so no strategy wins more often than any other against it.',
        'Fair play: before the player picks, the game shows HMAC-SHA256(key, computer move name).',
        'After the round it reveals the key and the move, so the player can recompute the HMAC and check it.',
        'If a question is not about the game, say that you only help with this game.',
    ].join('\n');
};

// history: [{role: 'user' | 'assistant', content: 'text'}, ...]
// Учебный проект: ключ берётся из .env и попадает в собранный JS.
// Для настоящего приложения запросы нужно отправлять через свой сервер
export const askHelpBot = async (moves, history) => {
    const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
        // По умолчанию SDK повторяет запрос до 5 раз с паузами до минуты,
        // поэтому чат «висел». Ждём не больше 20 секунд и повторяем один раз
        httpOptions: {timeout: 20000, retryOptions: {attempts: 2}},
    });

    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        // У Gemini роль ответа бота называется 'model'
        contents: history.map((message) => ({
            role: message.role === 'user' ? 'user' : 'model',
            parts: [{text: message.content}],
        })),
        config: {systemInstruction: buildSystemPrompt(moves)},
    });

    return response.text;
};
