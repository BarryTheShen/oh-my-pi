import { expect, test } from "bun:test";
import * as path from "node:path";

const SRC = path.resolve(import.meta.dir, "../../src");

// Each browser tab keeps a worker with a JS heap of its own, and resolving file paths there used to load
// every internal URL handler, and with them most of the agent. Any import that brings them back fails here.
test("a tab worker resolves plain paths without the internal URL handlers; the first URL loads them", async () => {
	const script = `
		require(${JSON.stringify(`${SRC}/tools/browser/tab-worker.ts`)});
		const { isInternalUrlPath, resolveToCwd } = require(${JSON.stringify(`${SRC}/tools/path-utils.ts`)});
		const heavy = /[\\\\/](internal-urls[\\\\/](builtin-handlers|index|mcp-protocol|skill-protocol)|tools[\\\\/]approval)\\.ts$/;
		const loaded = () => Object.keys(require.cache).some(file => heavy.test(file));
		const resolved = ["shot.png", "@/tmp/a:b.png", "~/x"].map(file => resolveToCwd(file, "/work"));
		const drive = isInternalUrlPath("C:/shot.png");
		const before = loaded();
		let refused = "";
		try { resolveToCwd("local://shot.png", "/work"); } catch (error) { refused = error.message; }
		console.log(JSON.stringify({ resolved, drive, before, refused, url: isInternalUrlPath("local:/shot.png"), after: loaded() }));
	`;
	const child = Bun.spawn([process.execPath, "-e", script], {
		env: { ...process.env, HOME: "/home/someone" },
		stdout: "pipe",
		stderr: "inherit",
	});
	const result = JSON.parse(await new Response(child.stdout).text());
	expect(result).toEqual({
		resolved: ["/work/shot.png", "/tmp/a:b.png", "/home/someone/x"],
		drive: false,
		before: false,
		refused: expect.stringContaining("must be resolved through the proper protocol handler"),
		url: true,
		after: true,
	});
});
