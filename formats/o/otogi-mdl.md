---
id: otogi-mdl
name: "Otogi model (MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Xbox"]
developers: ["FromSoftware"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the first game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Otogi model (MDL)

Models of the two Xbox games Otogi: Myth of Demons (2002) and Otogi 2: Immortal Warriors (2003). The second game has an extended form with a mark of its own.

## How to recognise it

The first four bytes are the size of the file, low byte first. In files of Otogi 2 the characters `MDL ` follow at offset 4.

## Versions and variants

| Game | Mark | Kinds of corner points |
|---|---|---|
| Otogi | none | up to four; the first has 36 bytes |
| Otogi 2 | `MDL ` at offset 4 | up to four; the first three have 60, 64 and 72 bytes |

## What opens it

| Program | What it does |
|---|---|
| Noesis | two plug-ins show the models: one for Otogi, one for Otogi 2. Both use only a part of the data, see below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_Otogi1_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Otogi1_mdl.py), [`fmt_Otogi2_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Otogi2_mdl.py)

## Samples

None recorded yet.

## Original software

- [Otogi 2: Immortal Warriors, prototype of 29 June 2004](https://archive.org/details/Otogi2ImmortalWarriorsJun292004prototype) (Xbox)
- [Otogi, Korean dubbed version](https://archive.org/details/Otogi) (Xbox). Changed copy: dubbed in Korean by its title; no unchanged copy of the full game was found
- [Otogi, English translation](https://archive.org/details/otogi-english-translation-team-oceanic-copy) (Xbox). Changed copy: translated by Team Oceanic; no unchanged copy was found

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes, places count from the start of the file.

### Otogi

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | 16 | four numbers, not known |
| 20 | 4 | number of indices |
| 24 | 4, 4, 4, 4 | numbers of corner points of kinds 1 to 4 |
|  | 4 | number of materials |
|  | 4 | number of textures |
|  | 4 | a place, not known |
|  | 4 | place of the indices |
|  | 4, 4, 4, 4 | places of the corner points of kinds 1 to 4, 0 if there are none |
|  | 4 | place of the materials |
|  | 4 | place of the texture names |

A corner point of kind 1 has 36 bytes: position at 0 and texture coordinates at 20, floating-point numbers. The other kinds are not explained.

### Otogi 2

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | 4 | `MDL ` |
| 8 | 2, 2 | not known |
|  | 4 | kind of model, meaning not known |
|  | 4, 4 | not known |
|  | 4 | number of entries of 144 bytes |
|  | 4 | number of indices |
|  | 4, 4, 4, 4 | numbers of corner points of kinds 1 to 4 |
|  | 4 | number of entries of 32 bytes |
|  | 4 | number of materials |
|  | 4 | number of textures |
|  | 4 | place of the entries of 144 bytes |
|  | 4 | place of the indices |
|  | 4, 4, 4, 4 | places of the corner points of kinds 1 to 4 |
|  | 4 | place of the entries of 32 bytes |
|  | 4 | place of the materials |
|  | 4 | place of the texture names |

A corner point of kind 1 has 60 bytes: position at 0, texture coordinates at 28, normal at 36. Kind 2 has 64 bytes, kind 3 has 72; only their position at 0 is known. What the entries of 144 bytes (perhaps bones) and 32 bytes mean is not known.

### Both

The indices have 2 bytes and form strips of triangles. In Otogi 2 the plug-in begins a new strip at every index 0 that is not the first of the list.

Material:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | five numbers, not known |
| 20 | 4 | number of the texture |
| 24 | 4, 4 | not known |
|  | 48 | twelve floating-point numbers |
|  | 32 or 48 | not known: 32 bytes in Otogi, 48 in Otogi 2 |

The names of the textures follow each other, each closed by a zero byte. X is turned by the plug-ins, which suggests a left-handed system.

## Open questions and notes

- To which part of the indices a material belongs was not found out: both plug-ins give the first material to everything.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- The related model format of From Software's later games is [FromSoftware model (FLVER)](../f/flver.md). No common structure is visible.

## Sources

- Date: <https://en.wikipedia.org/wiki/Otogi:_Myth_of_Demons>
- [`fmt_Otogi1_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Otogi1_mdl.py)
- [`fmt_Otogi2_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Otogi2_mdl.py)
