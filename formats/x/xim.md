---
id: xim
name: "Xim"
also_known_as: []
kinds: ["raster"]
extensions: ["xim"]
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["Philip R. Thompson"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Xim"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# Xim

Xim is a raster image file format associated with the Xim (X Image Manipulator) toolkit for [X-Windows](https://fileformats.archiveteam.org/wiki/X_Window_System), by Philip R. Thompson.

## How to recognise it

No fixed signature. The file starts with numbers written as text; the second one is the size of the header, which is 1024.

## Versions and variants

| Version | Header |
|---|---|
| 3 | fixed size of 1024 bytes |
| 4 | planned, with a header of any length |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm ximtoppm | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- Xim: <http://ftp.x.org/pub/X11R4/tape-2/> → contrib/clients/xim/

## Documentation

- [netpbm: `xim.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/xim.h), the header file with the layout

## Samples

- <http://ftp.x.org/pub/X11R4/tape-2/> → contrib/clients/xim/images/*.xim

## Original software

None recorded yet.

## Related formats

- [XWD](../x/xwd.md): another picture format for the X Window System

## Technical specification

The header holds text fields: version, header size, width, height, number of colours, number of channels, bytes in a line, number of pictures, bits for each channel, and whether there is transparency and packing. Then come the author, the date, the program and a comment. A palette of 256 colours fills the rest. The pixels follow, either as numbers of colours or as three separate pictures for red, green and blue. They can be packed as runs.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xim>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xim), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 492
- [netpbm: `xim.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/xim.h)
