import { useState } from 'react';
import './Dashboard.css';

interface StatCard {
  number: number | string; // Changed to allow formatted strings
  label: string;
  dateRange: string;
  iconPath: string; // Added Icon
  color: string;    // Added Accent Color
  trend?: string;   // Added Trend (optional)
}

const DashboardPage = () => {
  const [stats] = useState<StatCard[]>([
    { 
      number: 5, 
      label: 'Thành viên', 
      dateRange: 'Cập nhật hôm nay', 
      iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M16 3.13a4 4 0 0 1 0 7.75 M23 21v-2a4 4 0 0 0-3-3.87',
      color: 'bg-blue',
      trend: '+1 mới'
    },
    { 
      number: 12, 
      label: 'Thông báo mới', 
      dateRange: 'Tháng 6, 2023', 
      iconPath: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
      color: 'bg-orange',
      trend: '+3'
    },
    { 
      number: '1.200.000', 
      label: 'Phí cần đóng (VNĐ)', 
      dateRange: 'Hạn: 30/06/2023', 
      iconPath: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      color: 'bg-green',
      trend: 'Chưa đóng'
    },
  ]);

  const [bottomStats] = useState<StatCard[]>([
    { number: 'Điện', label: 'Chỉ số điện', dateRange: 'Tháng này', iconPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', color: 'bg-yellow', trend: '120 kWh' },
    { number: 'Nước', label: 'Chỉ số nước', dateRange: 'Tháng này', iconPath: 'M12 2.69l5.74 5.88a6 6 0 0 1-8.48 8.48A6 6 0 0 1 5.5 3.2L12 2.69z', color: 'bg-cyan', trend: '15 m3' },
    { number: 'Xe', label: 'Gửi xe', dateRange: 'Trạng thái', iconPath: 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2', color: 'bg-purple', trend: '2 xe' },
  ]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Tổng quan</h1>
        <p className="date-display">Chào mừng trở lại, hôm nay là {new Date().toLocaleDateString('vi-VN')}</p>
      </div>

      <div className="dashboard-content">
        {/* Top Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-header">
                <div className={`stat-icon ${stat.color}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stat.iconPath} />
                  </svg>
                </div>
                {stat.trend && <span className="stat-trend">{stat.trend}</span>}
              </div>
              <div className="stat-body">
                <h2 className="stat-number">{stat.number}</h2>
                <p className="stat-label">{stat.label}</p>
              </div>
              <div className="stat-footer">
                <p className="stat-date">{stat.dateRange}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="charts-grid">
          <div className="chart-card main-chart">
            <div className="chart-header">
              <h3 className="chart-title">Biểu đồ chi phí 6 tháng</h3>
              <select className="chart-filter">
                <option>Năm nay</option>
                <option>Năm ngoái</option>
              </select>
            </div>
            <div className="chart-container">
              <div className="chart-placeholder">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>
                <p>Biểu đồ cột (Bar Chart) sẽ hiển thị ở đây</p>
              </div>
            </div>
          </div>

          <div className="chart-card side-chart">
            <div className="chart-header">
              <h3 className="chart-title">Phân bố dịch vụ</h3>
            </div>
            <div className="chart-container">
              <div className="chart-placeholder">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16.2 7.8l-2 6.3-6.4 2.1 2-6.3z"></path></svg>
                <p>Biểu đồ tròn (Pie Chart)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Grid - Utility */}
        <h3 className="section-title">Tiện ích sinh hoạt</h3>
        <div className="stats-grid-bottom">
          {bottomStats.map((stat, index) => (
            <div key={index} className="stat-card small-card">
               <div className={`stat-icon small ${stat.color}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stat.iconPath} />
                  </svg>
                </div>
                <div className="stat-info">
                  <p className="stat-label">{stat.label}</p>
                  <h4 className="stat-number small">{stat.trend}</h4>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;