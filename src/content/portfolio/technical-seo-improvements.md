---
title: "Technical SEO improvements"
metaTitle: "Sample Technical SEO Improvements | NYEIN"
description: "A sample technical SEO project for an invented resort website, covering duplicate pages, language versions, redirects and Core Web Vitals."
summary: "Cleaning up duplicates, language versions and slow pages on a resort website."
order: 4
service: technical-seo
status: sample
business: "Beach resort, two languages (invented)"
deliverables:
  - Technical issue list
  - Developer instructions
  - Re-check after release
---

## The situation

A resort has English and Arabic pages, a booking engine on a subdomain and a home page that opens with a full-screen video. The Arabic pages rarely appear in search.

## Likely causes to test

- Arabic pages naming the English version as canonical
- Missing hreflang references between the two languages
- Booking parameters creating many copies of one page
- Video and third-party scripts delaying the main content

Each of these is a theory until it is checked. I would confirm it with a crawl and the URL inspection tool before asking a developer to change anything.

## An example instruction

A developer should be able to act on a request without a meeting:

> On every Arabic page, set the canonical to that page’s own address. Add hreflang tags for both `en` and `ar` on both versions. Test with the family room page first.

## Order of work

1. Canonicals and hreflang, because they decide whether pages can appear at all.
2. Parameters and duplicates.
3. Replace the opening video with a still image on mobile.
4. Load the chat widget after the main content.

## How success would be checked

Watch the number of indexed Arabic pages in Search Console, and compare Core Web Vitals field data once enough visits have been collected after the release.
