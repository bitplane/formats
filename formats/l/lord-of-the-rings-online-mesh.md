---
id: lord-of-the-rings-online-mesh
name: "The Lord of the Rings Online mesh (BIN)"
also_known_as: ["LOTRO mesh"]
kinds: ["3D model or scene"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Turbine"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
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

# The Lord of the Rings Online mesh (BIN)

Meshes of the online game The Lord of the Rings Online. They are stored in the game's `.dat` archives and get the ending `.bin` when a tool takes them out.

## How to recognise it

There is no known mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the first group of corners with its triangles, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_LordOfTheRingsOnline_bin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LordOfTheRingsOnline_bin.py)
- Forum topic from 2018 about models, bones and materials, with tools for this game and for Dungeons & Dragons Online: [Lord of the Rings Online and Dungeons and Dragons Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lord%20of%20the%20Rings%20Online%20and%20Dungeons%20and%20Dragons%20Online_18305.md)

## Samples

None recorded yet.

## Original software

- [The Lord of the Rings Online: Shadows of Angmar](https://archive.org/details/lord-of-the-rings-online-the-shadows-of-angmar-usa) (Turbine, 2007, Windows): two discs
- [The same, DVD edition, disc 1](https://archive.org/details/the-lord-of-the-rings-online-shadows-of-angmar-2007-midway-games-for-windows-dvd-disc-1) (2007)
- [The game as it is now](https://www.lotro.com/en/download) (Windows): the maker's download page
- [Patches 34 and 35](https://archive.org/details/lord-of-the-rings-online-patch-34-35)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 8 | two numbers, not known |
| 4 + n × 4 | a count and as many numbers, not known |
| 4 | number of corner groups |
| … | corner groups |
| 4 | number of index groups |
| … | index groups: a count of 4 bytes, then corner numbers with 2 bytes each |

A corner group has:

| Size | Meaning |
|---|---|
| 1 | not known |
| 1 | not known |
| 1 | kind of corner, 0 to 4 |
| 1 | not known |
| 4 | number of corners |
| … | corners |
| 24 | six floating-point numbers; not known |
| 4 + n × 4 | a count and as many numbers, not known |

| Kind | Size of a corner |
|---|---|
| 0 | 56 |
| 1 | 61 |
| 2 | 66 |
| 3 | 71 |
| 4 | 76 |

In every kind the position is at 0 (three floating-point numbers) and the texture coordinates are at 24 (two). Each step adds 5 bytes, which would fit one more bone number of one byte and its weight, but the plug-in doesn't read them.

## Open questions and notes

- The author of the tools of 2018 found that some models have two or three sets of texture coordinates. Skeletons and movements are files of the Havok physics library. His tools are attached to the topic; they were not opened for this page.
- According to the same topic the models of Dungeons & Dragons Online have a common origin with these.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Lord_of_the_Rings_Online>
- [`fmt_LordOfTheRingsOnline_bin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LordOfTheRingsOnline_bin.py)
- [Lord of the Rings Online and Dungeons and Dragons Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Lord%20of%20the%20Rings%20Online%20and%20Dungeons%20and%20Dragons%20Online_18305.md)
