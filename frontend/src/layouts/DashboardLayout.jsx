import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  ListChecks,
  ClipboardCheck,
  AlertCircle,
  Calendar,
  FileText,
  HelpCircle,
  History,
  TrendingUp,
  MessageSquare,
  UserCog,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Time-based greeting per Section 5.1
  const getGreeting = () => {
    const hour = new Date().getHours();
    const firstName = user?.fullName ? user.fullName.split(' ')[0] : 'Student';
    if (hour >= 5 && hour < 12) return `Good Morning, ${firstName}`;
    if (hour >= 12 && hour < 17) return `Good Afternoon, ${firstName}`;
    if (hour >= 17 && hour < 22) return `Good Evening, ${firstName}`;
    return `Welcome, ${firstName}`;
  };

  const navItems = [
    { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
    { label: 'My Academic Profile', to: '/dashboard/profile', icon: GraduationCap },
    { label: 'My Courses', to: '/dashboard/courses', icon: BookOpen },
    { label: 'Syllabus & Topics', to: '/dashboard/syllabus', icon: ListChecks },
    { label: 'Initial Assessment', to: '/dashboard/assessment', icon: ClipboardCheck },
    { label: 'Weak Topics', to: '/dashboard/weak-topics', icon: AlertCircle },
    { label: 'Personalized Study Plan', to: '/dashboard/study-plan', icon: Calendar },
    { label: 'AI Study Notes', to: '/dashboard/notes', icon: FileText },
    { label: 'Adaptive Quiz', to: '/dashboard/quiz', icon: HelpCircle },
    { label: 'Quiz History', to: '/dashboard/quiz-history', icon: History },
    { label: 'Learning Progress', to: '/dashboard/progress', icon: TrendingUp },
    { label: 'AI Study Assistant', to: '/dashboard/assistant', icon: MessageSquare },
    { label: 'Profile & Settings', to: '/dashboard/settings', icon: UserCog },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      {/* Collapsible Left Sidebar */}
      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
      >
        <div className="sidebar-header">
          <Link to="/dashboard" className="sidebar-brand">
            <img src="/logo.png" alt="Learnova AI" className="sidebar-logo" />
            {!collapsed && (
              <span className="sidebar-brand-name">
                Learnova <span style={{ color: 'var(--accent-cyan)' }}>AI</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ padding: '6px', color: 'var(--text-muted)' }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={19} style={{ flexShrink: 0 }} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={handleLogout}
            className="sidebar-link"
            style={{ color: '#ef4444' }}
            title={collapsed ? 'Sign Out' : undefined}
          >
            <LogOut size={19} style={{ flexShrink: 0 }} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`dashboard-main ${collapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Top Navigation Bar */}
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ display: 'none', color: 'var(--text-primary)' }}
            >
              <Menu size={22} />
            </button>
            <span className="dash-greeting">{getGreeting()}</span>
          </div>

          <div className="dash-topbar-right">
            {/* Real User Profile Picture or Initial Avatar */}
            <button
              onClick={() => navigate('/dashboard/settings')}
              className="user-profile-btn"
              title="Profile & Settings"
            >
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.fullName}
                  className="user-avatar-img"
                />
              ) : (
                <div className="user-avatar-initial">
                  {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'S'}
                </div>
              )}
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {user?.fullName || 'Student'}
              </span>
            </button>
          </div>
        </header>

        {/* Routed Page Content */}
        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
