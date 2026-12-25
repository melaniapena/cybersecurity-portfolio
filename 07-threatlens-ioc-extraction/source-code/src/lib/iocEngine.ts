import type {
  BuiltinIocType,
  BuiltinRuleMeta,
  DefangStyle,
  ExtractedIoc,
  ExtractionOptions,
  ExtractionResult,
  IocCategoryFilter,
  IocType,
  JsonExportOptions,
  MarkdownExportOptions,
  SourceOccurrence,
} from '../types/ioc';

// Comprehensive set of common valid IANA TLDs (including safe documentation TLDs)
const VALID_TLDS = new Set([
  'com', 'net', 'org', 'edu', 'gov', 'mil', 'int', 'io', 'co', 'ai', 'app', 'dev',
  'cloud', 'tech', 'info', 'biz', 'xyz', 'top', 'site', 'online', 'shop', 'store',
  'club', 'live', 'pro', 'vip', 'space', 'fun', 'world', 'icu', 'link', 'click',
  'work', 'news', 'today', 'zone', 'email', 'support', 'security', 'network',
  'systems', 'solutions', 'services', 'digital', 'agency', 'media', 'finance',
  'bank', 'win', 'bid', 'loan', 'date', 'stream', 'download', 'review', 'party',
  'trade', 'science', 'faith', 'men', 'racing', 'accountant', 'host', 'press',
  'website', 'pw', 'ws', 'cc', 'tv', 'me', 'gg', 'ly', 'to', 'vc', 'ag', 'bz',
  'cx', 'fm', 'la', 'nu', 'sc', 'st', 'sx', 'tc', 'vg', 'vu', 'tk', 'ml', 'ga',
  'cf', 'gq', 'su', 'onion', 'example', 'invalid', 'test', 'local', 'internal',
  'corp', 'lan', 'home', 'arpa',
  // Country-code TLDs
  'ac', 'ad', 'ae', 'af', 'al', 'am', 'ao', 'ar', 'at', 'au', 'az', 'ba', 'bb',
  'bd', 'be', 'bf', 'bg', 'bh', 'bi', 'bj', 'bm', 'bn', 'bo', 'br', 'bs', 'bt',
  'bw', 'by', 'ca', 'cd', 'cg', 'ch', 'ci', 'ck', 'cl', 'cm', 'cn', 'cr', 'cu',
  'cv', 'cy', 'cz', 'de', 'dj', 'dk', 'dm', 'do', 'dz', 'ec', 'ee', 'eg', 'er',
  'es', 'et', 'eu', 'fi', 'fj', 'fk', 'fo', 'fr', 'ge', 'gh', 'gi', 'gl', 'gm',
  'gn', 'gp', 'gr', 'gt', 'gu', 'gw', 'gy', 'hk', 'hn', 'hr', 'ht', 'hu', 'id',
  'ie', 'il', 'im', 'in', 'iq', 'ir', 'is', 'it', 'je', 'jm', 'jo', 'jp', 'ke',
  'kg', 'kh', 'ki', 'km', 'kn', 'kp', 'kr', 'kw', 'ky', 'kz', 'lb', 'lc', 'li',
  'lk', 'lr', 'ls', 'lt', 'lu', 'lv', 'ma', 'mc', 'mg', 'mk', 'mm', 'mn', 'mo',
  'mp', 'mq', 'mr', 'mt', 'mu', 'mv', 'mw', 'mx', 'my', 'mz', 'na', 'nc', 'ne',
  'nf', 'ng', 'ni', 'nl', 'no', 'np', 'nr', 'nz', 'om', 'pa', 'pe', 'pf', 'pg',
  'ph', 'pk', 'pm', 'pn', 'pr', 'ps', 'pt', 'qa', 're', 'ro', 'ru', 'rw', 'sa',
  'sb', 'sd', 'se', 'sg', 'si', 'sk', 'sl', 'sm', 'sn', 'sr', 'sv', 'sy', 'sz',
  'td', 'tg', 'th', 'tj', 'tl', 'tm', 'tn', 'tr', 'tt', 'tw', 'tz', 'ua', 'ug',
  'uk', 'us', 'uy', 'uz', 'va', 've', 'vi', 'vn', 'wf', 'ye', 'yt', 'za', 'zm',
  'zw',
  // Ambiguous ccTLDs/gTLDs that overlap with common file extensions (handled with extra checks)
  'sh', 'py', 'pl', 'rs', 'md', 'so', 'ms', 'zip', 'mov',
]);

