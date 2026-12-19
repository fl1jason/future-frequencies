// Mixcloud recordings shown on the Mixes page and the homepage.
//
// To add a mix, copy the path from its Mixcloud URL. For
//   https://www.mixcloud.com/Vibe25Radio/ess-the-sound-man-show-01/
// the path is '/Vibe25Radio/ess-the-sound-man-show-01/'.
// Newest first.

export interface Mix {
  title: string;
  /** Mixcloud path: '/<user>/<mix-slug>/' */
  mixcloudPath: string;
  /** Optional display date, e.g. '14 Feb 2027' */
  date?: string;
  description?: string;
}

export const mixes: Mix[] = [];

export function mixcloudEmbedUrl(path: string): string {
  return `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=${encodeURIComponent(path)}`;
}
