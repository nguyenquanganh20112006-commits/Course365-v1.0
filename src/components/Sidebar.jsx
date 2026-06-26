const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="header-logo-icon">📘</div>
                <span>Course365</span>
            </div>
            <ul>
                <li>
                    <span>⊞</span>
                    <span>Dashboard</span>
                </li>
                <li className="active">
                    <span>📋</span>
                    <span>Courses</span>
                </li>
                <li>
                    <span>⚙️</span>
                    <span>Settings</span>
                </li>
            </ul>
            <div className="sidebar-logout">
                <span>↪</span>
                <span>Logout</span>
            </div>
        </aside>
    );
};

export default Sidebar;