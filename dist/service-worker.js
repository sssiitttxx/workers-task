if (!self.define) {
  let e,
    r = {};
  const s = (s, o) => (
    (s = new URL(s + ".js", o).href),
    r[s] ||
      new Promise((r) => {
        if ("document" in self) {
          const e = document.createElement("script");
          ((e.src = s), (e.onload = r), document.head.appendChild(e));
        } else ((e = s), importScripts(s), r());
      }).then(() => {
        let e = r[s];
        if (!e) throw new Error(`Module ${s} didn’t register its module`);
        return e;
      })
  );
  self.define = (o, t) => {
    const i =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (r[i]) return;
    let n = {};
    const c = (e) => s(e, i),
      d = { module: { uri: i }, exports: n, require: c };
    r[i] = Promise.all(o.map((e) => d[e] || c(e))).then((e) => (t(...e), n));
  };
}
define(["./workbox-0bb07689"], function (e) {
  "use strict";
  (self.skipWaiting(),
    e.clientsClaim(),
    e.precacheAndRoute(
      [
        {
          url: "/workers-task/997.bundle.js",
          revision: "464bcd85be82f45ec1f27b91c23c897e",
        },
        {
          url: "/workers-task/bundle.js",
          revision: "01d460d4c18ec13c54e5cc9196cf91ce",
        },
        {
          url: "/workers-task/index.html",
          revision: "e2a988e33b1f019fe7a09b0cfb287791",
        },
        {
          url: "/workers-task/main.css",
          revision: "972e387ce0aefddd2e113274404f9804",
        },
      ],
      {},
    ),
    e.cleanupOutdatedCaches());
});
