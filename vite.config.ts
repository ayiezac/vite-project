import { extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import posthtml from '@vituum/vite-plugin-posthtml';
import autoprefixer from 'autoprefixer';
import browserslist from 'browserslist';
import cssnanoPlugin from 'cssnano';
import glob from 'fast-glob';
import { browserslistToTargets } from 'lightningcss';
import posthtmlPluginLinkPreload from 'posthtml-plugin-link-preload';
import Unfonts from 'unplugin-fonts/vite';
import imagemin from 'unplugin-imagemin/vite';
import { defineConfig } from 'vite';
import autoPreload from 'vite-plugin-auto-preload';
import { beasties } from 'vite-plugin-beasties';
// import { chunkSplitPlugin } from 'vite-plugin-chunk-split';
import htmlSortTags from 'vite-plugin-html-sort-tags';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import Inspect from 'vite-plugin-inspect';
import lqip from 'vite-plugin-lqip';
import { ViteMinifyPlugin } from 'vite-plugin-minify';
import webfontDownload, { viteWebfontDownload } from 'vite-plugin-webfont-dl';
import CriticalCssPlugin from './critical-css';

// you can use our path for your project
const rootPath = './';
// example: const rootPath = '/my-path/'

export default defineConfig({
  base: `${rootPath}`,
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        glob
          .sync([
            './*.html',
            'informational/**/*.html',
            'testimonial/**/*.html',
            'tour/**/*.html',
          ])
          .map((file) => [
            relative(
              __dirname,
              file.slice(0, file.length - extname(file).length),
            ),
            fileURLToPath(new URL(file, import.meta.url)),
          ]),
      ),
      // },
      output: {
        format: 'es',
        entryFileNames: 'js/[name].[hash].js',
        chunkFileNames: 'js/[name].[hash].js',
        assetFileNames: ({ names = [] }) => {
          const filename = names[0] || '';
          if (!filename) return '[name][extname]'; // Handle case with no filename

          const extIndex = filename.lastIndexOf('.');
          if (extIndex === -1) return '[name][extname]'; // Handle case with no extension

          const ext = filename.slice(extIndex + 1).toLowerCase();

          if (ext === 'css') {
            return 'css/[name].[hash].css';
          }

          const folderMap = {
            css: 'css',
            js: 'js',
            mjs: 'js',
            png: 'images',
            jpg: 'images',
            jpeg: 'images',
            webp: 'images',
            avif: 'images',
            svg: 'images',
            gif: 'images',
            tiff: 'images',
            bmp: 'images',
            ico: 'images',
            woff: 'fonts',
            woff2: 'fonts',
            ttf: 'fonts',
            otf: 'fonts',
          };

          const folder = folderMap[ext] || ext;
          const hashPart = folder === 'css' || folder === 'js' ? '-[hash]' : '';

          return `${folder}/[name]${hashPart}[extname]`;
        },
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('tour')) {
            return 'tour';
          }
          if (id.includes('testimonial')) {
            return 'testimonial';
          }
        },
      },
    },
    cssMinify: 'lightningcss',
    target: 'esnext',
    minify: true,
    reportCompressedSize: true,
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
    preprocessorOptions: {
      scss: {
        silenceDeprecations: [
          'import',
          'mixed-decls',
          'color-functions',
          'global-builtin',
        ],
      },
    },
    transformer: 'lightningcss',
    lightningcss: {
      targets: browserslistToTargets(
        browserslist('last 2 versions, not dead, > 0.2%'),
      ),
      errorRecovery: true,
    },
    postcss: {
      plugins: [
        cssnanoPlugin({
          preset: 'default',
        }),
        autoprefixer(),
      ],
    },
  },
  esbuild: {
    jsx: 'transform',
    jsxFactory: 'h',
    jsxImportSource: 'Fragment',
    jsxInject: `import { h } from 'nano-jsx'`,
  },
  plugins: [
    ViteImageOptimizer({
      svg: {
        plugins: [
          'removeDoctype',
          'removeXMLProcInst',
          'minifyStyles',
          'sortAttrs',
          'sortDefsChildren',
        ],
      },
      png: {
        quality: 70,
      },
      jpeg: {
        quality: 70,
      },
      jpg: {
        quality: 70,
      },
      webp: {
        lossless: true,
      },
      avif: {
        lossless: true,
      },
    }),
    imagemin({
      conversion: [
        { from: 'jpeg', to: 'webp' },
        { from: 'png', to: 'webp' },
        { from: 'JPG', to: 'jpeg' },
      ],
    }),
    posthtml({
      include: {
        root: `${rootPath}src/`,
      },
      plugins: [
        posthtmlPluginLinkPreload(),
      ],
    }),
    ViteMinifyPlugin({
      sortAttributes: true,
      sortClassName: true,
    }),
    autoPreload(),
    htmlSortTags(),
    // chunkSplitPlugin(),
    beasties({
      options: {
        preload: 'swap',
        preloadFonts: true,
        fonts: true,
        noscriptFallback: true,
        pruneSource: false,
        inlineThreshold: 4000,
      },
      filter: (path) => {
        console.log(path);
        return path.endsWith('.html');
      },
    }),
    CriticalCssPlugin(),
    // viteWebfontDownload(),
    // Unfonts({
    //   google: {
    //     preconnect: true,
    //     families: [
    //       {
    //         name: 'Josefin Sans',
    //         styles: 'ital,wght@0,100..700;1,100..700',
    //       },
    //       {
    //         name: 'Quicksand',
    //         styles: 'wght@300..700',
    //       },
    //     ],
    //   },
    // }),
    lqip(),
    Inspect(),
  ],
  server: {
    hmr:{
      overlay: false
    }
  },
});
