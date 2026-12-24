# Website in Swahili and English

Approved 2026-12-24.

- **Goal:** a button switches the whole website between Swahili and English.
- **URLs:** Swahili keeps its addresses (`/bei`). English is under `/en` (`/en/bei`). Swahili is the default and there is no automatic redirect.
- **Button:** `SW | EN` in the header and in the mobile menu. It keeps the visitor on the same page.
- **Translated:** pages, menus, forms, WhatsApp messages, titles, search descriptions and accessibility labels.
- **Demo phone:** its screens stay in Swahili, because the real app is Swahili only. English pages say so.
- **Legal pages:** English pages use the existing English text. Terms and refunds stay summaries, and Swahili is the main version.

## Approaches

1. **Separate URLs, one set of pages (picked).** Search engines index both languages and links can be shared.
2. A switch without URLs. Simpler, but search engines only see Swahili.
3. An i18n library. Not needed for two languages.

## How it works

- Pages live in `app/[lang]`. `next.config.ts` rewrites addresses without a language to `/sw`.
- Text is written in Swahili in the code and looked up in `app/_i18n/en.ts`. A text without an English entry is a type error.
- Server Components use `await getT()`, Client Components use `useT()`.
