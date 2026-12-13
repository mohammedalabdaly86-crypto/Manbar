import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'iq.minbar.app',
  appName: 'مِنبر',
  webDir: 'dist',
  backgroundColor: '#11131a',
  android: {
    allowMixedContent: false,
    backgroundColor: '#11131a',
    buildOptions: {
      keystorePath: 'release-keystore.jks',
      keystoreAlias: 'minbar-release',
      releaseType: 'AAB',
    },
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#11131a',
    },
  },
};

export default config;
