---
name: draft-listing
description: Generate an SEO-optimized Vinted listing title, ready-to-paste description, fast-selling brand keywords, and 3 data-backed price tiers (fast sale, market median, patient) using Resell Pro observed market data. Use when the user wants to write, optimize, or price a Vinted listing before publishing or relisting.
---

# Draft a Vinted listing

Use only the Resell Pro MCP tools (`draft_vinted_listing`, `my_shop_listings`,
and `get_brand_breakdown`) to draft or refresh a listing. Do not use shell
commands, HTTP clients, scraped pages, or browser automation.

## Gather listing details and market data

1. Extract the exact facts provided by the user: `brand`, `model`, `item_type`,
   `category`, `country` (default `fr` when unspecified and state that
   assumption), `condition`, `size`, `color`, `gender`, `material_or_feature`,
   `era_or_style`, `flaw_note`, `measurement_a`, `measurement_b`, and optional
   `buy_price`. Never invent condition, size, fabric, or measurements.
2. Call `draft_vinted_listing` with those fields to generate 3 SEO title
   variants (`search_first`, `style_era`, `compact_mobile`), a structured
   description, a 0 to 100 SEO score and checklist, live fast-selling brand
   keywords, and 3 data-backed pricing tiers.
3. If the user is refreshing an existing dormant or mispriced listing from
   their own linked Vinted shop, call `my_shop_listings` first to retrieve its
   current details before calling `draft_vinted_listing`.

## Present the listing draft

- Present the recommended search-first title (plus the compact mobile variant),
  the ready-to-paste description, the SEO score, and any missing checklist
  items (such as flat measurements) the user can add to boost buyer trust.
- Present the 3 pricing tiers (`fast_sale`, `market_median`, `patient`) with
  estimated buyer checkout totals (and net profit / ROI when `buy_price` was
  given), plus the top fast-selling keywords returned for that brand.
- State clearly that pricing tiers and fast-selling keywords come from tracked
  Resell Pro observations (not complete Vinted coverage), do not guarantee a
  sale price or speed, and the user applies the listing themselves on Vinted.
- If a tool returns `available: false` or `code: free_quota_reached`, relay the
  returned message (and upgrade link if provided) without estimating missing
  values. Label `demo.sample_data: true` as sample data only.
