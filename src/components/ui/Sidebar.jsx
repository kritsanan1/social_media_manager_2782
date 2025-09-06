import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [systemStatus, setSystemStatus] = useState('healthy');
  const [notifications, setNotifications] = useState(3);
  const location = useLocation();

  const navigationItems = [
    { 
      label: 'Dashboard', 
      path: '/', 
      icon: 'LayoutDashboard',
      tooltip: 'System overview and activity'
    },
    {
      label: 'Content',
      icon: 'FileText',
      children: [
        { 
          label: 'Composer', 
          path: '/multi-platform-content-composer', 
          icon: 'PenTool',
          tooltip: 'Create and schedule posts'
        },
        { 
          label: 'Approval Queue', 
          path: '/content-approval-workflow-queue', 
          icon: 'CheckCircle',
          tooltip: 'Review pending content',
          badge: 5
        }
      ]
    },
    { 
      label: 'Analytics', 
      path: '/post-history-performance-analytics', 
      icon: 'BarChart3',
      tooltip: 'Performance metrics and insights'
    },
    { 
      label: 'Media Library', 
      path: '/media-asset-library-management', 
      icon: 'Image',
      tooltip: 'Manage media assets'
    },
    { 
      label: 'Settings', 
      path: '/api-integration-account-management', 
      icon: 'Settings',
      tooltip: 'API and account configuration'
    }
  ];

  const isActiveRoute = (path) => {
    if (path === '/') {
      return location?.pathname === '/';
    }
    return location?.pathname?.startsWith(path);
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsOpen(false);
  };

  const getStatusColor = () => {
    switch (systemStatus) {
      case 'healthy': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  useEffect(() => {
    // Simulate system status updates
    const interval = setInterval(() => {
      const statuses = ['healthy', 'warning', 'error'];
      setSystemStatus(statuses?.[Math.floor(Math.random() * statuses?.length)]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const renderNavigationItem = (item, isChild = false) => {
    const hasChildren = item?.children && item?.children?.length > 0;
    const isActive = item?.path ? isActiveRoute(item?.path) : false;
    const hasActiveChild = hasChildren && item?.children?.some(child => isActiveRoute(child?.path));

    if (hasChildren) {
      return (
        <div key={item?.label} className="space-y-1">
          <div className={`flex items-center px-3 py-2 text-sm font-medium text-muted-foreground ${!isCollapsed ? 'mb-1' : ''}`}>
            <Icon name={item?.icon} size={16} className="mr-3" />
            {!isCollapsed && <span>{item?.label}</span>}
          </div>
          {!isCollapsed && (
            <div className="ml-6 space-y-1">
              {item?.children?.map(child => renderNavigationItem(child, true))}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        key={item?.path}
        onClick={() => handleNavigation(item?.path)}
        title={isCollapsed ? item?.tooltip : ''}
        className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-micro hover-lift group ${
          isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
        } ${isChild ? 'ml-0' : ''}`}
      >
        <Icon name={item?.icon} size={16} className={isCollapsed ? 'mx-auto' : 'mr-3'} />
        {!isCollapsed && (
          <>
            <span className="flex-1 text-left">{item?.label}</span>
            {item?.badge && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-accent text-accent-foreground rounded-full">
                {item?.badge}
              </span>
            )}
          </>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-100 lg:flex-col bg-card border-r border-border transition-state ${
        isCollapsed ? 'lg:w-16' : 'lg:w-60'
      }`}>
        {/* Logo and System Status */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed ? (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                <Icon name="Zap" size={20} color="white" />
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">SocialFlow</span>
                <div className="flex items-center mt-1">
                  <div className={`w-2 h-2 rounded-full mr-2 ${getStatusColor()}`}></div>
                  <span className="text-xs text-muted-foreground capitalize">{systemStatus}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={20} color="white" />
              </div>
              <div className={`w-2 h-2 rounded-full mt-2 ${getStatusColor()}`}></div>
            </div>
          )}
          
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="h-8 w-8"
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navigationItems?.map(item => renderNavigationItem(item))}
        </nav>

        {/* User Profile and Notifications */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="space-y-3">
              {/* Notifications */}
              <button className="w-full flex items-center px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro">
                <Icon name="Bell" size={16} className="mr-3" />
                <span className="flex-1 text-left">Notifications</span>
                {notifications > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-accent text-accent-foreground rounded-full">
                    {notifications}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <div className="flex items-center px-3 py-2 rounded-md hover:bg-muted transition-micro cursor-pointer">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center mr-3">
                  <Icon name="User" size={16} color="white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">Marketing Admin</div>
                  <div className="text-xs text-muted-foreground">Administrator</div>
                </div>
                <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <button className="w-full flex justify-center p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro relative">
                <Icon name="Bell" size={16} />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
                )}
              </button>
              <div className="flex justify-center p-2">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Collapse Toggle for Collapsed State */}
        {isCollapsed && (
          <div className="p-2 border-t border-border">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="w-full h-8"
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        )}
      </aside>
      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border">
        <div className="flex items-center justify-around py-2">
          {navigationItems?.slice(0, 4)?.map((item) => {
            const path = item?.path || (item?.children && item?.children?.[0]?.path);
            const icon = item?.icon;
            const isActive = path ? isActiveRoute(path) : false;
            
            return (
              <button
                key={item?.label}
                onClick={() => path && handleNavigation(path)}
                className={`flex flex-col items-center px-3 py-2 transition-micro ${
                  isActive
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={icon} size={20} />
                <span className="text-xs mt-1">{item?.label}</span>
              </button>
            );
          })}
          
          {/* More Menu for Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-center px-3 py-2 text-muted-foreground hover:text-foreground transition-micro"
          >
            <Icon name="MoreHorizontal" size={20} />
            <span className="text-xs mt-1">More</span>
          </button>
        </div>

        {/* Mobile More Menu Overlay */}
        {isOpen && (
          <div className="absolute bottom-full left-0 right-0 bg-card border-t border-border elevation-3">
            <div className="p-4 space-y-2">
              {navigationItems?.slice(4)?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-micro ${
                    isActiveRoute(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} className="mr-3" />
                  {item?.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Sidebar;