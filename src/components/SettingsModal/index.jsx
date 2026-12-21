import {useState} from 'react';
import {Alert, Button, Flex, Modal} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {PlusOutlined} from '@ant-design/icons';
import {DndContext, closestCenter} from '@dnd-kit/core';
import {
    SortableContext,
    arrayMove,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import MoveRow from '../MoveRow';
import {
    CLASSIC_MOVES,
    withRelations,
    getMovesErrors,
} from '../../constants/moves.js';
import {getNiceName} from '../../constants/moveNames.js';
import {setMoves} from '../../store/movesSlice.js';
import styles from './index.module.scss';

function SettingsModal({onClose}) {
    const dispatch = useDispatch();
    const storeMoves = useSelector((state) => state.moves.list);

    // Черновик: все правки меняют только его, в store он попадает по Save and deal
    const [draft, setDraftMoves] = useState(storeMoves);

    // Любая правка черновика сразу пересчитывает beats и losesTo
    const setDraft = (moves) => {
        setDraftMoves(withRelations(moves));
    };
    const errors = getMovesErrors(draft);

    const handleDragEnd = ({active, over}) => {
        if (!over || active.id === over.id) return;
        const oldIndex = draft.findIndex((move) => move.id === active.id);
        const newIndex = draft.findIndex((move) => move.id === over.id);
        setDraft(arrayMove(draft, oldIndex, newIndex));
    };

    const handleAdd = () => {
        const newMove = {
            id: crypto.randomUUID(),
            name: getNiceName(draft.map((move) => move.name)),
        };
        setDraft([...draft, newMove]);
    };

    const handleRename = (id, name) => {
        setDraft(draft.map((move) => (move.id === id ? {...move, name} : move)));
    };

    const handleDelete = (id) => {
        setDraft(draft.filter((move) => move.id !== id));
    };

    const handleReset = () => {
        setDraft(CLASSIC_MOVES);
    };

    const handleSave = () => {
        dispatch(setMoves(draft.map((move) => ({...move, name: move.name.trim()}))));
        onClose();
    };

    return (
        <Modal
            title={<span className={styles.title}>Moves</span>}
            open
            onCancel={onClose}
            width={720}
            footer={
                <Flex justify="end" gap="middle">
                    <Button size="large" shape="round" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        size="large"
                        shape="round"
                        type="primary"
                        className={styles.saveButton}
                        disabled={errors.length > 0}
                        onClick={handleSave}
                    >
                        Save and deal
                    </Button>
                </Flex>
            }
        >
            <Flex vertical gap="middle" className={styles.content}>
                <Alert
                    type={errors.length > 0 ? 'error' : 'success'}
                    title={`${draft.length} moves`}
                    description={errors.join(' ')}
                    className={styles.counter}
                />

                <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={draft.map((move) => move.id)} strategy={verticalListSortingStrategy}>
                        <Flex vertical gap="middle">
                            {draft.map((move) => (
                                <MoveRow
                                    key={move.id}
                                    move={move}
                                    onRename={handleRename}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </Flex>
                    </SortableContext>
                </DndContext>

                <Flex align="center" gap="large">
                    <Button size="large" shape="round" icon={<PlusOutlined/>} onClick={handleAdd}>
                        Add move
                    </Button>
                    <Button size="large" type="text" onClick={handleReset}>
                        Reset to Rock · Paper · Scissors
                    </Button>
                </Flex>
            </Flex>
        </Modal>
    );
}

export default SettingsModal;
