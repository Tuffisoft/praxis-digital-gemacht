# Studio Fi family – vision, bigger picture and template

Status: draft for discussion (8 Dec 2026). Proposals are marked as such. Decisions already taken are marked ✅.
Companion documents: `template-plan.md` (how the code gets there) and `handwerk-inhalt.md` (the first new industry).

---

## 1. The idea in one sentence

**Small businesses get their website and the office behind it from one place, ready-made for their industry, set up and looked after by a real person from Lippe, so they stop paying for and juggling a pile of apps.**

Three things we stand for, on every brand:

1. **Fertig statt selbst gebaut.** We set it up; they don't sit at a builder in the evening.
2. **Alles an einem Ort.** One login, one contact person, one invoice.
3. **Ehrlich.** Fixed prices, no small print, characters shown as invented, and no feature promised before it exists.

---

## 2. The family as a tailor's shop

Studio Fi's mascot is a gentleman in a well-cut suit, and Studio Fi already explains its offer as „Von der Stange oder maßgeschneidert?". That image can carry the whole family, so every brand has a clear place:

| | Brand | Tailor image | What they get | Price | Tone |
|---|---|---|---|---|---|
| — | *Baukasten (IONOS, STRATO, Wix …)* | **Selbst nähen** | a tool, and the work | €1 now, more later, plus evenings | – |
| 1 | **Der Websitebauer** | **Das schnelle Hemd** | a simple website without a backend, fixed price, Lippe | €290 / €490 + care from €25/month | du |
| 2 | **X digital gemacht** (Praxis, Handwerk, Salon …) | **Von der Stange, für Ihre Branche** | website + office, ready-made for the industry | €1,290 + €50 / €100 / €150 a month | Sie |
| 3 | **Studio Fi** | **Maßanzug** | built only for them: bespoke design, special functions, shops, software | on request | Sie / du |
| – | Ireland brand (later) | same shop, own name | brand 2 for Ireland, same template | to decide | English |
| – | The Website Company | parked ✅ | – | – | – |

**Studio Fi is also the workshop** behind all of them: it builds the templates and the office, runs the CRM and is the legal seller (Impressum, contracts, invoices).

### 2.1 Who goes where

```
Does the business need more than a website (enquiries, bookings, customers, reminders)?
├─ No  → Der Websitebauer
└─ Yes → Is there a digital-gemacht brand for its industry?
         ├─ Yes → that brand (Praxis, Handwerk, …)
         └─ No, or it needs something special (shop, own software) → Studio Fi
```

Every brand site says this openly in one line and links to the other brands. A lead that lands in the wrong place is handed on, not lost: the CRM brand key shows where it came from.

### 2.2 Upgrade path

A business grows from one brand to the next without starting over:

- **Websitebauer → digital gemacht:** the website moves into the industry template. **Proposal:** the price they already paid for the Websitebauer site is credited against the €1,290 setup (up to €490). That makes Der Websitebauer a low-risk first step instead of a competitor.
- **digital gemacht → Studio Fi:** when they need something special, Studio Fi builds it on top. The office stays.

### 2.3 Fix the overlap that exists today

Three sites currently compete for „Website Handwerker":

- derwebsitebauer: `/website-fuer-handwerker`
- Studio Fi: `/services/websites-for-tradespeople` and `/pricing`, which already sells the €1,290 + 50/100/150 ladder
- soon handwerk-digital-gemacht.de

Google ranks one of them and the others lose. **Proposal**, one owner per search intent:

| Search intent | Owner | The others |
|---|---|---|
| „Website Handwerker" / „Website für Elektriker" … (with office) | handwerk-digital-gemacht.de | link to it |
| „Homepage erstellen lassen Lippe / Detmold / Lemgo", „günstige Website" | Der Websitebauer | – |
| „Website Handwerker günstig", no backend | Der Websitebauer, page states the difference and links to Handwerk | – |
| „Webdesign Agentur", „Website nach Maß", shops, software | Studio Fi | – |
| Package prices €1,290 + 50/100/150 | the industry brands | Studio Fi `/pricing` becomes an overview that sends each industry to its brand |

---

## 3. The product: three layers

Today the industry brand **is** a marketing website. To deliver what the packages promise, there are three things to build, and the same industry config drives all three:

