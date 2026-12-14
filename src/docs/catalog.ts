import { coreGroup } from "./core";
import { cliGroup } from "./cli";
import { agentsGroup } from "./agents";
import { platformGroup } from "./platform";
import { desktopGroup } from "./desktop";
import { pilotGroup } from "./pilot";
import { extrasGroup } from "./extras";
import type { DocArticle, DocGroup } from "./types";

export const DOC_GROUPS: DocGroup[] = [coreGroup, cliGroup, agentsGroup, platformGroup, desktopGroup, pilotGroup, extrasGroup];
export const ALL_DOCS: DocArticle[] = DOC_GROUPS.flatMap((group) => group.items);
export const DOCS_UPDATED = "14 December 2026";
