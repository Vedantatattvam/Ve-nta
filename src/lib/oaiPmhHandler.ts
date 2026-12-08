/**
 * OAI-PMH 2.0 (Open Archives Initiative Protocol for Metadata Harvesting)
 * Standards-compliant XML responder for Vedāntatattvam Digital Archive.
 *
 * Implements all six required OAI-PMH 2.0 verbs over GET and POST:
 *   - Identify
 *   - ListMetadataFormats
 *   - ListSets
 *   - ListIdentifiers
 *   - ListRecords
 *   - GetRecord
 *
 * Metadata format: oai_dc (Dublin Core XML)
 * Base URL: https://vedantatattvam.com/api/oai (alias: /oai)
 */

import {
  OAI_ADMIN_EMAIL,
  OAI_EARLIEST_DATESTAMP,
  OAI_RECORDS,
  OAI_REPOSITORY_DOMAIN,
  OAI_SETS,
  OaiCatalogRecord,
} from "../data/oaiCatalogRecords";

const CANONICAL_BASE_URL = `https://${OAI_REPOSITORY_DOMAIN}/api/oai`;
const VALID_VERBS = new Set([
  "Identify",
  "ListMetadataFormats",
  "ListSets",
  "ListIdentifiers",
  "ListRecords",
  "GetRecord",
]);

const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;
const DATETIME_UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

