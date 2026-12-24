---
id: melco-ofm-embroidery
name: "Melco OFM project"
also_known_as: ["OFM", "Melco DesignShop project"]
kinds: ["vector"]
extensions: ["ofm"]
mime_types: []
platforms: ["Windows"]
developers: ["Melco"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "OFM"
  pronom: ["fmt/1958", "fmt/1959"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Melco OFM project

The working file of Melco's DesignShop embroidery software. It holds a design with its stitches, thread colours and settings, and a small picture of it.

## How to recognise it

There are two kinds of file:

| Kind | Start of the file |
|---|---|
| older | an OLE compound file with a stream named `EdsIV Object`, whose text `CPrjDefaults` comes 16 to 48 bytes from its start |
| DesignShop v11 | `RIFF`, 4 bytes of length, `OFM8` |

## Versions and variants

The older kind goes back to Melco's EDS IV, which gave the stream its name. The layout of the `OFM8` files isn't known.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads the older kind; its writer is not finished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libembroidery: `format-ofm.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-ofm.c): the layout used here
- [Tyler Thorsted: Melco](https://preservation.tylerthorsted.com/2024/03/01/melco/): Melco's formats, the streams and the signatures
- [PRONOM: fmt/1959](https://www.nationalarchives.gov.uk/PRONOM/fmt/1959) and [fmt/1958](https://www.nationalarchives.gov.uk/PRONOM/fmt/1958): the signatures
- [Just Solve the File Format Problem: OFM](http://fileformats.archiveteam.org/wiki/OFM)

## Samples

- [Just Solve the File Format Problem: OFM](http://fileformats.archiveteam.org/wiki/OFM) links to sample files.

## Original software

- DesignShop, by Melco

## Related formats

- [Condensed embroidery CND (Melco)](../c/condensed-embroidery-cnd.md): Melco's condensed format
- [Melco EXP](../m/melco-exp-embroidery.md): Melco's file with every stitch written out

## Technical specification

This is the older kind. The OLE file has the streams `EdsIV Object` (the design), `Design Icon` (the small picture) and `Design Status`, and sometimes `McJob`. What follows is the stream `EdsIV Object` as libembroidery reads it. Numbers have their low byte first unless it says otherwise.

The stream is a set of objects as Microsoft's MFC library writes them. Each new kind of object has its class name in the file. The stream begins with `03 00 00 00 03 00 00 00` and the class `CPrjDefaults`.

**Threads**, from byte 454:

| Size | Meaning |
|---|---|
| 4 | `FF FE FF 00` |
| 2 | number of colours |
| 4 | not known |
| 2 and text | a string with its length |

Then for each colour:

| Size | Meaning |
|---|---|
| 3 | red, green, blue |
| 1 | not known |
| 2 | number of the thread library |
| 2 | not known |
| 4 | number of the thread |
| 3 | not known |
| 1 and text | name, 2 bytes for each character |
| 2 | not known |

After the colours come 2 unknown bytes, the name of the main thread library (`FF FE FF`, a length byte and the characters, 2 bytes each), a 2-byte number of further libraries and their names in the same form. Then 276 bytes are skipped. After them come a class name (a 2-byte length and the characters) and 2 unknown bytes. Then the blocks start.

**Stitches** come in blocks of the class `CExpStitch`, with blocks of the class `CColorChange` between them. A 2-byte number stands in front of each block:

| Number | Meaning |
|---|---|
| `FFFF` | the first block of its class: 2 unknown bytes, a 2-byte length and the class name follow, then the block. The first block is always one of these |
| `809C` | another block of stitches |
| `FEFF` | the end |
| any other | another change of colour |

After the first block, the reader takes each `FFFF` as a change of colour, whatever the name is. Every block starts with 13 bytes, a name (a length byte and the characters, 2 bytes each), ten 4-byte numbers and 2 more bytes, none of them known. A change of colour has nothing more. In a block of stitches then come a 4-byte number of stitches and 5 bytes for each:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 or 32. For the first stitch of a block, 0 is a move without a stitch and 32 a cut; after that both are stitches |
| 1 | 2 | horizontal position, signed, high byte first |
| 3 | 2 | vertical position, signed, high byte first |

Positions are in tenths of a millimetre. The reader turns both axes over at the end.

## Open questions and notes

- libembroidery's reader goes to fixed places and passes over much that it doesn't know. It may fail on other versions.

## Sources

- Date: no source
- [libembroidery: `format-ofm.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-ofm.c)
- [Tyler Thorsted: Melco](https://preservation.tylerthorsted.com/2024/03/01/melco/)
- [PRONOM: fmt/1959](https://www.nationalarchives.gov.uk/PRONOM/fmt/1959)
- [fmt/1958](https://www.nationalarchives.gov.uk/PRONOM/fmt/1958)
- [Just Solve the File Format Problem: OFM](http://fileformats.archiveteam.org/wiki/OFM)
