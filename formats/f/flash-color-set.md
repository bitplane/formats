---
id: flash-color-set
name: "Flash Color Set"
also_known_as: ["CLR"]
kinds: ["vector"]
extensions: ["clr"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Macromedia", "Adobe"]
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
needs: ["samples", "date", "second reader", "specification"]
---

# Flash Color Set

The colours and colour blends from the colour window of Flash, the animation program, saved as a file.

## How to recognise it

The first four bytes are hexadecimal FF FF 00 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_clr.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_clr.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_clr.py) of SwatchBooker

## Samples

None recorded yet.

## Original software

Flash, first of Macromedia and later of Adobe.

## Related formats

- [Flash source document, binary (FLA, SPA)](../f/flash-fla-binary.md), [Flash and Animate document, XML (XFL, ZIP FLA)](../f/flash-xfl.md) and [SWF](../s/swf.md), the program's drawings and films
- [Adobe Color Table](../a/adobe-color-table.md), the plain palette

## Technical specification

Numbers of two bytes have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | FF FF 00 00 |
| 16 | 2 | number of colours |
| 33 | | the colours |

### A colour, 15 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | not known |
| 1 | 4 | red, green, blue and opacity, one byte each |
| 5 | 2 | not known |
| 7 | 6 | hue, saturation, lightness, two bytes each, from 0 to 240 |
| 13 | 2 | not known |

SwatchBooker shows the colours in 21 columns.

### Blends

After the colours comes one byte that is not known, and two bytes with the number of blends. Each blend is built like this.

| Size | Meaning |
|---|---|
| 2 | not known |
| 1 | version |
| 30 | not known |
| 1 | number of stops |
| 8 | only in version 4: 4 bytes not known, 1 byte with the kind, 3 bytes not known |
| 5 for each stop | place from 0 to 255, red, green, blue, opacity |
| 6 | not known |

An even kind means that the colours between the stops are mixed in linear light.

## Open questions and notes

- For a blend that isn't of version 4 the reader has no kind of its own and goes on with the one of the blend before it.
- No second reader was found by repository name. The code of other projects was not searched.

## Sources

- Date: no source
- [adobe_clr.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_clr.py)
