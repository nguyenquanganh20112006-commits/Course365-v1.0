import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const DashboardLayout = ({ children }) => {
    return (
        <div className="dashboard-layout">
            <div className="dashboard-body">
                <Sidebar />
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <Header />
                    <main className="dashboard-main">{children}</main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;