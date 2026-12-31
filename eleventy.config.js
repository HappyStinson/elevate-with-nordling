import { IdAttributePlugin, InputPathToUrlTransformPlugin, HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import pluginSyntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import pluginNavigation from "@11ty/eleventy-navigation";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import markdownItAbbr from "markdown-it-abbr";
import markdownItFootnote from "markdown-it-footnote";
import markdownItImageFigures from "markdown-it-image-figures";

import pluginFilters from "./_config/filters.js";
import metadata from "./_data/metadata.js";

import embedYouTube  from "eleventy-plugin-youtube-embed";
import embedInstagram from "eleventy-plugin-embed-instagram";
import embedSpotify from "eleventy-plugin-embed-spotify";
import embedSoundCloud from "eleventy-plugin-embed-soundcloud";
import emoji from "eleventy-plugin-emoji";
import readerBar from "eleventy-plugin-reader-bar";
import timeToRead from "eleventy-plugin-time-to-read";

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default async function(eleventyConfig) {
	// Drafts, see also _data/eleventyDataSchema.js
	eleventyConfig.addPreprocessor("drafts", "*", (data, content) => {
		if (data.draft) {
			data.title = `${data.title} (draft)`;
		}

		if(data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
			return false;
		}
	});

	// Copy the contents of the `public` folder to the output folder
	// For example, `./public/css/` ends up in `_site/css/`
	eleventyConfig
		.addPassthroughCopy({
			"./public/": "/"
		})
		.addPassthroughCopy("./content/feed/pretty-atom-feed.js");

	// Run Eleventy when these files change:
	// https://www.11ty.dev/docs/watch-serve/#add-your-own-watch-targets

	// Watch CSS files
	eleventyConfig.addWatchTarget("css/**/*.css");
	// Watch images for the image pipeline.
	eleventyConfig.addWatchTarget("content/**/*.{svg,webp,png,jpg,jpeg,gif}");

	// Per-page bundles, see https://github.com/11ty/eleventy-plugin-bundle
	// Bundle <style> content and adds a {% css %} paired shortcode
	eleventyConfig.addBundle("css", {
		toFileDirectory: "dist",
		// Add all <style> content to `css` bundle (use eleventy:ignore to opt-out)
		// supported selectors: https://www.npmjs.com/package/posthtml-match-helper
		bundleHtmlContentFromSelector: "style",
	});

	// Bundle <script> content and adds a {% js %} paired shortcode
	eleventyConfig.addBundle("js", {
		toFileDirectory: "dist",
		// Add all <script> content to the `js` bundle (use eleventy:ignore to opt-out)
		// supported selectors: https://www.npmjs.com/package/posthtml-match-helper
		bundleHtmlContentFromSelector: "script",
	});

	// Markdown plugins
	// - Abbreviations: a line like `*[TSM]: Team Stockholm Marathon` anywhere in a post
	//   wraps every "TSM" in that post in <abbr title="Team Stockholm Marathon">.
	// - Figures: an image on its own line becomes <figure>, and its Markdown title becomes
	//   the <figcaption>: ![What the photo shows](./photo.jpg "Caption under the photo").
	//   The image transform below still optimizes the <img> inside the figure.
	// - Footnotes: `[^1]` in the text and `[^1]: The note` on a line of its own. The notes
	//   are listed at the end of the post with links back to where they were referenced.
	eleventyConfig.amendLibrary("md", (mdLib) => mdLib
		.use(markdownItAbbr)
		.use(markdownItFootnote)
		.use(markdownItImageFigures, { figcaption: "title" }));

	// Official plugins
	eleventyConfig.addPlugin(pluginSyntaxHighlight, {
		preAttributes: { tabindex: 0 }
	});
	eleventyConfig.addPlugin(pluginNavigation);
	eleventyConfig.addPlugin(HtmlBasePlugin);
	eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);

	eleventyConfig.addPlugin(feedPlugin, {
		type: "atom", // or "rss", "json"
		outputPath: "/feed/feed.xml",
		script: "pretty-atom-feed.js",
		templateData: {
			eleventyNavigation: {
				key: "Feed",
				order: 5
			}
		},
		collection: {
			name: "posts",
			limit: 10,
		},
		metadata: {
			language: metadata.language,
			title: metadata.title,
			subtitle: metadata.description,
			base: metadata.url,
			author: metadata.author
		}
	});

	// Image optimization: https://www.11ty.dev/docs/plugins/image/#eleventy-transform
	eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
		// Output formats for each image.
		formats: ["avif", "webp", "auto"],

		// widths: ["auto"],

		failOnError: false,
		htmlOptions: {
			imgAttributes: {
				// e.g. <img loading decoding> assigned on the HTML tag will override these values.
				loading: "lazy",
				decoding: "async",
			}
		},

		sharpOptions: {
			animated: true,
		},
	});

	eleventyConfig.addPlugin(embedYouTube, {
		lite: true,
			titleOptions: {
				download: true
			}
	});

	eleventyConfig.addPlugin(embedInstagram);
	// Show each Instagram post's caption in the embed. Added as a plugin right after the
	// Instagram plugin so this transform runs after it has written the blockquote.
	eleventyConfig.addPlugin((config) => {
		config.addTransform("instagramCaptions", (content, outputPath) => {
			if (!outputPath || !outputPath.endsWith(".html")) return content;
			return content.replaceAll('class="eleventy-plugin-embed-instagram instagram-media"', 'class="eleventy-plugin-embed-instagram instagram-media" data-instgrm-captioned');
		});
	});
	eleventyConfig.addPlugin(embedSpotify, {
		// Spotify's compact player, see css/index.css
		height: "152",
	});

	// SoundCloud: paste a bare soundcloud.com URL on its own line. The plugin asks SoundCloud
	// for the track's title at build time (for the iframe's title) and uses the compact
	// 166px player (`small`), sized in css/index.css.
	eleventyConfig.addPlugin(embedSoundCloud, {
		small: true,
		embedClass: "soundcloud-embed",
		show_comments: false,
		show_playcount: false,
	});

	eleventyConfig.addPlugin(emoji);
	eleventyConfig.addPlugin(readerBar);
	eleventyConfig.addPlugin(timeToRead);

	// Filters
	eleventyConfig.addPlugin(pluginFilters);

	eleventyConfig.addPlugin(IdAttributePlugin, {
		// by default we use Eleventy’s built-in `slugify` filter:
		// slugify: eleventyConfig.getFilter("slugify"),
		// selector: "h1,h2,h3,h4,h5,h6", // default
	});

	// itch.io game widget: {% itch "52605", "Downhill Willy" %}
	// The title names the iframe for screen readers. Sized in css/index.css.
	eleventyConfig.addShortcode("itch", (id, title) => {
		const escape = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
		return `<div class="itch-embed"><iframe src="https://itch.io/embed/${encodeURIComponent(id)}" title="${escape(title)} on itch.io" width="552" height="167" loading="lazy"></iframe></div>`;
	});

	// Image gallery: wrap a run of Markdown images in {% gallery %} … {% endgallery %}.
	// The blank lines let Markdown still turn the images inside into <img>. See css/gallery.css.
	eleventyConfig.addPairedShortcode("gallery", (content) => {
		return `<div class="gallery">\n\n${content.trim()}\n\n</div>`;
	});

	eleventyConfig.addShortcode("currentBuildDate", () => {
		return (new Date()).toISOString();
	});

	// The year in the footer's copyright line
	eleventyConfig.addShortcode("currentYear", () => String(new Date().getFullYear()));

	eleventyConfig.addCollection("elevate", (collectionApi) => {
		return collectionApi.getFilteredByGlob("content/blog/elevate-with-nordling/{,**/}*.md");
	});

	eleventyConfig.addCollection("dreambig", (collectionApi) => {
		return collectionApi.getFilteredByGlob("content/blog/dream-big/{,**/}*.md");
	});

	eleventyConfig.addCollection("happy", (collectionApi) => {
		return collectionApi.getFilteredByGlob("content/blog/happy-kodar/{,**/}*.md");
	});

	// Features to make your build faster (when you need them)

	// If your passthrough copy gets heavy and cumbersome, add this line
	// to emulate the file copy on the dev server. Learn more:
	// https://www.11ty.dev/docs/copy/#emulate-passthrough-copy-during-serve

	// eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
};

export const config = {
	// Control which files Eleventy will process
	// e.g.: *.md, *.njk, *.html, *.liquid
	templateFormats: [
		"md",
		"njk",
		"html",
		"liquid",
		"11ty.js",
	],

	// Pre-process *.md files with: (default: `liquid`)
	markdownTemplateEngine: "njk",

	// Pre-process *.html files with: (default: `liquid`)
	htmlTemplateEngine: "njk",

	// These are all optional:
	dir: {
		input: "content",          // default: "."
		includes: "../_includes",  // default: "_includes" (`input` relative)
		data: "../_data",          // default: "_data" (`input` relative)
		output: "_site"
	},

	// -----------------------------------------------------------------
	// Optional items:
	// -----------------------------------------------------------------

	// If your site deploys to a subdirectory, change `pathPrefix`.
	// Read more: https://www.11ty.dev/docs/config/#deploy-to-a-subdirectory-with-a-path-prefix

	// When paired with the HTML <base> plugin https://www.11ty.dev/docs/plugins/html-base/
	// it will transform any absolute URLs in your HTML to include this
	// folder name and does **not** affect where things go in the output folder.

	// pathPrefix: "/",
};
