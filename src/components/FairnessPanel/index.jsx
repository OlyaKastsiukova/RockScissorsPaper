import {Card, Typography} from 'antd';
import styles from './index.module.scss';

const {Text, Paragraph} = Typography;

function InfoRow({label, value}) {
    return (
        <div className={styles.row}>
            <Text type="secondary">{label}</Text>
            <Text code copyable className={styles.value}>
                {value}
            </Text>
        </div>
    );
}

function FairnessPanel({hmac, secretKey, move}) {
    return (
        <Card className={styles.panel} title="Fair play check">
            <InfoRow label="HMAC-SHA256 of computer's move" value={hmac}/>
            {secretKey ? (
                <>
                    <InfoRow label="Secret key" value={secretKey}/>
                    <InfoRow label="Computer's move" value={move}/>
                </>
            ) : (
                <Paragraph type="secondary" className={styles.hint}>
                    The computer has already chosen its move. The key will be revealed
                    after your pick so you can verify it.
                </Paragraph>
            )}
        </Card>
    );
}

export default FairnessPanel;
