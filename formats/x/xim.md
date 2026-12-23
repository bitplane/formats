---
id: xim
name: "Xim"
also_known_as: []
kinds: ["raster"]
extensions: ["xim"]
mime_types: []
platforms: ["Unix/X11"]
developers: []
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Xim"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# Xim

Xim is a raster image file format associated with the Xim (X Image Manipulator) toolkit for [X-Windows](https://fileformats.archiveteam.org/wiki/X_Window_System), by Philip R. Thompson.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm ximtoppm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ximtoppm
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Seems to misleadingly call this format "Ximage" or "X image".)
- Xim: <http://ftp.x.org/pub/X11R4/tape-2/> → contrib/clients/xim/

## Documentation

- <http://ftp.x.org/pub/X11R4/tape-2/> → contrib/clients/xim/xim.man (refers to definitions in XimHeader.h, also available as xim.h in the [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) distribution)

## Samples

- <http://ftp.x.org/pub/X11R4/tape-2/> → contrib/clients/xim/images/*.xim

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xim>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xim), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 492
