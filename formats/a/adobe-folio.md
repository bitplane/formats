---
id: adobe-folio
name: "Adobe Folio"
also_known_as: ["Digital Publishing Suite folio"]
kinds: ["document, catalogue or container"]
extensions: ["folio"]
mime_types: ["application/vnd.adobe.folio+zip"]
platforms: ["iOS", "Android"]
developers: ["Adobe"]
first_released: "<=2014"
date_basis: "sourced limit: version 2.4 of the description is of March 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# Adobe Folio

Magazines for tablets, made with Adobe's Digital Publishing Suite. Each article is a set of page pictures, PDF pages or web pages, with moving and touchable parts on top.

## How to recognise it

A ZIP file. If the whole magazine is in one file, the first entry has the name `mimetype` and the text `application/vnd.adobe.folio+zip`. The second is `Folio.xml`.

## Versions and variants

- **For download**: a `Folio.xml` for the magazine, a ZIP file with the ending `.folio` for each article, and maybe `HTMLResources.folio` with common files
- **Unpacked**: the same as folders
- **Single file**: the folders packed into one ZIP

## What opens it

| Program | What it does |
|---|---|
| Adobe Content Viewer (iOS, Android) | showed the magazine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe's announcement](https://whattheythink.com/news/67770-adobe-expands-digital-publishing-suite-drive-innovation-mobile-content-publishing/) of 18 March 2014: the specification may be used under a free licence
- Adobe: [Folio format specification](http://web.archive.org/web/20151007035813id_/http://www.adobe.com/content/dam/Adobe/en/products/digital-publishing-suite-family/pdfs/FolioFormatSpecification.pdf), version 2.4, March 2014 (PDF, archived). It also lists the changes since version 1.3
- [Just Solve the File Format Problem: Folio](http://fileformats.archiveteam.org/wiki/Folio)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The pages of Adobe Content Viewer in the shops of Google and Apple are gone.

## Related formats

- [PDF](../p/pdf.md): one of the kinds of pages
- [eBraille](../e/ebraille.md): another kind of publication in a ZIP file

## Technical specification

Each article has a `Folio.xml` of its own. In it stands a `contentStack` with these parts:

- **`assets`**: the pages. An `asset` is for upright or sideways use (`landscape`) and has one or more `assetRendition` with `type` (`raster`, `pdf` or `web`), `source` (path), `width`, `height` and `role` (`content`, `thumbnail` or `scrubber`, the small pictures for the strip at the bottom).
- **`overlays`**: parts on top of the page. Kinds are image sequence (`360`), `audio`, `video`, `slideshow`, `imagepan`, `hyperlink`, `webview`, `container`, `image` and `button`. Each has a rectangle for upright and one for sideways use.
- **`regions`**: areas of the article.

Pictures are PNG, JPEG or GIF. For a page of a PDF its number stands behind the path, from 1 on: `Content.pdf#1`.

Places are in pixels from the top left corner of the article. The pages follow each other downwards without a gap, so on a screen 1024 high the second page starts at 1024.

An image sequence is a list of `overlayAsset`, one picture for each step, with the direction and the number of rounds.

## Open questions and notes

- Usual ZIP programs may put the entries in another order. Some viewers then can't show the file.

## Sources

- Date: <http://web.archive.org/web/20151007035813id_/http://www.adobe.com/content/dam/Adobe/en/products/digital-publishing-suite-family/pdfs/FolioFormatSpecification.pdf>
- [Folio format specification](http://web.archive.org/web/20151007035813id_/http://www.adobe.com/content/dam/Adobe/en/products/digital-publishing-suite-family/pdfs/FolioFormatSpecification.pdf)
- [Just Solve the File Format Problem: Folio](http://fileformats.archiveteam.org/wiki/Folio)
- [Adobe's announcement](https://whattheythink.com/news/67770-adobe-expands-digital-publishing-suite-drive-innovation-mobile-content-publishing/)
