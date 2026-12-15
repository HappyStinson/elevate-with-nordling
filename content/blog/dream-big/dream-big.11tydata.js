export default {
	permalink: function ({ page }) {
		return `/blog/${page.fileSlug}/`;
	},
	// Gives these posts the Dream BIG look, see css/dream-big.css
	dreamBig: true
};
