# Bayanno Telemedia (বায়ান্ন টেলিমিডিয়া) — Website Rebuild Plan

## 1. Research summary

### 1.1 Online-e ja pawa gelo (verified)
| Tothyo | Source / note |
|---|---|
| Dhaka-based media agency / TV program production house | Facebook page "Bayanno Telemedia \| Dhaka" (bio: "media agency, produce tv program") |
| Address: 26 Purana Paltan (4th floor), Dhaka-1000 | Current demo site |
| Phone: +880 1845-552581 | Current demo site |
| Email: 52telemedia@gmail.com | Search result + demo site (Cloudflare-obfuscated) |
| YouTube channel "Bayanno Telemedia" — Islamic/cultural songs (e.g. *ভয় পেয়োনা* – আলহেরা শিল্পীগোষ্ঠী, *চালতা পাতার রঙ* – মুমতাহিনা বিনতে আমিন) | YouTube |
| **"Lokkho Praner Sur"** (লক্ষ প্রাণের সুর) — described as the first and biggest Islamic song competition in Bangladesh, run 2013–2017, hosted by "Bayanna Telemedia" | IMDb listing (spelling varies; unverified, page blocked) |
| Media partners shown on site: SA TV, Boishakhi TV, Ekushey TV, Channel 9, Banglavision, RTV | Current demo site |

### 1.2 Ja pawa gelo na (client-er theke lagbe)
Online-e **founding year, koto bochor dhore kaj, full project/programme list, kon channel-e kon show air hoyeche, team, client list, awards** — kichui verified paini. Ami ekhane kono tothyo banabo na. Niche "Content checklist" e ki ki lagbe deya ache.

> Note: **Bayanno TV / Channel 52 (বায়ান্ন টিভি)** ekta alada news channel (bayanno.com). Bayanno Telemedia-r sathe tar sompork confirm kora jayni — website-e kono connection dekhanor age client-er theke confirm korte hobe, nahole bhul bujhabujhi hote pare.

### 1.3 Bortoman demo site-er obostha (bayannotelemedia.com)
- Google Blogger-er "Fenix Creative Photo Studio" template — hero-te lekha "Fenix Creative Photo Studio"
- Services: Wedding / Birthday / Food / Fashion / Jewellery / Drink Photography → company-r kaj-er sathe mile na
- Sob jaygay Lorem Ipsum; "No posts." empty blog widget
- Menu-te demo leftover: _Multi DropDown, _Shortcodes, _Error Page, Documentation
- Social links sob `#` (dead); contact form kaj kore na; copyright-e year nei
- Sudhu English, Bengali nei; kono portfolio/team/history nei
- **Conclusion:** content o design duitai notun kore banate hobe; sudhu 6-ta TV logo ar contact info reuse kora jabe.

## 2. Brand & colour palette (logo theke)

Logo: gold 3D "৫২" (52), silver bevel, red sphere with "?" (curiosity/question), dark maroon + olive-gold globe background (broadcast/world feel).

| Role | Name | Hex |
|---|---|---|
| Primary (brand gold) | Broadcast Gold | `#E8A323` |
| Gold highlight | Gold Light | `#F6DC8A` |
| Gold deep | Gold Dark | `#B87A0E` |
| Accent (CTA, live, highlights) | Signal Red | `#D8261B` |
| Dark background (hero/footer) | Maroon Night | `#3A0A0C` |
| Dark surface/cards | Deep Maroon | `#5A0E10` |
| Neutral / bevel | Silver | `#A9ABAE` |
| Neutral light | Mist | `#F4F1EC` |
| Text on light | Ink | `#1A1214` |
| Optional tertiary | Olive Glow | `#6B6A1E` |

Rules: dark maroon hero + gold headings + red only for CTA/accent (red:gold ~ 1:4). Gold on Maroon Night = strong contrast (AA+); gold text on white **avoid** — use Gold Dark or Ink on light backgrounds. Gold gradient (`#B87A0E → #F6DC8A → #E8A323`) for buttons/section dividers mimics the logo's metallic look.

