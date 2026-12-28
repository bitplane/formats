---
id: windows-nt-bootfont
name: "Windows NT boot screen font (bootfont.bin)"
also_known_as: ["bootfont.bin"]
kinds: ["font"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1999"
date_basis: "sourced limit: the date of the file on the Japanese disc of Windows 2000, 17 December 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Windows NT boot screen font (bootfont.bin)

The font of the first text screens of Windows NT, 2000 and XP: waking from hibernation, the F8 menu, and the first part of the installation. The file `bootfont.bin` lies in the main folder of the system partition.

## How to recognise it

`MdeT` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Windows NT, 2000 and XP | the systems themselves |
| [Windows NT bootfont.bin Editor](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/README.md) (Windows) | reads and writes the font; open source, from about 2010 |

## Documentation

- [TrID: `bin-bootfont-nt`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bin-bootfont-nt.trid.xml): the first bytes
- [Notes on the header](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/doc/bootfonthdr.c) by the author of the editor

## Samples

- [`topaz.bin`](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/new_bootfonts/topaz.bin) and [`topaz_plus_stretched.bin`](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/new_bootfonts/topaz_plus_stretched.bin), made with the editor after a font of the Amiga
- [`BOOTFONT.BIN`](https://archive.org/download/Win2000ServerSP4JPN/Windows%202000%20Server%20SP4%20%28Japanese%29.iso/BOOTFONT.BIN) (124,866 bytes, December 1999), on the Japanese disc of Windows 2000 Server

## Original software

- [Windows 2000 Server SP4, Japanese](https://archive.org/details/Win2000ServerSP4JPN), Microsoft, disc image

## Related formats

None known.

## Technical specification

From the notes of the editor's author, who worked it out from files of several languages. All numbers have 32 bits, the low byte first.

| Position | Content |
|---|---|
| 0 | `MdeT` |
| 4 | language of Windows, such as 0x0415 for Polish |
| 8 | number of narrow characters |
| 12 | number of wide characters |
| 16, 20 | where the narrow and the wide characters begin; the first is always 52 |
| 24, 28 | size of the narrow and the wide characters in bytes |
| 32 | 20 bytes, not explained |

A narrow character has 19 bytes in Windows XP and in the Chinese font: its number, 16 rows of 8 pixels, and its Unicode number with 16 bits. In the Polish Windows 2000 it has 17. A wide character has 36 bytes: its number in the Chinese code page (GBK), 32 bytes for 16x16 pixels, and its Unicode number.

## Open questions and notes

- The name `bootfont.bin` is formed from the name and the ending in the definition.
- The part on Windows NT comes from TrID. The author of the editor names Windows 2000 and XP.

## Sources

- Date: [Windows 2000 Server SP4, Japanese](https://archive.org/details/Win2000ServerSP4JPN), on archive.org
- [TrID: `bin-bootfont-nt`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bin-bootfont-nt.trid.xml)
- [Windows NT bootfont.bin Editor](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/README.md)
- [Notes on the header](https://github.com/tehKaiN/nt_bootfont_edit/blob/0b8dd5ab2399e0485bfc1ac9e69735c93daa049e/doc/bootfonthdr.c)
