// Where the audio files (and cover images) are streamed from.
//
// HOST = "backblaze": private Backblaze B2 bucket "janaram". The app logs in with a READ-ONLY application
// key (EXPO_PUBLIC_B2_KEY_ID / EXPO_PUBLIC_B2_APP_KEY in .env, see .env.example), gets a 24 h download
// token and appends it to every URL as ?Authorization=... (initAudioAuth below, called from app/_layout.tsx).
// Paths keep their folders: "/meditations/abc.mp3" -> <downloadUrl>/file/janaram/meditations/abc.mp3
//
// HOST = "github": GitHub Release assets (scripts/upload-assets.sh), no key needed.
const HOST = "backblaze" as "backblaze" | "github";

const BUCKET = "janaram";
const B2_KEY_ID = process.env.EXPO_PUBLIC_B2_KEY_ID ?? "";
const B2_APP_KEY = process.env.EXPO_PUBLIC_B2_APP_KEY ?? "";
const GITHUB_BASE_URL = "https://github.com/salarmiirzaeie/janaram-assets/releases/download/v1";

// Used until/unless the login succeeded (files will then answer 401, which is what a private bucket does).
const B2_FALLBACK_DOWNLOAD_URL = "https://f005.backblazeb2.com";

let b2: { downloadUrl: string; token: string; at: number } | null = null;
const TOKEN_MAX_AGE_MS = 20 * 60 * 60 * 1000; // tokens live 24 h

/** Logs in to Backblaze. Safe to call repeatedly; resolves false (never throws) when it can't. */
export const initAudioAuth = async (): Promise<boolean> => {
  if (HOST !== "backblaze") return true;
  if (b2 && Date.now() - b2.at < TOKEN_MAX_AGE_MS) return true;
  if (!B2_KEY_ID || !B2_APP_KEY) return false;
  try {
    const res = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
      headers: { Authorization: `Basic ${btoa(`${B2_KEY_ID}:${B2_APP_KEY}`)}` },
    });
    if (!res.ok) return false;
    const j = await res.json();
    const downloadUrl = j?.apiInfo?.storageApi?.downloadUrl ?? j?.downloadUrl;
    if (!downloadUrl || !j?.authorizationToken) return false;
    b2 = { downloadUrl, token: j.authorizationToken, at: Date.now() };
    return true;
  } catch {
    return false;
  }
};

export const audioUrl = (file: string): string => {
  if (!file) return file;
  if (/^https?:\/\//.test(file)) return file;
  const path = file.startsWith("/") ? file : `/${file}`;
  if (HOST === "github") return `${GITHUB_BASE_URL}/${path.slice(1).replace(/\//g, "_")}`;
  const base = `${b2?.downloadUrl ?? B2_FALLBACK_DOWNLOAD_URL}/file/${BUCKET}${path}`;
  return b2 ? `${base}?Authorization=${encodeURIComponent(b2.token)}` : base;
};
