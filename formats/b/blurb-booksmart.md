---
id: blurb-booksmart
name: "Blurb BookSmart book (BOOK)"
also_known_as: ["BookSmart project"]
kinds: ["document, catalogue or container"]
extensions: ["book", "booktemplate"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blurb"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Blurb BookSmart book (BOOK)

A photo book laid out with BookSmart, the older program of the printing service Blurb. It was retired on 31 January 2026.

## How to recognise it

Plain text that looks like XML. It lies in `Documents\BookSmartData`, in a folder with the title of the book.

## Versions and variants

- `.booktemplate` is listed as a page design. Nothing on it was found.

## What opens it

| Program | What it does |
|---|---|
| BookSmart (closed) | the original program; can still open books but not send them in |
| [blurb_booksmart_to_word](https://github.com/mythofechelon/blurb_booksmart_to_word/tree/cd63b8a4c0fae04f52a94ece0165ab82d5e4a6c7) (Python, open) | makes a Word document from a `.book` file; the look is kept only in part |

## Documentation

- [Converting Blurb BookSmart to Microsoft Word](https://mythofechelon.co.uk/blog/2021/5/22/converting-blurb-booksmart-to-microsoft-word), May 2021: what the file is like
- [Is BookSmart still supported?](https://support.blurb.com/hc/en-us/articles/207796006-Is-BookSmart-Still-Supported), by the makers

## Samples

None recorded yet.

## Original software

- [Page of the maker](https://web.archive.org/web/20130105060629/http://www.blurb.com/booksmart), Blurb, January 2013: BookSmart as a free download. The download asked for an account, and no saved installer was found

It was not opened for this page.

## Related formats

- [FrameMaker (FM, BOOK)](../f/framemaker.md): shares the ending `.book`

## Technical specification

- The content is a kind of XML whose signs are escaped as in HTML.

## Open questions and notes

- BookWright, the newer program, takes over only books that were sent to Blurb before.

## Sources

- Date: no source
- [Converting Blurb BookSmart to Microsoft Word](https://mythofechelon.co.uk/blog/2021/5/22/converting-blurb-booksmart-to-microsoft-word)
- [Is BookSmart still supported?](https://support.blurb.com/hc/en-us/articles/207796006-Is-BookSmart-Still-Supported)
