# Timeless Heritage Expeditions | Website content and maintenance

Continue the supplied **Timeless Heritage Expeditions** website. Write in clear Indian English for visitors who want to explore Rajasthan by interest or build a day-by-day itinerary. Treat the existing ZIP as the approved version. Make only the changes requested by the owner.

## Preserve the approved design and identity

1. Keep the full client name visible in the header and footer on every page, in page titles, social metadata, structured data and the planner’s WhatsApp draft. Preserve the exact footer tagline “Explore • Experience • Discover”. The Art & Culture guide has its own “Explore • Experience • Preserve” line. Use the eight client charts and the WhatsApp list for names and order. Keep source labels that need confirmation in the editorial notes.
2. Keep both `site/styles.css` and `site/guides.css` unchanged during content edits. Preserve all seven photographs, icons, white and navy palette, blue accents, Plus Jakarta Sans text, italic Playfair Display emphasis, rounded corners, pill buttons, navigation, spacing and mobile behaviour. Keep the original page structure and classes.
3. Keep the Amber Fort photograph, its gradient, the navigation overlay, the centred “Rajasthan’s Living Heritage” headline with “Explore. Experience. Discover.” on the next line and the original position of “Build my trip now”. Keep the introduction specific to Rajasthan’s crafts, music and pilgrimages.
4. Keep the homepage order. Follow the hero with five overlapping tour cards, the About introduction, the three-card grid and four statistics. Keep the dark toggle card, traveller photograph and topic chart. Keep the nine interest links, Travel Tips and footer where they are.
5. Update `build.mjs`, `guides.mjs` and `routes.mjs` for persistent content changes. Use the existing working site and keep current URLs. The About section describes the guide. Never invent staff, history, addresses, contact details, social accounts, partnerships or bookings.

## Maintain the visitor journey

- Keep the existing navigation arrangement. Places opens six destinations. Tours links to the carousel. Experiences opens the interest grid. About links to the introduction until a verified contact method is set. Keep the search button in the same position. Preserve the existing mobile menu.
- Keep the carousel in the original order of Jaipur, Jaisalmer, Udaipur, Jodhpur and Ranthambore. Centre Udaipur on load. Support arrows, swipe and keyboard navigation. Keep the trip length badge. Explore opens the matching preview with full itinerary and customisation links. View More Tours opens the complete catalogue.
- Reuse the original trip dialog from the hero button. Include destination chips in travel order, a duration slider and an interest selector. Generate My Itinerary should open a printable, editable plan with all choices preserved. Keep the About switch useful for switching between custom and ready-made trips. Use actual content counts.
- Match the homepage typography, colours, photo treatments and controls on all internal pages. Include a destination and trip-length filter in the catalogue. Support combined filters, multi-stop matches, a result count, a clear empty state and Reset. Include a dedicated page for each itinerary with a photo, duration, daily activities, transfer days, route notes, highlights, related routes, a linked guide, print action and prefilled customisation link.
- Keep the site informational. Omit simulated authentication, unsupported service claims, fictional prices, booking, checkout and automatic messages. Enable direct enquiries only with client-approved public details.

## Preserve the content hierarchy

Use the existing `guides.mjs` and `SEO-Map.csv` as the detailed inventory when available. Keep the following baseline of 83 expandable sections. Include a short visitor note, topic examples and a clear route-planning action in each section. Use native details and summary elements, stable anchor IDs and an Expand all or Collapse all control. Add a suggested itinerary and relevant official visitor resources.

| Guide | Sections | Required coverage |
| --- | ---: | --- |
| Art & Culture | 12 | Printing and textiles, painting, terracotta, pottery, carving, embroidery, jewellery and metal, wood and bamboo, leather and paper, Indigenous arts, performance, regional crafts |
| Literature | 8 | Archives, literary traditions, dialects, writers, genres, oral literature, manuscripts, literary experiences |
| Music & Folk | 8 | Traditions, instruments, dances, genres, artists, festivals, instrument crafts, public experiences |
| Dance & Fairs | 6 | Dance forms, Holi Rammat, festivals, folk celebrations, seasonal fairs, cultural experiences |
| Geography | 10 | Hills, Thar, rivers, lakes, stepwells, plains, forts, parks, biodiversity, geology |
| Rural Life & Regions | 11 | Marwar, Mewar, Hadoti, Dhudhad, Shekhawati, Mewat, Braj, Vagad, Tonk, Shahpura and Khimar, with the listed towns and local spelling notes |
| Tribal Life | 14 | The 13 community headings in the supplied chart and a section on respectful, host-led ways to learn |
| Wildlife & Animal Fairs | 6 | Proposed topics pending client review include tiger reserves, wetlands, desert wildlife, Pushkar, Nagaur and Bikaner, and responsible visits |
| Spiritual Tours & Devi Devta | 8 | Lok Dev and Devi Devta traditions, temples, sacred places, devotional traditions, melas, pilgrimage circuits, religious architecture, spiritual experiences |

