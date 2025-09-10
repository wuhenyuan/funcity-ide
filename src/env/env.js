// src/utils/env.js
export function getEnv(key) {
  if (typeof window !== 'undefined' && window.__APP_ENV__ && key in window.__APP_ENV__) {
    return window.__APP_ENV__[key];
  }
  return import.meta.env && import.meta.env[key];
}

export function getAllEnv() {
  const built = (import.meta && import.meta.env) || {};
  const runtime = (typeof window !== 'undefined' && window.__APP_ENV__) || {};
  return { ...built, ...runtime };
}