```
                ┌──────────────────────────── industry config ───────────────────────────┐
                │ wording · sub-industries · characters · form fields · modules · prices │
                └──────────┬─────────────────────────┬──────────────────────────┬────────┘
                           │                         │                          │
   ① Brand site            ▼   ② Client websites     ▼   ③ Das Büro             ▼
   praxis-digital-gemacht.de   „Ergotherapie Mustermann"  the office every client logs into
   sells to the industry       the sites we build for     enquiries, customers, bookings …
   (marketing, SEO, CRM)       clients, from themes       one app, many clients
```

1. **Brand sites** – what we have planned so far (`template-plan.md`). One code base, one config per industry.
2. **Client websites** – the sites we actually deliver for €1,290. The demo `/beispielpraxis` is the prototype. They should come from the same industry themes, so a setup takes days, not weeks. Without this, the €1,290 price doesn't pay for the work.
3. **Das Büro** – the client backend. ✅ It doesn't exist yet. It is the heart of „Alles an einem Ort" and the reason the €100 and €150 packages exist.

### 3.1 Das Büro: modules

One app for all clients, each client sees only their own data. A **core** that every industry uses, plus **modules** that each industry switches on. Build order follows how many industries need a module:

| Module | Praxis | Handwerk | Salon | Gastro | Laden | Verein | Kurs | Event | Build |
|---|---|---|---|---|---|---|---|---|---|
| **Core:** enquiries with status, customer list, edit opening hours / team / news | ● | ● | ● | ● | ● | ● | ● | ● | 1st |
| E-invoice receipt (set up and explained) | ● | ● | ● | ● | ● | ● | ● | ● | service, already delivered |
| Appointments / booking | ● series | ○ | ● | | | | ● | ○ | 2nd |
| Reminders (appointments, maintenance, check-ups) | ● | ● | ● | | | ○ | ● | | 2nd |
| Waiting list | ● | | ○ | ○ | | | ● | | 3rd |
| Review request after a job or visit | ○ | ● | ● | ● | ○ | | ○ | ● | 3rd |
| Table reservations | | | | ● | | | | | 4th |
| Pre-orders / pick-up | | | | ○ | ● | | | | 4th |
| Members and fees | | | | | | ● | ○ | | 5th |
| Job sheet on the phone | | ● | | | | | | | later |

● needed for the middle package · ○ nice to have

**Proposal for package rules across all brands:** Schaufenster = website + core (enquiries arrive in one place). The middle package = core + the industry's main module. Komplett = everything for the industry + team introduction. Until a module exists, the package page shows it as „kommt" with a date, or the package isn't sold yet.

### 3.2 Where Das Büro lives (decision)

- **Option A – inside the Studio Fi app.** Login, database, invoices and cron jobs already exist there. But clients' customer data would sit next to Studio Fi's own sales CRM. One mistake in access rights shows a practice's patients to the wrong person. Health data from practices makes this especially sensitive.
- **Option B – its own app (recommended).** A separate app for clients, its own database, only reachable with the client's login. It reports to the Studio Fi CRM through an API, like the brand sites already do. More work at the start, but cleaner for data protection (contracts for processing data on behalf of clients, deletion, access) and easier to explain to a practice.

---

## 4. The template and the new repo

✅ Decided: a new repo `Tuffisoft/digital-gemacht`. **Proposal:** make it one repo with the three layers side by side, sharing the industry config:

```
digital-gemacht/
  industries/          one folder per industry: praxis, handwerk, salon …  (shared by all apps)
  packages/ui          buttons, cards, forms, the Fi look
  apps/brand-site      praxis-digital-gemacht.de, handwerk-digital-gemacht.de … (one Vercel project each)
  apps/client-site     the client websites, built from industry themes
  apps/buero           Das Büro (if Option B)
```

Order of work: move Praxis into `apps/brand-site` unchanged (baseline test), add Handwerk, then start `apps/buero` with the core module. Client sites follow once the Büro core exists, because they send their enquiries there. Details in `template-plan.md`.

---

## 5. Rollout

A proposal with one developer and interns for marketing and content. Dates are targets, not promises.

