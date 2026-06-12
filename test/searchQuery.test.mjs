import assert from "node:assert/strict";
import test from "node:test";
import { normalizeSearchQuery } from "../dist/searchQuery.js";

test("normalizes the grep-like query reported in issue #1", () => {
	const input =
		"agent model tokens_input tokens_output tokens_reasoning tokens_cache_read tokens_cache_write cost session.agent session.model";

	assert.deepEqual(normalizeSearchQuery(input), {
		query:
			"agent|model|tokens_input|tokens_output|tokens_reasoning|tokens_cache_read|tokens_cache_write|cost|session.agent|session.model",
		normalized: true,
	});
});

test("preserves explicit OR and non-list queries", () => {
	assert.deepEqual(normalizeSearchQuery("auth | login | session"), {
		query: "auth|login|session",
		normalized: false,
	});
	assert.deepEqual(normalizeSearchQuery("where is the login handler?"), {
		query: "where is the login handler?",
		normalized: false,
	});
	assert.deepEqual(normalizeSearchQuery("GET /v1/orders"), {
		query: "GET /v1/orders",
		normalized: false,
	});
	assert.deepEqual(normalizeSearchQuery("authenticateUser"), {
		query: "authenticateUser",
		normalized: false,
	});
});
