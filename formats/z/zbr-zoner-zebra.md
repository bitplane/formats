---
id: zbr-zoner-zebra
name: "ZBR (Zoner Zebra)"
also_known_as: []
kinds: ["vector"]
extensions: ["zbr"]
mime_types: []
platforms: ["Windows"]
developers: ["Zoner Software"]
first_released: "1993"
date_basis: "sourced: first version of the program"
registry_ids:
  just_solve: "ZBR (Zoner Zebra)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zbr"]
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# ZBR (Zoner Zebra)

ZBR (Zoner Zebra Metafile) is a vector graphics file format associated with Zebra for Windows, a vector graphics editor for Windows 3.1, by Zoner Software.

See also [ZMF](../z/zmf-zoner.md), another Zoner vector graphics format.

## How to recognise it

Files begin with `9a 02`.

Names other tools give it: `Zebra metafile`, `deark: zbr`, `Zebra Metafile Preview :zbr:`.

## Versions and variants

| Number in the file | Program version |
|---|---|
| 1 | 1.00 to 1.03 |
| 2 | 1.10 to 1.23 |
| 3 | 1.49 |
| 4 | 1.5 |

From [the maker's description](https://web.archive.org/web/19970606135058/http://www.zoner.com:80/us/zbr_ff.htm).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Zebra for Windows, Zoner (closed) | the original program |
| Zoner Callisto, Zoner (closed) | the program that came after it, for Windows 95; the [maker's page](https://web.archive.org/web/19970606134822/http://www.zoner.com/us/callisto.htm) of 1997 lists ZBR among the files it supports |
| deark | preview only |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Zoner: ZBR file format](https://web.archive.org/web/19970606135058/http://www.zoner.com:80/us/zbr_ff.htm) (archived); describes the header and the preview, and leaves out the drawing itself
- [ZBRPREV.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FZBR%2FZBRPREV.C): code in C for the preview (not opened), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20140123043732/http://www.fileformat.info/format/zbr/sample/index.htm> (archived copy)
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf): src/test/data/zebra.zbr
- [dexvert samples: zbr](https://sembiance.com/fileFormatSamples/image/zbr/)
- Zoner's [download page](https://web.archive.org/web/19970606134930/http://www.zoner.com/us/download.htm) of June 1997 offered 19 pictures in this form, `nove_zbr.arj` (150 kB). The web archive has the page but not the file
- [BUTERFLY.ZBR](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FZBR%2FBUTERFLY.ZBR), [HAVEL.ZBR](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FZBR%2FHAVEL.ZBR), [SOCCER.ZBR](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FZBR%2FSOCCER.ZBR), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

Zebra for Windows, for Windows 3.1x. No copy of it was found. Its successor Zoner Callisto lists ZBR among the files it supports:

- Zoner Callisto on the cover disc of the Czech [PC World, November 1997](https://archive.org/details/czpcw199711cd), in the folder `SOFTWARE/PROGRAMY/ZONER/CALLISTO`, files of August 1997
- Zoner Callisto, trial version, on the cover disc of the Czech [Chip, September 1998](https://archive.org/details/czchip199809cd), in the folder `TEMA/ZONER/CALLISTO`
- [Zoner Callisto 2.01](https://archive.org/details/computer200023cd), full version, on the cover disc of the Czech magazine Computer, 2000
- [Zoner Callisto 3](https://archive.org/details/jnp200517cd), on the cover disc of the Czech magazine Jak na počítač, 2005

None of them was opened for this page. The program Zebra for DOS ([1.0](https://archive.org/details/zebra-dos-1_0), 1994, and [1.1](https://archive.org/details/zebra-dos), 1995) is a different one, for bitmaps.

## Related formats

- [ZMF](../z/zmf-zoner.md): the format of Zoner Callisto and Zoner Draw

## Technical specification

Low byte first, not packed. The file starts with the number 029A (hex), the version and a comment of 100 bytes. A preview of 100x100 pixels in 16 colours follows, with its palette first: at 104 the 16 colours with 4 bytes each (blue, green, red, unused), and at 168 the pixels, two in a byte with the left one in the high half. A row has 52 bytes, and the bottom row comes first. Then come settings of the program, a palette of 256 colours, and the objects: lines, ellipses, rectangles, polygons, stars, texts, tables, bitmaps and WMF pictures. How the objects are stored was not published.

What the ArchiveTeam wiki says:

### Format details

Each file also contains a 100×100 pixel "preview" bitmap image.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.zoner.com/en/about-us>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZBR_(Zoner_Zebra)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 855
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 505
- <https://www.fileformat.info/format/zbr/egff.htm>
- <https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/ZonerBrush>
- <https://web.archive.org/web/19970606135058/http://www.zoner.com:80/us/zbr_ff.htm>
- <https://web.archive.org/web/19970606135424/http://www.zoner.com:80/us/Zebrawin.htm>
- [Zoner: Callisto](https://web.archive.org/web/19970606134822/http://www.zoner.com/us/callisto.htm) and [downloads](https://web.archive.org/web/19970606134930/http://www.zoner.com/us/download.htm), archived copies of June 1997
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
