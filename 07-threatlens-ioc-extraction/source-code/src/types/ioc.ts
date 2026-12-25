export type BuiltinIocType =
  | 'ipv4'
  | 'ipv6'
  | 'url'
  | 'domain'
  | 'email'
  | 'md5'
  | 'sha1'
  | 'sha256';

export type IocType = BuiltinIocType | 'custom';

export type IocCategoryFilter = 'all' | 'ip' | 'url' | 'domain' | 'email' | 'hash' | 'custom';

export type DefangStyle = 'standard' | 'strict' | 'parens';

export type OutputViewMode = 'table' | 'markdown' | 'json' | 'list';

export type WorkspaceTab =
  | 'workbench'
  | 'dashboard'
  | 'rules'
  | 'allowlist'
  | 'reports'
  | 'samples';

export interface SourceOccurrence {
  lineNumber: number;
  rawMatch: string;
  lineText: string;
}

export interface ExtractedIoc {
  id: string;
  type: IocType;
  typeLabel: string;
  customRuleName?: string;
  canonical: string; // refanged, normalized value (never rendered as clickable link)
  defanged: string; // defanged safe representation
  count: number;
  lines: number[];
  occurrences: SourceOccurrence[];
  isPrivateIp: boolean;
  isNestedInUrl: boolean;
  isAllowlisted: boolean;
  allowlistMatch?: string;
  wasAlreadyDefanged: boolean;
}

export interface ExtractionOptions {
  defangStyle: DefangStyle;
  excludePrivateIps: boolean;
  skipUrlDomains: boolean;
  applyAllowlist: boolean;
  enabledTypes: Record<BuiltinIocType, boolean>;
  customRules: CustomRegexRule[];
  allowlist: string[];
}

export interface CustomRegexRule {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  enabled: boolean;
  defangMatches: boolean;
}

export interface BuiltinRuleMeta {
  type: BuiltinIocType;
  label: string;
  category: IocCategoryFilter;
  description: string;
  patternDisplay: string;
  exampleIn: string;
  exampleOut: string;
}

export interface ExtractionResult {
  items: ExtractedIoc[];
  allExtractedCount: number; // before allowlist/private/url-domain filters
  totalRawHits: number;
  duplicatesRemoved: number;
  filteredOutCount: number;
  suppressedPrivateIps: number;
  suppressedNestedDomains: number;
  suppressedAllowlist: number;
  typeCounts: Record<IocType, number>;
  lineCount: number;
  charCount: number;
  customRuleErrors: Record<string, string>;
}

export interface MarkdownExportOptions {
  includeType: boolean;
  includeCount: boolean;
  includeLines: boolean;
  includeNotes: boolean;
  includeHeaderSummary: boolean;
  defangOutput: boolean;
}

export interface JsonExportOptions {
  structure: 'flat' | 'grouped';
  pretty: boolean;
  includeMetadata: boolean;
  includeLines: boolean;
  includeNotes: boolean;
  defangOutput: boolean;
}

export interface SampleDataset {
  id: string;
  title: string;
  sourceType: string;
  summary: string;
  content: string;
}
