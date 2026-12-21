import {Layout} from 'antd';
import styles from './index.module.scss';

function PageContainer({children}) {
    return (
        <Layout.Content className={styles.container}>
            <div className={styles.inner}>{children}</div>
        </Layout.Content>
    );
}

export default PageContainer;
