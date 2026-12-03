/**
 * LRCLIB Lyrics Provider for Music App
 * Fetches synced LRC lyrics and plain translations.
 */
const manifest = {
  id: "lrclib-lyrics-provider",
  name: "LRCLIB Lyrics Engine",
  displayName: "LRCLIB Synced Lyrics",
  version: "1.1.0",
  description: "Real-time LRC synchronized lyrics provider powered by LRCLIB.",
  author: "LRCLIB Open API",
  types: ["lyrics"],
  permissions: {
    network: ["https://lrclib.net/*"],
    allowHttp: false
  },
  settings: []
};

if (typeof globalThis !== 'undefined') {
  globalThis.__extensionManifest = manifest;
}
