---
id: personal-fonts-maker-font
name: "Personal Fonts Maker font"
also_known_as: ["CPFM"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "set"]
mime_types: []
platforms: ["Amiga"]
developers: ["Cloanto"]
first_released: "<=1990"
date_basis: "sourced limit: the dates of the character sets in the package on Aminet, 21 June 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Personal Fonts Maker font

Dot fonts and character sets of the Personal Fonts Maker, an Amiga program by Cloanto that draws fonts for the screen and for printers. A font may have several bitplanes. A character set has small pictures only, and says which number each character has.

## How to recognise it

`FORM`, 4 bytes for the length, then `CPFMIFHD`

## Versions and variants

- **Font:** the characters with their pictures and widths
- **Character set:** pictures of 16 × 18 dots, with the number of each character in the set and in the computer's own set

The Printer Driver Modifier, which comes from the same maker, has text files that begin `PDM DEFS`, according to TrID. They are no pictures.

## What opens it

| Program | What it does |
|---|---|
| Personal Fonts Maker (Amiga) | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Personal Fonts Maker on Aminet](http://aminet.net/package/gfx/edit/PFM): the program with its guide; appendix O, in the file `PFM/0018`, describes the format

## Samples

- In the [package on Aminet](http://aminet.net/package/gfx/edit/PFM) by the maker, fonts of May 1991 in `PFM/PFM_Fonts/`: `Gemini_16.fnt` (3,332 bytes), `Andromeda_16.fnt` (3,496), `Oberon_16.fnt` (3,712)
- Character sets of June 1990 in `PFM/PFM_CharSets/`: `7BIT/7USA.set` (1,808 bytes), `C64/C64CHR1.set` (2,576), `Macintosh.set` (3,630), `Amiga.set` (3,992)

## Original software

[Personal Fonts Maker on Aminet](http://aminet.net/package/gfx/edit/PFM), offered there by its maker: the full last version, not a demo

## Related formats

- [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md): the system's own fonts

## Technical specification

From the maker's guide. The file is an IFF file. Numbers have the high byte first, and each block has a name of 4 letters and a length of 4 bytes. One byte follows a block with an odd length.

The `FORM` has the type `CPFM`. It holds pairs of the blocks `IFHD` and `CHDT`, and may hold `CSNM` and `REFP`.

**`IFHD`**, 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | greatest width |
| 2 | 2 | greatest height |
| 4 | 2 | dots per inch across |
| 6 | 2 | dots per inch down |
| 8 | 2 | bytes in a line |
| 10 | 1 | number of bitplanes |
| 11 | 1 | computer: 0 Amiga, 1 MS-DOS |
| 12 | 4 | flags |

Flags: 1 italic, 2 bold, 4 light, 8 underlined, 10h outline, 20h shadow, 40h raised, 80h lowered, 100h enlarged, 200h condensed, 400h reverse, 800h serif, 1000h draft, 2000h fixed pitch, 4000h right to left, 8000h landscape. 80000000h is set for a font and clear for a character set.

**`CHDT`** holds the characters one after another, in the order of their numbers, without gaps. Code 256 is the picture for undefined characters. Each begins with a byte that says what follows:

| Bit | Meaning |
|---|---|
| 01h | short head: 1 byte for each number, else 2 |
| 02h | two bytes on bitplanes follow the head: those stored here, and the state of the others |
| 04h | frame with 1 byte for each number |
| 08h | frame with 2 bytes for each number |
| 10h | packed in groups of 4 bits |
| 20h | packed in groups of 8 bits |

The bits 04h and 08h are never set together, nor are 10h and 20h.

- Head in a font: number of the character, width, space to the next character (signed), offset of the start (signed).
- Head in a character set: number in the set, number in the computer's set, both signed. The second is −1 when the computer has no such character.
- Frame: empty columns, empty rows, columns stored, rows stored. Without a frame the picture is stored whole.

The picture is one run of bits, from left to right and from the top, without a new byte for a new row or a new bitplane. The highest bit comes first. When it is packed, the first bit of a group is the value, and the other 3 or 7 bits plus 1 are the number of dots.

**`CSNM`:** the name of the character set, 63 letters at most. **`REFP`:** at least four numbers of 2 bytes: cap line, mean line, base line and underline.

## Open questions and notes

None recorded yet.

## Sources

- Date: the list of files in [the package on Aminet](http://aminet.net/package/gfx/edit/PFM), with character sets of 21 June 1990
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the name `PDM DEFS`
- [Personal Fonts Maker on Aminet](http://aminet.net/package/gfx/edit/PFM)
