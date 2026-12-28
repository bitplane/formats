---
id: artdink-tag
name: "Artdink TAG"
also_known_as: []
kinds: ["raster"]
extensions: ["tag"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Artdink"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Artdink TAG

Pictures from PlayStation 2 games by Artdink, stored as a ready list of commands for the console's memory controller. The reader walks through the list, much like the console does, to find the palettes and the pixels.

## How to recognise it

No signature. The number at offset 4 is the place of the first command.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all pictures of a file, one below the other |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTAG.cs)
- [Verviewer, `Artdink TAG.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TAG.cs). Its README says that GPT-5 wrote it in imitation of GARbro.

## Samples

None recorded yet.

## Original software

- [A-Train 6](https://archive.org/details/ps-2-c-00000-a-train-6-europe-ps-2-classic), Artdink, the European version for the PlayStation 2, packed for the PlayStation 3

Which games hold such files is not known to us, and whether this one holds files of the kind was not checked. On the front page of the maker's site, artdink.co.jp, no download was seen.

## Related formats

- [Artdink AGI](artdink-agi.md), [TEX](artdink-tex.md), [FAC](artdink-fac.md) and [TXF](artdink-txf.md)

## Technical specification

Little-endian. The number at 4 (4 bytes) gives the place of the first command. A command takes 16 bytes. Its first 4 bytes hold a length in units of 16 bytes (low 16 bits) and a kind (bits 28 to 30); the next 4 bytes hold an address in the file.

| Kind | Meaning |
|---|---|
| 1 | a packet follows right after the command; the next command stands behind it |
| 2 | go on at the address |
| 3, 4 | the data to be sent stands at the address; the next command follows this one |
| 5 | carry out the list at the address, then go on behind this command and its data |
| others | end of the list |

**Packet:** the low 16 bits of its first number say how many records of 16 bytes follow from offset 16. A record with 0x52 at offset 12 sets the size of the next picture: width at 4, height at 8 of the record.

**Data** comes in pairs: first a palette with 16 or 256 colours, then the pixels with 4 or 8 bits. Palette entries are red, green, blue and transparency from 0 to 128, where 128 is solid; in palettes of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. With 4 bits the left pixel is in the low half of the byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageTAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageTAG.cs)
- [Verviewer, `Artdink TAG.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20TAG.cs)
