export default {
	permalink: function ({ page }) {
		return `/blog/${page.fileSlug}/`;
	},
	layout: "layouts/happy.njk",
	// Gives these posts the happy kodar look, see css/happy-kodar.css
	happyKodar: true
};
