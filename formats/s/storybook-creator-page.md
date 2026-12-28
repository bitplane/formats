---
id: storybook-creator-page
name: "Storybook Creator page template"
also_known_as: ["PAGE", "Artisan page template"]
kinds: ["document, catalogue or container"]
extensions: ["page", "sbpage"]
mime_types: []
platforms: ["Windows"]
developers: ["Creative Memories"]
first_released: "<=2010"
date_basis: "sourced limit: version 3.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Storybook Creator page template

Ready-made pages for digital scrapbooks, used in Storybook Creator and in the program Artisan.

## How to recognise it

Only the ending is known.

## Versions and variants

- `.sbpage`: a single page saved without a project folder, new in Storybook Creator 4.0 of October 2011

Artisan has other files whose start is known:

| Ending | What it is | Start |
|---|---|---|
| `.pakit` | a set of art | `PAKT 01 00 00 00`, or `CCPKPSTM` |
| `.paaf` | effects | a ZIP archive with a file `MainDocument.xml` |
| `.skinx` | look of the program | text, `<Skin disable-black="` |

## What opens it

| Program | What it does |
|---|---|
| Storybook Creator (Windows) | the program itself |
| Artisan (Windows) | the related program |

None of them was run for this page.

## Documentation

No description was found. The ending comes from lists of file endings, not from the maker.

- TrID's definitions of [`.pakit`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pakit-pakt.trid.xml) (9 files), [the other `.pakit`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pakit-ccpkpstm.trid.xml) (8 files), [`.paaf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/paaf.trid.xml) (14 files) and [`.skinx`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skinx-fa.trid.xml) (6 files)

## Samples

None recorded yet.

## Original software

- [Creative Memories Storybook Creator Plus 3.0](https://archive.org/details/creative-memories-storybook-creator-plus-3.0-3.0-2010-01-english-cd) (January 2010) for Windows, an image of the disc
- [Storybook Creator 2](https://archive.org/details/storybook-creator-2) (2005) by Mediascope, for Windows

## Related formats

- [FOREVER Artisan project](../f/forever-artisan-project.md)

## Technical specification

The bytes aren't described anywhere that was found. The `.paaf` files are ZIP archives with a text in XML in them, so this may be true of the pages as well.

## Open questions and notes

- Look for `.page` files on the disc

## Sources

- The date: [the disc](https://archive.org/details/creative-memories-storybook-creator-plus-3.0-3.0-2010-01-english-cd)
- [`.pakit`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pakit-pakt.trid.xml)
- [the other `.pakit`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pakit-ccpkpstm.trid.xml)
- [`.paaf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/paaf.trid.xml)
- [`.skinx`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skinx-fa.trid.xml)
- [Storybook Creator 4.0](https://funscrapmom.wordpress.com/2011/10/03/storybook-creator-4-0-available-today/), a report of October 2011: `.sbpage`
