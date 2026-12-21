import {useState} from 'react';
import {Layout} from 'antd';
import Header from './components/Header';
import PageContainer from './components/PageContainer';
import Game from './components/Game';
import SettingsModal from './components/SettingsModal';
import HelpChat from './components/HelpChat';
import styles from './App.module.scss';

function App() {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isHelpOpen, setIsHelpOpen] = useState(false);

    const handleSettingsClick = () => {
        setIsSettingsOpen(true);
    };

    const handleHelpClick = () => {
        setIsHelpOpen(true);
    };

    return (
        <Layout className={styles.app}>
            <Header
                onSettingsClick={handleSettingsClick}
                onHelpClick={handleHelpClick}
            />
            <PageContainer>
                <Game/>
            </PageContainer>
            {isSettingsOpen && (
                <SettingsModal onClose={() => setIsSettingsOpen(false)}/>
            )}
            {isHelpOpen && (
                <HelpChat onClose={() => setIsHelpOpen(false)}/>
            )}
        </Layout>
    );
}

export default App;
