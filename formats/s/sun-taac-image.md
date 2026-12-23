---
id: sun-taac-image
name: "Sun TAAC image"
also_known_as: []
kinds: ["raster"]
extensions: ["iff", "suniff", "taac", "vff"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Sun TAAC image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sunTAACBitmap"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Sun TAAC image

Sun TAAC image is an uncompressed raster image file format. It supports (at least) paletted, RGB, and RGBA images.

It is also known as VFF (Visualization File Format), or Sun IFF. It is not related to [IFF (Interchange File Format)](https://fileformats.archiveteam.org/wiki/IFF).

## How to recognise it

Files begin with a signature: the ASCII string "`ncaa`".

Names other tools give it: `Sun TAAC bitmap`, `Sun TAAC Image :taac:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| imconv (SDSC) | decodes the picture: "iff: Sun TAAC Image File Format" is on its list of formats |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [Xloadimage](http://web.mit.edu/Graphics/src/xloadimage/)

## Documentation

None found yet.

## Samples

- [dexvert samples: sunTAACBitmap](https://sembiance.com/fileFormatSamples/image/sunTAACBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a plain text header in the form of name=value pairs. The end of the header is marked by a form feed character (0x0c). The binary pixel data follows.

### Editors' notes

We have not found any documentation about this format. The SDSC Image Tools software lists "Sun-Taac User Manual, Volume Rendering Package, Sun Microsystems" as a reference.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_TAAC_image), CC0
- `sources/p3/misc/imtools.html` (survey file; public link needed) (mirrors.nic.funet.fi)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 433
