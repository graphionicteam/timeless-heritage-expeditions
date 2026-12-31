# Timeless Heritage Expeditions | Rajasthan travel guide

## Open the site

Extract the whole ZIP. Open **site/index.html** in a current browser. Keep the files together so the photos, fonts, search and page links resolve. There is no install step for a visitor.

## Using the guide

The full name and the line “Explore • Experience • Discover” come from the supplied charts. The Art & Culture page keeps its distinct “Explore • Experience • Preserve” wording. The header, footer, page titles, social cards, structured data and WhatsApp drafts use Timeless Heritage Expeditions. Both stylesheets, the seven photos, icons, typefaces and section order match the approved design.

- **Places** lists six destinations. **About** describes the guide using the supplied themes. No contact details, office location, social accounts or company history were provided. If an email or WhatsApp number is configured later, **Contact** will direct visitors to that information in the footer.
- **Tours** opens the original carousel with Udaipur in the centre. Choose **Explore** to preview a route, then **View full itinerary** to see all its days.
- **View More Tours** lists eight routes. Filter by destination and length, or choose **Reset** to see every route again.
- **Experiences** jumps to nine interest guides below the original About section. Open any of the 83 topics to see examples, planning advice and the option to build a trip around that topic.
- **Build my trip now** opens the trip builder. Choose your stops in order, allow a day for each transfer and pick a trip length of 1–14 days. **Generate My Itinerary** opens the editable plan.

For a quick demo, search for **Ghoomar** and open **Folk dance forms**. Then open **Wildlife & Animal Fairs**, expand **Pushkar Camel Fair**, select **Plan around this topic** and build the three-day route. The planner adds the fair note and provides a link back to the guide. Use **Print / Save PDF** to open your browser's print dialog. The WhatsApp button opens a draft for the visitor to review and send.

## Edit and rebuild

Open the extracted project folder in VS Code. Use Node.js 18 or later for source changes. No third-party packages are required. In a terminal at the project root, run these commands in order.

```sh
node build.mjs
node check.mjs
```

| File | What to change |
| --- | --- |
| `config.mjs` | Public HTTPS address and enquiry details |
| `guides.mjs` | The nine interest guides, 83 sections, related topics, planning notes, official links and suggested bases |
| `routes.mjs` | Destinations, day-by-day routes, highlights, image captions and alt text |
| `build.mjs` | Shared page templates, navigation, FAQs, planner presets, metadata and sitemap generation |
| `icons.mjs` | Inline SVG illustrations |
| `site/styles.css` | Original homepage stylesheet, kept unchanged |
| `site/guides.css` | Local fonts, new sections, internal pages, mobile adjustments and print styles |
| `site/home.js` | Carousel, preview, About switch and trip dialog |
| `site/app.js` and `site/planner.js` | Shared interactive controls and local planner |
| `site/assets/` | The original project's seven photos in WebP format, local font files and licences |
| `check.mjs` | Offline checks for the generated pages, assets, links, metadata, guide anchors, search targets and planner data |
| `SEO-Map.csv` | Generated keyword and metadata inventory, with 20 page rows and 83 section rows |
| `Timeless-Heritage-Expeditions-Prompt.md` | Reusable development instructions for a coding assistant |

The generator overwrites HTML, the search index, favicon, robots file and CSV. Edit their sources. The authored CSS, browser scripts, photos and fonts live in the same `site/` folder. Keep that folder when rebuilding. If a page is renamed, remove its superseded HTML from the deployment after preserving or redirecting any existing public URL.

## Before launch

