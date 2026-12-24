---
id: sega-htex
name: "HTEX texture (Sakura Wars: So Long, My Love)"
also_known_as: ["HTX"]
kinds: ["texture"]
extensions: ["htx"]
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
needs: ["samples", "original software"]
---

# HTEX texture (Sakura Wars: So Long, My Love)

The textures of the game Sakura Wars: So Long, My Love on the PlayStation 2 and of others by the same developers. It is a chain of small sections, in the way of the textures for the Dreamcast, with a picture of 256 colours at the end.

## How to recognise it

Begins with the text `HTEX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Htex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs) and [`HtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/HtexSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Every section has a head of 16 bytes: a name of 4 letters, the size of the section, and two numbers of 4 bytes, low byte first. There are two of them at the start, then one named `GBIX` that can be missing, and then the one of the picture. After the picture the reader writes an end section `EOFC`.

In the head of the picture the first number is the format, 0x6C09 or 0x6409. The second holds width and height, 2 bytes each. The head is followed by:

- 1024 bytes of palette: 256 colours of red, green, blue and alpha. 128 is full alpha
- the pixels, one byte each, in the mixed order in which the graphics chip of the PlayStation 2 stores pictures of 8 bits

## Open questions and notes

- The reader takes the width from the high half of the second number, but writes it to the low half. For pictures that aren't square one of the two must be wrong.

## Sources

- Date: [Wikipedia, Sakura Wars: So Long, My Love](https://en.wikipedia.org/wiki/Sakura_Wars:_So_Long,_My_Love): the game came out in 2005
- [Kuriimu2, `Htex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Htex.cs)
- [`HtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/HtexSupport.cs)
