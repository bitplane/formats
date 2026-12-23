---
id: mgr-bitmap
name: "MGR bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["mgr"]
mime_types: []
platforms: []
developers: ["Stephen A. Uhler", "Bellcore"]
first_released: "~1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MGR bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mgr"]
opened_by: "library"
status: researched
needs: []
---

# MGR bitmap

Pictures and icons of MGR (ManaGeR), an early window system for Unix by Stephen A. Uhler of Bellcore. It was first made for Sun workstations in 1984.

## How to recognise it

Begins with two letters:

| Letters | Kind |
|---|---|
| `yz` | newer: rows end on a whole byte |
| `yx` | newer, packed |
| `xz` | older: one bit per pixel, rows end on 32 bits |
| `zz` | older: one bit per pixel, rows end on 16 bits |
| `zy` | older: 8 bits per pixel, rows end on 16 bits |
| `xy` | perhaps the same as `zy` |

MGR itself uses no extension; other programs use `.mgr`.

## Versions and variants

There is an older kind with a 6-byte header and a newer one with 8 bytes. No dates were found.

## What opens it

| Program | What it does |
|---|---|
| [MGR](https://www.ibiblio.org/pub/linux/apps/MGR/) | the original program |
| [Netpbm `mgrtopbm`](https://netpbm.sourceforge.net/doc/mgrtopbm.html) and `pbmtomgr` | read `yz`, `xz`, `zz` and `zy`, one-bit pictures only; write |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| Konvertor, XnView | named in format lists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MGR source code 0.69](https://www.ibiblio.org/pub/linux/apps/MGR/): the description is `src/libbitblit/bitmap/bitmap.5` in `mgrsrc-0.69.tgz`
- [ManaGeR on Wikipedia](https://en.wikipedia.org/wiki/ManaGeR)

## Samples

- <ftp://sunsite.unc.edu/pub/linux/apps/MGR/mgrusr-0.69.tgz> → icons/*
- [dexvert samples: mgr](https://sembiance.com/fileFormatSamples/image/mgr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | the two letters |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 1 | bits per pixel (newer kind only) |
| 7 | 1 | not used (newer kind only) |

All numbers are written as printable characters, with 32 added. Width and height are two characters of six bits each, high part first. The pixels follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MGR_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MGR_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 259
- [Netpbm: `mgr.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/mgr.h)
- [Netpbm: `mgrtopbm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/mgrtopbm.c)
- <https://en.wikipedia.org/wiki/ManaGeR>
- <https://www.ibiblio.org/pub/linux/apps/MGR/>
