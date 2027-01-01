/**
 * OMP's own scheme handlers, for the router to load at its first lookup.
 *
 * Together they reach most of the agent, so nothing else imports this module: a thread that only
 * resolves plain file paths (each browser tab's worker) never pays for them.
 */
import { AgentProtocolHandler } from "./agent-protocol";
import { AttachmentProtocolHandler } from "./attachment-protocol";
import { CfgProtocolHandler } from "./cfg-protocol";
import { ConflictProtocolHandler } from "./conflict-protocol";
import { GitProtocolHandler } from "./git-protocol";
import { HelpProtocolHandler } from "./help-protocol";
import { HistoryProtocolHandler } from "./history-protocol";
import { IssueProtocolHandler, PrProtocolHandler } from "./issue-pr-protocol";
import { LocalProtocolHandler } from "./local-protocol";
import { McpProtocolHandler } from "./mcp-protocol";
import { MemoryProtocolHandler } from "./memory-protocol";
import { MrProtocolHandler } from "./mr-protocol";
import { OmpProtocolHandler } from "./omp-protocol";
import { ProcProtocolHandler } from "./proc-protocol";
import { RuleProtocolHandler } from "./rule-protocol";
import { SecurityProtocolHandler } from "./security-protocol";
import { SessionProtocolHandler } from "./session-protocol";
import { SkillProtocolHandler } from "./skill-protocol";
import { SshProtocolHandler } from "./ssh-protocol";
import type { ProtocolHandler } from "./types";
import { VaultProtocolHandler } from "./vault-protocol";

/** New handlers in system-prompt order (see `InternalUrlRouter.describe`). `urlReference` is the body of `help://read/urls`. */
export function createBuiltinHandlers(urlReference: () => readonly string[]): ProtocolHandler[] {
	return [
		new SkillProtocolHandler(),
		new RuleProtocolHandler(),
		new MemoryProtocolHandler(),
		new AgentProtocolHandler(),
		new HistoryProtocolHandler(),
		new SessionProtocolHandler(),
		new LocalProtocolHandler(),
		new ProcProtocolHandler(),
		new CfgProtocolHandler(),
		new SshProtocolHandler(),
		// Reserved OMP-owned security-analysis namespace; vendor adapters normalize into its store.
		new SecurityProtocolHandler(),
		new VaultProtocolHandler(),
		new IssueProtocolHandler(),
		new PrProtocolHandler(),
		new MrProtocolHandler(),
		new GitProtocolHandler(),
		new McpProtocolHandler(),
		new OmpProtocolHandler(),
		new HelpProtocolHandler(urlReference),
		new AttachmentProtocolHandler(),
		new ConflictProtocolHandler(),
	];
}
