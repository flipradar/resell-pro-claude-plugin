# Vinted MCP server and Claude connector by Resell Pro


[![Resell Pro MCP connector](https://glama.ai/mcp/connectors/io.github.flipradar/resell-pro/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.flipradar/resell-pro)

Manage your Vinted shop from Claude, ChatGPT, Cursor or Gemini CLI with the
[Resell Pro MCP server](https://resellpro.com/tools/mcp). Link your shop to
track sales, spot slow-moving listings and see how your prices compare with
similar items observed as sold. If you record your costs, you can also track
net profit.

Research what sells, estimate resale margins and draft listings before you
buy or list an item. You make all price and listing changes yourself on Vinted.

## Check Vinted sold prices

Ask what a brand or item has been selling for in a Vinted market. The server
returns the median price of the sales it observed, how long items took to sell
and recent sold listings with their links.

> What was the median price of Levi's 501 jeans on Vinted in France over the
> last 30 days, and how many sales did you observe?

The sold price is the last listing price seen before the sale was detected. A
private offer or bundle discount may have lowered what the buyer paid. You can
also [search sold listings on the web](https://resellpro.com/tools/vinted-sold-listings).

## Connect Vinted data to Claude

[Open Resell Pro in Claude](https://claude.ai/directory/resellpro), select
Connect or Install and approve access with your Resell Pro account. To use
the connector directly in Claude Code, run this command in your project.

```sh
claude mcp add --transport http resellpro https://resellpro.com/mcp
```

Open Claude Code and select `resellpro` in `/mcp` to authenticate. For ChatGPT,
[open the Resell Pro listing](https://chatgpt.com/plugins/plugin_asdk_app_6adb79f533f08191a91c374bfb0d70ca)
and follow the connection prompts.

Once you link your shop, try asking a question about your inventory.

> Which of my items have been listed for over 30 days? Show me the five
> priced furthest above comparable items observed as sold.

You can also research the market without linking a shop.

> Compare Nike hoodies on Vinted in France and Germany over the last 30 days.
> Show the median price, time to sell and observed sales in each market.
> Flag small samples and missing data.

Prices reflect listings when detected as sold. The negotiated amount may
differ. Resell Pro is independent of Vinted. Market research does not require
a Vinted login.

### How quickly do Carhartt items sell on Vinted?

[![Connect Resell Pro in Claude, compare Carhartt jackets and trousers, then check seven-day sell-through by country](assets/vinted-mcp-quickstart.gif)](https://resellpro.com/tools/mcp?utm_source=github&utm_medium=referral&utm_campaign=vinted_mcp&utm_content=claude_quickstart)

In our [Vinted brand study](https://resellpro.com/blog/fastest-selling-brands-on-vinted),
35.5% of tracked Carhartt listings in France sold within a week, compared with
46.3% in the UK and 53.9% in the US. We tracked listings posted from October 11
to November 9, 2026. These figures cover all categories. Try a narrower question
before sourcing a specific item.

> Compare Carhartt jackets and trousers in France over the last 30 days.
> Show sell-through, time to sell and sample size for each. Flag any missing data.

## Install the Claude Code plugin

For all eight skills and the MCP connection together, run these commands
one at a time inside Claude Code. This is an alternative to the standalone
MCP setup above.

```text
/plugin marketplace add flipradar/resell-pro-claude-plugin
/plugin install resell-pro@resell-pro
```

Run `/reload-plugins` or restart Claude Code. Open `/mcp`, select the
Resell Pro server and [authorize access](SETUP.md). If you already connected
the same server, use only one configuration to avoid duplicate tools.

Try `/resell-pro:compare-brands Nike and Adidas in France over 30 days`.
Check that the result includes observed sales and the time period.

## Install and connect

| Client | Package entry point | Setup |
| --- | --- | --- |
| Antigravity | `.antigravity-plugin/plugin.json` and `mcp_config.json` | Install from the Antigravity Marketplace once listed, or install directly from this GitHub repository with `agy plugin install`. |
| Claude Code and Cowork | `.claude-plugin/plugin.json` | Use the [Claude Code plugin](#install-the-claude-code-plugin) or connect the [Claude directory listing](https://claude.ai/directory/resellpro) for MCP tools. |
| Cursor | `.cursor-plugin/plugin.json` | Install from Cursor's plugin marketplace once listed, or load a local clone for development. |
| Gemini CLI | `gemini-extension.json` | Install the public GitHub repository as an extension. |
| Kimi Code | `kimi.plugin.json` | [Install the plugin](#kimi-code) with its MCP connection and eight skills. |
| Skills.sh | `skills/*/SKILL.md` | [Install individual skills](#skillssh) in a project with an MCP client. |
| Agent Plugins clients | `plugin.json` and `mcp.json` | Install using the client's Agent Plugins workflow. |

### Antigravity

Once this plugin is listed in the Antigravity Marketplace, install **Resell Pro**
from **Customizations > Marketplace** in the Antigravity App or run:

```sh
agy plugin install resell-pro@antigravity-plugins-partners
```

You can also install directly from this public GitHub repository:

```sh
agy plugin install https://github.com/flipradar/resell-pro-claude-plugin
```

Antigravity loads the included skills and connects to `https://resellpro.com/mcp`
using OAuth 2.0 with Client ID Metadata Documents (CIMD) and PKCE. Complete the
normal browser OAuth flow when prompted under **Customizations > Installed**.

### Claude Code and Cowork

Install **Resell Pro** from the [Claude directory listing](https://claude.ai/directory/resellpro). The connector automatically configures the remote MCP endpoint `https://resellpro.com/mcp`.

When Claude starts the connection, complete the normal OAuth flow in your
browser. Sign in directly with Resell Pro and review the consent screen. Do not
paste a password, API key, access token, cookie, or OAuth code into Claude or
into a configuration file.

For local development, validate the extracted plugin directory and load it
directly:

```sh
claude plugin validate /path/to/resell-pro-claude-plugin --strict
claude --plugin-dir /path/to/resell-pro-claude-plugin
```

Claude Code 2.1.128 or newer can also load the release ZIP directly:

```sh
claude --plugin-dir /path/to/resell-pro-claude-plugin-1.7.0.zip
```

### Cursor

Install **Resell Pro** from the Cursor Marketplace once it is listed. For local
development, link a checkout into Cursor's local plugin directory, then reload
the Cursor window and confirm the plugin in **Customize**:

```sh
mkdir -p ~/.cursor/plugins/local
ln -s /path/to/resell-pro-claude-plugin ~/.cursor/plugins/local/resell-pro
```

Cursor loads the included skills and connects to `https://resellpro.com/mcp`.
Complete the normal browser OAuth flow when prompted.

### DeepSeek Harness

Install the plugin from GitHub in the Web profile of
[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
(tested with 0.3.0-rc.4). The plugin ships ready to use, with no build step.

```sh
dsh plugin --profile web add github:flipradar/resell-pro-claude-plugin
```

Open **Plugins**, select **Resell Pro**, enable the plugin and choose
**Connect Resell Pro**. Sign in and review the permissions in your browser.
DeepSeek Harness manages the OAuth grant on your host. You can use the free
tier without a personal API key. Use a private profile on a trusted host.

Try asking "Compare observed sold prices for Levi's 501 jeans in France
over the last 30 days. Include the sample size." For sales tracking,
link your own shop in Resell Pro first. Prices reflect what was visible
when an item was observed as sold and may differ from the final amount.

To remove access on this host, sign out on the plugin page before uninstalling.

```sh
dsh plugin --profile web remove dsh-resell-pro
```

### Gemini CLI

Install the extension from this public repository:

```sh
gemini extensions install https://github.com/flipradar/resell-pro-claude-plugin
```

Restart Gemini CLI after installation. If authentication is needed, run
`/mcp auth resell-pro` inside Gemini CLI and complete the normal browser OAuth
flow.

### Kimi Code

In Kimi Code, install from the main branch so you get the Kimi manifest
even if an older release is available.

```text
/plugins install https://github.com/flipradar/resell-pro-claude-plugin/tree/main
/reload
```

Open `/plugins` and check that **Resell Pro** and its MCP server are enabled.
Check the connection with `/mcp`. If needed, run
`/mcp-config login plugin-resell-pro:resell-pro` and follow the
[browser sign-in steps](SETUP.md). The plugin includes all eight skills,
so you can skip the separate skills install.

### Skills.sh

Browse [Resell Pro on Skills.sh](https://www.skills.sh/flipradar/resell-pro-claude-plugin)
or use the [Skills CLI](https://www.skills.sh/docs/cli) with your MCP client. First connect `resell-pro` to `https://resellpro.com/mcp`
over HTTP with [OAuth](SETUP.md). The CLI copies instructions only. Each
skill needs the Resell Pro tools to look up Vinted data.

List the available skills and choose one for the current project.

```sh
npx skills add flipradar/resell-pro-claude-plugin --list
npx skills add flipradar/resell-pro-claude-plugin --skill compare-brands --project
```

To install all eight for Codex in the current project, run this instead.

```sh
npx skills add flipradar/resell-pro-claude-plugin --agent codex --skill '*' --project
```

Try asking “Compare Levi's and Wrangler jeans in France over the last
30 days. Include the number of comparable listings and the median prices
observed when they were marked as sold.” You can research the market without
linking a shop. Check that the response includes the market and time period,
and flags any missing data.

## Supported MCP tools

| Tool | Inputs | Use it for |
| --- | --- | --- |
| `marketplace_overview` | No arguments | Last 30 days of observed sales, leading tracked brands, and categories. |
| `compare_brands` | Optional `period_days` (7 to 90), `country`, `query`, `sort` | Brand-level observed sales, revenue, prices, unique sellers, and short-term momentum. |
| `analyze_market_segment` | Filtered segment (`keywords`, `brand`, `category`, `condition`, `size`, `color`, `material`, `video_game_platform`, `pattern`, `min_price`/`max_price`), optional `country`, optional `period_days` (7, 14, 30, or 90) | Observed sales, sold prices, time to sell, active listings, and sell-through for a filtered segment. |
| `discover_market_trends` | Optional `country` | Tracked breakout keywords, brands, and categories for one country. |
| `search_sold_items` | Required `sold_observed_from` and `sold_observed_to`; optional `keywords`, `brand`, `category`, `condition`, `size`, `color`, `material`, `video_game_platform`, `pattern`, `min_price`/`max_price`, `country`, `sort`, `limit`, `offset` | Individual observed sold listings with dates, prices, conditions, days to sell, and links. Up to 50 per call; unfiltered windows up to 168 hours, filtered windows up to 90 days. |
| `search_active_items` | At least one product filter (`keywords`, `brand`, `category`, `condition`, `size`, `color`, `material`, `video_game_platform`, `pattern`) plus optional `min_price`/`max_price`, `country`, `sort`, `limit`, `offset` | Currently active Vinted listings to compare competing supply and live asking prices. Up to 50 per call. |
| `get_item_details` | Required `item_id`, optional `country` | Full observed details for one Vinted listing: description, condition, size, colors, ISBN, author, photos, sold price/date, and time to sell. |
| `compare_countries` | Optional `countries` (2 to 8 European Vinted markets), product filters (`keywords`, `brand`, `category`, `condition`, `size`, `color`, `material`), `period_days` (7, 14, 30, or 90) | Cross-country Vinted arbitrage: compare median sold prices, sell-through, median days to sell, active supply, and price spread across countries. |
| `evaluate_flip_profit` | `buy_price`, optional `target_sale_price` or product filters (`keywords`, `brand`, `category`, `condition`, `country`), `target_margin_percent`, `shipping_cost`, `other_costs`, `lot_size` | Deterministic Vinted flip calculator: buyer protection fee, net profit, ROI, margin, and max buy price for a target margin, optionally anchored in live Vinted sold comps. |
| `check_listing_deal` | `listing_url` (Vinted URL) or numeric `item_id`, optional `country`, `period_days`, `target_margin_percent` | Paste a Vinted listing URL or item ID to compare asking price against observed sold comps and get a deal score, verdict, and estimated resale profit. |
| `list_marketplace_filters` | Optional `section` (`all`, `countries`, `conditions`, `currencies`, `brands`, `categories`, `colors`, `materials`, `sizes`), `query`, `country` | Supported Vinted countries, conditions, currencies, and live brand/category/attribute taxonomy lookups for accurate filtering. |
| `get_brand_breakdown` | `brand` or numeric `brand_id`, optional `country`, optional `period_days` (7 to 90) | Aggregated brand breakdown: sold price buckets, top-selling categories with sales share, and fast-selling keyword, color, and size drivers. |
| `draft_vinted_listing` | `brand`, optional `model`, `item_type`, `category`, `country`, `condition`, `size`, `color`, `gender`, `material_or_feature`, `era_or_style`, `flaw_note`, `measurement_a`, `measurement_b`, `buy_price` | Generate 3 SEO-optimized Vinted title variants, a ready-to-paste description, 0 to 100 SEO score, fast-selling brand keywords, and 3 data-backed price tiers (fast sale, market median, patient). |
| `link_my_shop` / `unlink_my_shop` | Vinted profile URL or username (`vendor_id` for unlink) | Link or unlink the user's own Vinted shop on their Resell Pro account without signing in to Vinted. |
| `my_shop_overview` | Optional `vendor_id` | 30-day audit of the user's own linked Vinted shop: observed sales, revenue, active value, dormant and mispriced counts, health score, and net profit when costs are recorded. |
| `my_shop_listings` | `focus` (`dormant`, `overpriced`, `underpriced`, `sold`, `all`), optional `vendor_id`, `query`, `limit` | List the user's own Vinted listings to reprice, refresh, or relist, with market medians and Vinted/Resell Pro links. |
| `send_feedback` | `category` (`tool_error`, `wrong_data`, `missing_feature`, `other`), `summary`, optional `tool_name`, `details` | Send a short factual report about a failed tool, wrong or missing data, or missing feature to the Resell Pro team. |

### Built-in MCP prompts and resources

The remote MCP server exposes seven native workflow prompts: `thrift_buy_check`,
`weekly_sourcing_plan`, `price_my_item`, `brand_deep_dive`, `refresh_my_shop`,
`answer_buyer_offer`, and `draft_listing`, plus two native MCP reference
resources (`resellpro://countries` and `resellpro://conditions`).

The included skills are `/resell-pro:draft-listing`, `/resell-pro:thrift-check`,
`/resell-pro:deal-checker`, `/resell-pro:country-arbitrage`,
`/resell-pro:latest-sales`, `/resell-pro:niche-research`,
`/resell-pro:compare-brands`, and `/resell-pro:market-trends`.

For example: "Should I buy a Carhartt Detroit jacket M for 25 EUR to resell on Vinted in France?",
"Show the 20 latest observed Nike sales in France", or
"Find iPhones observed sold last calendar week in France, excluding accessories".
The latest-sales skill resolves an explicit observation window and returns
listing prices and links without claiming exact transaction times or paid amounts.

### Headless agents and personal API keys

Clients that cannot run browser OAuth (such as Grok Bot, Composio, Manus, OpenBot,
or n8n) can authenticate to `https://resellpro.com/mcp` with a Resell Pro Max
personal API key (`rp_live_...`) generated in Settings, passed via
`Authorization: Bearer rp_live_...` or `X-API-Key: rp_live_...`. Interactive
clients such as Claude, ChatGPT, Cursor, Antigravity, and Gemini CLI should
always use the standard browser OAuth flow.

## Interpretation and limits

Results reflect tracked Resell Pro observations, not complete Vinted marketplace
coverage. A sale means an item first observed as sold; it is not an exact Vinted
transaction timestamp. Revenue is not profit, and no result guarantees a sale,
margin, price, or demand outcome.

If a tool returns `available: false`, analytics are unavailable and the plugin
does not estimate missing data. If a response includes `demo.sample_data: true`,
it is representative sample data only and must not guide real sourcing or
pricing decisions.

The free plan includes 50 shared API and MCP calls per UTC month, with a
daily cap of 20. A single question can use multiple calls. Searches for
individual sold and active listings require a separate row allowance. See
[plans and limits](https://resellpro.com/pricing). If a tool reports a limit,
relay its reset or upgrade instructions and leave missing figures unknown.

This plugin contains no hooks, scripts, embedded secrets, or telemetry code.

## Help and policies

- Support: [hello@resellpro.com](mailto:hello@resellpro.com)
- Documentation: [Resell Pro MCP](https://resellpro.com/tools/mcp)
- Privacy: [Resell Pro privacy policy](https://resellpro.com/privacy) and [MCP privacy notice](https://resellpro.com/mcp/privacy)
- Terms: [Resell Pro terms of service](https://resellpro.com/terms) and [MCP terms](https://resellpro.com/mcp/terms)

## License

This plugin source is licensed under the [MIT License](LICENSE). The license
does not grant access to, or rights in, the Resell Pro service, market data, or
Resell Pro brand.
