import { geoRedirect } from "./_geo.js";

// /game: 日本からは日本語ページ、それ以外からは英語ページへ。
export function onRequest({ request }) {
  return geoRedirect(
    request,
    "https://counttotenthousand.com/forgotten-horizon/ja/",
    "https://www.counttotenthousand.com/"
  );
}
