---
id: sega-htex
name: "HTEX texture (Sakura Wars: So Long, My Love)"
also_known_as: ["HTX", "GRD"]
kinds: ["texture"]
extensions: ["htx", "grd"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Sega", "Red Entertainment"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# HTEX texture (Sakura Wars: So Long, My Love)

The textures of the game Sakura Wars: So Long, My Love on the PlayStation 2 and of others by the same developers, such as Sakura Taisen: Atsuki Chishio ni. It is a chain of small sections, in the way of the textures for the Dreamcast, with a picture of 256 colours at the end.

## How to recognise it

Begins with the text `HTEX`. A `.grd` file begins with `APLN`, `FCNK` or `AFCE` when it is packed.

## Versions and variants

- `.htx`: the texture alone.
- `.grd`: one palette and one or more textures, together with a list that says where their pieces belong on the screen. These files are packed.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool) (GDScript) | unpacks `.grd` files and converts them to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Htex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs) and [`HtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/HtexSupport.cs): reads the texture
- [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool), file `overworks.gd`: reads `.grd` files, which hold textures of the same kind

## Samples

None recorded yet.

## Original software

- [Sakura Wars: So Long, My Love, test version](https://archive.org/details/SakuraWarsSoLongMyLoveNov112009prototype) (11 November 2009): made a little over a month before the American version

## Related formats

None known.

## Technical specification

Every section has a head of 16 bytes: a name of 4 letters, the size of the section, and two numbers of 4 bytes, low byte first. There are two of them at the start, then one named `GBIX` that can be missing, and then the one of the picture. After the picture the reader writes an end section `EOFC`.

In the head of the picture the first number is the format, 0x6C09 or 0x6409. The second holds width and height, 2 bytes each. The head is followed by:

- 1024 bytes of palette: 256 colours of red, green, blue and alpha. 128 is full alpha
- the pixels, one byte each, in the mixed order in which the graphics chip of the PlayStation 2 stores pictures of 8 bits

**`.grd`, unpacked.** Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 4 | 2 | width of the whole picture |
| 6 | 2 | height |
| 12 | 4 | where the palette starts |
| 16 | 4 | where the first texture starts |
| 0x18 | 4 | where the list of pieces starts |

Here the palette isn't in the texture: the pixels follow directly behind the head of the picture, which is named `PVRT`. The palette has 1,024 bytes, in which the entries 8 to 15 and 16 to 23 of every 32 have changed places. Or it has 512 bytes, with 16 bits for each colour: 5 each for red (lowest), green and blue, and the top bit for solid.

Each piece takes 36 bytes: the number of its texture (2 bytes), flags (2), and eight numbers in floating point: the place on the screen from the left and from the top, width, height, and the left, top, right and bottom edges in the texture.

**Packing of `.grd`.** The start of the packed data depends on the first four letters: `APLN` has it at the number at 4, plus 48; `FCNK` at 32; `AFCE` at the number at 20, plus 48. Files without these letters start at 168.

Every byte is inverted first. Then control bits, lowest first, say what comes:

| Bits | Meaning |
|---|---|
| 1 | one plain byte |
| 0, 1 | copy with two bytes: the distance back is 8,192 less a number whose low 5 bits are the high 5 bits of the first byte and whose high 8 bits are the second byte. The low 3 bits of the first byte plus 2 are the length; if they are 0, one more byte plus 1 is the length. Two zero bytes mean the end |
| 0, 0 | two more bits, the high one first, plus 2 are the length; the next byte says the distance: 256 less this number |

## Open questions and notes

- Kuriimu2 takes the width from the high half of the second number, but writes it to the low half. The second reader takes the width from the low half and the height from the high half of the head of the picture. That agrees with the way Kuriimu2 writes it.

## Sources

- Date: [Wikipedia, Sakura Wars: So Long, My Love](https://en.wikipedia.org/wiki/Sakura_Wars:_So_Long,_My_Love): the game came out in 2005
- [Kuriimu2, `Htex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs)
- [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool), file `overworks.gd`
- [`HtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/HtexSupport.cs)
