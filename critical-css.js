import { promises as fs } from "node:fs";
import path from "node:path";
import { generate } from "critical";
import data from './src/data/informational-video.json' with { type: 'json' };

export default function CriticalCssPlugin(options = {}) {
  return {
    name: 'vite-plugin-critical-css',
    async closeBundle() {
      const folders = ["informational", "testimonial", "tour"];
      const baseDir = path.resolve("dist");

      async function getCssFile() {
        const cssDir = path.join(baseDir, "css");
        const files = await fs.readdir(cssDir);
        const cssFile = files.find(f => f.endsWith(".css"));
        return path.resolve(cssDir, cssFile);
      }

      const firstImageData = data[0];
      const imageUrl = firstImageData.thumbnail;
      const linkTag = `<link fetchpriority="high" rel="preload" href="${imageUrl}" as="image" type="image/webp"/>`;
      const cssFile = await getCssFile();

      for (const folder of folders) {
        const file = path.join(baseDir, folder, "index.html");
        try {
          const html = await fs.readFile(file, "utf8");
          const newHtml = html.replace('</head>', `${linkTag}</head>`);
          const htmlFile = `/${folder}/index.html`;
          const { html: inlinedHtml } = await generate({
            base: baseDir,
            html: newHtml,
            inline: true,
            rebase: { from: cssFile, to: htmlFile },
            dimensions: [
              { width: 1300, height: 900 },
              { width: 1024, height: 768 },
              { width: 768, height: 1024 },
              { width: 375, height: 667 },
            ],
            penthouse: { blockJSRequests: true },
            ignore: {
              atrule: ['@font-face'],
              decl: (_node, value) => /url\(/.test(value),
            },
          });
          if (inlinedHtml) {
            await fs.writeFile(file, inlinedHtml, "utf8");
            console.log(`✔ Overwrote ${file} with critical CSS`);
          }
        } catch (err) {
          console.error(`✖ Failed to process ${file}:`, err);
        }
      }
    }
  };
}