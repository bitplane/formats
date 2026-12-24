---
id: fujitsu-fmlbp
name: "FMLBP (Fujitsu laser printers)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Fujitsu laser printers in Japan"]
developers: ["Fujitsu"]
first_released: "1997"
date_basis: "sourced limit: the first version of a writer for it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples"]
---

# FMLBP (Fujitsu laser printers)

The commands of Fujitsu's laser printers for Japanese computers. The known writer sends a page as rows of a bitmap.

## How to recognise it

Commands that start with the bytes 1B 51 (hex)

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fujitsu laser printers | print the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmlbp.c) (C) | writes it (device `fmlbp`); does not read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Fujitsu. One of the two authors of the writer has a Fujitsu address.

- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmlbp.c): `contrib/japanese/gdevfmlbp.c`, source of a writer, begun in 1997

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the Ghostscript writer; only the parts it uses. `ESC` is the byte 1B (hex). Numbers are ASCII digits.

| Command | Meaning |
|---|---|
| `ESC c` | reset |
| `ESC Q 0!I` | size 100 % |
| `ESC Q n!A` | dots per inch, 240 or 400 |
| `ESC Q a;b;c!F` | paper: `0;3` A3, `0;4` A4, `0;5` A5, `1;4` B4, `1;5` B5, `2;0` Legal, `3;0` Letter, `4;0` postcard; c is 1 for a page on its side |
| 1C 22 (hex), x, y | go to a dot |
| `ESC Q n;w;0!a` | n bytes of bitmap follow, w = n × 8 dots |
| 0C (hex) | end of the page |

**Position**: x and y are written as decimal digits with changed codes. A digit that is not the last one of its number is 20–29 (hex) for 0–9. The last digit is 60–69 for x and 70–79 for y.

**Bitmap**: each row of dots has its own position and bitmap command. A 1 bit is black and the highest bit is the left dot. Empty bytes at both ends of a row are left out, and empty rows are not sent.

## Open questions and notes

None recorded yet.

## Sources

- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmlbp.c)
