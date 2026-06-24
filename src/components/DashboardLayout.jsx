import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const DashboardLayout = ({ children }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <Header />
            <div style={{ display: 'flex', flex: 1 }}>
                <Sidebar />
                <main style={{ flex: 1, padding: '24px' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;