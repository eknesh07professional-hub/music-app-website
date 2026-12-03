/**
 * SpotiFLAC Extension for Music App
 * Manifest & JS Provider
 */
const manifest = {
  id: "spotiflac-provider",
  name: "SpotiFLAC Extension",
  displayName: "SpotiFLAC Hi-Res Audio",
  version: "1.2.0",
  description: "High fidelity FLAC audio stream provider.",
  author: "MusicApp Team",
  types: ["download", "stream"],
  permissions: {
    network: ["*"],
    allowHttp: true
  },
  qualityOptions: [
    { id: "flac_16bit", label: "FLAC 16-bit / 44.1kHz", description: "CD Quality Lossless", kind: "lossless" },
    { id: "flac_24bit", label: "FLAC 24-bit / 96kHz", description: "Studio Quality Hi-Res", kind: "hires" },
    { id: "mp3_320", label: "MP3 320 kbps", description: "High Quality Compressed", kind: "standard" }
  ],
  settings: [
    {
      key: "preferred_quality",
      label: "Default Streaming Quality",
      type: "select",
      defaultValue: "flac_16bit",
      options: ["flac_16bit", "flac_24bit", "mp3_320"],
      description: "Select audio stream quality for playback."
    }
  ]
};

if (typeof globalThis !== 'undefined') {
  globalThis.__extensionManifest = manifest;
}
