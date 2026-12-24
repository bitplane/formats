---
id: rise-of-flight-mgm
name: "Rise of Flight model (MGM)"
also_known_as: ["IL-2 Great Battles MGM"]
kinds: ["3D model or scene"]
extensions: ["mgm"]
mime_types: []
platforms: ["Windows"]
developers: ["neoqb", "777 Studios"]
first_released: "<=2009"
date_basis: "sourced limit: the year of Rise of Flight"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Rise of Flight model (MGM)

The 3D models of the flight simulator Rise of Flight and of the later IL-2 Sturmovik: Great Battles series.

## How to recognise it

No identifying bytes are known.

## Versions and variants

A user in the IL-2 forum writes that there are small differences between the files of Rise of Flight and those of IL-2. They are not described there.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the first mesh of a file with a plug-in |
| Plug-in for 3ds Max 8 | writes the files; according to users it was offered with a development kit in the Rise of Flight forum |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_RiseOfFlight_mgm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RiseOfFlight_mgm.py)
- [Mods: craters](https://forum.il2sturmovik.com/topic/34853-mods-craters), a thread in the IL-2 Sturmovik forum in which users tell how they make MGM files

## Samples

None recorded yet.

## Original software

In the forum thread one user says that he makes his models in Blender, brings them into 3ds Max 8 as OBJ and writes them there as MGM with the plug-in from the Rise of Flight forum. Another did not get models converted this way to show in the game.

## Related formats

None known.

## Technical specification

Only the way to one mesh is known. The plug-in goes straight to offset 1821 and reads:

| Size | Meaning |
|---|---|
| 4 | number of corner points |
| 4 | number of indices |
| 4 | place of the corner points, from the start of the file |
| 4 | place of the indices |
| 4 | size of a corner point |

Numbers have the low byte first. A corner point has 36 bytes: position at 0 and normal at 12, floating-point numbers; the last 12 bytes are not explained. The indices have 2 bytes, three for each triangle, counted from 0.

## Open questions and notes

- The fixed offset 1821 can only be right for files whose head has the same length as those the author of the plug-in had. What the head holds is not known.
- A search of the repositories on GitHub in December 2026 found no other reader. A web search found the forum thread but no description of the layout.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rise_of_Flight:_The_First_Great_Air_War>
- [`fmt_RiseOfFlight_mgm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RiseOfFlight_mgm.py)
- [Mods: craters](https://forum.il2sturmovik.com/topic/34853-mods-craters)
