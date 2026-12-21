import {Button, Input, Typography} from 'antd';
import {DeleteOutlined, HolderOutlined} from '@ant-design/icons';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import styles from './index.module.scss';

// Список имён через запятую, пустое имя показываем как «?»
const formatNames = (names) => names.map((name) => name.trim() || '?').join(', ') || '—';

function MoveRow({move, onRename, onDelete}) {
    const {
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({id: move.id});

    // dnd-kit двигает строку через transform, поэтому здесь нужен style
    const dragStyle = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={dragStyle}
            className={`${styles.row} ${isDragging ? styles.dragging : ''}`}
        >
            <button
                type="button"
                ref={setActivatorNodeRef}
                className={styles.handle}
                {...listeners}
            >
                <HolderOutlined/>
            </button>
            <div className={styles.body}>
                <Input
                    size="large"
                    value={move.name}
                    status={move.name.trim() ? '' : 'error'}
                    className={styles.input}
                    onChange={(event) => onRename(move.id, event.target.value)}
                />
                <Typography.Text type="secondary" className={styles.hint}>
                    beats {formatNames(move.beats)} · loses to {formatNames(move.losesTo)}
                </Typography.Text>
            </div>
            <Button
                shape="round"
                size="large"
                danger
                icon={<DeleteOutlined/>}
                className={styles.iconButton}
                onClick={() => onDelete(move.id)}
            />
        </div>
    );
}

export default MoveRow;
