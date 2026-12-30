import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const anniversariesDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "anniversary-years");

const text = z.string().trim().min(1);

// Strict objects, so a misspelled field stops the build instead of silently disappearing
const yearSchema = (year) => z.strictObject({
	entries: z.array(z.strictObject({
		name: text,
		originYear: z.int().max(year - 1),
		anniversaryOf: text,
		category: text,
		date: z.optional(text),
		note: z.optional(text),
		celebrated: z.optional(z.boolean()),
		links: z.optional(z.array(z.strictObject({ label: text, url: z.url() })))
	})),
	milestones: z.optional(z.array(z.strictObject({
		name: text,
		category: text,
		note: z.optional(text)
	})))
});

export default function() {
	const years = fs.readdirSync(anniversariesDirectory)
		.filter(file => /^\d{4}\.json$/.test(file))
		.map(file => {
			const year = Number(file.slice(0, 4));
			const json = JSON.parse(fs.readFileSync(path.join(anniversariesDirectory, file), "utf8"));
			const result = yearSchema(year).safeParse(json);

			if(result.error) {
				throw new Error(`${file}: ${z.prettifyError(result.error)}`);
			}

			return {
				year,
				...result.data,
				celebratedCount: result.data.entries.filter(entry => entry.celebrated).length,
				celebrationGoal: year - 2000
			};
		})
		.sort((a, b) => b.year - a.year);

	return {
		currentYear: new Date().getFullYear(),
		years
	};
}
