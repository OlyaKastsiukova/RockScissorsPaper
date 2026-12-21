import {LockOutlined} from '@ant-design/icons';
import ElementCard from '../ElementCard';
import styles from './index.module.scss';

const PLACEHOLDERS = {
    pick: {
        className: styles.cardPick,
        icon: <span className={styles.icon}>?</span>,
        label: 'your pick',
    },
    sealed: {
        className: styles.cardSealed,
        icon: <LockOutlined className={styles.icon}/>,
        label: 'sealed',
    },
};

function PlayerSlot({name, move, placeholder = 'pick'}) {
    const empty = PLACEHOLDERS[placeholder];

    return (
        <figure className={styles.player}>
            {move ? (
                <ElementCard move={move} size="large"/>
            ) : (
                <div className={`${styles.card} ${empty.className}`}>
                    {empty.icon}
                    <span className={styles.label}>{empty.label}</span>
                </div>
            )}
            <figcaption className={styles.name}>{name}</figcaption>
        </figure>
    );
}

export default PlayerSlot;
