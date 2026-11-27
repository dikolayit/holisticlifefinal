# Holistic Life — reviewed source revision

Astro + Decap CMS. Cloudflare Pages Git build: npm run build; output: dist.
Upload the CONTENTS of this archive to the root of the trial GitHub repository. This is source code, not a direct-upload build.
Local development: npm install; npm run dev. Optional local CMS proxy: npx decap-server.
Decap: /admin/. Existing trial repository and OAuth Worker settings are retained.

## What changed
- Broader Georgia serif headings, full uncropped logo, SVG social icons.
- Quiet sea video, slowed to approximately 67% of the original speed with motion interpolation; no visible playback controls.
- Mobile video forms the hero background; desktop retains the split layout.
- Compact review cards over the shell photograph with a light contrast layer.
- Continuous horizontal carousel drift and soft edge fading, without visible controls.
- Touch and hover do not pause motion; keyboard focus and reduced-motion are respected.
- Existing review images and qualification certificate uploads stay editable in Decap.
- Home links restored to Explore therapy / Explore events; mindful category links point to sections on one page.
- Individual session deposits are £25, including children’s sessions.
- Cancellation page separates Sessions and Events, using the supplied event wording.
- Register interest has name, phone, email and message fields.

## Schedule in Decap
Site settings → Booking availability:
- Usual weekly hours: day and times, HH:MM in Europe/London.
- Fully closed dates: holidays and days off.
- Unavailable times: individual date/time pairs.
- Extra available dates: weekend or other additional times.
Contact settings → Booking window note edits the explanatory Usual hours text separately.

The booking form uses a date picker and separate time options. Unavailable options are faded and disabled.
Not sure yet — I have a question hides the date/time and requires a message.
The form opens WhatsApp with a prepared request; the visitor must press Send.
This is manually managed availability, not a live reservation database. Requests do not automatically block a time. Olya confirms and marks occupied slots in Decap.
Changes become visible after publishing and a successful Cloudflare rebuild.

## Remaining integration work
Email and Register interest forms remain clearly labelled demonstrations and send nothing. Direct email links open the visitor’s mail application.
Policies are still drafts pending approval. Sample events remain labelled as samples.
No repository or Cloudflare account was modified when preparing this archive.

## Verification
Astro production build: 10 pages.
Browser preview checked at 390px and 1366px, including mobile booking options and disabled weekend times.
Schedule logic tested for weekly times, full closures, blocked slots, extra weekends, past times and UK summer time.
This does not replace testing on a physical iPhone or live Decap publication.

## Latest polish
Video re-encoded directly from the original HDR recording, rather than re-compressing the previous low-resolution exports. Desktop and mobile versions are H.264 SDR for compatibility.
Arrow characters removed from buttons and text links. Footer logo is circular with internal padding. Face & Head Therapy uses the supplied warm-towel photo.
Carousel speed increased from 19 to 28 pixels per second. Touch and mouse hover no longer pause motion. Keyboard focus, reduced-motion, offscreen and hidden-tab protections remain.
No fictional reviews were added.