// Extensions that should NOT match as bare 2-label domains (e.g. script.sh, payload.py, report.md)
const AMBIGUOUS_FILE_EXT_TLDS = new Set([
  'sh', 'py', 'pl', 'rs', 'md', 'so', 'ms', 'zip', 'mov', 'cc', 'ai', 'as', 'at', 'be', 'by', 'do', 'id', 'in', 'is', 'it', 'me', 'no', 'to', 'us',
]);

// Strictly file extensions that look like 2-label filenames if they ever sneak in
const COMMON_FILENAME_PREFIXES = new Set([
  'readme', 'license', 'changelog', 'makefile', 'dockerfile', 'index', 'main', 'app',
  'config', 'settings', 'payload', 'dropper', 'loader', 'invoice', 'document', 'report',
  'backup', 'archive', 'install', 'setup', 'update', 'script', 'run', 'start', 'init',
]);

export const BUILTIN_RULES: BuiltinRuleMeta[] = [
  {
    type: 'url',
    label: 'URL',
    category: 'url',
    description: 'Matches HTTP, HTTPS, FTP, and already-defanged hxxp/hxxps URLs with ports, paths, and query parameters.',
    patternDisplay: '(?:https?|hxxps?|ftps?|fxps?)(?::|\\[:\\])\\/\\/[^\\s<>"\'`()\\[\\]{}]+',
    exampleIn: 'https://login-verify.evil-cdn.example/auth?id=44',
    exampleOut: 'hxxps://login-verify[.]evil-cdn[.]example/auth?id=44',
  },
  {
    type: 'ipv4',
    label: 'IPv4',
    category: 'ip',
    description: 'Extracts valid dotted-quad IPv4 addresses (0–255 per octet), including bracketed [.] or (.) notation.',
    patternDisplay: '(?<![\\d.])(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)(?:\\.|\\[\\.\\]|\\(\\.\\))){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)(?![\\d.])',
    exampleIn: '198.51.100.42',
    exampleOut: '198[.]51[.]100[.]42',
  },
  {
    type: 'ipv6',
    label: 'IPv6',
    category: 'ip',
    description: 'Extracts full and compressed IPv6 addresses while excluding plain clock timestamps.',
    patternDisplay: '(?<![a-fA-F0-9:])(?:[a-fA-F0-9]{1,4}:){2,7}[a-fA-F0-9]{0,4}(?![a-fA-F0-9:])',
    exampleIn: '2001:db8:85a3::8a2e:370:7334',
    exampleOut: '2001[:]db8[:]85a3[:][:]8a2e[:]370[:]7334',
  },
  {
    type: 'email',
    label: 'Email',
    category: 'email',
    description: 'Extracts sender, reply-to, and embedded email addresses in raw or [@] defanged form.',
    patternDisplay: '[a-zA-Z0-9._%+-]+(?:@|\\[@\\]|\\(@\\))(?:[a-zA-Z0-9-]+(?:\\.|\\[\\.\\]|\\(\\.\\)))+[a-zA-Z]{2,24}',
    exampleIn: 'billing-alert@secure-payroll.example',
    exampleOut: 'billing-alert[@]secure-payroll[.]example',
  },
  {
    type: 'domain',
    label: 'Domain',
    category: 'domain',
    description: 'Matches FQDNs validated against IANA TLDs while rejecting common filenames like .exe, .log, or .pdf.',
    patternDisplay: '(?<![a-zA-Z0-9@/_-])(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.|\\[\\.\\]|\\(\\.\\)))+[a-zA-Z]{2,24}',
    exampleIn: 'cdn-stage.malicious-relay.example',
    exampleOut: 'cdn-stage[.]malicious-relay[.]example',
  },
  {
    type: 'sha256',
    label: 'SHA-256',
    category: 'hash',
    description: 'Matches 64-character hexadecimal SHA-256 file digests on strict hex boundaries.',
    patternDisplay: '(?<![a-fA-F0-9])[a-fA-F0-9]{64}(?![a-fA-F0-9])',
    exampleIn: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    exampleOut: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  },
  {
    type: 'sha1',
    label: 'SHA-1',
    category: 'hash',
    description: 'Matches 40-character hexadecimal SHA-1 file digests on strict hex boundaries.',
    patternDisplay: '(?<![a-fA-F0-9])[a-fA-F0-9]{40}(?![a-fA-F0-9])',
    exampleIn: '2fd4e1c67a2d28fced849ee1bb76e7391b93eb12',
    exampleOut: '2fd4e1c67a2d28fced849ee1bb76e7391b93eb12',
  },
  {
    type: 'md5',
    label: 'MD5',
    category: 'hash',
    description: 'Matches 32-character hexadecimal MD5 file digests on strict hex boundaries.',
    patternDisplay: '(?<![a-fA-F0-9])[a-fA-F0-9]{32}(?![a-fA-F0-9])',
    exampleIn: '44d88612fea8a8f36de82e1278abb02f',
    exampleOut: '44d88612fea8a8f36de82e1278abb02f',
  },
];

