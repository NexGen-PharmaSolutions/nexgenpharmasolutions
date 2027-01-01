// Tell Bing (and other IndexNow engines: Yandex, Seznam, Naver) that the
// site's pages exist or changed, so they are crawled within hours instead of
// weeks. ChatGPT search leans on Bing's index. Run after a production deploy:
//   npm run indexnow
// The key file public/bf569b144ee14b90aa3b430f758cfbbf.txt must be live on the site first.
import { ROUTES, SITE_URL } from "../src/lib/seo.js";

const KEY = "bf569b144ee14b90aa3b430f758cfbbf";
const host = new URL(SITE_URL).host;
const urlList = Object.keys(ROUTES).map((p) => `${SITE_URL}${p}`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exitCode = 1;
