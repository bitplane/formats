---
id: sun-taac-image
name: "Sun TAAC image"
also_known_as: ["VFF", "Visualization File Format", "Sun IFF", "DESR VFF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["iff", "suniff", "taac", "vff"]
mime_types: []
platforms: []
developers: ["Sun Microsystems"]
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1987"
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

Scans from GE micro-CT machines use the same signature and the same kind of header.

| Kind | What it holds | Source |
|---|---|---|
| Sun TAAC (Visualization File Format) | pictures with a palette, RGB or RGBA | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_TAAC_image) |
| GE micro-CT | grey 8- or 16-bit slices, or a whole volume in one file | [Bio-Formats: `MicroCTReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/MicroCTReader.java) |

Lists of image formats also name a "DESR VFF", a greyscale bitmap with the extension `.vff`. No document about it was found, and the only `.vff` files that could be traced have the `ncaa` header described here.

## What opens it

| Program | What it does |
|---|---|
| imconv (SDSC) | decodes the picture: "iff: Sun TAAC Image File Format" is on its list of formats |
| Bio-Formats | decodes the picture: GE micro-CT files, one slice or a volume; read only |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [Xloadimage](http://web.mit.edu/Graphics/src/xloadimage/)

## Documentation

- [Release notes of the SDSC Image Tools](https://mirrors.nic.funet.fi/pub/graphics/packages/imtools/sun4/release2.0.doc), which say that these files are not Amiga IFF pictures
- [MicroCTReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/MicroCTReader.java) shows the header fields

## Samples

- [dexvert samples: sunTAACBitmap](https://sembiance.com/fileFormatSamples/image/sunTAACBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

Files have a plain text header in the form of name=value pairs. The end of the header is marked by a form feed character (0x0c). The binary pixel data follows.

### Editors' notes

We have not found any documentation about this format. The SDSC Image Tools software lists "Sun-Taac User Manual, Volume Rendering Package, Sun Microsystems" as a reference.

### GE micro-CT files

From Bio-Formats: `ncaa`, then lines of the form `name=value;`. `rank` gives the number of dimensions, `size` the length of each, `bits` the bits per value and `elementsize` the size of a value in millimetres. Uncompressed signed values follow the header.

## Open questions and notes

- What "DESR" stands for was not found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_TAAC_image), CC0
- [SDSC Image Tools 2.0, release notes](https://mirrors.nic.funet.fi/pub/graphics/packages/imtools/sun4/release2.0.doc)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 433
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DESR_VFF), CC0
- [Bio-Formats: `MicroCTReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/MicroCTReader.java)