| When | Brands and marketing | Product |
|---|---|---|
| **Dec 2026 – Jan 2027** (intern push) | Praxis winter campaign runs; register all 8 domains, each with real content from day one; Handwerk live; Der Websitebauer and Studio Fi overlap fixed | new repo; Praxis moved; enquiries in the CRM ✅ (PR #29) |
| **Feb – Mar 2027** | Salon live; Handwerk pilot businesses in Lippe; first guides per brand | Büro core: enquiries, customers, self-editing; first pilot clients on it |
| **Apr – Jun 2027** | Gastro, Laden live | Appointments + reminders; Praxis middle package fully deliverable |
| **H2 2027** | Verein, Kurs, Event; Ireland brand prepared | reservations, members; client-site themes for all industries |

**About „all domains now":** a domain with real content ages; an empty one doesn't help. Minimum content for a domain that isn't fully launched yet: home page with the industry message, 3–4 sub-industry pages, packages, a contact form into the CRM, Impressum/Datenschutz. That's enough for Google to start indexing.

---

## 6. Money and tax

**Per client, at an average of €100 a month:** €2,490 in the first year (€1,290 + 12 × €100), then €1,200 a year. 50 clients on the middle package would be €5,000 a month in recurring revenue.

**The Kleinunternehmer limit will be reached.** Under § 19 UStG, the regulation applies only if the previous year's turnover was no more than €25,000 and the current year's stays under €100,000. Twenty setups alone are €25,800. If the €100,000 is crossed during a year, the sale that crosses it is already taxable.

What that means for the brands:
- **Handwerk, Salon, Gastro, Laden** can usually reclaim VAT, so +19 % costs them nothing in the end, as long as they aren't Kleinunternehmer themselves.
- **Heilmittel practices generally can't reclaim it**, because their treatments are VAT-exempt. For them a switch is a real 19 % price increase, unless we absorb it.
- **Proposal:** decide now how prices will be shown after the switch (e.g. „Endpreis" for Praxis, „zzgl. USt." for B2B industries), and keep the § 19 wording in one shared file so the change is one line. Please check this with your tax advisor; I am not one.

---

## 7. Principles every brand follows

- German site texts use „Sie" on the industry brands and Studio Fi; Der Websitebauer stays „du".
- Characters are invented and say so. No fake reviews, no invented customers, no quotes.
- **A feature is only sold once it exists.** Anything else is labelled „kommt" with a date.
- Competitor prices are dated, sourced and checked every quarter (§ 6 UWG).
- Every enquiry goes into the Studio Fi CRM with its brand key; the email is the backup.
- One contact person, reply within 24 hours on working days.
- Accessible by default: readable, works on the phone, read-aloud where it helps.

---

## 8. Risks

| Risk | Why it matters | What helps |
|---|---|---|
| One developer, eight brands, one office to build | everything waits on the Büro | build the core once for all; launch brands as marketing first, sell only what exists |
| Packages promise more than exists | unhappy clients, refunds, reputation | „kommt" labels; fix the live Praxis page now (see §9) |
| Thin SEO pages across 8 domains | Google treats them as near-duplicates | at least ~600 words of industry-specific text per page; interns write real content |
| Brands compete with each other | lost rankings, confused leads | one owner per search intent (§2.3) |
| Client data, especially from practices | data protection, trust | Büro as its own app (§3.2), processing contracts, deletion rules |
| Leaving the Kleinunternehmer rules | price change for practices | decide price display now (§6) |
| Support load | every client calls the same person | self-editing in the Büro, short guides, clear „what we change for you" per package |

---

## 9. Decisions needed

1. **Live Praxis page:** the €100 package promises booking for treatment series, a waiting list and reminders, which don't exist yet. Label as „kommt", or stop selling it for now?
2. **Das Büro:** inside the Studio Fi app (A) or as its own app (B, recommended)?
3. **Repo layout:** one `digital-gemacht` repo with brand sites, client sites and Büro together (recommended)?
4. **Brand roles and overlap:** OK with the tailor's-shop roles and one owner per search intent? That means changing the Websitebauer Handwerk page and Studio Fi's `/pricing`.
5. **Upgrade credit:** credit Websitebauer prices against the €1,290 setup?
6. **Rollout order** after Handwerk: Salon → Gastro → Laden → Verein → Kurs → Event, as in the brief?
7. **Prices after the Kleinunternehmer switch:** shown as final prices for Praxis, net prices for business industries?
8. **Ireland:** when, and is the price the same in euro?
