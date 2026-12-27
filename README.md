<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img src="./assets/hero-light.svg" width="100%" alt="kahweng — point of sale, payments, the odd desktop pet">
</picture>

<p align="center">
  <a href="https://invoco.org"><img src="https://img.shields.io/badge/invoco.org-000000?style=flat-square&labelColor=000000&color=000000" alt="invoco.org" height="26"></a>
  <a href="mailto:kw11leong@gmail.com"><img src="https://img.shields.io/badge/email-000000?style=flat-square&labelColor=000000&color=000000" alt="email" height="26"></a>
  <a href="https://github.com/miloishot?tab=repositories"><img src="https://img.shields.io/badge/repositories-000000?style=flat-square&labelColor=000000&color=000000" alt="repositories" height="26"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=400&size=17&pause=1600&color=EDEDED&center=true&vCenter=true&width=640&height=34&lines=building+payment+rails+for+F%26B;a+desktop+pet+that+watches+me+code;42+keys%2C+no+regrets">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=400&size=17&pause=1600&color=171717&center=true&vCenter=true&width=640&height=34&lines=building+payment+rails+for+F%26B;a+desktop+pet+that+watches+me+code;42+keys%2C+no+regrets" alt="">
  </picture>
</p>

---

## Building

**[Invoco](https://invoco.org)** — a cloud POS for F&B in Singapore and Malaysia, built landlord-first. The operator who owns the food court gets one view across every stall, and payments are part of the product rather than an integration someone else owns. Multi-tenant Postgres with row-level security enforced end to end, edge functions, self-hosted.

Most of it is private. Everything below is what made sense to open up.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>ganyu-pet</h3>
      <p>A desktop companion that watches your coding agent work. Hooks into Codex and Claude&nbsp;Code lifecycle events, notices when a test fails or a session drags past midnight, and says one line about it.</p>
      <p>Quiet by default. Bring your own sprite.</p>
      <p><code>Electron</code> &nbsp;<code>Node</code> &nbsp;<code>MIT</code></p>
      <a href="https://github.com/miloishot/ganyu-pet">Repository&nbsp;→</a>
    </td>
    <td width="50%" valign="top">
      <h3>kw-zmk-corne_config</h3>
      <p>ZMK firmware for an Eyelash Corne. 42 keys, Windows layout, combos and tap-dances tuned over an embarrassing number of iterations.</p>
      <p>Flashes from a script or ZMK Studio.</p>
      <p><code>ZMK</code> &nbsp;<code>PowerShell</code> &nbsp;<code>Devicetree</code></p>
      <a href="https://github.com/miloishot/kw-zmk-corne_config">Repository&nbsp;→</a>
    </td>
  </tr>
</table>

---

## Selected private builds

These are private projects, but the work behind them does not have to be invisible. The cards below explain the problem, the interesting engineering, and the current shape of each build. Source code, customer data, credentials, private URLs, and production configuration stay private.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Invoco POS</h3>
      <p><strong>Problem</strong><br>A food-court operator needs one operating view across many stalls instead of a separate POS, payment, and back-office workflow for every tenant.</p>
      <p><strong>Build</strong><br>Landlord-first multi-tenancy with tenant-scoped access, stall operations, billing, payment flows, menu and inventory workflows, and ERP-facing exports. The product keeps the money path and the operating data in the same system.</p>
      <p><strong>Engineering</strong><br>React and TypeScript on the client, Postgres with row-level security, Supabase edge functions, background workers, and self-hosted deployment paths. The difficult part is keeping permissions, money movement, and offline-prone operations consistent across tenants.</p>
      <p><code>React</code> &nbsp;<code>TypeScript</code> &nbsp;<code>Postgres</code> &nbsp;<code>Deno</code></p>
      <p><em>Private product build - Singapore / Malaysia - active</em></p>
    </td>
    <td width="50%" valign="top">
      <h3>Date Planner</h3>
      <p><strong>Problem</strong><br>A simple date idea still leaves someone doing the research, routing, budgeting, and last-minute weather checks.</p>
      <p><strong>Build</strong><br>A Singapore date-planning PWA that turns a rough idea into a usable plan with activity anchors, MRT and walking legs, rain swaps, budget tracking, a shared live plan, and outfit suggestions.</p>
      <p><strong>Engineering</strong><br>Geospatial search and route composition sit behind a mobile-first planning flow. The interesting constraint is making a plan feel human and flexible while keeping the route, budget, and shared edits deterministic enough to resume later.</p>
      <p><code>Next.js</code> &nbsp;<code>PostGIS</code> &nbsp;<code>Drizzle</code> &nbsp;<code>Playwright</code></p>
      <p><em>Private product build - route planning - prototype</em></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>JVM Class Tracer</h3>
      <p><strong>Problem</strong><br>When a JVM behaves strangely, useful evidence is often spread across class loading, network activity, and native-library resolution.</p>
      <p><strong>Build</strong><br>A Java agent that records class definitions, code sources, socket and URL activity, and native-library loads from a running JVM. The output is shaped for incident timelines and dependency investigations.</p>
      <p><strong>Engineering</strong><br>Low-overhead instrumentation, stable event shapes, and runtime-safe logging matter more than a polished dashboard. The tool attaches to an existing process and leaves a useful trail without changing application behavior.</p>
      <p><code>Java</code> &nbsp;<code>JVM instrumentation</code> &nbsp;<code>Observability</code></p>
      <p><em>Private systems tool - runtime forensics - internal utility</em></p>
    </td>
    <td width="50%" valign="top">
      <h3>Food Snap</h3>
      <p><strong>Problem</strong><br>Food logging fails when capture takes longer than eating. A photo should be a starting point, not a second data-entry job.</p>
      <p><strong>Build</strong><br>An iPhone Shortcut workflow turns a food photo into an editable Gemini estimate, asks for confirmation, and sends the accepted meal to a self-hosted nutrition diary.</p>
      <p><strong>Engineering</strong><br>The workflow keeps the model in an assistive role. Human confirmation is the boundary before persistence, while the Python and Docker pieces keep the diary service portable and replaceable.</p>
      <p><code>Python</code> &nbsp;<code>Gemini</code> &nbsp;<code>iPhone Shortcuts</code> &nbsp;<code>Docker</code></p>
      <p><em>Private utility - photo to diary - personal workflow</em></p>
    </td>
  </tr>
</table>

More private work includes an ERP read-only bridge, a multi-model document extraction pipeline, and a facility booking system. I can give a walkthrough, architecture sketch, or product demo without sharing the code.

---

## Stack

<img src="https://skillicons.dev/icons?i=ts,nextjs,react,tailwind,nodejs,postgres,supabase,electron,python,git&theme=dark" alt="TypeScript, Next.js, React, Tailwind, Node, Postgres, Supabase, Electron, Python, Git">

---

## Activity

<a href="https://github.com/miloishot?tab=overview">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miloishot/miloishot/output/activity-dark.svg">
    <img src="https://raw.githubusercontent.com/miloishot/miloishot/output/activity-light.svg" width="100%" alt="Public GitHub activity and top languages">
  </picture>
</a>

The activity panel counts authored public commits and pull requests for the current calendar year. The language breakdown uses owned repositories and refreshes once a day. Regenerate the cards locally with `node scripts/generate-profile-stats.mjs`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miloishot/miloishot/output/snake-dark.svg">
  <img src="https://raw.githubusercontent.com/miloishot/miloishot/output/snake-light.svg" width="100%" alt="A snake eating my contribution graph">
</picture>

---

## Elsewhere

Building Invoco full time. Open to talking about POS, payments, or ERP integration work in SG/MY.

**[invoco.org](https://invoco.org)** &nbsp;·&nbsp; **[kw11leong@gmail.com](mailto:kw11leong@gmail.com)**
