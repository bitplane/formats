---
id: sun-taac-image
name: "Sun TAAC image"
also_known_as: []
kinds: ["raster"]
extensions: ["iff", "suniff", "taac", "vff"]
mime_types: []
platforms: []
developers: ["Sun Microsystems"]
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Sun TAAC image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sunTAACBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Sun TAAC image

Sun TAAC image is an uncompressed raster image file format. It supports (at least) paletted, RGB, and RGBA images.

It is also known as VFF (Visualization File Format), or Sun IFF. It is not related to [IFF (Interchange File Format)](https://fileformats.archiveteam.org/wiki/IFF).

## How to recognise it

Files begin with a signature: the ASCII string "`ncaa`".

Names other tools give it: `Sun TAAC bitmap`, `Sun TAAC Image :taac:`.

## Versions and variants

Scans from GE micro-CT machines use the same signature and the same kind of header, for grey slices and volumes. See [DESR VFF](../d/desr-vff.md).

## What opens it

| Program | What it does |
|---|---|
| imconv (SDSC) | decodes the picture: "iff: Sun TAAC Image File Format" is on its list of formats |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [Xloadimage](http://web.mit.edu/Graphics/src/xloadimage/)

## Documentation

- [Release notes of the SDSC Image Tools](https://mirrors.nic.funet.fi/pub/graphics/packages/imtools/sun4/release2.0.doc), which say that these files are not Amiga IFF pictures

## Samples

- [dexvert samples: sunTAACBitmap](https://sembiance.com/fileFormatSamples/image/sunTAACBitmap/)

## Original software

None recorded yet.

## Related formats

- [DESR VFF](../d/desr-vff.md): probably the same format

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
- [SDSC Image Tools 2.0, release notes](https://mirrors.nic.funet.fi/pub/graphics/packages/imtools/sun4/release2.0.doc)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 433
