---
id: hershey-font
name: "Hershey font"
also_known_as: ["JHF", "James Hurt format"]
kinds: ["vector"]
extensions: ["jhf", "hf", "dat"]
mime_types: []
platforms: []
developers: ["Allen Vincent Hershey", "James Hurt"]
first_released: "1967"
date_basis: "sourced limit: about the year the characters were made. The file layout by James Hurt came later"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Hershey font

Letters and signs made of straight lines, drawn by Allen Vincent Hershey for early computer displays. They come from the Naval Weapons Laboratory in the USA, and many plotters, CAD programs and scientific programs used them. The best known file is plain text in a layout by James Hurt, which was sent around on Usenet.

## How to recognise it

Plain text without a header. Each character begins with a number, five characters wide. The number of points follows, three characters wide, and then letters. The letter H is:

`    8  9MWOMOV RUMUV ROQUQ`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/hurt.py) (Python) | reads `.jhf` and turns it into other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: Hershey Vector Font](https://paulbourke.net/dataformats/hershey/), with the layout and tables that tell which character belongs to which key
- [monobit: `hurt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/hurt.py), source of a reader
- [Wikipedia: Hershey fonts](https://en.wikipedia.org/wiki/Hershey_fonts), on the history

## Samples

- [Paul Bourke: Hershey Vector Font](https://paulbourke.net/dataformats/hershey/): the full sets, Roman and Japanese

## Original software

None recorded yet.

## Related formats

- [LibreCAD font (LFF)](../l/librecad-lff.md): the fonts of LibreCAD, some of them made from Hershey's letters

## Technical specification

From Paul Bourke's page and the source of monobit. This is the layout by James Hurt.

| Column | Meaning |
|---|---|
| 1–5 | number of the character, 1 to about 4000 with gaps |
| 6–8 | number of pairs that follow, counting the pair of the edges |
| 9 | left edge |
| 10 | right edge |
| from 11 | pairs of characters: x, y |

**Values.** Each is the ASCII code of a character less that of `R` (82). So `M` is −5 and `W` is 5. x grows to the right and y grows downwards. The point 0, 0 is in the middle of the character.

**Drawing.** The first pair is where the pen begins. Each pair after it is a line to that point. The pair of a space and `R` lifts the pen: the next pair is a new beginning.

**Long characters** go on in the next line. A reader joins lines until it has all pairs.

**Example.** In the H above, `M` and `W` are the edges, −5 and 5. `OM` is −3, −5 and `OV` is −3, 4: the left stroke. ` R` lifts the pen. `UM`, `UV` are the right stroke, and `OQ`, `UQ` the bar.

monobit takes −12 as the top line, 9 as the base line and 16 as the lowest line, but the file does not say so.

## Open questions and notes

- The numbers are Hershey's own and not ASCII. Tables for each style tell which number to use for a key.
- Wikipedia says that the NTIS, which sold the data, did not allow others to pass it on in its own layout. This is why it was sent around in another one.

## Sources

- [Paul Bourke: Hershey Vector Font](https://paulbourke.net/dataformats/hershey/)
- [monobit: `hurt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/hurt.py)
- [Wikipedia: Hershey fonts](https://en.wikipedia.org/wiki/Hershey_fonts)
