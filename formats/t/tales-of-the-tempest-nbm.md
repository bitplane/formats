---
id: tales-of-the-tempest-nbm
name: "Tales of the Tempest graphics (NBM, ANA, APA, ASC)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["nbm", "ana", "apa", "asc"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Dimps", "Namco Tales Studio"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Tales_of_the_Tempest)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader", "specification"]
---

# Tales of the Tempest graphics (NBM, ANA, APA, ASC)

Pictures (`.nbm`), tiles (`.ana`), palettes (`.apa`) and tile maps (`.asc`) of the game Tales of the Tempest for the Nintendo DS.

## How to recognise it

The files have no mark, only their extensions.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/Main.cs) (Windows, C#) | shows and writes all four. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`NBM.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/NBM.cs), [`ANA.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/ANA.cs), [`APA.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/APA.cs) and [`ASC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/ASC.cs)

## Samples

None recorded yet.

## Original software

- Tales of the Tempest

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual pictures of the console
- [Intelligent Systems graphics (ICG, ICL, ISC, ACG, ACL, ASC, AOB)](../i/intelligent-systems-icg-isc.md): other files with the ending `.asc`

## Technical specification

Numbers have the low byte first. Colours have 2 bytes with 5 bits each, red lowest. With 4 bits for each pixel the left one is in the low half of the byte.

**`.nbm`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1: 256 colours, else 16 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | not known. Tinke writes 0 |
| 8 | 512 or 32 | colours |
| after it | | pixels in rows, 8 or 4 bits each |

**`.ana`**: number of tiles (2), depth (2: 0 for 4 bits, 1 for 8 bits), then tiles of 8×8 pixels.

**`.apa`**: only colours, in palettes of 16.

**`.asc`**: width and height in tiles (2 bytes each), then the entries of 2 bytes: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

## Open questions and notes

- Tinke also takes an `.ana` file as one with 8 bits if its length fits only that.
- When Tinke writes an `.apa` file, it fills it up to 512 bytes.
- Still to find: meaning of the unknown field

## Sources

- [Wikipedia: Tales of the Tempest](https://en.wikipedia.org/wiki/Tales_of_the_Tempest): makers and year
- [`NBM.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/NBM.cs)
- [`ANA.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/ANA.cs)
- [`APA.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/APA.cs)
- [`ASC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TOTTEMPEST/TOTTEMPEST/ASC.cs)
