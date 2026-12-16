// Where the audio files (and exported cover images) are streamed from.
//
// Files are expected at `${AUDIO_BASE_URL}<file>` where <file> is the `file` field of the item in
// content/*.json (for example "/sleep/3.mp3").
//
// The files live in the public GitHub repo salarmiirzaeie/audio-files (folders meditations/, sleep/,
// recommends/ ...), served for free through the jsDelivr CDN.
export const AUDIO_BASE_URL = "https://cdn.jsdelivr.net/gh/salarmiirzaeie/audio-files@main";

// NOTE: the real catalogue (content/*.json, exported from the old database) uses the original upload
// paths such as /meditations/<uuid>.mp3, /images/<uuid>.jpg, /breathings/<uuid>.mp3. The full list is in
// content/required-files.txt: copy those files into the repo above under the same paths.
// jsDelivr refuses GitHub files bigger than ~20 MB; for such files use raw.githubusercontent.com instead:
//   https://raw.githubusercontent.com/salarmiirzaeie/audio-files/main<file>
export const audioUrl = (file: string) => (/^https?:\/\//.test(file) ? file : `${AUDIO_BASE_URL}${file}`);
