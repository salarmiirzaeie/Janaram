// Where the audio files (and exported cover images) are streamed from.
//
// Files are expected at `${AUDIO_BASE_URL}<file>` where <file> is the `file` field of the item in
// content/*.json (for example "/sleep/3.mp3").
//
// To use free GitHub hosting, create a public repo (e.g. salarmiirzaeie/janaram-assets) containing the
// folders meditations/, nature/, sleep/, recommends/ (and breathing/ if you export breathing exercises),
// then point this at the jsDelivr CDN address of that repo:
//   export const AUDIO_BASE_URL = "https://cdn.jsdelivr.net/gh/salarmiirzaeie/janaram-assets@main";
export const AUDIO_BASE_URL = "https://janaram.s3.ir-thr-at1.arvanstorage.ir/janaram-assets";

export const audioUrl = (file: string) => (/^https?:\/\//.test(file) ? file : `${AUDIO_BASE_URL}${file}`);
