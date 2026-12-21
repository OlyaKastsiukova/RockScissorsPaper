import {Button, Typography} from 'antd';
import {ReloadOutlined} from '@ant-design/icons';
import styles from './index.module.scss';

const RESULT_TEXT = {
    win: 'You win!',
    lose: 'You lose',
    draw: 'Draw',
};

function RoundResult({result, onPlayAgain}) {
    return (
        <div className={styles.result}>
            <Typography.Title level={2} className={`${styles.title} ${styles[result]}`}>
                {RESULT_TEXT[result]}
            </Typography.Title>
            <Button
                type="primary"
                size="large"
                icon={<ReloadOutlined/>}
                onClick={onPlayAgain}
            >
                Play again
            </Button>
        </div>
    );
}

export default RoundResult;
