---
id: monodraw-diagram
name: "Monodraw diagram"
also_known_as: ["monopic"]
kinds: ["vector", "text or character art"]
extensions: ["monopic"]
mime_types: []
platforms: ["macOS"]
developers: ["Helftone"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Monodraw diagram

Diagrams from Monodraw, a macOS editor for drawings that are made of plain text characters.

## How to recognise it

The first nine bytes are `FF 4D 4F 4E 4F 50 49 43 01`: the byte 0xFF, the letters `MONOPIC` and the byte 1. A gzip stream follows directly, so the next bytes are `1F 8B`.

## Versions and variants

None known. The last byte of the start mark may be a version number, but that is a guess.

## What opens it

| Program | What it does |
|---|---|
| [Monodraw](https://monodraw.helftone.com/) | the original program, for macOS. It exports text, PNG and SVG, and its command line tool also writes JSON |
| [monopic_tools](https://github.com/jonpalmisc/workbench/tree/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools) | small Python scripts that unpack and pack the gzip part, without reading the drawing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [decode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/decode.py) and [encode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/encode.py), scripts by a user of the program

## Samples

None recorded yet.

## Original software

Monodraw by Helftone, for macOS.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | start mark `FF 4D 4F 4E 4F 50 49 43 01` |
| 9 | rest | gzip stream |

What the unpacked data looks like was not found in any source.

## Open questions and notes

- The start mark is given in the same way by the two scripts and by TrID; the gzip part rests on the scripts alone.
- Another tool, [mcp-monodraw](https://github.com/Caryyon/mcp-monodraw/blob/cd39dce956215790d6590c9564a91fc075d61468/src/index.ts), hands `.monopic` and also `.monojson` files to Monodraw's command line tool. What a `.monojson` file looks like was not found.
- The JSON written by the command line tool would be the easiest way to learn more about the drawing itself. Its structure isn't recorded here.

## Sources

- Date: no source
- [decode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/decode.py)
- [encode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/encode.py)
