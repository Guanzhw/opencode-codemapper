export interface NormalizedSearchQuery {
	query: string;
	normalized: boolean;
}

export function normalizeSearchQuery(query: string): NormalizedSearchQuery {
	if (query.includes("|")) {
		return {
			query: query
				.split("|")
				.map((part) => part.trim())
				.filter(Boolean)
				.join("|"),
			normalized: false,
		};
	}

	const terms = query.split(/\s+/).filter(Boolean);
	const endpointQuery =
		terms.length === 2 &&
		/^(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/i.test(terms[0]) &&
		terms[1].startsWith("/");
	const identifierLike = terms.every((term) =>
		/^(?:[A-Za-z_$][\w.$:/-]*|\/[\w./:{}-]+)$/.test(term),
	);

	if (terms.length > 1 && terms.length <= 32 && identifierLike && !endpointQuery) {
		return { query: terms.join("|"), normalized: true };
	}

	return { query, normalized: false };
}