/** Escape XML 1.0 entities and strip disallowed control characters. */
function escapeXml(value: string): string {
  return String(value ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function nowUtcIso(): string {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function parseOaiDate(
  val: string,
  bound: "from" | "until"
): { ms: number; granularity: "day" | "second" } | null {
  if (DATE_ONLY_RE.test(val)) {
    const suffix = bound === "from" ? "T00:00:00Z" : "T23:59:59Z";
    const ms = Date.parse(`${val}${suffix}`);
    if (Number.isNaN(ms)) return null;
    // Verify calendar validity (e.g. reject 2026-02-31)
    if (new Date(ms).toISOString().slice(0, 10) !== val) return null;
    return { ms, granularity: "day" };
  }
  if (DATETIME_UTC_RE.test(val)) {
    const ms = Date.parse(val);
    if (Number.isNaN(ms)) return null;
    if (new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z") !== val) return null;
    return { ms, granularity: "second" };
  }
  return null;
}

function wrapEnvelope(params: {
  baseUrl: string;
  requestAttrs?: Record<string, string>;
  bodyXml: string;
}): string {
  const attrs = params.requestAttrs
    ? Object.entries(params.requestAttrs)
        .filter(([, v]) => v !== undefined && v !== "")
        .map(([k, v]) => ` ${k}="${escapeXml(v)}"`)
        .join("")
    : "";

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<OAI-PMH xmlns="http://www.openarchives.org/OAI/2.0/"`,
    `         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
    `         xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/ http://www.openarchives.org/OAI/2.0/OAI-PMH.xsd">`,
    `  <responseDate>${nowUtcIso()}</responseDate>`,
    `  <request${attrs}>${escapeXml(params.baseUrl)}</request>`,
    params.bodyXml,
    `</OAI-PMH>`,
  ].join("\n");
}

function errorXml(
  baseUrl: string,
  code:
    | "badArgument"
    | "badResumptionToken"
    | "badVerb"
    | "cannotDisseminateFormat"
    | "idDoesNotExist"
    | "noRecordsMatch",
  message: string,
  echoAttrs?: Record<string, string>
): string {
  // OAI-PMH v2.0 §3.2: omit attributes on <request> when error is badVerb or badArgument
  const includeAttrs = code !== "badVerb" && code !== "badArgument";
  return wrapEnvelope({
    baseUrl,
    requestAttrs: includeAttrs ? echoAttrs : undefined,
    bodyXml: `  <error code="${code}">${escapeXml(message)}</error>`,
  });
}

function renderHeader(rec: OaiCatalogRecord, indent = "    "): string {
  const lines = [
    `${indent}<header>`,
    `${indent}  <identifier>${escapeXml(rec.oaiIdentifier)}</identifier>`,
    `${indent}  <datestamp>${escapeXml(rec.datestamp)}</datestamp>`,
  ];
  for (const spec of rec.setSpecs) {
    lines.push(`${indent}  <setSpec>${escapeXml(spec)}</setSpec>`);
  }
  lines.push(`${indent}</header>`);
  return lines.join("\n");
}

function renderRecord(rec: OaiCatalogRecord, indent = "    "): string {
  const lines = [
    `${indent}<record>`,
    renderHeader(rec, `${indent}  `),
    `${indent}  <metadata>`,
    `${indent}    <oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/"`,
    `${indent}               xmlns:dc="http://purl.org/dc/elements/1.1/"`,
    `${indent}               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
    `${indent}               xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai_dc/ http://www.openarchives.org/OAI/2.0/oai_dc.xsd">`,
    `${indent}      <dc:title>${escapeXml(rec.title)}</dc:title>`,
  ];

  if (rec.originalScriptTitle && rec.originalScriptTitle !== rec.title) {
    lines.push(`${indent}      <dc:title>${escapeXml(rec.originalScriptTitle)}</dc:title>`);
  }
  if (rec.creator) {
    lines.push(`${indent}      <dc:creator>${escapeXml(rec.creator)}</dc:creator>`);
  }
  for (const subj of rec.subjects) {
    lines.push(`${indent}      <dc:subject>${escapeXml(subj)}</dc:subject>`);
  }
  if (rec.description) {
    lines.push(`${indent}      <dc:description>${escapeXml(rec.description)}</dc:description>`);
  }
  if (rec.publisher) {
    lines.push(`${indent}      <dc:publisher>${escapeXml(rec.publisher)}</dc:publisher>`);
  }
  if (rec.contributor) {
    lines.push(`${indent}      <dc:contributor>${escapeXml(rec.contributor)}</dc:contributor>`);
  }
  if (rec.date) {
    lines.push(`${indent}      <dc:date>${escapeXml(rec.date)}</dc:date>`);
  }
  lines.push(`${indent}      <dc:type>${escapeXml(rec.type)}</dc:type>`);
  for (const fmt of rec.formats) {
    lines.push(`${indent}      <dc:format>${escapeXml(fmt)}</dc:format>`);
  }
  for (const id of rec.identifiers) {
    lines.push(`${indent}      <dc:identifier>${escapeXml(id)}</dc:identifier>`);
  }
  if (rec.source) {
    lines.push(`${indent}      <dc:source>${escapeXml(rec.source)}</dc:source>`);
  }
  for (const lang of rec.languages) {
    lines.push(`${indent}      <dc:language>${escapeXml(lang)}</dc:language>`);
  }
  if (rec.coverage) {
    lines.push(`${indent}      <dc:coverage>${escapeXml(rec.coverage)}</dc:coverage>`);
  }
  if (rec.rights) {
    lines.push(`${indent}      <dc:rights>${escapeXml(rec.rights)}</dc:rights>`);
  }

  lines.push(
    `${indent}    </oai_dc:dc>`,
    `${indent}  </metadata>`,
    `${indent}</record>`
  );
  return lines.join("\n");
}

function findIllegalArgs(
  params: Record<string, string>,
  allowed: Set<string>
): string[] {
  return Object.keys(params).filter((k) => !allowed.has(k));
}

export function buildOaiPmhResponse(
  rawParams: Record<string, unknown>,
  baseUrlOverride?: string
): string {
  const baseUrl = baseUrlOverride || CANONICAL_BASE_URL;

  // Reject duplicate query arguments (Express parses duplicates as arrays)
  const params: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawParams || {})) {
    if (k === "route") continue; // Ignore internal Vercel rewrite param if forwarded
    if (Array.isArray(v)) {
      return errorXml(baseUrl, "badArgument", `Repeated argument: "${k}".`);
    }
    if (v !== undefined && v !== null) {
      params[k] = String(v).trim();
    }
  }

  const verb = params.verb;
  if (!verb || !VALID_VERBS.has(verb)) {
    return errorXml(
      baseUrl,
      "badVerb",
      verb
        ? `Illegal OAI-PMH verb: "${verb}".`
        : "Missing required OAI-PMH verb argument."
    );
  }

  // 1. Identify
  if (verb === "Identify") {
    const illegal = findIllegalArgs(params, new Set(["verb"]));
    if (illegal.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Identify does not accept extra arguments: ${illegal.join(", ")}.`
      );
    }
    const sampleId = OAI_RECORDS[0]?.oaiIdentifier || `oai:${OAI_REPOSITORY_DOMAIN}:isopanisad`;
    const bodyXml = [
      `  <Identify>`,
      `    <repositoryName>Vedāntatattvam Digital Library &amp; Classical Archive</repositoryName>`,
      `    <baseURL>${escapeXml(baseUrl)}</baseURL>`,
      `    <protocolVersion>2.0</protocolVersion>`,
      `    <adminEmail>${escapeXml(OAI_ADMIN_EMAIL)}</adminEmail>`,
      `    <earliestDatestamp>${escapeXml(OAI_EARLIEST_DATESTAMP)}</earliestDatestamp>`,
      `    <deletedRecord>no</deletedRecord>`,
      `    <granularity>YYYY-MM-DDThh:mm:ssZ</granularity>`,
      `    <description>`,
      `      <oai-identifier xmlns="http://www.openarchives.org/OAI/2.0/oai-identifier"`,
      `                      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
      `                      xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai-identifier http://www.openarchives.org/OAI/2.0/oai-identifier.xsd">`,
      `        <scheme>oai</scheme>`,
      `        <repositoryIdentifier>${escapeXml(OAI_REPOSITORY_DOMAIN)}</repositoryIdentifier>`,
      `        <delimiter>:</delimiter>`,
      `        <sampleIdentifier>${escapeXml(sampleId)}</sampleIdentifier>`,
      `      </oai-identifier>`,
      `    </description>`,
      `  </Identify>`,
    ].join("\n");
    return wrapEnvelope({ baseUrl, requestAttrs: { verb }, bodyXml });
  }

  // 2. ListMetadataFormats
  if (verb === "ListMetadataFormats") {
    const illegal = findIllegalArgs(params, new Set(["verb", "identifier"]));
    if (illegal.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for ListMetadataFormats: ${illegal.join(", ")}.`
      );
    }
    if (params.identifier) {
      const found = OAI_RECORDS.find((r) => r.oaiIdentifier === params.identifier);
      if (!found) {
        return errorXml(
          baseUrl,
          "idDoesNotExist",
          `No record matches identifier "${params.identifier}".`,
          params
        );
      }
    }
    const bodyXml = [
      `  <ListMetadataFormats>`,
      `    <metadataFormat>`,
      `      <metadataPrefix>oai_dc</metadataPrefix>`,
      `      <schema>http://www.openarchives.org/OAI/2.0/oai_dc.xsd</schema>`,
      `      <metadataNamespace>http://www.openarchives.org/OAI/2.0/oai_dc/</metadataNamespace>`,
      `    </metadataFormat>`,
      `  </ListMetadataFormats>`,
    ].join("\n");
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }

  // 3. ListSets
  if (verb === "ListSets") {
    const illegal = findIllegalArgs(params, new Set(["verb", "resumptionToken"]));
    if (illegal.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for ListSets: ${illegal.join(", ")}.`
      );
    }
    if (params.resumptionToken) {
      return errorXml(
        baseUrl,
        "badResumptionToken",
        "Invalid or expired resumptionToken.",
        params
      );
    }
    const setXml = OAI_SETS.map(
      (s) =>
        `    <set>\n      <setSpec>${escapeXml(s.setSpec)}</setSpec>\n      <setName>${escapeXml(s.setName)}</setName>\n    </set>`
    ).join("\n");
    const bodyXml = `  <ListSets>\n${setXml}\n  </ListSets>`;
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }

  // 4. GetRecord
  if (verb === "GetRecord") {
    const illegal = findIllegalArgs(
      params,
      new Set(["verb", "identifier", "metadataPrefix"])
    );
    if (illegal.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for GetRecord: ${illegal.join(", ")}.`
      );
    }
    if (!params.identifier || !params.metadataPrefix) {
      return errorXml(
        baseUrl,
        "badArgument",
        "GetRecord requires both identifier and metadataPrefix arguments."
      );
    }
    if (params.metadataPrefix !== "oai_dc") {
      return errorXml(
        baseUrl,
        "cannotDisseminateFormat",
        `Unsupported metadataPrefix "${params.metadataPrefix}". Supported format: oai_dc.`,
        params
      );
    }
    const record = OAI_RECORDS.find((r) => r.oaiIdentifier === params.identifier);
    if (!record) {
      return errorXml(
        baseUrl,
        "idDoesNotExist",
        `No record matches identifier "${params.identifier}".`,
        params
      );
    }
    const bodyXml = `  <GetRecord>\n${renderRecord(record, "    ")}\n  </GetRecord>`;
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }

  // 5 & 6. ListIdentifiers / ListRecords
  const allowedListArgs = new Set([
    "verb",
    "metadataPrefix",
    "from",
    "until",
    "set",
    "resumptionToken",
  ]);
  const illegal = findIllegalArgs(params, allowedListArgs);
  if (illegal.length > 0) {
    return errorXml(
      baseUrl,
      "badArgument",
      `Illegal argument(s) for ${verb}: ${illegal.join(", ")}.`
    );
  }
  if (params.resumptionToken) {
    if (Object.keys(params).length > 2) {
      return errorXml(
        baseUrl,
        "badArgument",
        "resumptionToken is an exclusive argument and cannot be combined with other parameters."
      );
    }
    return errorXml(
      baseUrl,
      "badResumptionToken",
      "Invalid or expired resumptionToken.",
      params
    );
  }
  if (!params.metadataPrefix) {
    return errorXml(
      baseUrl,
      "badArgument",
      `${verb} requires the metadataPrefix argument (e.g. metadataPrefix=oai_dc).`
    );
  }
  if (params.metadataPrefix !== "oai_dc") {
    return errorXml(
      baseUrl,
      "cannotDisseminateFormat",
      `Unsupported metadataPrefix "${params.metadataPrefix}". Supported format: oai_dc.`,
      params
    );
  }

  let fromParsed: { ms: number; granularity: "day" | "second" } | null = null;
  let untilParsed: { ms: number; granularity: "day" | "second" } | null = null;
  if (params.from) {
    fromParsed = parseOaiDate(params.from, "from");
    if (!fromParsed) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Invalid "from" datestamp: "${params.from}". Expected YYYY-MM-DD or YYYY-MM-DDThh:mm:ssZ.`
      );
    }
  }
  if (params.until) {
    untilParsed = parseOaiDate(params.until, "until");
    if (!untilParsed) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Invalid "until" datestamp: "${params.until}". Expected YYYY-MM-DD or YYYY-MM-DDThh:mm:ssZ.`
      );
    }
  }
  if (fromParsed && untilParsed) {
    if (fromParsed.granularity !== untilParsed.granularity) {
      return errorXml(
        baseUrl,
        "badArgument",
        'The "from" and "until" arguments must have the same granularity.'
      );
    }
    if (fromParsed.ms > untilParsed.ms) {
      return errorXml(
        baseUrl,
        "badArgument",
        'The "from" datestamp must be earlier than or equal to "until".'
      );
    }
  }

  const matches = OAI_RECORDS.filter((rec) => {
    if (params.set && !rec.setSpecs.includes(params.set)) return false;
    const recMs = Date.parse(rec.datestamp);
    if (fromParsed && recMs < fromParsed.ms) return false;
    if (untilParsed && recMs > untilParsed.ms) return false;
    return true;
  });

  if (matches.length === 0) {
    return errorXml(
      baseUrl,
      "noRecordsMatch",
      "No records match the specified set and/or datestamp filters.",
      params
    );
  }

  if (verb === "ListIdentifiers") {
    const inner = matches.map((r) => renderHeader(r, "    ")).join("\n");
    return wrapEnvelope({
      baseUrl,
      requestAttrs: params,
      bodyXml: `  <ListIdentifiers>\n${inner}\n  </ListIdentifiers>`,
    });
  }

  const inner = matches.map((r) => renderRecord(r, "    ")).join("\n");
  return wrapEnvelope({
    baseUrl,
    requestAttrs: params,
    bodyXml: `  <ListRecords>\n${inner}\n  </ListRecords>`,
  });
}
