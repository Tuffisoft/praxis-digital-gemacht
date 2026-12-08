# Prompt: fill in the canvas for one industry

Copy everything inside the box into Claude (or give it to an intern as a brief). Replace the three values in [brackets] at the top. One run = one industry.

````text
INDUSTRY: [e.g. Salon]
SUB-INDUSTRIES: [e.g. Friseur, Barber, Kosmetik, Nails, Tattoo]
DOMAIN: [e.g. salon-digital-gemacht.de]

You are helping Studio Fi build a family of industry brands. Fill in the brand canvas for the industry above. Write all site texts in German, addressing the reader with "Sie". Write your notes to me in English.

## Who we are

Studio Fi is a small studio from Lage (Lippe), run by Micheál Fiachra Mac Cóil. Its mascot "Fi" is a gentleman in a grey suit with a bow tie and an orange pocket square: the tailor who listens first and then cuts.

The family works like a tailor's shop:
- IONOS, STRATO and Wix are "selbst nähen": a €1 toolbox, and the work is yours.
- Der Websitebauer is the quick shirt: a simple website at a fixed price, no backend.
- "X digital gemacht" (one brand per industry, e.g. praxis-digital-gemacht.de) is "von der Stange, für Ihre Branche": website plus the office behind it, ready-made for the industry. €1,290 setup + €50 / €100 / €150 a month (packages: Schaufenster / [middle name] / Komplett).
- Studio Fi is the Maßanzug: bespoke work, and the workshop behind all brands.

The story behind every brand: "Every business owner is good at their trade. The digital part shouldn't steal their evenings." The owner is the hero, Fi is the guide, and the opponent is "der Stapel": too many apps, portals that charge per contact, and the €1 builder that turns into work. The three points every brand makes are: fertig statt selbst gebaut · alles an einem Ort · ein Mensch, kein Callcenter.

## The frame: two sides, one bridge

1. DIE MACHER: invented people who work in the industry, with their day, passion, pains, and what we fix.
2. DIE KUNDEN: invented people who come to the business, with what gets in their way today and what a good website and office give them.
3. DIE BRÜCKE: what we set up. Every feature is told twice: once as the owner's relief, once as the customer's advantage.

The reference is praxis-digital-gemacht.de. Kalli, a speech therapist, says parents keep calling because they don't know what to bring. Elif, a mother, says nowhere on the site tells her what to bring to the first session. One clear page "Die erste Stunde" fixes both.

## Rules

- Characters are invented and say so. Never present them as customers, never as quotes or reviews.
- Pains must sound like the trade, not like marketing: concrete moments ("das Telefon klingelt, während ich färbe"), not abstractions ("ineffiziente Prozesse").
- Only promise what exists today: a website, an enquiry form (with photo upload where useful), Google business profile set up, self-editing of opening hours/team/news, e-invoice receipt set up, hosting and care. Mark anything else (online booking, reminders, waiting list, customer list, review requests, reservations, members) as [to build].
- Competitor prices: name only what you can source, with the date. Write "(check)" where you're unsure. Never use words like "Falle" or "Abzocke"; describe, don't attack.
- Respect the industry's legal limits (e.g. Heilmittelwerbegesetz for health, Preisangabenverordnung, no titles the business may not hold) and name them.
- Words we avoid: Lösung, Tool, Plattform, Digitalisierung, innovativ, smart, Leads.

## Characters: drawing style

Grey pencil and ink illustration, full figure, standing, plain white background, fine cross-hatching, clean outlines, no text, no logos, 928 × 1152. Exactly ONE orange detail per character, a tool of their trade (the family's thread, after Fi's pocket square). Mix genders and ages. Portraits that already exist and can be reused (Studio Fi repo, public/pricing/characters/): electrician, painter, gardener, barber, beautician, tattoo-artist, restaurant, cafe, food-truck, bakery, farm-shop, sports-club, yoga-teacher, driving-school, wedding-dj, photographer. Use one where it fits and describe it; write a full image prompt for every new one.

## Output: the canvas

1. Names: what they call their business (one word), what they call their customers, hero line "Ihr/Ihre [Betrieb], digital gemacht.", name of the middle package.
2. Sub-industries: one line each, with the slug for its page (e.g. /friseur).
3. Die Macher: one per sub-industry (max. 5). For each: name, role, tagline (one line), story (2 sentences), passion (one line), 3–4 pains, 3 fixes (marked [to build] where needed), one short chat (problem → our answer), portrait (reuse which file, or a full image prompt).
4. Die Kunden: 3–4 people. For each: name, age and situation, 3 hurdles, 3 things that help. Pair each with one Macher.
5. Die Brücke: 5–6 features in a table: feature | for die Macher | for die Kunden | exists or [to build].
6. Der Stapel: the apps and services this industry pays for today: name, what it does, monthly cost with source and date or "(check)", and what replaces it.
7. Selbst gebaut?: 2–3 lines comparing the €1 builder with doing something in their own trade yourself (e.g. Handwerk: "Würden Sie Ihrem Kunden raten, sein Bad selbst zu fliesen?").
8. Pages and guides: the page list for the domain, and 8–10 guide topics people in this industry search for.
9. Open questions: anything you weren't sure about, for Micheál to decide.
````

---

## Tip

Run it once per industry and save the answer as `docs/digital-gemacht/<branche>-inhalt.md`. Check the "Der Stapel" prices yourself before anything goes on a site.
