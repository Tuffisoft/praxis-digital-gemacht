# digital gemacht – template plan

Status: proposal for review (8 Dec 2026). No code changed yet.
Goal: one code base, one config per industry. praxis-digital-gemacht.de stays exactly as it is.

---

## 1. What the repo looks like today

- Next.js 16, App Router, content in `src/content/*.ts` (personas, professions, patients, packages, faq, offers, campaign) and Markdown in `content/blog` and `content/ratgeber` (edited with Pages CMS, `.pages.yml`).
- Brand data in `src/lib/site.ts` (name, tagline, contact, nav).
- **61 files** in `src/` use Praxis vocabulary (Praxis, Patient, Heilmittel, Therapie). The most: `personas.ts` (15), `e-rechnung/page.tsx` (13), `professions.ts` (12), `website-check/page.tsx` (12), `pakete/page.tsx` (11), `barrierefreiheit/page.tsx` (10), the homepage, the survey and the form actions.
- Profession pages are four static folders (`/ergotherapie` …) that all render `<ProfessionPage slug=…>`.
- The demo `/beispielpraxis` is about 2,000 lines of practice-specific code.
- Colours are oklch tokens in `globals.css`.
- **Enquiries currently go out by email via Resend** (`anfrage`, `kontakt`, `umfrage` actions). Only QR scans are reported to Studio Fi (`/api/campaigns/{id}/scans`). The brief says enquiries go to `POST /api/enquiries` with a brand key; I found no such call in this repo. See open question A.

---

## 2. Target structure

```
src/industries/
  types.ts                 IndustryConfig type (+ zod schema, checked at build)
  index.ts                 picks the industry from env INDUSTRY (default "praxis")
  praxis/
    site.ts                name, domain, tagline, brand key, contact, nav labels
    wording.ts             vocabulary: Praxis/Betrieb, Patienten/Kunden, Behandlung/Auftrag …
    segments.ts            today's professions.ts (sub-industries)
    personas.ts
    audience.ts            today's patients.ts (customers' view)
    replaces.ts            „Das brauchen Sie nicht mehr" (empty for Praxis = section hidden)
    packages.ts
    faq.ts
    offers.ts, campaign.ts
    theme.css              colour tokens
  handwerk/
    …same files…
content/
  praxis/blog, praxis/ratgeber      (moved from content/blog, content/ratgeber)
  handwerk/blog, handwerk/ratgeber
public/
  shared/                  Fi mascot, icons
  praxis/team, praxis/patients …
  handwerk/team …
src/app/[segment]/page.tsx       one dynamic route; generateStaticParams from segments → same URLs as today
src/app/beispielpraxis/          stays for Praxis
src/app/beispielbetrieb/         Handwerk demo, smaller (see §5)
```

**How an industry is chosen:** one Vercel project per domain, all pointing at this repo, each with `INDUSTRY=praxis|handwerk|…`. The value is read at build time, so each deploy is fully static for its industry and unused industries are not shipped. `next.config.ts` uses it to set redirects (e.g. a `/beispielpraxis` request on handwerk → 404) and to pick the content folder.

**Why not one multi-domain deployment with middleware?** Possible, but every page becomes host-dependent, which complicates caching, sitemaps and analytics, and a bug can leak Praxis wording onto Handwerk. Separate projects are simpler and the failure is contained. Cost: one more Vercel project per domain.

---

## 3. Steps (each one its own pull request)

