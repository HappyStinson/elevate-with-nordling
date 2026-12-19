import { z } from "zod";

// Validate `draft` and `aiNote` front matter
export default function() {
	return function(data) {
		// Drafts may be skipped in a preprocessor during a standard build.
		let result = z.object({
			draft: z.optional(z.boolean()),
			// One or two sentences on how AI helped with the post, shown in a shared box under it
			aiNote: z.optional(z.string().trim().min(1))
		}).safeParse(data);

		if(result.error) {
			throw new Error(z.prettifyError(result.error));
		}
	}
}
