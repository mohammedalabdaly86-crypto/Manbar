/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BottomNavBar, TopAppBar } from './components/Navigation';
import {
  CommentsModal,
  NotificationsDrawer,
  SearchOverlay,
  ToastBanner,
} from './components/Overlays';
import { OfflineIndicator } from './components/PWAInstallButton';
import { useAndroidBridge } from './hooks/useAndroidBridge';
import { AuthOtpScreen } from './screens/AuthOtpScreen';
import { CreatorDashboardScreen } from './screens/CreatorDashboardScreen';
import {
  ExploreScreen,
  FollowingScreen,
} from './screens/ExploreAndFollowingScreens';
import { HomeScreen } from './screens/HomeScreen';
import { JournalistProfileScreen } from './screens/JournalistProfileScreen';
import { OwnerAdminDashboardScreen } from './screens/OwnerAdminDashboardScreen';
import { PublishStudioScreen } from './screens/PublishStudioScreen';
import { MinbarProvider, useMinbar } from './store/MinbarContext';

const MinbarShell: React.FC = () => {
  const { screen, navigate } = useMinbar();
  useAndroidBridge(screen, navigate);

  return (
    <div className="min-h-screen bg-background text-on-background">
      <TopAppBar />

      {screen === 'home' && <HomeScreen />}
      {screen === 'explore' && <ExploreScreen />}
      {screen === 'publish' && <PublishStudioScreen />}
      {screen === 'following' && <FollowingScreen />}
      {screen === 'profile' && <JournalistProfileScreen />}
      {screen === 'creator-dashboard' && <CreatorDashboardScreen />}
      {screen === 'admin-dashboard' && <OwnerAdminDashboardScreen />}
      {screen === 'auth' && <AuthOtpScreen />}

      <BottomNavBar />
      <SearchOverlay />
      <NotificationsDrawer />
      <CommentsModal />
      <ToastBanner />
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <MinbarProvider>
      <MinbarShell />
    </MinbarProvider>
  );
}
