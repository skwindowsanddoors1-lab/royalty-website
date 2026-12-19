# Royalty Doors & Windows — complete site

Deploy-ready. 19 pages, 30 images, everything connected and validated.

---

## Deploy

Upload the **entire contents** of this folder to your web root, replacing what's there.

```
19 × .html          all pages
assets/site.css     one stylesheet, shared by every page
assets/site.js      shared mobile-nav script
assets/glass-guide.js  glass comparator on glass-guide.html
images/             30 photos
downloads/          your product catalogue PDF
sitemap.xml         all 19 URLs
robots.txt          search and AI crawler access, plus the sitemap
llms.txt            short LLM-friendly site summary
llms-full.txt       longer factual brief for assistants
a4678b20b88bee7f93ab36e6a5e3db3b.txt  IndexNow key file
CNAME               your domain (unchanged)
SECURITY.md         security notes for this public static site
```

Keep the folder structure exactly as-is — `assets/` and `images/` must stay as folders.

## Then do this (5 minutes, and it's the part that matters)

1. Open **Google Search Console** → Sitemaps → submit `https://royaltydoorsandwindows.ca/sitemap.xml`
2. Open **Bing Webmaster Tools**, import the Search Console property if offered, and submit the same sitemap
3. After this SEO update is live, ping IndexNow so Bing, Yahoo, DuckDuckGo and Yandex recrawl:
   `curl "https://api.indexnow.org/indexnow?url=https://royaltydoorsandwindows.ca/&key=a4678b20b88bee7f93ab36e6a5e3db3b"`
4. Use **URL Inspection** → "Request indexing" on the homepage and city pages
5. Check `site:royaltydoorsandwindows.ca` in an incognito window over the next week to watch them appear

Without step 1 the new pages may take weeks to be found instead of days.

---

## What validated clean

I ran a full check across all 19 pages:

| Check | Result |
|---|---|
| Broken internal links | **0** — every `href` resolves to a real file |
| Missing images | **0** — every `src` resolves |
| Images without alt text | **0** |
| Orphan pages | **0** — every page is linked from all 19 others |
| Unused images | **0** — all 30 are referenced |
| Sitemap accuracy | 19 URLs, no dead entries, no missing pages |
| HTML structure | no unclosed or mismatched tags |
| JSON-LD schema | all blocks parse |
| Duplicate `<h1>` | none — exactly one per page |
| Meta descriptions | all present, 131–149 chars (under Google's ~155 truncation) |
| Canonical tags | present and correct on every page |
| CSS classes | every class used is defined in the stylesheet |

## The pages

**Existing, updated:** index · windows · doors · garage-doors · gallery · faq · contact
**Rewritten:** renovations · service-areas
**New:** patio-doors · california-shutters · glass-guide · builders · warranty
**New city pages:** Toronto · Mississauga · Brampton · Vaughan · Markham

---

## What changed on your existing pages

**One stylesheet instead of nine copies.** Your CSS was a 20.5 KB `<style>` block inlined in every page. It's now `assets/site.css`, downloaded once and cached. **177 KB removed from your HTML.** Page speed is a ranking factor and this was the cheapest fix available.

**Identical header and footer everywhere.** Previously the nav varied between pages. Now one canonical block sitewide:

- **Nav (8 items):** Windows · Doors · Patio Doors · Shutters · Garage Doors · Renovations · Service Areas · Contact
- **Mobile menu:** everything, including Glass Guide, Warranty, For Builders, Gallery, FAQ
- **Footer:** five columns, now including a **Service Areas column linking every city page** — this is what feeds Google's crawler into them

I capped the desktop nav at 8 because your CSS uses `nowrap` and collapses at 1100px. More items break the row.

**Both "Photo Coming Soon" placeholders are gone.** The homepage Renovations card now shows a real completed exterior. The gallery placeholder is replaced and **12 more photos added** — gallery went from 13 to 25 images. That was flagged as a weakness in the review you got; it's fixed.

**LocalBusiness schema on every page.** `HomeAndConstructionBusiness` type with your phone, email, all 17 service-area cities, and your six services. This is what Google reads for the map pack.

---

## Your Vista patio door photo

Edited and added in three places: lead image on `patio-doors.html`, the gallery on that page, and `gallery.html`.

**What I did:**
- **Colour correction** — removed the warm/yellow cast (the B channel was 130.5 against a neutral 128)
- **Shadow recovery** — the charcoal frame was badly underexposed against sunlit brick. Door-region luminance lifted from 84 to 103, so the frame profile, sash rails and handle are now visible instead of a black mass
- **Local contrast (CLAHE)** — brings out brick texture and the frame without blowing the highlights
- **Saturation +14%** — the sky reflection in the glass now reads blue rather than grey
- **Sharpening** — unsharp mask, tuned back so the brick doesn't go crunchy
- **Cropped** — removed the leaning metal table, garden hose and tools from the bottom-left, and the debris at the right edge. Tighter composition on the door with enough brick for context

Saved as `images/patio-door-vista-charcoal-slider.jpg` (1050×1624, 256 KB).

**One honest limit:** I can't make a photo genuinely higher-definition than it was shot. Your original is 1536×2048, which is plenty for web — upscaling past that invents detail rather than recovering it, and it looks soft. What I did instead was recover the detail that *was* there but buried in shadow, which is the real problem with this shot.

**Two things you could fix at the source next time:**
1. **Shoot on a bright overcast day, not in direct sun.** Harsh sun creates exactly this problem — blown brick, black frame. Overcast is free softbox lighting and dark frames photograph far better.
2. **Peel the sticker off the glass** before shooting. It's still visible in the upper pane and I can't remove it without fabricating pixels.

---

## Still worth doing

Not built yet, in priority order:

1. **Swap the Gmail address.** `royaltydoorsandwindows@gmail.com` appears on every page including the builders page. You own the domain — `info@royaltydoorsandwindows.ca` takes ten minutes and is the cheapest credibility upgrade you have.
2. **Confirm the warranty page.** See the round-2 README — five items to verify, and worth a lawyer's hour. It's the only page on the site where "close enough" isn't good enough.
3. **An About page.** Your reviews name Stefan and Chetan repeatedly. People are connecting with them. Put their photos and the story on a page.
4. **Before/after photos.** You clearly shoot the finished job — start shooting the "before" from the same spot. Most persuasive asset in this trade.
5. **More city pages.** Richmond Hill, Oakville, Burlington next. Copy the Mississauga page and rewrite the Local Knowledge section and FAQ with real local specifics — not just the city name swapped.

Say the word on any of these.
