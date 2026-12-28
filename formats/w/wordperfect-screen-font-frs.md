---
id: wordperfect-screen-font-frs
name: "WordPerfect screen font (FRS, CHM)"
also_known_as: ["FRS", "CHM character map"]
kinds: ["font"]
extensions: ["frs", "chm"]
mime_types: []
platforms: ["DOS"]
developers: ["WordPerfect Corporation"]
first_released: "<=1989"
date_basis: "sourced limit: a list of files on archive.org shows `EGA512.FRS` with the date 9 July 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "MIME type"]
---

# WordPerfect screen font (FRS, CHM)

Letter shapes that WordPerfect 5.1 for DOS loads into the display card for its text screen, so that italics, underlining and small capitals can be seen while typing. The maker's toolkit manual describes the files in full.

## How to recognise it

There are no first bytes: the shapes begin at once. The size of the file helps.

| File | Size in bytes | Contents |
|---|---|---|
| `EGAUND`, `EGAITAL`, `EGASMC`, `EGA512` (`.FRS`) | 3584 | 256 characters of 14 rows |
| `VGAUND`, `VGAITAL`, `VGASMC`, `VGA512` (`.FRS`) | 4096 | 256 characters of 16 rows |
| `HRF6.FRS` | 49152 | six styles of 512 characters, 16 bytes each |
| `HRF12.FRS` | not stated | twelve fonts of 256 characters |

The sizes are worked out from the manual. For `EGA512.FRS` and `EGASMC.FRS` a list of files confirms 3584.

## Versions and variants

- EGA: 14 bytes for a character
- VGA: 16 bytes for a character
- Hercules RamFont cards: `HRF6.FRS` and `HRF12.FRS`
- `.CHM`: a character map that goes with the fonts of 512 characters

## What opens it

| Program | What it does |
|---|---|
| WordPerfect 5.1 | loads them for its text screen; they are chosen in Setup |
| WordPerfect Screen Font Editor | edits them |

## Documentation

- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit) (1991): Appendix A, "Screen Fonts for EGA and VGA" and the part on Hercules cards

## Samples

None recorded yet.

## Original software

- [WordPerfect 5.1 for DOS](https://archive.org/details/WordPerfect5.1.1989-11-06) (November 1989)
- [WordPerfect 5.1 for DOS](https://archive.org/details/word-perfect-5.1-for-dos-5.1-1990-12-3.5-720-kb-english) (December 1990)

None of them was opened for this page.

## Related formats

- [WordPerfect display resource file](../w/wordperfect-display-resource-drs.md): the fonts for graphics
- [WordPerfect printer resource file](../w/wordperfect-printer-resource-prs.md): the fonts of printers

## Technical specification

From the [toolkit manual](https://archive.org/details/wp-51-developers-toolkit).

**EGA and VGA.** One byte holds one row of eight pixels. The rows follow each other from the top. The card shows a ninth column, which is blank, or a copy of the eighth for the characters that draw lines.

**HRF6.** Six styles in this order: normal, italics, superscript, subscript, double underline, small print.

**HRF12.** Twelve fonts: normal, double underline, italics, small capitals, outline, subscript, superscript, fine print, small, large, very large, extra large.

**CHM.** The file tells which WordPerfect characters stand at the places 256 to 511.

1. A 16-bit count, N, up to 300.
2. N 16-bit numbers of WordPerfect characters: the high byte is the character set, the low byte the character.
3. N 16-bit places in the font, 256 to 511.

## Open questions and notes

- The ending `.chm` is far better known for Microsoft's compiled help, which has nothing to do with it.

## Sources

- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit)
