---
id: marco-polo-mmf
name: "Marco Polo picture and sound file (MMF)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["mmf", "mma", "mmb"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "specification", "second reader"]
---

# Marco Polo picture and sound file (MMF)

Pictures with sound from the CD-ROM game Marco Polo. There is a large form for pictures of the whole screen and a small form for short films of 128 × 80 pixels.

## How to recognise it

There is no signature. The NihAV game tool goes by the ending of the name alone.

## Versions and variants

- Large form: the number of pictures in the head is 0
- Small form: the head has the number of pictures

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes out the pictures as PPM files, and the sound of the large form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/archives/mmf.rs` and `src/input/detect.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | unknown |
| 2 | 2 | number of pictures, or 0 |
| 4 | 2 | size h of the next part |

**Large form** (number 0). 0x300 bytes that aren't known follow the head, whatever h says. Then come items, each with its kind (2):

| Kind | Content |
|---|---|
| 0 | end |
| 1 | palette: 0x2A0 bytes, 224 colours, red, green and blue |
| 2 | picture: 320 × 200 pixels, 1 byte each, not packed |
| 4 | size (4), then size + 2 bytes with a VOC sound |
| 6 | nothing |
| 3, 5, others | size (4), then size + 2 bytes; unknown |

**Small form.** h bytes that aren't known follow the head. Each picture then has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 576 | palette: 192 colours, red, green and blue |
| 0x240 | 10240 | 128 × 80 pixels, 1 byte each, not packed |
| 0x2A40 | 2 | unknown |
| 0x2A42 | 2 | size of the sound |
| 0x2A44 | | sound |

## Open questions and notes

- The tool writes the colours of the palette as they are, so they seem to have 8 bits.
- The tool steps over the sound of the small form. What kind of sound it is isn't said.
- Still to find: maker and year from a source that can be opened
- Still to find: meaning of the head
- Still to find: range of the colours in the palettes

## Sources

- Date: no source
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