Avoid equating a location in a chart with permission to enter a home, village, shrine or protected area. Use publicly accessible cultural programmes, clear consent guidance and respectful terminology. Verify sensitive names and regional associations with the client or qualified local contributors. Use current official resources for changing dates, closures, permits and prices. Do not promise wildlife sightings, entry or availability.

## Keep all eight routes usable

| Route | Days | Main stops |
| --- | ---: | --- |
| The Royal Rajasthan Route | 7 | Jaipur, Jodhpur, Udaipur, including two transfer days |
| Jaipur Royal Trail | 4 | Pink City, Amber, Bagru, gardens and museums |
| Udaipur Lake Retreat | 5 | Pichola, City Palace, painting, Shilpgram, Sajjangarh |
| Jaisalmer Desert Camp | 4 | Fort, havelis, Gadisar, a dune stay and return |
| Jodhpur Blue City Walks | 3 | Mehrangarh, Jaswant Thada, stepwell, markets and weaving |
| Ranthambore in the Wild | 4 | Sawai Madhopur, permitted drives, fort and birding alternatives |
| Ajmer & Pushkar Pilgrimage | 3 | Ajmer Sharif, Ana Sagar, Pushkar Lake and temple lanes |
| Blue City to Golden Dunes | 5 | Jodhpur, journey to Jaisalmer, fort, dune night and return |

Let visitors choose stops in travel order, see their route, set 1–14 days and select an interest. Reserve at least one visit day per stop and a transfer day between stops. Reject insufficient time with a clear minimum. Reuse the exact day order of a matching preset. Show any additional unplanned time honestly as free time. Carry the specific selected topic into a planning note and link back to it. If an area is outside the available stops, explain the extra journey without assigning a fictitious stop. Invalidate a stale draft when input changes. Support printing through the browser and opening a prefilled WhatsApp draft only on a deliberate click. Without a configured number, let the traveller choose a contact.

## Search, SEO and performance

- Deliver 20 core HTML documents comprising the homepage, itinerary catalogue, eight route details, nine guides and the trip planner. Reading, navigation and native disclosure sections must remain useful with JavaScript disabled. All assets and page links must work locally using relative paths.
- Use minimal vanilla JavaScript for interactions. Keep the shared script close to 5 KB uncompressed. Keep the carousel and trip dialog in a small homepage-only script of about 3 KB. Load full planner code only on the planner page and the local search data only when search opens. Avoid client frameworks, package-heavy UI libraries, external font requests and animation libraries. No install or running server should be needed to open the finished site.
- Provide keyboard-accessible navigation, visible focus, an accessible search dialog, Escape handling and descriptive image alt text. Search across places, guide titles, group names, topics, route names, highlights and durations. An anchor result should open and scroll to the correct topic.
- Cover relevant terms naturally in original content. Examples include “4 day Jaipur itinerary”, “Jodhpur to Jaisalmer desert itinerary”, “Bagru block printing”, “Rajasthan folk dances”, “Ranthambore wildlife trip” and “Ajmer Pushkar pilgrimage”. Match each query to the most useful page. Avoid keyword stuffing, hidden text, duplicate doorway pages and unsupported ranking or traffic claims.
- Give each document a unique title, description, one H1, logical subheadings and useful internal links. Provide crawlable day lists, breadcrumbs, Open Graph and social metadata, JSON-LD consistent with visible content and a CSV mapping all pages and section anchors to relevant topics. Use TouristTrip and an ordered ItemList on itinerary pages. Keep planner parameters and section fragments out of the XML sitemap.
- Use one configuration file for the verified HTTPS website base, WhatsApp number and public email. Generate absolute canonicals, social images, breadcrumb URLs, sitemap.xml and the robots sitemap line when the base is known. Omit domain-dependent tags and direct enquiry links if details are missing. Never ship invented values or a test domain.
- Use optimised local WebP images with dimensions, priority for the main image and lazy loading below the fold. Preserve the source photo subjects, font licences and visible layout. Avoid heavy background media and unnecessary automatic downloads.

## Verify and deliver

Run `node build.mjs` and `node check.mjs` when using the existing generator. Validate all links, topic anchors, image references, structured data, sitemap URLs and metadata. Test a separate copy with an example HTTPS subfolder and restore blank defaults in the handoff. Compare the homepage with the approved client ZIP on desktop and at 390 px and 320 px. Verify the main photo, headline placement, fonts, carousel order, About cards and original styling. Check the menu, search for Ghoomar, destination and duration filters, no results, reset, Pushkar Camel Fair planning, the five-day desert preset, insufficient days, print controls and the encoded share link. Never send a test message. Exclude temporary inspection pages and credentials.

Return the finished local project ZIP, ready-to-open `site/index.html`, editable source, a README with local and production steps, the SEO map, this master prompt and a concise list of tests actually run and pending client inputs. Keep publication separate until requested.
