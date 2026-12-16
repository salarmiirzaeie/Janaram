// Where the audio files (and cover images) are streamed from: a GitHub Release of a public repo
// (free, no card). scripts/upload-assets.sh uploads every file listed in content/required-files.txt.
//
// Release assets are flat, so a path like "/meditations/abc.mp3" is stored as "meditations_abc.mp3".
export const AUDIO_BASE_URL = "https://github.com/salarmiirzaeie/janaram-assets/releases/download/v1";

export const audioUrl = (file: string) =>
  /^https?:\/\//.test(file) ? file : `${AUDIO_BASE_URL}/${file.replace(/^\//, "").replace(/\//g, "_")}`;
