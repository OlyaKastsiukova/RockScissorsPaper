import {useState} from 'react';
import {Alert, Button, Drawer, Flex, Input, Typography} from 'antd';
import {useSelector} from 'react-redux';
import {askHelpBot} from '../../utils/helpBot.js';
import styles from './index.module.scss';

const EXAMPLES = [
    'What move wins against Rock?',
    'Does Paper beat Rock?',
    'What is the best possible strategy?',
];

const getErrorText = (error) => {
    if (error.status === 503) return 'The AI is busy right now. Try again in a minute.';
    if (error.status === 429) return 'Too many questions. Try again in a minute.';
    return 'Could not get an answer. Try again later.';
};

function HelpChat({onClose}) {
    const moves = useSelector((state) => state.moves.list);
    const [history, setHistory] = useState([]);
    const [question, setQuestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAsk = async (text) => {
        if (!text.trim() || isLoading) return;
        const newHistory = [...history, {role: 'user', content: text.trim()}];
        setHistory(newHistory);
        setQuestion('');
        setError('');
        setIsLoading(true);
        try {
            const answer = await askHelpBot(moves, newHistory);
            setHistory([...newHistory, {role: 'assistant', content: answer}]);
        } catch (requestError) {
            console.error(requestError);
            setError(getErrorText(requestError));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Drawer title="Ask for help" open onClose={onClose} size="large">
            <Flex vertical gap="middle" className={styles.chat}>
                <Flex vertical gap="small" className={styles.messages}>
                    {history.length === 0 && (
                        <Flex wrap gap="small">
                            {EXAMPLES.map((example) => (
                                <Button key={example} size="small" onClick={() => handleAsk(example)}>
                                    {example}
                                </Button>
                            ))}
                        </Flex>
                    )}
                    {history.map((message, index) => (
                        <div
                            key={index}
                            className={`${styles.message} ${message.role === 'user' ? styles.user : styles.bot}`}
                        >
                            {message.content}
                        </div>
                    ))}
                    {isLoading && <Typography.Text type="secondary">Thinking…</Typography.Text>}
                </Flex>
                {error && <Alert type="error" showIcon title={error}/>}
                <Input.Search
                    placeholder="Ask a question about the game"
                    enterButton="Ask"
                    value={question}
                    loading={isLoading}
                    onChange={(event) => setQuestion(event.target.value)}
                    onSearch={handleAsk}
                />
            </Flex>
        </Drawer>
    );
}

export default HelpChat;
