---
id: lumena-cel
name: "Lumena CEL"
also_known_as: []
kinds: ["raster"]
extensions: ["cel"]
mime_types: []
platforms: ["DOS"]
developers: ["Time Arts"]
first_released: "<=1984"
date_basis: "sourced limit: the manual for the Mindset computer"
registry_ids:
  just_solve: "Lumena CEL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "samples"]
---

# Lumena CEL

A simple picture cut-out ("cell") from Lumena, a paint program for DOS by Time Arts. Pixels take 15 or 32 bits, and 32-bit cells can be see-through. It is not the same as [Lumena PIX/BPX](../l/lumena-pix-bpx.md) or as Lumena's "cell outline" files, which also end in `.cel`.

## How to recognise it

There is no signature. The extension is `.cel`, which other programs use too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy | listed by the ArchiveTeam wiki |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LUMENA.TXT](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm) (archived copy): Time Arts' own notes; see "File Format For Lumena .CEL File"
- [Lumena User's Manual for the Mindset](https://archive.org/details/bitsavers_mindset100nual1984_7288516), Time Arts, 1984. Page 4-21 says that cells are saved with the extension `.CEL`, which the program adds itself. It doesn't describe the bytes, so they may differ from those of the later program for the PC
- [LUMENA.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FLUMENA%2FLUMENA.TXT), the same notes on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [Lumena 1.x](https://winworldpc.com/product/lumena/1x) at WinWorld: version 1.06 for the Tandy 2000, from 1985. It was not opened for this page

## Related formats

- [Lumena PIX/BPX](../l/lumena-pix-bpx.md): the same program's full pictures

## Technical specification

| Size | Meaning |
|---|---|
| 2 | width |
| 2 | height |
| width × height × 2 or 4 | pixels, two bytes each for 16-bit cells and four for 32-bit |

Several cells can follow one another in the same file. Nothing in the header says whether pixels take two or four bytes.

## Open questions and notes

- The vendor text gives the offset of the height as 3. With a two-byte width it should be 2.

## Sources

- Date: [Lumena User's Manual for the Mindset](https://archive.org/details/bitsavers_mindset100nual1984_7288516), 1984
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lumena_CEL), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 251
- [LUMENA.TXT, archived copy](https://web.archive.org/web/20181114055656/http://www.fileformat.info/format/lumena/spec/23431e80921549a09268cd1132db4e41/view.htm)
