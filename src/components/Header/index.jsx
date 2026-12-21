import {Button, Flex, Layout, Typography} from 'antd';
import {QuestionCircleOutlined, SettingOutlined} from '@ant-design/icons';
import styles from './index.module.scss';

function Header({onSettingsClick, onHelpClick}) {
    return (
        <Layout.Header className={styles.header}>
            <div className={styles.inner}>
                <Typography.Title level={4} className={styles.logo}>
                    Rock Scissors Paper
                </Typography.Title>
                <Flex gap="small">
                    <Button icon={<SettingOutlined/>} onClick={onSettingsClick}>
                        Settings
                    </Button>
                    <Button
                        type="primary"
                        icon={<QuestionCircleOutlined/>}
                        onClick={onHelpClick}
                    >
                        Ask for help
                    </Button>
                </Flex>
            </div>
        </Layout.Header>
    );
}

export default Header;
