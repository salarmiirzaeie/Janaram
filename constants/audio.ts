// Where the audio files (and cover images) are streamed from.
//
// Current host: Backblaze B2, bucket "janaram" (must be set to Public). Paths keep their folders:
//   "/meditations/abc.mp3" -> `${AUDIO_BASE_URL}/meditations/abc.mp3`
// TODO: replace the host with the "Friendly URL" prefix shown in Backblaze for any file in the bucket
// (https://fXXX.backblazeb2.com/file/janaram) - "f005" below is only a guess.
//
// Later we can move to GitHub Releases (scripts/upload-assets.sh): set HOST = "github" below.
const HOST = "backblaze" as "backblaze" | "github";

const BACKBLAZE_BASE_URL = "https://f005.backblazeb2.com/file/janaram";
const GITHUB_BASE_URL = "https://github.com/salarmiirzaeie/janaram-assets/releases/download/v1";

export const AUDIO_BASE_URL = HOST === "backblaze" ? BACKBLAZE_BASE_URL : GITHUB_BASE_URL;

// GitHub release assets are flat ("meditations_abc.mp3"); Backblaze keeps the folders.
const toRemotePath = (file: string) =>
  HOST === "github" ? `/${file.replace(/^\//, "").replace(/\//g, "_")}` : file;

export const audioUrl = (file: string) =>
  /^https?:\/\//.test(file) ? file : `${AUDIO_BASE_URL}${toRemotePath(file)}`;
