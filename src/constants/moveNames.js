export const NICE_NAMES = [
    'Fire', 'Water', 'Air', 'Earth', 'Lightning', 'Ice', 'Storm', 'Shadow',
    'Light', 'Sponge', 'Gun', 'Wolf', 'Dragon', 'Snake', 'Tiger', 'Eagle',
    'Spock', 'Lizard', 'Borg', 'Osiris', 'Zeus', 'Thor', 'Odin', 'Loki',
    'Athena', 'Apollo', 'Anubis', 'Ra', 'Phoenix', 'Hydra', 'Kraken', 'Titan',
    'Comet', 'Meteor', 'Nebula', 'Galaxy', 'Moon', 'Sun', 'Star', 'Volcano',
    'Tornado', 'Tsunami', 'Avalanche', 'Glacier', 'Cactus', 'Mushroom', 'Oak', 'Rose',
    'Diamond', 'Crystal', 'Iron', 'Gold', 'Silver', 'Ninja', 'Samurai', 'Pirate',
    'Wizard', 'Knight', 'Robot', 'Alien', 'Ghost', 'Vampire', 'Unicorn', 'Golem',
];

// Возвращает первое имя из списка, которого ещё нет среди ходов.
// Если заняты все имена, возвращает первое имя списка
export const getNiceName = (usedNames) => {
    const used = usedNames.map((name) => name.trim().toLowerCase());
    return NICE_NAMES.find((name) => !used.includes(name.toLowerCase())) ?? NICE_NAMES[0];
};
