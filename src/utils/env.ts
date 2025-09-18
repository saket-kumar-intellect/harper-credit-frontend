export type EnvConfig = {
  apiBase: string;
  appVersion: string;
};

const DEFAULT_API_BASE = 'http://127.0.0.1:8000';

export function getEnv(): EnvConfig {
  const apiBase = import.meta.env.VITE_API_BASE || DEFAULT_API_BASE;
  const appVersion = import.meta.env.VITE_APP_VERSION || 'dev';
  return { apiBase, appVersion };
}


