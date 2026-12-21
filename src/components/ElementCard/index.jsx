import {useSelector} from 'react-redux';
import styles from './index.module.scss';

function ElementCard({move, size = 'medium', onClick}) {
    const moves = useSelector((state) => state.moves.list);
    const number = moves.findIndex((item) => item.id === move.id) + 1;
    const symbol = move.name.charAt(0).toUpperCase() + move.name.charAt(1).toLowerCase();

    const className = [
        styles.card,
        styles[size],
        onClick ? styles.clickable : '',
    ].join(' ');

    const content = (
        <>
            <span className={styles.number}>{number}</span>
            <span className={styles.symbol}>{symbol}</span>
            <span className={styles.name}>{move.name}</span>
        </>
    );

    if (onClick) {
        return (
            <button type="button" className={className} onClick={onClick}>
                {content}
            </button>
        );
    }

    return <div className={className}>{content}</div>;
}

export default ElementCard;
