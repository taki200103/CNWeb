import { useEffect, useState } from 'react';
import { useNavigate, Routes, Route, useLocation } from 'react-router-dom';
import authService from '../../services/auth.service';
import type { User } from '../../types/auth.types';
import DashboardPage from '../Dashboard/Dashboard';
import Profile from '../Profile/Profile';
import './HomePage.css';
import Service from '../Service/Service';
import Invoice from '../Invoice/Invoice';
import ResidentNotification from '../ResidentNotification/ResidentNotification';
import FamilyPage from '../Family/FamilyPage';

// Component Icon nhỏ gọn để code đỡ dài
const Icon = ({ path }: { path: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Hook để biết đang ở trang nào
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const userData = authService.getUser();
          if (userData) {
            setUser(userData);
          } else {
            const profileData = await authService.getProfile();
            setUser(profileData);
          }
        } else {
          navigate('/login');
        }
      } catch (error) {
        console.error('Lỗi khi kiểm tra xác thực:', error);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path || (path === '/dashboard' && location.pathname === '/');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="homepage-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="app-logo-container">
            <div className="app-icon">
              {/* Logo Icon SVG */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            </div>
            <h2 className="app-title">Building App</h2>
          </div>
        </div>

        <nav className="sidebar-menu">
          <p className="menu-label">MENU</p>
          
          <button 
            className={`menu-item ${isActive('/dashboard') ? 'active' : ''}`} 
            onClick={() => navigate('/dashboard')}
          >
            <span className="menu-icon"><Icon path="M3 3v18h18" /><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" /></span>
            <span className="menu-text">Tổng quan</span>
          </button>

          <button 
            className={`menu-item ${isActive('/family') ? 'active' : ''}`} 
            onClick={() => navigate('/family')}
          >
            <span className="menu-icon"><Icon path="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></span>
            <span className="menu-text">Cư dân & Gia đình</span>
          </button>

          <button 
            className={`menu-item ${isActive('/expense') ? 'active' : ''}`} 
            onClick={() => navigate('/expense')}
          >
            <span className="menu-icon"><Icon path="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></span>
            <span className="menu-text">Hóa đơn & Chi phí</span>
          </button>

          <button 
            className={`menu-item ${isActive('/service') ? 'active' : ''}`} 
            onClick={() => navigate('/service')}
          >
            <span className="menu-icon"><Icon path="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></span>
            <span className="menu-text">Dịch vụ tiện ích</span>
          </button>

          <button 
            className={`menu-item ${isActive('/notification') ? 'active' : ''}`} 
            onClick={() => navigate('/notification')}
          >
            <span className="menu-icon"><Icon path="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></span>
            <span className="menu-text">Thông báo</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar-section" onClick={() => navigate('/profile')}>
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="user-info">
              <p className="user-name">{user?.name || user?.email || 'Cư dân'}</p>
              <span className="user-role">Cư dân</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Đăng xuất">
            <Icon path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header mobile could go here */}
        <div className="content-scroll-area">
          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/family" element={<FamilyPage />} />
            <Route path="/expense" element={<Invoice />} />
            <Route path="/service" element={<Service />} />
            <Route path="/notification" element={<ResidentNotification />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/" element={<DashboardPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default HomePage;