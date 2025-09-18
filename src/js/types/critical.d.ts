// critical.d.ts
type BufferFile = never; // if used with Gulp, import from 'vinyl' instead

declare module "critical" {
  export interface GenerateResult {
    /** The extracted critical CSS string (if inline=false) */
    css?: string;
    /** The modified HTML (if inline=true) */
    html?: string;
    /** The leftover, uncritical CSS */
    uncritical?: string;
  }

  // The optional `target` object, telling critical where to write the results
  export interface GenerateTargets {
    /** Path to output the extracted CSS */
    css?: string;
    /** Path to output the new HTML file (if inline=true) */
    html?: string;
    /** Path to output the leftover/uncritical CSS */
    uncritical?: string;
  }

  // The `ignore` object for ignoring certain CSS rules/at-rules
  export interface GenerateIgnore {
    /** Ignore these @rules (e.g. ["@font-face"]) */
    atrule?: string[];
    /** Ignore rules by pattern (regex or exact strings) */
    rule?: Array<RegExp | string>;
    /** Ignore rules by a custom function */
    decl?: (node: unknown, value: string) => boolean;
  }

  // A single viewport dimension
  export interface Dimension {
    width: number;
    height: number;
  }

  // The main options for the generate() call
  export interface GenerateOptions {
    // Basic parameters:
    base?: string; // base directory (defaults to process.cwd())
    target?: GenerateTargets; // file paths for CSS/HTML/uncritical
    inline?: boolean; // whether to inline critical CSS into HTML
    src?: string | BufferFile; // can be a file path or a vinyl file from Gulp
    html?: string; // raw HTML to process
    css?: string[]; // array of CSS file paths
    extract?: boolean; // whether to extract inlined styles
    ignore?: GenerateIgnore; // which CSS rules to ignore

    // Single-viewport parameters:
    width?: number;  // viewport width
    height?: number; // viewport height

    // Multi-viewport approach:
    /**
     * Provide multiple dimensions if you want to generate
     * and merge critical CSS for multiple viewport sizes.
     */
    dimensions?: Dimension[];

    // Possibly more from the library (not shown here)...
    // e.g. concurrency?: number;
    // e.g. penthouse?: Record<string, any>;
  }

  /**
   * Generate critical-path CSS
   *
   * @param options GenerateOptions
   * @param cb Optional Node-style callback: (err, result) => void
   * @returns Promise<GenerateResult>
   */
  export function generate(
    options: GenerateOptions,
    cb?: (err: unknown, output?: GenerateResult) => void,
  ): Promise<GenerateResult>;

  /**
   * A Gulp stream wrapper for Critical
   * @param params Critical options
   * @returns NodeJS.ReadWriteStream
   */
  export function stream(params: GenerateOptions): NodeJS.ReadWriteStream;
}