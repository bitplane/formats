---
id: scitex-ct
name: "Scitex CT"
also_known_as: []
kinds: ["raster"]
extensions: ["sct", "ct", "ch"]
mime_types: []
platforms: []
developers: ["Hp Scitex"]
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Scitex CT"
  pronom: ["x-fmt/146"]
  wikidata: []
  loc: []
  dexvert: ["scitexCT"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Scitex CT

Scitex CT, or Scitex Continuous Tone, is a raster image file format associated with Scitex workstations. It supports CMYK, RGB, and grayscale images.

Scitex CT is one of a family of formats known as Scitex Handshake. The others are LW (Linework), BM (Bitmap), PG (Page), and TX (Text).

## How to recognise it

The ASCII characters "`CT`" appear at offset 0x50.

Names other tools give it: `Scitex Continuous Tone bitmap`, `SciTex :sct:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Scitex Continuous Tone Bitmap | not given | [x-fmt/146](https://pronom.nationalarchives.gov.uk/x-fmt/146) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| XnView | named in its format list, depth unknown |
| corelDRAW (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "SCT")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Scitex HandShake Formats](https://web.archive.org/web/20140711150035/<http://oreilly.com/www/centers/gff/formats/scitex/)> (from archive.org)
- [The Scitex CT File Format](http://electricmessiah.org/press/the-scitex-ct-file-format/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Scitex_CT)

## Samples

- [test_rgb.ct](http://electricmessiah.org/jay/test_rgb.ct)
- [dexvert samples: scitexCT](https://sembiance.com/fileFormatSamples/image/scitexCT/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Scitex_CT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Scitex_CT), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 400
- [dexvert: `src/format/image/scitexCT.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/scitexCT.js)
