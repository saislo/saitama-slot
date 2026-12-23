import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function pagesAssetLoader(): Plugin {
  return {
    name: "pages-asset-loader",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const scriptMatch = html.match(/<script type="module" crossorigin src="(\.\/assets\/[^"]+)"><\/script>/);
        const styleMatch = html.match(/<link rel="stylesheet" crossorigin href="(\.\/assets\/[^"]+)">/);
        if (!scriptMatch || !styleMatch) return html;

        const scriptSrc = scriptMatch[1].replace(/^\.\//, "");
        const styleHref = styleMatch[1].replace(/^\.\//, "");
        const loader = `<script>
      (function () {
        var root = location.pathname === "/saitama-slot" || location.pathname.indexOf("/saitama-slot/") === 0 ? "/saitama-slot/" : "/";
        var icon = document.querySelector('link[rel="icon"]');
        if (icon) icon.setAttribute("href", root + "icon-192.png");
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.crossOrigin = "";
        link.href = root + ${JSON.stringify(styleHref)};
        document.head.appendChild(link);
        var script = document.createElement("script");
        script.type = "module";
        script.crossOrigin = "";
        script.src = root + ${JSON.stringify(scriptSrc)};
        document.head.appendChild(script);
      })();
    </script>`;

        return html.replace(scriptMatch[0], loader).replace(styleMatch[0], "");
      },
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), pagesAssetLoader()],
  appType: "spa",
  server: { host: "127.0.0.1", port: 4173 },
  preview: { host: "127.0.0.1", port: 4173 },
});
