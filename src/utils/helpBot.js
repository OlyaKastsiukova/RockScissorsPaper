import {GoogleGenAI} from '@google/genai';

const buildSystemPrompt = (moves) => {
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

export const askHelpBot = async (moves, history) => {
    const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
        httpOptions: {timeout: 20000, retryOptions: {attempts: 2}},
    });

    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: history.map((message) => ({
            role: message.role === 'user' ? 'user' : 'model',
            parts: [{text: message.content}],
        })),
        config: {systemInstruction: buildSystemPrompt(moves)},
    });

    return response.text;
};
