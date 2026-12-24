---
id: mkwinfont-fd
name: "mkwinfont font description"
also_known_as: ["FD font"]
kinds: ["game graphics, sprite or bitmap font", "text or character art"]
extensions: ["fd"]
mime_types: []
platforms: []
developers: ["Simon Tatham"]
first_released: "2001"
date_basis: "sourced limit: copyright in the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# mkwinfont font description

A Windows screen font as plain text, with letters drawn in zeros and ones. `mkwinfont` by Simon Tatham makes a `.fon` file from it, and `dewinfont` turns a font back into text.

## How to recognise it

Plain text with lines such as `facename`, `height` and `ascent`, then `char 0`, `width 8` and rows of `0` and `1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [mkwinfont and dewinfont](https://www.chiark.greenend.org.uk/~sgtatham/fonts/) (Python) | turn it into a Windows font and back |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/fd.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mkwinfont](https://www.chiark.greenend.org.uk/~sgtatham/fonts/mkwinfont), the program, which can be read as the definition
- [monobit: `fd.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/fd.py), source of another reader

## Samples

None recorded yet.

## Original software

- [Simon Tatham's Fonts Page](https://www.chiark.greenend.org.uk/~sgtatham/fonts/)

## Related formats

- [hexdraw font text](../h/hexdraw-font.md): letters drawn as text, for Unifont

## Technical specification

From the source of mkwinfont. Each line is a word and its value.

| Word | Meaning |
|---|---|
| `facename` | name. Must be there |
| `copyright` | must be there, up to 59 characters |
| `height` | rows of every character. Must be there, before the first `char` |
| `ascent` | rows above the baseline. Must be there |
| `pointsize` | size in points; the height if it is missing |
| `weight` | 1 to 1000; 400 is normal |
| `charset` | Windows' number for a character set; 0 if it is missing |
| `italic`, `underline`, `strikeout` | `yes` or nothing |
| `char` | begins a character, with its code in decimal |
| `width` | width of this character in pixels |

After `width` come the rows, from the top. Each is a line of zeros and ones, the left pixel first. A line that is too short is filled up with zeros on the right, and one that is too long is cut. mkwinfont wants all 256 characters.

## Open questions and notes

None recorded yet.

## Sources

- [mkwinfont](https://www.chiark.greenend.org.uk/~sgtatham/fonts/mkwinfont)
- [monobit: `fd.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/fd.py)
