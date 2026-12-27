## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues on `ausdotsn50/transparency-portal-allen`, not on the upstream repo. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Symbols in text

Text that a reader sees has no decorative symbols: no middot (`·`), bullet character (`•`), arrow character (`→`, `↗`), or em dash between words. `npm run lint` fails on them. Use these instead:

- Page title: `Page | Allen`, with the same `|` as betterallen.org.
- Two short facts on one line, such as `FY 2027 | NEP`: `<Sep />` from `src/components/Bits.tsx`.
- A sentence or a phrase: a comma, a colon, parentheses, or a new sentence.
- A link that opens another site: `<External>`, which adds the icon. Other arrows are `lucide-react` icons.

A `—` alone in a figure is data: it means that the document has no such line. Keep it. Keep the disclaimers of the API as they are, word for word.
