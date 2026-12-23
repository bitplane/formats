---
id: scitex-ct
name: "Scitex CT"
also_known_as: []
kinds: ["raster"]
extensions: ["sct", "ct", "ch"]
mime_types: []
platforms: []
developers: ["Scitex"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Scitex CT"
  pronom: ["x-fmt/146"]
  wikidata: []
  loc: []
  dexvert: ["scitexCT"]
opened_by: "library"
status: researched
needs: []
---

# Scitex CT

Scitex CT, or Scitex Continuous Tone, is a raster image file format associated with Scitex workstations. It supports CMYK, RGB, and grayscale images.

Scitex CT is one of a family of formats known as Scitex Handshake. The others are LW (Linework), BM (Bitmap), PG (Page), and TX (Text).

## How to recognise it

The ASCII characters "`CT`" appear at offset 0x50.

Names other tools give it: `Scitex Continuous Tone bitmap`, `SciTex :sct:`.

## Versions and variants

CT is one of five kinds of Scitex HandShake file:

| Kind | Holds | Packing |
|---|---|---|
| CT | full-colour picture, usually CMYK | none |
| LW | picture of up to 255 colours | run-length |
| BM | two-colour picture | none |
| PG | page made of the others | none |
| TX | text | none |

PRONOM lists CT as [x-fmt/146](https://pronom.nationalarchives.gov.uk/x-fmt/146).

TX files hold text with typesetting commands. Their second header has the language (`ST` Scitex, `AP` Autologic or `LN` Linotype CORA) and the size of the text.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads CT with one to four colour channels; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Scitex HandShake Formats](https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/) (from archive.org)
- [The Scitex CT File Format](https://web.archive.org/web/20130506073138/http://electricmessiah.org/press/the-scitex-ct-file-format/) (archived copy)
- [Wikipedia article](https://en.wikipedia.org/wiki/Scitex_CT)
- [Encyclopedia of Graphics File Formats: Scitex HandShake Formats](https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/): the layout of all five kinds

## Samples

- [test_rgb.ct](https://web.archive.org/web/20120507235628/http://electricmessiah.org/jay/test_rgb.ct) (archived copy)
- [dexvert samples: scitexCT](https://sembiance.com/fileFormatSamples/image/scitexCT/)

## Original software

None recorded yet.

## Related formats

- [Scitex LW](../s/scitex-lw.md), [Scitex BM](../s/scitex-bm.md) and [Scitex PG](../s/scitex-pg.md): the other HandShake formats

## Technical specification

Two headers, each filling 1024 bytes, come before the picture. The first has the file name and the two-letter kind at offset 80. The second has the number of channels, the size in millimetres or inches, and the height and width. Numbers are written as text with a sign. Each row holds its cyan, magenta, yellow and black values one after another, not compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>: "HandShake has been used by Scitex since 1986"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Scitex_CT), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 400
- [dexvert: `src/format/image/scitexCT.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/scitexCT.js)
- <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
- [ImageMagick: `sct.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sct.c)