export const TYPE_LABELS: Record<IocType, string> = {
  ipv4: 'IPv4',
  ipv6: 'IPv6',
  url: 'URL',
  domain: 'Domain',
  email: 'Email',
  sha256: 'SHA-256',
  sha1: 'SHA-1',
  md5: 'MD5',
  custom: 'Custom',
};

export function getCategoryForType(type: IocType): IocCategoryFilter {
  if (type === 'ipv4' || type === 'ipv6') return 'ip';
  if (type === 'url') return 'url';
  if (type === 'domain') return 'domain';
  if (type === 'email') return 'email';
  if (type === 'md5' || type === 'sha1' || type === 'sha256') return 'hash';
  return 'custom';
}

/**
 * Refang an indicator into canonical raw form for deduplication and classification.
 */
export function refangValue(raw: string): string {
  return raw
    .replace(/^hxxps(?=\[:\]\/\/|:\/\/|\[:\/\/\])/i, 'https')
    .replace(/^hxxp(?=\[:\]\/\/|:\/\/|\[:\/\/\])/i, 'http')
    .replace(/^fxps(?=\[:\]\/\/|:\/\/|\[:\/\/\])/i, 'ftps')
    .replace(/^fxp(?=\[:\]\/\/|:\/\/|\[:\/\/\])/i, 'ftp')
    .replace(/\[:\/\/\]/g, '://')
    .replace(/\[:\]/g, ':')
    .replace(/\(\:\)/g, ':')
    .replace(/\[\.\]/g, '.')
    .replace(/\(\.\)/g, '.')
    .replace(/\[dot\]/gi, '.')
    .replace(/\[@\]/g, '@')
    .replace(/\(@\)/g, '@')
    .replace(/\[at\]/gi, '@');
}

export function isDefangedInput(raw: string): boolean {
  return /hxxps?|fxps?|\[\.\]|\(\.\)|\[:\]|\[@\]|\(@\)|\[dot\]|\[at\]/i.test(raw);
}

/**
 * Defang a canonical indicator according to the selected style.
 */
