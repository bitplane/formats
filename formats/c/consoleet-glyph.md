---
id: consoleet-glyph
name: "Consoleet glyph (CLT)"
also_known_as: ["PCLT"]
kinds: ["game graphics, sprite or bitmap font", "text or character art"]
extensions: ["txt"]
mime_types: []
platforms: ["Linux"]
developers: ["Jan Engelhardt"]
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
needs: ["date", "samples"]
---

# Consoleet glyph (CLT)

One letter of a screen font as plain text, so that it can be drawn in a text editor. A font is a folder of such files. The program `vfontas`, a tool for the fonts of the Linux console, writes and reads them.

## How to recognise it

The first line is `PCLT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [vfontas](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/doc/vfontas.1) (consoleet-utils, before that hxtools) | writes with `-saveclt`, reads with `-loadclt` |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/consoleet.py) (Python) | reads and writes a folder of them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual page of `vfontas`](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/doc/vfontas.1), with a part on this format and an example
- [consoleet-utils: `vfalib.cpp`](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/src/vfalib.cpp), source of the program
- [monobit: `consoleet.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/consoleet.py), source of another reader

## Samples

None recorded yet.

## Original software

- [consoleet-utils](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/doc/vfontas.1), with source

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): the console fonts these can be made from
- [hexdraw font text](../h/hexdraw-font.md): letters as text, but a whole font in one file

## Technical specification

From the manual and the source.

1. `PCLT`
2. width and height in pixels, with a space between
3. one line for each row, from the top. Each pixel is two characters: `##` is on and `..` is off

The program looks only at the first character of each pair. The two together make a pixel look nearly square on a screen of text.

**Names.** The code of the letter is the name of the file, in hex. The file does not say if this is Unicode or a place in the font.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Manual page of `vfontas`](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/doc/vfontas.1)
- [consoleet-utils: `vfalib.cpp`](https://github.com/consoleet/consoleet-utils/blob/3b343aeff7b3f8d9ea2ac38799d467afbb803821/src/vfalib.cpp)
- [monobit: `consoleet.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/consoleet.py)
