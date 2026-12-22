// Validates the Crail plugin marketplace, plugins, Skills and source field maps.
// Run: node tools/build.ts   (Node 23.6+ runs TypeScript directly)
// Set SKIP_CLAUDE_VALIDATE=1 to skip `claude plugin validate --strict`.
// CRAIL_API_SURFACE   path to the API's mcp-tools.json (default ../api-crail-ai/mcp-tools.json); when absent,
//                     tool, type and argument checks are skipped.
// --export FILE       also write the Skills catalog (every Skill's files) that the API serves
//                     as ready-to-upload zips, e.g. ../api-crail-ai/skills/catalog.json
// --check-export FILE fail if FILE is not what --export would write
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = join(import.meta.dirname, "..");
const errors: string[] = [];
const notes: string[] = [];
const err = (file: string, msg: string) => errors.push(`${relative(root, file)}: ${msg}`);

const readJson = (file: string): any => {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    err(file, `invalid JSON (${(e as Error).message})`);
    return undefined;
  }
};

// The API surface (tool names, groups, connectors) comes from the API's `crail tools` output,
// mcp-tools.json; record types and argument names Skills may mention come from skills/api-surface.json
// next to it. Override the location with CRAIL_API_SURFACE=/path/to/mcp-tools.json. Without it, tool,
// type and argument checks are skipped and everything else is still validated.
const surfaceFile = resolve(process.env.CRAIL_API_SURFACE ?? join(root, "../api-crail-ai/mcp-tools.json"));
const extrasFile = join(dirname(surfaceFile), "skills/api-surface.json");
const haveSurface = existsSync(surfaceFile);
const surface = haveSurface ? readJson(surfaceFile) ?? {} : {};
const extras = haveSurface && existsSync(extrasFile) ? readJson(extrasFile) ?? {} : {};
if (!haveSurface) notes.push(`API surface not found at ${surfaceFile}; skipped tool, type and argument checks (set CRAIL_API_SURFACE to enable)`);
else if (!existsSync(extrasFile)) notes.push(`${extrasFile} not found; skipped type checks, argument names come from tool schemas only`);
const checkSurface = haveSurface;
const checkTypes = haveSurface && Array.isArray(extras.types);
const available = new Set<string>((surface.tools ?? []).map((t: any) => t.name));
const planned = new Set<string>(extras.planned ?? []);
const types = new Set<string>(extras.types ?? []);
const args = new Set<string>(extras.arguments ?? []);
// Argument and field names also come from every tool's input schema.
const addProps = (x: any): void => {
  if (Array.isArray(x)) return x.forEach(addProps);
  if (!x || typeof x !== "object") return;
  for (const [k, v] of Object.entries(x)) {
    if (k === "properties" && v && typeof v === "object") for (const p of Object.keys(v)) args.add(p);
    addProps(v);
  }
};
addProps(surface.tools ?? []);
const families = new Set([...available, ...planned].map((t) => t.split("_")[0]));

// Every available tool is in exactly one group (the API's connectors: /mcp/g/{group}).
const groupOf = new Map<string, string>();
for (const g of surface.groups ?? []) {
  if (!g.tools?.length) err(surfaceFile, `group ${g.group} has no tools`);
  for (const t of g.tools ?? []) {
    if (groupOf.has(t)) err(surfaceFile, `${t} is in groups ${groupOf.get(t)} and ${g.group}`);
    groupOf.set(t, g.group);
    if (!available.has(t)) err(surfaceFile, `group ${g.group} lists ${t}, which is not available`);
  }
}
if (haveSurface)
  for (const t of available) if (!groupOf.has(t)) err(surfaceFile, `${t} is in no group`);
const groupNames = new Set<string>((surface.groups ?? []).map((g: any) => g.group));
for (const c of surface.composites ?? [])
  for (const g of c.groups ?? [])
    if (!groupNames.has(g)) err(surfaceFile, `connector ${c.name} names unknown group ${g}`);

function frontmatter(file: string, text: string): Record<string, string> | undefined {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return void err(file, "missing YAML frontmatter");
  const out: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z][a-z-]*):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
    else if (line.trim()) err(file, `unsupported frontmatter line: ${line}`);
  }
  return out;
}

function checkSkill(dir: string, plugin: string) {
  const file = join(dir, "SKILL.md");
  if (!existsSync(file)) return err(dir, "skill directory without SKILL.md");
  const text = readFileSync(file, "utf8");
  const fm = frontmatter(file, text);
  if (!fm) return;
  const name = dir.split("/").pop()!;
  if (fm.name !== name) err(file, `name "${fm.name}" must match its directory "${name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name ?? "") || (fm.name ?? "").length > 64)
    err(file, "name must be lower-case words joined by hyphens, at most 64 characters");
  const d = fm.description ?? "";
  // claude.ai organisation Skill uploads accept at most 200 characters.
  if (d.length < 40 || d.length > 200) err(file, `description must be 40-200 characters (is ${d.length})`);
  if (/[<>]/.test(d)) err(file, "description must not contain angle brackets");
  if (!/\buse (when|whenever)\b/i.test(d)) err(file, "description must say when to use the Skill ('Use when ...')");
  if (text.split("\n").length > 500) err(file, "SKILL.md over 500 lines; move detail into reference files");

  checkText(file, dir, text, `${plugin}/${name}`);
  for (const f of readdirSync(dir)) if (f === "field-map.json") checkFieldMap(join(dir, f));
  if (existsSync(join(dir, "systems"))) checkSystems(join(dir, "systems"), `${plugin}/${name}`);
}

// Tool names in backticks must exist (or be guarded as optional); relative links must resolve.
function checkText(file: string, dir: string, text: string, label: string) {
  if (checkSurface) for (const [, token] of text.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)) {
    if (!families.has(token.split("_")[0]) || available.has(token) || args.has(token)) continue;
    if (planned.has(token)) {
      const guarded = new RegExp(`(If|if|When|when) (an? )?\`${token}\` tool is available`).test(text);
      if (!guarded) err(file, `uses planned tool \`${token}\` without "if a \`${token}\` tool is available" fallback`);
      else notes.push(`${label}: optional planned tool ${token}`);
    } else err(file, `unknown tool \`${token}\``);
  }
  for (const [, link] of text.matchAll(/\]\(([^)#:]+)\)/g)) {
    if (!existsSync(join(dir, link))) err(file, `links to missing file ${link}`);
  }
}

// connect-a-system/systems: one profile (<id>.md) and field map (<id>.json) per system, each listed in INDEX.md
// with the record types its field map brings in; systems with their own Skill have an INDEX row naming that Skill.
function checkSystems(dir: string, label: string) {
  const indexFile = join(dir, "INDEX.md");
  if (!existsSync(indexFile)) return err(dir, "missing INDEX.md");
  const index = readFileSync(indexFile, "utf8");
  checkText(indexFile, dir, index, label);
  const rows = new Map<string, string[]>();
  for (const line of index.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    if (cells.length < 6 || cells[1] === "id" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cells[1])) continue;
    const id = cells[1];
    if (rows.has(id)) err(indexFile, `system ${id} listed twice`);
    const link = cells[cells.length - 2];
    if (link === `[profile](${id}.md)`) rows.set(id, cells[cells.length - 3].split(",").map((t) => t.trim()));
    else if (/\*\*source-[a-z0-9-]+\*\*/.test(link)) {
      rows.set(id, []);
      // A system with its own Skill: that Skill must exist, and the row must list what its field map brings in.
      const skill = link.match(/\*\*(source-[a-z0-9-]+)\*\*/)![1];
      const own = join(dir, "..", "..", skill, "field-map.json");
      if (!existsSync(join(dir, "..", "..", skill, "SKILL.md"))) err(indexFile, `${id}: no Skill named ${skill} in this plugin`);
      else if (existsSync(own)) {
        const mapped = [...new Set<string>((readJson(own)?.objects ?? []).map((o: any) => o.crail_type))].sort().join(", ");
        const listed = [...new Set(cells[cells.length - 3].split(",").map((t) => t.trim()))].sort().join(", ");
        if (mapped !== listed) err(indexFile, `${id}: row lists "${listed}" but ${skill} brings in "${mapped}"`);
      }
    }
    else err(indexFile, `${id}: last column must be [profile](${id}.md) or name a dedicated **source-...** Skill`);
  }
  const files = readdirSync(dir).filter((f) => f !== "INDEX.md");
  const ids = new Set(files.map((f) => f.replace(/\.(md|json)$/, "")));
  for (const f of files) if (!/^[a-z0-9]+(-[a-z0-9]+)*\.(md|json)$/.test(f)) err(join(dir, f), "unexpected file name");
  for (const id of ids) {
    const md = join(dir, `${id}.md`), json = join(dir, `${id}.json`);
    if (!existsSync(md)) err(json, "field map without a profile (.md)");
    if (!existsSync(json)) err(md, "profile without a field map (.json)");
    if (!rows.has(id)) err(indexFile, `no row for ${id}`);
    else if (rows.get(id)!.length === 0) err(indexFile, `${id} has a profile but its row names a dedicated Skill`);
    if (existsSync(md)) checkText(md, dir, readFileSync(md, "utf8"), label);
    if (!existsSync(json)) continue;
    const fm = checkFieldMap(json);
    if (!fm || !rows.get(id)?.length) continue;
    if (fm.system !== id) err(json, `system "${fm.system}" must match the file name "${id}"`);
    for (const o of fm.objects ?? [])
      if (o.crail_type === "person" && !Array.isArray(o.personal)) err(json, `${o.source}: a person map must list its personal fields`);
    const mapped = [...new Set<string>((fm.objects ?? []).map((o: any) => o.crail_type))].sort().join(", ");
    const listed = [...new Set(rows.get(id))].sort().join(", ");
    if (mapped !== listed) err(indexFile, `${id}: row lists "${listed}" but the field map brings in "${mapped}"`);
  }
  for (const [id, t] of rows) if (t.length && !ids.has(id)) err(indexFile, `${id} links to a profile that does not exist`);
}

const personalAttrs = ["full_name", "email", "phone"];
function checkFieldMap(file: string): any {
  const fm = readJson(file);
  if (!fm) return;
  if (typeof fm.system !== "string") err(file, "missing system");
  if (!Array.isArray(fm.objects) || fm.objects.length === 0) return void err(file, "objects must be a non-empty array");
  for (const o of fm.objects) {
    if (checkTypes && !types.has(o.crail_type)) err(file, `unknown crail_type "${o.crail_type}"`);
    if (!Array.isArray(o.match_on) || o.match_on.length === 0) err(file, `${o.source}: match_on is required`);
    // Personal fields mapped for a person must be declared in "personal" (when the map declares it).
    if (o.crail_type === "person" && Array.isArray(o.personal))
      for (const a of personalAttrs)
        if (o.fields && a in o.fields && !o.personal.includes(a)) err(file, `${o.source}: ${a} must be listed in personal`);
  }
  return fm;
}

// Marketplace and plugins
const market = readJson(join(root, ".claude-plugin/marketplace.json"));
const seen = new Set<string>();
for (const entry of market?.plugins ?? []) {
  const pdir = join(root, entry.source);
  const manifestFile = join(pdir, ".claude-plugin/plugin.json");
  if (seen.has(entry.name)) err(join(root, ".claude-plugin/marketplace.json"), `duplicate plugin ${entry.name}`);
  seen.add(entry.name);
  if (!existsSync(manifestFile)) {
    err(manifestFile, "missing plugin manifest");
    continue;
  }
  const manifest = readJson(manifestFile);
  if (!manifest) continue;
  if (manifest.name !== entry.name) err(manifestFile, `name "${manifest.name}" differs from marketplace "${entry.name}"`);
  if (manifest.version !== entry.version) err(manifestFile, `version ${manifest.version} differs from marketplace ${entry.version}`);
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) err(manifestFile, "version must be semver");
  const mcp = join(pdir, ".mcp.json");
  if (existsSync(mcp)) readJson(mcp);
  const skillsDir = join(pdir, "skills");
  if (!existsSync(skillsDir)) err(pdir, "plugin has no skills/ directory");
  else
    for (const s of readdirSync(skillsDir))
      if (statSync(join(skillsDir, s)).isDirectory()) checkSkill(join(skillsDir, s), entry.name);
}
for (const d of readdirSync(join(root, "plugins")))
  if (!seen.has(d)) err(join(root, "plugins", d), "plugin is not listed in the marketplace");

// Claude Code's own validator, strict.
if (!process.env.SKIP_CLAUDE_VALIDATE) {
  const targets = [root, ...[...seen].map((n) => join(root, "plugins", n))];
  for (const t of targets) {
    const r = spawnSync("claude", ["plugin", "validate", "--strict", t], { encoding: "utf8" });
    if (r.error) {
      notes.push("claude CLI not found; skipped claude plugin validate");
      break;
    }
    if (r.status !== 0) err(t, `claude plugin validate --strict failed:\n${r.stdout}${r.stderr}`);
  }
}

for (const n of notes) console.log(`note  ${n}`);
if (errors.length) {
  for (const e of errors) console.error(`error ${e}`);
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`ok    ${seen.size} plugin(s) valid`);

// The catalog: every plugin's Skills with their files, as text, in a stable order.
function listFiles(dir: string, base = dir): string[] {
  return readdirSync(dir)
    .sort()
    .flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? listFiles(p, base) : [relative(base, p)];
    });
}
function catalog() {
  return {
    marketplace: market.name,
    plugins: market.plugins.map((entry: any) => {
      const skillsDir = join(root, entry.source, "skills");
      return {
        name: entry.name,
        description: entry.description,
        version: entry.version,
        skills: readdirSync(skillsDir)
          .sort()
          .filter((s) => statSync(join(skillsDir, s)).isDirectory())
          .map((s) => {
            const dir = join(skillsDir, s);
            const fm = frontmatter(join(dir, "SKILL.md"), readFileSync(join(dir, "SKILL.md"), "utf8"))!;
            return {
              name: s,
              description: fm.description,
              files: listFiles(dir).map((path) => ({ path, content: readFileSync(join(dir, path), "utf8") })),
            };
          }),
      };
    }),
  };
}
const flag = (name: string) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const text = JSON.stringify(catalog(), null, 2) + "\n";
const out = flag("--export");
if (out) {
  writeFileSync(out, text);
  console.log(`wrote ${out}`);
}
const check = flag("--check-export");
if (check && (!existsSync(check) || readFileSync(check, "utf8") !== text)) {
  console.error(`error ${check} is out of date: run node tools/build.ts --export ${check}`);
  process.exit(1);
}
