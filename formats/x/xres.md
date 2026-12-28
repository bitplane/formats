---
id: xres
name: "XRes"
also_known_as: []
kinds: ["raster"]
extensions: ["lrg", "mmi"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fauve Software", "Macromedia"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: "XRes"
  pronom: []
  wikidata: ["Q109370242"]
  loc: []
  dexvert: ["xRes"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# XRes

A very large picture from xRes, a paint program by Fauve Software and later Macromedia. It could work on pictures that did not fit in memory. It ended with version 3.0.

## How to recognise it

The text `XRES LARGE FORMAT` at the start.

Names other tools give it: `xRes multi-resolution bitmap`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.lrg` | one picture, cut into tiles |
| `.mmi` | a composition; can point to several `.lrg` files |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| xRes (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Macromedia: Managing xRes files](https://web.archive.org/web/19961027191939/http://www.macromedia.com/support/technotes/xres/tn3804.html), about the use of the two formats, not their layout

## Samples

- [xRes 3.0 Software](https://archive.org/details/macromediastudio1998edu)
- [dexvert samples: xRes](https://sembiance.com/fileFormatSamples/image/xRes/)

## Original software

- [xRes 2.0 demo](https://archive.org/details/XRES_zip_20) (1996) for Windows, on archive.org
- [xRes 3.0](https://www.macintoshrepository.org/502-xres-3-0) for the Macintosh
- [xRes 2.0](https://archive.org/details/macromediaxresv20_zremcda), the disc of the full program, dated 1995 and 1996

## Related formats

None known.

## Technical specification

What the ArchiveTeam wiki says:

### File Information

xRes could save into a xRes Multi-resolution Bitmap with extension LRG. (source: <https://web.archive.org/web/19961027191939/http://www.macromedia.com/support/technotes/xres/tn3804.html>) (source: <https://books.google.com/books?id=QVZ3k_kTQ-oC&lpg=PA40&ots=fpzsUJhj-V&dq=XRES%20LARGE%20FORMAT&pg=PA40#v=onepage&q=.LRG%20format&f=false>)

### Format Information

LRG files begin with the ASCII `XRES LARGE FORMAT`

## Open questions and notes

- A disc with xRes 2.0 SE ([MacFormat Spain, 1997](https://archive.org/details/macformat_xres)) has stock photos in this format, as its [read-me file](https://discmaster.textfiles.com/view/21414/macformat_xres.iso/xRes%202.0%20SE/Image%20Partners/Read%20Me) says (not checked).

## Sources

- Date: <https://archive.org/details/XRES_zip_20>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XRes), CC0
- [dexvert: `src/format/image/xRes.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xRes.js)
- <https://archive.org/details/XRES_zip_20>
- <https://www.macintoshrepository.org/502-xres-3-0>
- <https://web.archive.org/web/19961027191939/http://www.macromedia.com/support/technotes/xres/tn3804.html>
- <https://en.wikipedia.org/wiki/Macromedia_xRes>
