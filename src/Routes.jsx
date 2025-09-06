import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MultiPlatformContentComposer from './pages/multi-platform-content-composer';
import AuthenticationSSOLogin from './pages/authentication-sso-login';
import PostHistoryPerformanceAnalytics from './pages/post-history-performance-analytics';
import MediaAssetLibraryManagement from './pages/media-asset-library-management';
import APIIntegrationAccountManagement from './pages/api-integration-account-management';
import ContentApprovalWorkflowQueue from './pages/content-approval-workflow-queue';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<APIIntegrationAccountManagement />} />
        <Route path="/multi-platform-content-composer" element={<MultiPlatformContentComposer />} />
        <Route path="/authentication-sso-login" element={<AuthenticationSSOLogin />} />
        <Route path="/post-history-performance-analytics" element={<PostHistoryPerformanceAnalytics />} />
        <Route path="/media-asset-library-management" element={<MediaAssetLibraryManagement />} />
        <Route path="/api-integration-account-management" element={<APIIntegrationAccountManagement />} />
        <Route path="/content-approval-workflow-queue" element={<ContentApprovalWorkflowQueue />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
