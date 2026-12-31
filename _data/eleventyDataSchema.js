import { z } from "zod";

// Validate `draft`, `aiNote` and `updated` front matter
export default function() {
	return function(data) {
		// Drafts may be skipped in a preprocessor during a standard build.
		let result = z.object({
			draft: z.optional(z.boolean()),
			// One or two sentences on how AI helped with the post, shown in a shared box under it
			aiNote: z.optional(z.string().trim().min(1)),
			// The date a post was last changed in a meaningful way (YYYY-MM-DD), shown next to its date
			updated: z.optional(z.date())
		}).safeParse(data);

		if(result.error) {
			throw new Error(z.prettifyError(result.error));
		}
	}
}
