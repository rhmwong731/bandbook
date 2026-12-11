// The version of the app a device is running. Raise it together with CACHE in sw.js on every release (a test checks).
export const VERSION = 50;

// the version number in a copy of sw.js, or 0
export const versionIn = (swText) => Number(String(swText).match(/CACHE = 'bandbook-v(\d+)'/)?.[1]) || 0;