1. Ask the client to approve the brand, content, route suggestions, photographs, enquiry details and any additions in the review notes below.
2. In `config.mjs`, set `site` to the full, verified HTTPS base address. Include any subfolder, omit the homepage filename and keep the quotation marks. Set `whatsapp` to the public number including country code, digits only. Set `email` to the public enquiry mailbox. Never put passwords or API keys in this file.
3. Run both commands above. A configured site generates absolute canonical URLs, page and breadcrumb URLs, social preview images, `sitemap.xml` and a sitemap entry in `robots.txt`. The blank local build omits these URLs. A blank phone number leaves WhatsApp in general sharing mode. A blank email hides the email link.
4. Serve **only the contents of site/** from the configured base. Use a static host that retains the explicit `.html` paths or change the generator to match the host’s canonical paths. For a subfolder deployment, coordinate the sitemap directive with the host's root robots file. Leave source, prompts and internal notes outside the public directory.
5. Verify the live homepage, mobile layout, navigation, share draft, enquiry links, social images and XML sitemap. Check the site's public search visibility and submit the verified sitemap through the client’s search console account. Search positions and traffic are unmeasured.

## Editorial review

The WhatsApp list sets the order of the nine interests. Eight client charts supplied the guide titles, groupings and names. The About copy, descriptions, tips and sample routes are editorial text based on those materials. Wildlife & Animal Fairs appeared in the message only. Its six sections remain suggestions for review.
 
| Topic | Decision and client check |
| --- | --- |
| Regional labels | “Dhudhad” and “Khimar” are preserved as the route names in the client’s chart. Check local spellings and regional groupings before publication. The titles and “Land of” descriptions are travel themes. |
| Names and spellings | The guide uses Fateh Sagar for “Faher Sagar”. Confirm “Sattais Baori” and “Sonnagarh Temple” before adding them as specific stops. The chart lists Somnath Temple without a district, so the guide leaves the location open. |
| Music and festivals | Confirm the source labels “Jangid”, “Kamal”, “Langa Brothers”, “Sudhir Nath”, “Sukhdev Bhopa” and “Dama Ram” before promoting individual performances. General references to Langa and Bhopa traditions are included. Confirm event names and programmes locally. |
| Community heritage | Both Grasia and Garasia appear in the supplied chart. The guide flags the spelling overlap. Confirm community names and suggested areas with local contributors before publication. Locations are leads for research. Access and photography need separate permission. |
| Visitor arrangements | The eight itineraries are sample routes. Confirm entry arrangements, travel times, transport, current festival programmes, host consent and safari permits for actual dates. The planner uses the six listed bases, allocates transfer days and shows extra time as free days. An interest adds a planning note. It does not reserve venues or calculate live journey times. |
| Images and enquiries | The Ajmer & Pushkar route uses a general Rajasthan travel image from the original ZIP. Replace it with a verified location photograph if available. This site has no authentication, payments, booking system, enquiry database or automatic message delivery. |

The project uses the supplied photos, local Playfair Display and Plus Jakarta Sans fonts, and their included licence files. The site works without a third-party image or font service. External tourism resources and WhatsApp require internet access.

## References for future checks

Visitor information can be checked against Rajasthan Tourism’s [Amber Palace](https://www.tourism.rajasthan.gov.in/amber-palace.html), [Jodhpur](https://www.tourism.rajasthan.gov.in/jodhpur.html), [Udaipur](https://www.tourism.rajasthan.gov.in/udaipur.html), [Jaisalmer](https://www.tourism.rajasthan.gov.in/jaisalmer.html), [Pushkar](https://www.tourism.rajasthan.gov.in/pushkar.html), [Shekhawati](https://www.tourism.rajasthan.gov.in/content/rajasthan-tourism/en/tourist-destinations/shekhawati.html), [Ranthambore](https://www.tourism.rajasthan.gov.in/content/rajasthan-tourism/en/tourist-destinations/ranthambore.html), [Keoladeo](https://www.tourism.rajasthan.gov.in/keoladeo-ghana-national-park.html) and [fairs and festivals](https://www.tourism.rajasthan.gov.in/fairs-and-festivals.html) pages. Use the [Jaipur Literature Festival](https://www.jaipurliteraturefestival.org/) for its own programme.
