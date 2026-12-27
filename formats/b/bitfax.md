---
id: bitfax
name: "BitFax"
also_known_as: ["BFX", "BitFax/SR", "BitWare fax"]
kinds: ["fax or scanned page"]
extensions: ["bfx"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["BIT Software"]
first_released: "<=1989"
date_basis: "sourced limit: the disk of BitFax/SR 3.05"
registry_ids:
  just_solve: "BitFax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bitFax"]
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# BitFax

Fax pages of BitFax, a program by BIT Software for sending and receiving faxes with a PC and a fax modem. BitFax wrote such a file for each fax that it sent or received. TrID and a list of file endings also tie the format to BitWare, a fax program for Windows.

## How to recognise it

The file starts with `BIT  FAX` (two spaces), in the 24 files TrID used. The extension is `.bfx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| BitFax/SR (BIT Software, 1989) | its own format; a menu item turns it into TIFF or PCX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BitFax/SR user's manual](https://archive.org/details/bit-fax-sr-users-manual), BIT Software, 1990: what the `.BFX` files are for, how they are turned into TIFF or PCX, and the two resolutions (100 and 200 lines per inch)

## Samples

- [dexvert samples: bitFax](https://sembiance.com/fileFormatSamples/image/bitFax/)

## Original software

- [BitFax/SR 3.05](https://archive.org/details/bit-fax-sr-v.-3.05), 1989, for DOS
- [BitCom 5.6A with BitFax](https://archive.org/details/BTCOMFAX), April 1992, for DOS
- [BitWare for Windows](https://archive.org/details/computerassociates_bitwareforwindows_670000c51rev04), Computer Associates, 1998
- [BitWare 2002, version 3.20.20](https://archive.org/details/computer-associates-bitware-2002-v3-20-20-11-languages-oem), Computer Associates

None of the programs was opened for this page. That BitWare wrote `.BFX` files is only known from the lists.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages; whether this format uses it was not found

## Technical specification

The layout is not described anywhere that was found. By the manual, a fax machine can take the pages as they are, without another conversion.

## Open questions and notes

- PNGCrushCS has a Bitware entry whose file starts with `BFX` and a zero byte. TrID's real files start differently, so it is not used here.

## Sources

- Date: [BitFax/SR 3.05](https://archive.org/details/bit-fax-sr-v.-3.05), 1989
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BitFax), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 70
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BfxBitware`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BfxBitware)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Bitware BitFax page`
- [BitFax/SR user's manual](https://archive.org/details/bit-fax-sr-users-manual), 1990
- [Complete list of all file extensions](https://archive.org/details/manualzz-id-808546): `BFX`
