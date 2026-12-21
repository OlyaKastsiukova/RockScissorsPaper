import {useCallback, useEffect, useState} from 'react';
import {Typography} from 'antd';
import {useSelector} from 'react-redux';
import ElementCard from '../ElementCard';
import PlayerSlot from '../PlayerSlot';
import RoundResult from '../RoundResult';
import FairnessPanel from '../FairnessPanel';
import {getResult} from '../../constants/moves.js';
import {createComputerMove} from '../../utils/fairPlay.js';
import styles from './index.module.scss';

function Game() {
    const moves = useSelector((state) => state.moves.list);
    const [computerMove, setComputerMove] = useState(null);
    const [playerMove, setPlayerMove] = useState(null);

    // Компьютер заранее выбирает ход, выбор игрока сбрасывается
    const startNewRound = useCallback(() => {
        createComputerMove(moves).then((newComputerMove) => {
            setComputerMove(newComputerMove);
            setPlayerMove(null);
        });
    }, [moves]);

    // Первый раунд и новый раунд после смены набора ходов
    useEffect(() => {
        startNewRound();
    }, [startNewRound]);

    const isRoundFinished = Boolean(playerMove && computerMove);
    const result = isRoundFinished && getResult(moves, playerMove, computerMove.move);

    const handleChoose = (move) => {
        setPlayerMove(move);
    };

    return (
        <section className={styles.game}>
            <div className={styles.arena}>
                <PlayerSlot name="You" move={playerMove} placeholder="pick"/>
                <span className={styles.vs}>vs</span>
                <PlayerSlot
                    name="Computer"
                    move={isRoundFinished ? computerMove.move : null}
                    placeholder="sealed"
                />
            </div>
            {isRoundFinished ? (
                <RoundResult result={result} onPlayAgain={startNewRound}/>
            ) : (
                <div className={styles.picker}>
                    <Typography.Title level={2} className={styles.title}>
                        Choose your move
                    </Typography.Title>
                    <div className={styles.moves}>
                        {moves.map((move) => (
                            <ElementCard
                                key={move.id}
                                move={move}
                                onClick={computerMove ? () => handleChoose(move) : undefined}
                            />
                        ))}
                    </div>
                </div>
            )}
            {computerMove && (
                <FairnessPanel
                    hmac={computerMove.hmac}
                    secretKey={isRoundFinished ? computerMove.key : null}
                    move={isRoundFinished ? computerMove.move.name : null}
                />
            )}
        </section>
    );
}

export default Game;
