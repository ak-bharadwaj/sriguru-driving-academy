import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sriguru.academy',
  appName: 'Sri Guru Driving School',
  webDir: 'public',
  server: {
    url: process.env.CAPACITOR_SERVER_URL || 'https://sriguru-driving-academy-two.vercel.app',
    cleartext: false
  },
  plugins: {
    GoogleSignIn: {
      clientId: '1064521036931-ako2v5m58nbc0hbra9p5a5h7an1tm4be.apps.googleusercontent.com',
      serverClientId: '1064521036931-ako2v5m58nbc0hbra9p5a5h7an1tm4be.apps.googleusercontent.com',
    },
  },
  android: {
    overrideUserAgent: 'Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36'
  }
};

export default config;
