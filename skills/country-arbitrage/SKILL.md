---
name: country-arbitrage
description: Compare Vinted sold prices, sell-through rates, selling speed, and active competition across up to 8 European marketplaces using Resell Pro. Use when the user asks which Vinted country pays more or sells faster for a brand, keyword, or category.
---

# Cross-country Vinted arbitrage

Use only the Resell Pro MCP tools (`compare_countries`,
`list_marketplace_filters`, and `get_brand_breakdown`) to compare markets. Do
not use shell commands, HTTP clients, scraped pages, or browser automation.

## Gather observed market evidence

1. If the user mentions a condition, category, or country list that needs
   exact values, call `list_marketplace_filters` or read `resellpro://countries`
   and `resellpro://conditions`.
2. Call `compare_countries` with the product filters (`keywords`, `brand`,
   `category`, `condition`, `size`, `color`, `material`), `period_days`
   (default `30`), and `countries` (up to 8 European Vinted markets; default
   `fr`, `de`, `es`, `it`, `uk`, `nl` when unspecified).
3. If comparing a single brand in depth, optionally call `get_brand_breakdown`
   on the leading country to inspect price buckets and fast-selling drivers.

## Present the comparison

- Present a clear country-by-country comparison table using only returned
  metrics: currency, observed sales, median sold price, sell-through percent,
  median days to sell, and active listings.
- Highlight the lowest vs highest median-price markets (noting currency
  differences explicitly), the fastest-selling market, and the highest
  sell-through market from `cross_country_summary`.
- State clearly that observations reflect tracked Resell Pro data (not complete
  marketplace coverage), cross-border Vinted shipping corridors and FX fees can
  reduce arbitrage spreads, and no profit is guaranteed.
- If a tool returns `available: false` or `code: free_quota_reached`, relay the
  returned message (and upgrade link if provided) without estimating missing
  values. Label `demo.sample_data: true` as sample data only.
