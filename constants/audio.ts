// Where the meditation / sleep audio files are streamed from.
//
// Files are expected at `${AUDIO_BASE_URL}/<folder>/<id>.mp3`, where <folder> is one of
// meditations, recommends, nature or sleep (for example `.../sleep/3.mp3`).
//
// To move to free GitHub hosting, create a public repo (e.g. salarmiirzaeie/janaram-assets) with those
// four folders at its root, then use the jsDelivr CDN address of that repo:
//   export const AUDIO_BASE_URL = "https://cdn.jsdelivr.net/gh/salarmiirzaeie/janaram-assets@main";
export const AUDIO_BASE_URL = "https://janaram.s3.ir-thr-at1.arvanstorage.ir/janaram-assets";

export const audioUrl = (trackId: string) => `${AUDIO_BASE_URL}${trackId}.mp3`;
