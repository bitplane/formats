---
id: free42-skin
name: "Free42 skin (LAYOUT)"
also_known_as: ["Free42 layout"]
kinds: ["raster"]
extensions: ["layout", "gif"]
mime_types: []
platforms: ["Windows", "Macintosh", "Linux", "Android", "iOS"]
developers: ["Thomas Okken"]
first_released: "2005"
date_basis: "sourced: release 1.1.14, 27 February 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Free42 skin (LAYOUT)

The look of Free42, a program that copies the pocket calculator HP-42S. A GIF picture shows the calculator with normal and pressed keys, a text file tells where they are.

## How to recognise it

A text file with the lines `Skin:`, `Display:` and `Key:`. Beside it lies a GIF with the same name.

## Versions and variants

| Version of Free42 | Date | What changed |
|---|---|---|
| 1.1.14 | 27 February 2005 | the version for Motif loads skins from files |
| 1.1.15 | 2 March 2005 | the version for Windows does too |
| 1.1.16 | 7 March 2005 | so does the version for PalmOS, from files of its own made out of the same two |
| 1.2.5 | 18 March 2005 | macros, and keys of the computer keyboard in the skin |

From the [history of Free42](https://thomasokken.com/free42/history.html).

## What opens it

| Program | What it does |
|---|---|
| [Free42](https://thomasokken.com/free42/) | uses it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Free42, [README for skins](https://thomasokken.com/free42/skins/README.html)

## Samples

- [Skins on the site of the maker](https://thomasokken.com/free42/)

## Original software

- Free42

## Related formats

- [GIF](../g/gif.md)

## Technical specification

What follows a `#` is a remark. A rectangle is written `x,y,width,height`, a point `x,y`. All places are pixels in the GIF.

| Line | Values |
| --- | --- |
| `Skin:` | rectangle with the calculator itself |
| `Display:` | top left corner of the display, enlargement in x, enlargement in y, colour of the background, colour of the dots (six hexadecimal digits, red, green, blue) |
| `Key:` | code, rectangle that reacts to the mouse, rectangle that changes, top left corner of the picture of the pressed key |
| `Annunciator:` | code, rectangle, top left corner of the picture when it is lit |
| `Macro:` | code from 38 to 255, then the keys it stands for |
| `MapKey:` | a key of the computer keyboard and what it does |

- Codes 1 to 37 are the keys of the calculator. A key can have two codes with a comma between them, the second for use with Shift.
- A macro can also name a function in `"…"` or a program label in `` `…` ``. A second value is for the letter mode, there also a letter in `'…'`.
- Signs in the display: 1 arrows, 2 shift, 3 printer, 4 running, 5 battery, 6 G, 7 RAD.
- The picture of a pressed key lies elsewhere in the same GIF and has the size of the rectangle that changes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [History of Free42](https://thomasokken.com/free42/history.html)
- [README for skins](https://thomasokken.com/free42/skins/README.html)
