# UK Christmas edition

An independent Christmas edition. The BBC masthead supplied with the project is a visual reference. The BBC and adidas have not endorsed or published this edition. The proposed 25–31 December 2026 offer is unconfirmed. The banner, articles and About page share the dates defined in `build.cjs`. This project has no registration, payment or checkout flow.

Open [the front page](jornal/index.html) directly from disk. The [mobile preview](mobile-journal-preview.html) opens the same file at a phone width. The six features, images, films and fonts are embedded. Product links require a connection. Editorial references remain in the source file only. Saved articles use local browser storage if available.

## Edition map

| Local route | Contents |
| --- | --- |
| [Front page](jornal/index.html#top) | UK Christmas edition |
| [Culture](jornal/index.html#story) | From the handball court to the terraces |
| [Football](jornal/index.html#terraces) | Liverpool supporters in Paris in 1981 |
| [Gift guide](jornal/index.html#details) | Choosing the right shoe and UK size |
| [Style](jornal/index.html#colour) | Colours, checks and trim |
| [Everyday life](jornal/index.html#care) | Suede care after a winter walk |
| [Business](jornal/index.html#business) | What the third-quarter figures measure |
| [In Pictures](jornal/index.html#pictures) | Five matchday photographs |
| [Films](jornal/index.html#films) | Magic Lime and [Collegiate Navy](jornal/index.html#second-film) |
| [About](jornal/index.html#about) | Edition details and campaign status |

## Editing and checking

Use Node.js and Google Chrome. Run `node build.cjs` in this folder to regenerate the single-file edition, then copy the result to the reader folder if needed. With Playwright available, run `npm test`. The browser checks cover ten widths, local search, saved stories, full photographs, history, original fragments, navigation and media controls. There are two collection links on the front page and 17 product links for 11 distinct adidas UK products across the articles, gallery and films. Shop requests are intercepted in the destination test.

Copy, captions, sources and focal points are in `uk-editorial/edition.cjs`. The layout, ad, styles and behaviour live in `uk-editorial/feature.html`, `campaign.html`, `feature.css`, `reader.css` and `feature.js`. The builder checks the project’s two media manifests and reconciles the chart. The business figures come from the adidas third-quarter results kept in the editorial references.

## Reference and differences

The public [BBC News front page](https://www.bbc.com/news) informed the desktop grid, centred masthead, menu, navigation and mobile image order. Only the UK edition lives here. Saved articles and an information link replace account actions. The two navigation rows are tailored to the available features. Navigation links stay within this edition. The advertising concept is smaller than a live display slot. There are no advertising scripts, live news feeds or trackers.

This design uses Source Serif 4 and Source Sans 3 in place of BBC Reith. See the SIL Open Font Licences in `uk-editorial/fonts`. The original five photographs, two silent films and UK product destinations are listed in `uk-editorial/media/uk.json`. Six additional adidas catalogue photographs are recorded in `uk-editorial/media/features.json`. Images, films and trade marks belong to their respective owners. Review permissions and replace third-party identity before any public distribution.