1. **Freeze Praxis.** Build today's site and save the rendered HTML of every route from the sitemap as a baseline. Add a test that rebuilds and compares (ignoring build IDs and timestamps). This is the safety net for everything that follows.
2. **Move Praxis content into `src/industries/praxis/`** without changing a word. Components read from the active config. Baseline diff must be empty.
3. **Extract hard-coded wording** from the 61 files into `wording.ts` and per-page copy blocks, file by file. Baseline diff empty after each batch.
4. **Dynamic segment route** replacing the four folders; same URLs, same output.
5. **Theme and assets per industry**; move Markdown into `content/praxis/`, update `.pages.yml`.
6. **New shared sections**, each fed by the industry config:
   - `AllInOneSection` („Alles an einem Ort"): today's pile of tools vs. one screen. This is the core message for every brand.
   - `DiySection` („Selbst gebaut ist nicht gespart"): the 1-euro builder comparison plus a time calculator (own hourly rate × hours). The comparison comes from the industry's own trade: Handwerk „Bad selbst fliesen", Salon „Haare selbst schneiden", Gastro „zu Hause kochen statt essen gehen", Laden „Brot selbst backen". IONOS/STRATO figures live in one shared, dated file.
   - `ReplacesSection` („Das brauchen Sie nicht mehr") with date and sources per row.
   - The CRM brand key in forms.
   Hidden for Praxis unless you want them there too.
7. **Add `handwerk/`** with the content from `handwerk-inhalt.md`, second Vercel project, preview URL for review.
8. **Handwerk demo** (`/beispielbetrieb`).

Steps 1–6 change nothing visible on Praxis. Step 7 is the first thing you'll see.

---

## 4. What goes into an industry config

| Field | Praxis | Handwerk |
|---|---|---|
| `site.name` / domain | Praxis digital gemacht | Handwerk digital gemacht |
| `brandKey` | PRAXIS_DIGITAL_GEMACHT | HANDWERK_DIGITAL_GEMACHT |
| `wording.business` | Praxis | Betrieb |
| `wording.audience` | Patientinnen und Patienten | Kundinnen und Kunden |
| `wording.request` | Terminanfrage | Anfrage mit Fotos |
| `segments` | Ergo, Logo, Physio, Podo | Elektro, SHK, Tischlerei, Maler, Garten, Dach, Reinigung |
| `personas` | Anna, Kalli, Hektor, Thea | Jonas, Mira, Otto, Lene, Bruno |
| `audience` | patients | customers' view |
| `replaces` | – | portals, builder, reviews, Excel |
| `allInOne` | – | the pile (WhatsApp, Excel, paper, portal, builder, reviews) and the parts of the one screen |
| `diyAnalogy` | – | „Würden Sie Ihrem Kunden raten, sein Bad selbst zu fliesen?" + example hourly rate |
| `packages` | Schaufenster / Praxis / Komplett | Schaufenster / Werkstatt / Komplett |
| `formFields` | Verordnung, Wunschzeiten | Gewerk, Ort, Fotos, Maße, Dringlichkeit |
| `demo` | /beispielpraxis | /beispielbetrieb |
| `legalPages` | HWG notes | DL-InfoV notes |
| `theme` | teal | to choose |

Prices (€1,290 + 50/100/150) and terms live in one shared file, so a change applies to every brand at once.

---

## 5. Handwerk demo

The Praxis demo is large and specific. For Handwerk I suggest a smaller first version: an invented firm („Elektro Brinkmann, Lage") with home page, services, references, the enquiry form with photo upload (nothing is sent), and a read-only view of the office side (list of enquiries with status). Built from shared demo components so later industries reuse them.

---

## 6. Decisions (8 Dec 2026)

**A. Enquiries to the CRM: yes, CRM and email.** Done for Praxis in PR #29 (contact form and both offer forms; the survey stays email-only). In the template, the brand key comes from the industry config. Before Handwerk launches, `HANDWERK_DIGITAL_GEMACHT` must be added to the `Brand` enum in the Studio Fi repo (Prisma migration + `brands.ts`).

**B. Client backend: nothing exists yet.** The "Praxisbüro" is a demo with invented data. The Studio Fi CRM is for Studio Fi's own sales, not for clients. Consequences:
- The client backend (enquiries, customers, job status, reminders, review requests) is a separate product that serves **all** industries. It needs its own plan and is the largest piece of work in the whole project.
- Until it exists, Werkstatt and Komplett may only promise what can be delivered without it. Everything else is labelled "kommt" with a realistic date, or left out.
- "Alles an einem Ort" stays the core message, but on the page it only ticks parts that exist.

**C. Package names: confirmed.** Schaufenster and Komplett everywhere; only the middle package changes per industry (Praxis, Werkstatt, …).

**D. Repo: new `Tuffisoft/digital-gemacht` repo.** Praxis is moved into it with its full Git history. praxis-digital-gemacht.de keeps deploying from the old repo until the new one passes the baseline test (step 1); then the Vercel project is switched over, and the old repo is archived. The steps in §3 then happen in the new repo.

**E. Colour for Handwerk:** still open; a suggestion follows with the first preview.