export function defangValue(canonical: string, type: IocType, style: DefangStyle): string {
  if (type === 'md5' || type === 'sha1' || type === 'sha256') {
    return canonical;
  }

  const dot = style === 'parens' ? '(.)' : '[.]';
  const at = style === 'parens' ? '(@)' : '[@]';
  const colon = style === 'parens' ? '(:)' : '[:]';

  if (type === 'ipv4') {
    return canonical.replace(/\./g, dot);
  }

  if (type === 'ipv6') {
    return canonical.replace(/:/g, colon);
  }

  if (type === 'domain') {
    return canonical.replace(/\./g, dot);
  }

  if (type === 'email') {
    const atIndex = canonical.indexOf('@');
    if (atIndex === -1) return canonical.replace(/\./g, dot);
    const local = canonical.slice(0, atIndex);
    const domain = canonical.slice(atIndex + 1).replace(/\./g, dot);
    return `${local}${at}${domain}`;
  }

  if (type === 'url') {
    let out = canonical
      .replace(/^https:\/\//i, style === 'strict' ? `hxxps${colon}//` : 'hxxps://')
      .replace(/^http:\/\//i, style === 'strict' ? `hxxp${colon}//` : 'hxxp://')
      .replace(/^ftps:\/\//i, style === 'strict' ? `fxps${colon}//` : 'fxps://')
      .replace(/^ftp:\/\//i, style === 'strict' ? `fxp${colon}//` : 'fxp://');

    // Defang dots in host (and port colon in strict mode) while keeping path readable
    const schemeSep = out.indexOf('//');
    if (schemeSep !== -1) {
      const prefix = out.slice(0, schemeSep + 2);
      const rest = out.slice(schemeSep + 2);
      const pathStart = rest.search(/[/?#]/);
      const authority = pathStart === -1 ? rest : rest.slice(0, pathStart);
      const pathPart = pathStart === -1 ? '' : rest.slice(pathStart);

      let defangedAuthority = authority.replace(/\./g, dot).replace(/@/g, at);
      if (style === 'strict') {
        defangedAuthority = defangedAuthority.replace(/:/g, colon);
      }

      // Also defang any dots inside query/path URLs if they look like domains, or keep safe
      // Standard practice: defanging scheme + host dots renders the link completely inert in every client.
      out = `${prefix}${defangedAuthority}${pathPart}`;
    } else {
      out = out.replace(/\./g, dot);
    }

    return out;
  }

  // Custom rule defanging fallback
  return canonical
    .replace(/^https:\/\//i, style === 'strict' ? `hxxps${colon}//` : 'hxxps://')
    .replace(/^http:\/\//i, style === 'strict' ? `hxxp${colon}//` : 'hxxp://')
    .replace(/\./g, dot)
    .replace(/@/g, at);
}

/**
 * Determine whether an IPv4 or IPv6 address is private, loopback, link-local, or multicast.
 */
export function isPrivateOrReservedIp(ip: string, type: 'ipv4' | 'ipv6'): boolean {
  if (type === 'ipv4') {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
      return false;
    }
    const [a, b] = parts;
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 127) return true; // 127.0.0.0/8 loopback
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 169 && b === 254) return true; // link-local
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
    if (a >= 224) return true; // multicast & reserved
    return false;
  }

  // IPv6 private / loopback / link-local
  const lower = ip.toLowerCase();
  if (lower === '::1' || lower === '::') return true;
  if (lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) return true;
  return false;
}

function isValidIpv4(ip: string): boolean {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    if (part.length > 1 && part.startsWith('0')) return false;
    const n = Number(part);
    return n >= 0 && n <= 255;
  });
}

function isValidIpv6(candidate: string): boolean {
  if (candidate.includes(':::')) return false;
  // Reject clock times like 14:22:09 or 08:16:39
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(candidate)) return false;
  // Reject MAC addresses (6 pairs of 2 hex chars)
  if (/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(candidate)) return false;
  // Must have at least 2 colons
  const colonCount = (candidate.match(/:/g) || []).length;
  if (colonCount < 2 || colonCount > 7) return false;
  // At most one '::'
  const doubleColons = candidate.split('::').length - 1;
  if (doubleColons > 1) return false;
  if (candidate.startsWith(':') && !candidate.startsWith('::')) return false;
  if (candidate.endsWith(':') && !candidate.endsWith('::')) return false;

  const groups = candidate.split(':').filter((g) => g.length > 0);
  if (doubleColons === 0 && groups.length !== 8) return false;
  if (doubleColons === 1 && groups.length >= 8) return false;
  if (groups.length === 0 && candidate !== '::') return false;

  return groups.every((g) => /^[0-9a-fA-F]{1,4}$/.test(g));
}

function cleanUrlTrailingPunctuation(url: string): string {
  let cleaned = url;
  // Strip common enclosing/trailing punctuation unless balanced parentheses exist
  while (cleaned.length > 0) {
    const last = cleaned[cleaned.length - 1];
    if (/[.,;:!?'"<>}\]]/.test(last)) {
      // Preserve trailing ] only if it closes an IPv6 bracket or defang bracket like [.]
      if (last === ']' && (cleaned.endsWith('[.]') || cleaned.endsWith('[:]'))) {
        break;
      }
      cleaned = cleaned.slice(0, -1);
      continue;
    }
    if (last === ')') {
      const opens = (cleaned.match(/\(/g) || []).length;
      const closes = (cleaned.match(/\)/g) || []).length;
      if (closes > opens) {
        cleaned = cleaned.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return cleaned;
}

function normalizeUrlCanonical(refangedUrl: string): string {
  try {
    const parsed = new URL(refangedUrl);
    // Lowercase scheme & hostname, keep path/query case intact
    const protocol = parsed.protocol.toLowerCase();
    const host = parsed.host.toLowerCase();
    const auth = parsed.username
      ? `${parsed.username}${parsed.password ? `:${parsed.password}` : ''}@`
      : '';
    // Keep original path/query without adding extraneous trailing slash if not in source
    const rawAfterHost = refangedUrl.replace(/^[a-zA-Z]+:\/\/[^/?#]+/, '');
    return `${protocol}//${auth}${host}${rawAfterHost}`;
  } catch {
    return refangedUrl.replace(/^[a-zA-Z]+:\/\//, (m) => m.toLowerCase());
  }
}

function extractHostFromUrl(canonicalUrl: string): string | null {
  try {
    const parsed = new URL(canonicalUrl);
    return parsed.hostname.toLowerCase();
  } catch {
    const match = canonicalUrl.match(/^[a-z]+:\/\/(?:[^@/?#]+@)?([^:/?#]+)/i);
    return match ? match[1].toLowerCase() : null;
  }
}

function isValidDomainCandidate(domain: string, hadDefangMarkers: boolean): boolean {
  const lower = domain.toLowerCase();
  if (lower.length > 253 || lower.length < 4) return false;
  if (isValidIpv4(lower)) return false;

  const labels = lower.split('.');
  if (labels.length < 2) return false;

  const tld = labels[labels.length - 1];
  if (!VALID_TLDS.has(tld)) return false;

  // Reject bare 2-label filenames using ambiguous TLDs (e.g., script.sh, payload.py, notes.md)
  if (!hadDefangMarkers && labels.length === 2) {
    if (AMBIGUOUS_FILE_EXT_TLDS.has(tld)) {
      return false;
    }
    if (COMMON_FILENAME_PREFIXES.has(labels[0])) {
      return false;
    }
  }

  // Every label must be valid DNS label (not all digits for TLD, no leading/trailing hyphen)
  return labels.every(
    (label) =>
      label.length >= 1 &&
      label.length <= 63 &&
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label)
  );
}

function isLikelyHash(hex: string): boolean {
  // Reject repeated characters like 0000... or ffff...
  const uniqueChars = new Set(hex.toLowerCase()).size;
  if (uniqueChars < 5) return false;
  // Require at least one hex letter a-f to prevent matching long decimal IDs/timestamps
  return /[a-f]/i.test(hex);
}

function matchesAllowlist(canonical: string, type: IocType, allowlist: string[]): string | undefined {
  if (allowlist.length === 0) return undefined;
  const normalizedTarget = canonical.toLowerCase();

  let hostForUrl = '';
  if (type === 'url') {
    hostForUrl = extractHostFromUrl(canonical) || '';
  } else if (type === 'email') {
    const at = normalizedTarget.indexOf('@');
    hostForUrl = at !== -1 ? normalizedTarget.slice(at + 1) : '';
  }

  for (const rawEntry of allowlist) {
    const entry = refangValue(rawEntry.trim()).toLowerCase();
    if (!entry) continue;

    if (normalizedTarget === entry) return rawEntry;

    if (type === 'domain') {
      if (normalizedTarget === entry || normalizedTarget.endsWith(`.${entry}`)) {
        return rawEntry;
      }
    }

    if ((type === 'url' || type === 'email') && hostForUrl) {
      if (hostForUrl === entry || hostForUrl.endsWith(`.${entry}`)) {
        return rawEntry;
      }
    }
  }

  return undefined;
}

// Compiled regex patterns supporting both raw and already-defanged tokens
const URL_REGEX =
  /(?:https?|hxxps?|ftps?|fxps?)(?::|\[:\])\/\/[^\s<>"'`{}\\]+/gi;

const EMAIL_REGEX =
  /(?<![a-zA-Z0-9._%+-])[a-zA-Z0-9._%+-]{1,64}(?:@|\[@\]|\(@\)|\[at\])(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.|\[\.\]|\(\.\)|\[dot\]))+[a-zA-Z]{2,24}(?![a-zA-Z0-9-])/gi;

const IPV4_REGEX =
  /(?<![\d.])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.|\[\.\]|\(\.\))){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?![\d.])/g;

const IPV6_REGEX =
  /(?<![a-fA-F0-9:])(?:[a-fA-F0-9]{0,4}(?::|\[:\])){2,7}[a-fA-F0-9]{0,4}(?![a-fA-F0-9:])/g;

const DOMAIN_REGEX =
  /(?<![a-zA-Z0-9_.-])(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.|\[\.\]|\(\.\)|\[dot\]))+[a-zA-Z]{2,24}(?![a-zA-Z0-9._-])/gi;

const SHA256_REGEX = /(?<![a-fA-F0-9])[a-fA-F0-9]{64}(?![a-fA-F0-9])/g;
const SHA1_REGEX = /(?<![a-fA-F0-9])[a-fA-F0-9]{40}(?![a-fA-F0-9])/g;
const MD5_REGEX = /(?<![a-fA-F0-9])[a-fA-F0-9]{32}(?![a-fA-F0-9])/g;

export function extractIocs(rawText: string, options: ExtractionOptions): ExtractionResult {
  const emptyCounts: Record<IocType, number> = {
    ipv4: 0,
    ipv6: 0,
    url: 0,
    domain: 0,
    email: 0,
    md5: 0,
    sha1: 0,
    sha256: 0,
    custom: 0,
  };

  if (!rawText.trim()) {
    return {
      items: [],
      allExtractedCount: 0,
      totalRawHits: 0,
      duplicatesRemoved: 0,
      filteredOutCount: 0,
      suppressedPrivateIps: 0,
      suppressedNestedDomains: 0,
      suppressedAllowlist: 0,
      typeCounts: emptyCounts,
      lineCount: 0,
      charCount: 0,
      customRuleErrors: {},
    };
  }

  const lines = rawText.split(/\r?\n/);
  const map = new Map<string, ExtractedIoc>();
  const urlHosts = new Set<string>();
  const emailDomains = new Set<string>();
  const customRuleErrors: Record<string, string> = {};
  let totalRawHits = 0;

  const recordMatch = (
    type: IocType,
    canonical: string,
    rawMatch: string,
    lineNumber: number,
    lineText: string,
    customRuleName?: string,
    defangCustom = true
  ) => {
    totalRawHits += 1;
    const key = customRuleName ? `custom:${customRuleName}:${canonical}` : `${type}:${canonical}`;
    const existing = map.get(key);
    const alreadyDefanged = isDefangedInput(rawMatch);

    if (existing) {
      existing.count += 1;
      if (!existing.lines.includes(lineNumber)) {
        existing.lines.push(lineNumber);
      }
      if (existing.occurrences.length < 12) {
        existing.occurrences.push({ lineNumber, rawMatch, lineText: lineText.trim() });
      }
      if (alreadyDefanged) {
        existing.wasAlreadyDefanged = true;
      }
      return;
    }

    const isPrivateIp =
      type === 'ipv4' || type === 'ipv6' ? isPrivateOrReservedIp(canonical, type) : false;

    const defanged =
      type === 'custom' && !defangCustom
        ? canonical
        : defangValue(canonical, type, options.defangStyle);

    map.set(key, {
      id: key,
      type,
      typeLabel: customRuleName || TYPE_LABELS[type],
      customRuleName,
      canonical,
      defanged,
      count: 1,
      lines: [lineNumber],
      occurrences: [{ lineNumber, rawMatch, lineText: lineText.trim() }],
      isPrivateIp,
      isNestedInUrl: false,
      isAllowlisted: false,
      wasAlreadyDefanged: alreadyDefanged,
    });
  };

  // Pre-compile enabled custom rules safely
  const compiledCustomRules: Array<{
    id: string;
    name: string;
    regex: RegExp;
    defangMatches: boolean;
  }> = [];

  for (const rule of options.customRules) {
    if (!rule.enabled || !rule.pattern.trim()) continue;
    try {
      const safeFlags = rule.flags.includes('g') ? rule.flags : `${rule.flags}g`;
      const regex = new RegExp(rule.pattern, safeFlags);
      compiledCustomRules.push({
        id: rule.id,
        name: rule.name || 'Custom',
        regex,
        defangMatches: rule.defangMatches,
      });
    } catch (err) {
      customRuleErrors[rule.id] = err instanceof Error ? err.message : 'Invalid regular expression';
    }
  }

  lines.forEach((line, idx) => {
    const lineNumber = idx + 1;
    if (!line.trim()) return;

    // Track character spans consumed by URLs & Emails on this line so we know when a domain is nested
    const urlSpans: Array<[number, number]> = [];
    const emailSpans: Array<[number, number]> = [];

    // 1. URLs
    if (options.enabledTypes.url) {
      URL_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = URL_REGEX.exec(line)) !== null) {
        const cleanedRaw = cleanUrlTrailingPunctuation(match[0]);
        if (cleanedRaw.length < 10) continue;
        const refanged = refangValue(cleanedRaw);
        const canonical = normalizeUrlCanonical(refanged);
        const host = extractHostFromUrl(canonical);
        if (host) {
          urlHosts.add(host);
        }
        urlSpans.push([match.index, match.index + cleanedRaw.length]);
        recordMatch('url', canonical, cleanedRaw, lineNumber, line);
      }
    }

    // 2. Emails
    if (options.enabledTypes.email) {
      EMAIL_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = EMAIL_REGEX.exec(line)) !== null) {
        const rawMatch = match[0];
        const refanged = refangValue(rawMatch).toLowerCase();
        const atIdx = refanged.indexOf('@');
        if (atIdx === -1) continue;
        const domainPart = refanged.slice(atIdx + 1);
        if (!isValidDomainCandidate(domainPart, isDefangedInput(rawMatch))) continue;
        emailDomains.add(domainPart);
        emailSpans.push([match.index, match.index + rawMatch.length]);
        recordMatch('email', refanged, rawMatch, lineNumber, line);
      }
    }

    // 3. IPv4
    if (options.enabledTypes.ipv4) {
      IPV4_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = IPV4_REGEX.exec(line)) !== null) {
        const rawMatch = match[0];
        const refanged = refangValue(rawMatch);
        if (!isValidIpv4(refanged)) continue;
        recordMatch('ipv4', refanged, rawMatch, lineNumber, line);
      }
    }

    // 4. IPv6
    if (options.enabledTypes.ipv6) {
      IPV6_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = IPV6_REGEX.exec(line)) !== null) {
        const rawMatch = match[0];
        const refanged = refangValue(rawMatch).toLowerCase();
        if (!isValidIpv6(refanged)) continue;
        recordMatch('ipv6', refanged, rawMatch, lineNumber, line);
      }
    }

    // 5. Domains
    if (options.enabledTypes.domain) {
      DOMAIN_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = DOMAIN_REGEX.exec(line)) !== null) {
        const rawMatch = match[0];
        const start = match.index;
        const end = start + rawMatch.length;
        const insideUrl = urlSpans.some(([s, e]) => start >= s && end <= e);
        const insideEmail = emailSpans.some(([s, e]) => start >= s && end <= e);

        const refanged = refangValue(rawMatch).toLowerCase();
        if (!isValidDomainCandidate(refanged, isDefangedInput(rawMatch))) continue;

        // If inside a URL path segment (like /drop/file.com) rather than the URL host, skip it
        if (insideUrl && !urlHosts.has(refanged)) {
          continue;
        }
        // If inside an email local-part (e.g. first.last@...), skip it
        if (insideEmail && !emailDomains.has(refanged)) {
          continue;
        }

        recordMatch('domain', refanged, rawMatch, lineNumber, line);
      }
    }

    // 6. Hashes (SHA-256 -> SHA-1 -> MD5)
    if (options.enabledTypes.sha256) {
      SHA256_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = SHA256_REGEX.exec(line)) !== null) {
        const val = match[0].toLowerCase();
        if (isLikelyHash(val)) {
          recordMatch('sha256', val, match[0], lineNumber, line);
        }
      }
    }

    if (options.enabledTypes.sha1) {
      SHA1_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = SHA1_REGEX.exec(line)) !== null) {
        const val = match[0].toLowerCase();
        if (isLikelyHash(val)) {
          recordMatch('sha1', val, match[0], lineNumber, line);
        }
      }
    }

    if (options.enabledTypes.md5) {
      MD5_REGEX.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = MD5_REGEX.exec(line)) !== null) {
        const val = match[0].toLowerCase();
        if (isLikelyHash(val)) {
          recordMatch('md5', val, match[0], lineNumber, line);
        }
      }
    }

    // 7. Custom Regex Rules
    for (const custom of compiledCustomRules) {
      custom.regex.lastIndex = 0;
      let match: RegExpExecArray | null;
      let guard = 0;
      while ((match = custom.regex.exec(line)) !== null && guard < 200) {
        guard += 1;
        if (match[0].length === 0) {
          custom.regex.lastIndex += 1;
          continue;
        }
        const rawMatch = match[0].trim();
        if (!rawMatch) continue;
        recordMatch('custom', rawMatch, rawMatch, lineNumber, line, custom.name, custom.defangMatches);
      }
    }
  });

  // Post-process flags: nested URL domains & allowlist
  const allItems = Array.from(map.values()).map((item) => {
    const isNestedInUrl =
      item.type === 'domain' && (urlHosts.has(item.canonical) || emailDomains.has(item.canonical));
    const allowlistMatch = matchesAllowlist(item.canonical, item.type, options.allowlist);
    return {
      ...item,
      isNestedInUrl,
      isAllowlisted: Boolean(allowlistMatch),
      allowlistMatch,
    };
  });

  // Apply active filters and track exact suppression counts
  let suppressedPrivateIps = 0;
  let suppressedNestedDomains = 0;
  let suppressedAllowlist = 0;

  const filteredItems = allItems.filter((item) => {
    const blockedByPrivate = options.excludePrivateIps && item.isPrivateIp;
    const blockedByNested = options.skipUrlDomains && item.isNestedInUrl;
    const blockedByAllowlist = options.applyAllowlist && item.isAllowlisted;

    if (blockedByPrivate) suppressedPrivateIps += 1;
    if (blockedByNested) suppressedNestedDomains += 1;
    if (blockedByAllowlist) suppressedAllowlist += 1;

    return !blockedByPrivate && !blockedByNested && !blockedByAllowlist;
  });

  // Deterministic ordering by category priority, then occurrence count desc, then alphabetical
  const typeOrder: Record<IocType, number> = {
    url: 1,
    domain: 2,
    ipv4: 3,
    ipv6: 4,
    email: 5,
    sha256: 6,
    sha1: 7,
    md5: 8,
    custom: 9,
  };

  filteredItems.sort((a, b) => {
    if (typeOrder[a.type] !== typeOrder[b.type]) {
      return typeOrder[a.type] - typeOrder[b.type];
    }
    if (b.count !== a.count) return b.count - a.count;
    return a.canonical.localeCompare(b.canonical);
  });

  const typeCounts: Record<IocType, number> = { ...emptyCounts };
  for (const item of filteredItems) {
    typeCounts[item.type] += 1;
  }

  return {
    items: filteredItems,
    allExtractedCount: allItems.length,
    totalRawHits,
    duplicatesRemoved: Math.max(0, totalRawHits - allItems.length),
    filteredOutCount: Math.max(0, allItems.length - filteredItems.length),
    suppressedPrivateIps,
    suppressedNestedDomains,
    suppressedAllowlist,
    typeCounts,
    lineCount: lines.length,
    charCount: rawText.length,
    customRuleErrors,
  };
}