Typography: Bangla — **Hind Siliguri** (body) + **Noto Serif Bengali** / **Anek Bangla** (headings); English — **Poppins** / **Playfair Display** for headlines. Bilingual toggle (বাংলা | EN).

## 3. Goals & audience
- Credibility: "ekta real TV production house" — portfolio, partner channels, years of work
- Lead gen: TV channels, advertisers, NGOs, brands who want programme/documentary/TVC/song production
- Talent/artist & partner showcase (songs, competitions)
- Audience: channel programming heads, ad agencies, corporate/NGO clients, artists, general viewers

## 4. Sitemap
1. **Home** — hero showreel, stats (years, programmes, channels), services, featured projects, partner channels, latest videos, CTA
2. **About** — story, mission, timeline, team
3. **Services** — TV programme production, documentary, TVC/ads, music & Islamic song production, event/competition production (talent shows), post-production, content distribution *(confirm with client)*
4. **Projects / Portfolio** — filter by type (TV Program, Music, Documentary, Competition, TVC) & channel; detail page with video embed, year, channel, credits
5. **Lokkho Praner Sur** — dedicated case-study page (2013–2017; confirm details)
6. **Partner Channels** — SA TV, Boishakhi, Ekushey, Channel 9, Banglavision, RTV (+ others)
7. **Videos / Media** — YouTube feed (auto-pulled)
8. **News & Blog** — press, behind the scenes
9. **Team / Artists**
10. **Contact** — form, map (Purana Paltan, Dhaka), WhatsApp, social
11. Privacy / Terms, 404

## 5. Key features
- Bangla/English bilingual (i18n)
- Video-first design: hero showreel, YouTube embeds (lazy-loaded)
- Project filter + search
- Contact/enquiry form with email + spam protection, WhatsApp click-to-chat
- Admin CMS so client can add projects/news without a developer
- SEO (Bangla + English meta, schema.org `Organization`/`VideoObject`), OG cards, sitemap
- Fast & mobile-first (most BD traffic is mobile), WCAG AA

## 6. Tech recommendation
- **Next.js (React) + Tailwind CSS** frontend, **Sanity** or **Strapi** headless CMS (or WordPress if client prefers familiar admin)
- Hosting: Vercel/Netlify (frontend) + custom domain bayannotelemedia.com; Cloudflare DNS
- YouTube Data API for latest videos; Resend/SMTP for forms
- Analytics: GA4 + Search Console

## 7. Phases
| Phase | Work | Est. |
|---|---|---|
| 0 | Content collection (checklist below), confirm scope | 1 week |
| 1 | Design system + homepage & inner page mockups (Figma) | 1–1.5 weeks |
| 2 | Frontend build + CMS setup | 2–3 weeks |
| 3 | Content entry, Bangla/English copy, SEO | 1 week |
| 4 | QA, performance, launch, redirects from old Blogger site | 3–4 days |

## 8. Content checklist (client-er theke lagbe)
- [ ] Founding year, company story, mission/vision (Bangla + English)
- [ ] Full list of programmes/projects: name, type, year, channel, duration, thumbnail, video link
- [ ] Which channels each project aired on; confirm 6 partner logos & permission to use
- [ ] Services list jeta tara actually dey
- [ ] Team/management names, photos, designation
- [ ] High-res logo (SVG/PNG transparent), brand colours confirmation
- [ ] Awards, press coverage, testimonials
- [ ] Confirm relation (if any) with Bayanno TV / Channel 52
- [ ] Official social URLs (Facebook, YouTube, Instagram), official email & phone, map location
- [ ] Domain/hosting access

## 9. Next steps
1. Client theke content checklist collect
2. Logo diye palette finalize (ei document-er §2)
3. Figma wireframe → approval → build
