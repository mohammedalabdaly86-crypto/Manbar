import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { ScreenId } from '../types/minbar';

/**
 * Integrates native Android Capacitor capabilities:
 * - Obsidian StatusBar (#11131a) with light icons
 * - Hardware Android Back button navigation across MINBAR screens
 */
export function useAndroidBridge(
  currentScreen: ScreenId,
  navigate: (screen: ScreenId) => void
) {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    StatusBar.setBackgroundColor({ color: '#11131a' }).catch(() => {});
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listenerPromise = CapApp.addListener('backButton', () => {
      if (currentScreen !== 'home') {
        navigate('home');
      } else {
        CapApp.exitApp();
      }
    });

    return () => {
      listenerPromise.then((handle) => handle.remove()).catch(() => {});
    };
  }, [currentScreen, navigate]);
}