function escapeMarkdownCell(val: string): string {
  return val.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function generateMarkdownOutput(
  items: ExtractedIoc[],
  notes: Record<string, string>,
  opts: MarkdownExportOptions,
  defangStyle: DefangStyle
): string {
  if (items.length === 0) {
    return '_No indicators selected for export._';
  }

  const lines: string[] = [];

  if (opts.includeHeaderSummary) {
    const modeLabel = opts.defangOutput ? `Defanged (${defangStyle})` : 'Raw (Fanged)';
    lines.push(`### Extracted Indicators of Compromise (${items.length} unique)`);
    lines.push('');
    lines.push(`Format: ${modeLabel}`);
    lines.push('');
  }

  const headers: string[] = [];
  const aligns: string[] = [];

  if (opts.includeType) {
    headers.push('Type');
    aligns.push(':---');
  }
  headers.push(opts.defangOutput ? 'Indicator (Defanged)' : 'Indicator (Raw)');
  aligns.push(':---');
  if (opts.includeCount) {
    headers.push('Hits');
    aligns.push('---:');
  }
  if (opts.includeLines) {
    headers.push('Lines');
    aligns.push(':---');
  }
  if (opts.includeNotes) {
    headers.push('Analyst Notes');
    aligns.push(':---');
  }

  lines.push(`| ${headers.join(' | ')} |`);
  lines.push(`| ${aligns.join(' | ')} |`);

  for (const item of items) {
    const row: string[] = [];
    const indicatorText = opts.defangOutput ? item.defanged : item.canonical;

    if (opts.includeType) {
      row.push(escapeMarkdownCell(item.typeLabel));
    }
    row.push(`\`${escapeMarkdownCell(indicatorText)}\``);
    if (opts.includeCount) {
      row.push(String(item.count));
    }
    if (opts.includeLines) {
      const lineStr =
        item.lines.length > 5
          ? `${item.lines.slice(0, 5).join(', ')} (+${item.lines.length - 5})`
          : item.lines.join(', ');
      row.push(lineStr);
    }
    if (opts.includeNotes) {
      row.push(escapeMarkdownCell((notes[item.id] || '').trim() || '—'));
    }

    lines.push(`| ${row.join(' | ')} |`);
  }

  return lines.join('\n');
}

export function generateJsonOutput(
  items: ExtractedIoc[],
  notes: Record<string, string>,
  opts: JsonExportOptions,
  defangStyle: DefangStyle
): string {
  const mapRecord = (item: ExtractedIoc) => {
    const base: Record<string, unknown> = {
      type: item.type === 'custom' ? item.typeLabel : item.type,
      indicator: opts.defangOutput ? item.defanged : item.canonical,
      occurrences: item.count,
    };
    if (opts.includeLines) {
      base.lines = item.lines;
    }
    if (opts.includeNotes) {
      base.note = (notes[item.id] || '').trim() || null;
    }
    return base;
  };

  let payload: unknown;

  if (opts.structure === 'grouped') {
    const grouped: Record<string, Array<Record<string, unknown>>> = {};
    for (const item of items) {
      const bucket = item.type === 'custom' ? item.typeLabel : item.type;
      if (!grouped[bucket]) grouped[bucket] = [];
      grouped[bucket].push(mapRecord(item));
    }
    payload = opts.includeMetadata
      ? {
          meta: {
            defanged: opts.defangOutput,
            defang_style: opts.defangOutput ? defangStyle : null,
            total_unique: items.length,
            exported_at: new Date().toISOString(),
          },
          indicators: grouped,
        }
      : grouped;
  } else {
    const flat = items.map(mapRecord);
    payload = opts.includeMetadata
      ? {
          meta: {
            defanged: opts.defangOutput,
            defang_style: opts.defangOutput ? defangStyle : null,
            total_unique: items.length,
            exported_at: new Date().toISOString(),
          },
          indicators: flat,
        }
      : flat;
  }

  return JSON.stringify(payload, null, opts.pretty ? 2 : 0);
}

export function generatePlainListOutput(items: ExtractedIoc[], defangOutput: boolean): string {
  return items.map((item) => (defangOutput ? item.defanged : item.canonical)).join('\n');
}
