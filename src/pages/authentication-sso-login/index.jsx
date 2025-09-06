import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Checkbox } from '../../components/ui/Checkbox';
import SecurityBadges from './components/SecurityBadges';
import AuthenticationProgress from './components/AuthenticationProgress';
import SystemStatusIndicator from './components/SystemStatusIndicator';
import SessionManagement from './components/SessionManagement';
import PasswordRequirements from './components/PasswordRequirements';
import EmergencyAccess from './components/EmergencyAccess';

const AuthenticationSSOLogin = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [authMethod, setAuthMethod] = useState('sso');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    totpCode: '',
    rememberDevice: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState(null);
  const [showPasswordRequirements, setShowPasswordRequirements] = useState(false);
  const [showSessionManagement, setShowSessionManagement] = useState(false);
  const [showEmergencyAccess, setShowEmergencyAccess] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(null);

  const stepLabels = ['Authentication', '2FA Verification', 'Access Granted'];

  // Mock system status
  const [systemStatus, setSystemStatus] = useState({
    adStatus: 'healthy',
    authServiceStatus: 'healthy',
    lastUpdated: new Date()?.toLocaleTimeString()
  });

  // Mock active sessions
  const [activeSessions] = useState([
    {
      id: 1,
      deviceName: 'Windows Desktop - Chrome',
      deviceType: 'desktop',
      location: 'New York, NY',
      ipAddress: '192.168.1.100',
      lastActivity: new Date(Date.now() - 300000),
      isCurrent: true
    },
    {
      id: 2,
      deviceName: 'iPhone 15 Pro - Safari',
      deviceType: 'mobile',
      location: 'New York, NY',
      ipAddress: '192.168.1.101',
      lastActivity: new Date(Date.now() - 3600000),
      isCurrent: false
    }
  ]);

  // Mock credentials for testing
  const mockCredentials = {
    username: 'admin@company.com',
    password: 'SecurePass123!',
    totpCode: '123456'
  };

  useEffect(() => {
    // Session timeout warning
    const timeout = setTimeout(() => {
      setSessionTimeout(300); // 5 minutes warning
    }, 25 * 60 * 1000); // 25 minutes

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    // Lockout timer
    if (isLocked && lockoutTime) {
      const timer = setInterval(() => {
        const remaining = Math.max(0, lockoutTime - Date.now());
        if (remaining === 0) {
          setIsLocked(false);
          setLockoutTime(null);
          setFailedAttempts(0);
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isLocked, lockoutTime]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSSOLogin = async () => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate SSO authentication
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock SSO success - proceed to 2FA
      setCurrentStep(1);
    } catch (err) {
      setError('SSO authentication failed. Please try again or use manual login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualLogin = async (e) => {
    e?.preventDefault();
    
    if (isLocked) {
      const remaining = Math.ceil((lockoutTime - Date.now()) / 1000);
      setError(`Account locked. Try again in ${remaining} seconds.`);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate authentication
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (formData?.username === mockCredentials?.username && 
          formData?.password === mockCredentials?.password) {
        setCurrentStep(1);
        setFailedAttempts(0);
      } else {
        const newFailedAttempts = failedAttempts + 1;
        setFailedAttempts(newFailedAttempts);
        
        if (newFailedAttempts >= 3) {
          setIsLocked(true);
          setLockoutTime(Date.now() + 300000); // 5 minutes lockout
          setError('Account locked due to multiple failed attempts. Try again in 5 minutes.');
        } else {
          setError(`Invalid credentials. ${3 - newFailedAttempts} attempts remaining.`);
        }
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handle2FAVerification = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (formData?.totpCode === mockCredentials?.totpCode) {
        setCurrentStep(2);
        
        // Simulate role-based routing
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        setError('Invalid 2FA code. Please check your authenticator app.');
      }
    } catch (err) {
      setError('2FA verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoutSession = (sessionId) => {
    console.log('Logging out session:', sessionId);
  };

  const handleLogoutAll = () => {
    console.log('Logging out all sessions');
  };

  const handleEmergencyLogin = async (code) => {
    console.log('Emergency login with code:', code);
    navigate('/');
  };

  const getRemainingLockoutTime = () => {
    if (!isLocked || !lockoutTime) return 0;
    return Math.max(0, Math.ceil((lockoutTime - Date.now()) / 1000));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Session Timeout Warning */}
      {sessionTimeout && (
        <div className="fixed top-0 left-0 right-0 bg-warning text-warning-foreground p-3 text-center z-50">
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Clock" size={16} />
            <span className="text-sm font-medium">
              Session expires in {Math.floor(sessionTimeout / 60)}:{(sessionTimeout % 60)?.toString()?.padStart(2, '0')}
            </span>
          </div>
        </div>
      )}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Company Branding Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 elevation-2">
              <Icon name="Zap" size={32} color="white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">SocialFlow Enterprise</h1>
            <p className="text-muted-foreground">Secure Authentication Portal</p>
          </div>

          {/* System Status */}
          <SystemStatusIndicator
            adStatus={systemStatus?.adStatus}
            authServiceStatus={systemStatus?.authServiceStatus}
            lastUpdated={systemStatus?.lastUpdated}
          />

          {/* Authentication Progress */}
          <AuthenticationProgress
            currentStep={currentStep}
            totalSteps={stepLabels?.length}
            stepLabels={stepLabels}
          />

          {/* Main Authentication Form */}
          <div className="bg-card border border-border rounded-lg p-6 elevation-1">
            {currentStep === 0 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-foreground mb-2">Sign In</h2>
                  <p className="text-sm text-muted-foreground">
                    Choose your authentication method
                  </p>
                </div>

                {/* SSO Login Button */}
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  loading={isLoading && authMethod === 'sso'}
                  onClick={handleSSOLogin}
                  iconName="Building"
                  iconPosition="left"
                  className="mb-4"
                >
                  Sign in with Active Directory
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                {/* Manual Login Form */}
                <form onSubmit={handleManualLogin} className="space-y-4">
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your corporate email"
                    value={formData?.username}
                    onChange={(e) => handleInputChange('username', e?.target?.value)}
                    required
                    disabled={isLocked}
                  />

                  <div className="relative">
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData?.password}
                      onChange={(e) => handleInputChange('password', e?.target?.value)}
                      onFocus={() => setShowPasswordRequirements(true)}
                      onBlur={() => setShowPasswordRequirements(false)}
                      required
                      disabled={isLocked}
                    />
                    <PasswordRequirements
                      password={formData?.password}
                      isVisible={showPasswordRequirements}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Checkbox
                      label="Remember this device"
                      checked={formData?.rememberDevice}
                      onChange={(e) => handleInputChange('rememberDevice', e?.target?.checked)}
                      disabled={isLocked}
                    />
                    <button
                      type="button"
                      className="text-sm text-primary hover:underline"
                      onClick={() => console.log('Password reset')}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {error && (
                    <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Icon name="AlertCircle" size={16} className="text-error" />
                        <span className="text-sm text-error">{error}</span>
                      </div>
                    </div>
                  )}

                  {isLocked && (
                    <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Icon name="Lock" size={16} className="text-warning" />
                        <span className="text-sm text-warning">
                          Account locked for {getRemainingLockoutTime()} seconds
                        </span>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    fullWidth
                    loading={isLoading && authMethod === 'manual'}
                    disabled={isLocked}
                  >
                    Sign In
                  </Button>
                </form>

                <div className="text-center">
                  <button
                    onClick={() => setShowEmergencyAccess(true)}
                    className="text-xs text-muted-foreground hover:text-foreground underline"
                  >
                    Emergency Access
                  </button>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <Icon name="Smartphone" size={48} className="text-primary mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-foreground mb-2">Two-Factor Authentication</h2>
                  <p className="text-sm text-muted-foreground">
                    Enter the 6-digit code from your authenticator app
                  </p>
                </div>

                <form onSubmit={handle2FAVerification} className="space-y-4">
                  <Input
                    label="Authentication Code"
                    type="text"
                    placeholder="000000"
                    value={formData?.totpCode}
                    onChange={(e) => handleInputChange('totpCode', e?.target?.value?.replace(/\D/g, '')?.slice(0, 6))}
                    maxLength={6}
                    required
                    className="text-center text-2xl tracking-widest"
                  />

                  {error && (
                    <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Icon name="AlertCircle" size={16} className="text-error" />
                        <span className="text-sm text-error">{error}</span>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    fullWidth
                    loading={isLoading}
                    disabled={formData?.totpCode?.length !== 6}
                  >
                    Verify Code
                  </Button>
                </form>

                <div className="text-center">
                  <button
                    onClick={() => setCurrentStep(0)}
                    className="text-sm text-muted-foreground hover:text-foreground underline"
                  >
                    Back to login
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto">
                  <Icon name="Check" size={32} color="white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">Access Granted</h2>
                  <p className="text-sm text-muted-foreground">
                    Redirecting to your dashboard...
                  </p>
                </div>
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              </div>
            )}
          </div>

          {/* Session Management Toggle */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowSessionManagement(!showSessionManagement)}
              className="text-sm text-muted-foreground hover:text-foreground underline"
            >
              Manage Active Sessions
            </button>
          </div>

          {/* Security Badges */}
          <SecurityBadges />
        </div>
      </div>
      {/* Session Management Modal */}
      {showSessionManagement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl">
            <div className="flex justify-end mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSessionManagement(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <SessionManagement
              activeSessions={activeSessions}
              onLogoutSession={handleLogoutSession}
              onLogoutAll={handleLogoutAll}
            />
          </div>
        </div>
      )}
      {/* Emergency Access Modal */}
      <EmergencyAccess
        isVisible={showEmergencyAccess}
        onClose={() => setShowEmergencyAccess(false)}
        onEmergencyLogin={handleEmergencyLogin}
      />
      {/* Footer */}
      <footer className="bg-card border-t border-border p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} SocialFlow Enterprise. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
              <a href="#" className="hover:text-foreground">Support</a>
            </div>
          </div>
          <div className="mt-4 text-xs text-muted-foreground text-center">
            This system is monitored and all activities are logged for security purposes.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthenticationSSOLogin;