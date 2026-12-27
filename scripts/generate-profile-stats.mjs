import path from "node:path";
import { fileURLToPath } from "node:url";

const owner = process.env.GITHUB_REPOSITORY_OWNER || "miloishot";
const token = process.env.GITHUB_TOKEN;
const apiRoot = "https://api.github.com";

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": `${owner}-profile-stats`,
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function github(path) {
  const response = await fetch(`${apiRoot}${path}`, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} for ${path}`);
  }
  return response.json();
}

async function searchCount(endpoint, query) {
  const result = await github(`/${endpoint}?q=${encodeURIComponent(query)}&per_page=1`);
  return result.total_count;
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function number(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function text(x, y, value, attributes = "") {
  return `<text x="${x}" y="${y}" ${attributes}>${escapeXml(value)}</text>`;
}

function renderCard({ dark, generatedAt, year, repositories, stars, commits, pullRequests, languages }) {
  const colors = dark
    ? {
        background: "#0d1117",
        border: "#30363d",
        primary: "#f0f6fc",
        secondary: "#8b949e",
        muted: "#6e7681",
        track: "#21262d",
      }
    : {
        background: "#ffffff",
        border: "#d0d7de",
        primary: "#1f2328",
        secondary: "#59636e",
        muted: "#656d76",
        track: "#eaeef2",
      };

  const languageColors = ["#3178c6", "#b07219", "#f1e05a", "#3572A5", "#4F5D95"];
  const topLanguages = languages.slice(0, 5);
  const maxPercentage = topLanguages[0]?.percentage || 1;
  const metricX = [52, 274, 496, 718];
  const metricLabels = ["Owned repos", `Commits in ${year}`, `PRs in ${year}`, "Stars received"];
  const metricValues = [repositories, commits, pullRequests, stars];
  const languageRows = topLanguages.length
    ? topLanguages
        .map((language, index) => {
          const y = 246 + index * 21;
          const width = Math.max(10, (language.percentage / maxPercentage) * 230);
          return [
            text(52, y, language.name, `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="12" font-weight="600" fill="${colors.primary}"`),
            `<rect x="160" y="${y - 11}" width="230" height="8" rx="4" fill="${colors.track}"/>`,
            `<rect x="160" y="${y - 11}" width="${width.toFixed(1)}" height="8" rx="4" fill="${languageColors[index]}"/>`,
            text(410, y, `${language.percentage.toFixed(1)}%`, `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="11" fill="${colors.secondary}"`),
          ].join("");
        })
        .join("")
    : text(52, 250, "No language data returned", `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="12" fill="${colors.secondary}"`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="920" height="380" viewBox="0 0 920 380" role="img" aria-labelledby="title desc">
  <title id="title">GitHub public activity for ${escapeXml(owner)}</title>
  <desc id="desc">${number(commits)} authored commits and ${number(pullRequests)} authored pull requests in ${year}, across ${number(repositories)} public repositories.</desc>
  <rect width="920" height="380" rx="14" fill="${colors.background}" stroke="${colors.border}"/>
  ${text(52, 42, "Public activity", `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="21" font-weight="700" fill="${colors.primary}"`)}
  ${text(52, 66, `${owner} - generated ${generatedAt}`, `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="12" fill="${colors.secondary}"`)}
  ${metricValues
    .map(
      (value, index) =>
        `${text(metricX[index], 116, number(value), `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="28" font-weight="700" fill="${colors.primary}"`)}${text(metricX[index], 140, metricLabels[index], `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="12" fill="${colors.secondary}"`)}`,
    )
    .join("")}
  <line x1="52" y1="174" x2="868" y2="174" stroke="${colors.border}"/>
  ${text(52, 207, "Top languages in owned public repositories", `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="15" font-weight="700" fill="${colors.primary}"`)}
  ${languageRows}
  ${text(52, 360, "Forks excluded from languages - counts come from the GitHub public API - refreshed daily", `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="11" fill="${colors.muted}"`)}
</svg>
`;
}

const today = new Date();
const generatedAt = today.toISOString().slice(0, 10);
const year = today.getUTCFullYear();
const yearStart = `${year}-01-01`;
const repositories = await github(`/users/${owner}/repos?per_page=100&type=owner&sort=updated`);
const ownedRepositories = repositories.filter((repository) => !repository.fork);
const [commits, pullRequests] = await Promise.all([
  searchCount("search/commits", `author:${owner} author-date:>=${yearStart}`),
  searchCount("search/issues", `author:${owner} type:pr created:>=${yearStart}`),
]);

const stars = repositories.reduce((total, repository) => total + repository.stargazers_count, 0);
const languageTotals = new Map();
await Promise.all(
  ownedRepositories.map(async (repository) => {
    const languages = await github(`/repos/${repository.full_name}/languages`);
    for (const [name, bytes] of Object.entries(languages)) {
      languageTotals.set(name, (languageTotals.get(name) || 0) + bytes);
    }
  }),
);

const totalBytes = [...languageTotals.values()].reduce((total, bytes) => total + bytes, 0);
const topLanguages = [...languageTotals.entries()]
  .sort(([, left], [, right]) => right - left)
  .slice(0, 5)
  .map(([name, bytes]) => ({ name, percentage: (bytes / (totalBytes || 1)) * 100 }));

const dark = renderCard({
  dark: true,
  generatedAt,
  year,
  repositories: ownedRepositories.length,
  stars,
  commits,
  pullRequests,
  languages: topLanguages,
});
const light = renderCard({
  dark: false,
  generatedAt,
  year,
  repositories: ownedRepositories.length,
  stars,
  commits,
  pullRequests,
  languages: topLanguages,
});

const outputDir = path.resolve(
  process.env.PROFILE_OUTPUT_DIR || fileURLToPath(new URL("../assets", import.meta.url)),
);
const { mkdir, writeFile } = await import("node:fs/promises");
await mkdir(outputDir, { recursive: true });
await writeFile(path.join(outputDir, "activity-dark.svg"), dark);
await writeFile(path.join(outputDir, "activity-light.svg"), light);

console.log(JSON.stringify({ owner, generatedAt, year, repositories: ownedRepositories.length, stars, commits, pullRequests, languages: topLanguages }));
