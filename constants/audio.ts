// Where the audio files (and exported cover images) are streamed from.
//
// Files are expected at `${AUDIO_BASE_URL}<file>` where <file> is the `file` field of the item in
// content/*.json (for example "/sleep/3.mp3").
//
// The files live in the public GitHub repo salarmiirzaeie/audio-files (folders meditations/, sleep/,
// recommends/ ...), served for free through the jsDelivr CDN.
export const AUDIO_BASE_URL = "https://cdn.jsdelivr.net/gh/salarmiirzaeie/audio-files@main";

// jsDelivr refuses GitHub files bigger than ~20 MB, so these are served straight from GitHub instead.
const RAW_BASE_URL = "https://raw.githubusercontent.com/salarmiirzaeie/audio-files/main";
const LARGE_FILES = new Set(["/meditations/11.mp3", "/meditations/15.mp3", "/sleep/21.mp3", "/sleep/22.mp3"]);

export const audioUrl = (file: string) => {
  if (/^https?:\/\//.test(file)) return file;
  return `${LARGE_FILES.has(file) ? RAW_BASE_URL : AUDIO_BASE_URL}${file}`;
};
