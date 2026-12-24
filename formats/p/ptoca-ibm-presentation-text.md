---
id: ptoca-ibm-presentation-text
name: "PTOCA (IBM presentation text)"
also_known_as: ["Presentation Text Object Content Architecture", "PTX"]
kinds: ["document, catalogue or container"]
extensions: ["ptk"]
mime_types: []
platforms: ["IBM mainframes", "printers"]
developers: ["IBM", "AFP Consortium"]
first_released: "<=1997"
date_basis: "sourced limit: the copyright of the AFP Consortium's edition starts in 1997"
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

# PTOCA (IBM presentation text)

The part of IBM's document format MO:DCA (AFP) that puts text on a page. It places letters of a font, and also draws straight lines. Together with [IOCA](../i/ioca-ibm-mo-dca-image.md) for bitmaps and [GOCA](../g/goca-ibm-mo-dca-graphics-object.md) for drawings it makes up a page.

## How to recognise it

It is mostly a part of a larger file, in fields with the number D3EE9B (hexadecimal). In the text the commands start with the bytes 2B D3.

## Versions and variants

Four sets of commands, each with all of the one before: PT1, PT2 (also underlined and struck text, and raised or lowered text), PT3 (also colours of all kinds) and PT4 (also scripts that need shaping, with glyphs by number).

## What opens it

| Program | What it does |
|---|---|
| [Apache FOP](https://xmlgraphics.apache.org/fop/) (Java) | writes it |
| [afpbox](https://github.com/michaelknigge/afpbox) (Java) | reads the commands, for programs of others |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- AFP Consortium: [Presentation Text Object Content Architecture Reference](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ptoca-reference-presentation-text-object-content-architecture-reference.pdf), fourth edition, 2016 (PDF)
- Apache FOP: [`PtocaBuilder.java`](https://github.com/apache/xmlgraphics-fop/blob/4029fff9b470f11e8b7b9ee3dedb28888bf261f8/fop-core/src/main/java/org/apache/fop/afp/ptoca/PtocaBuilder.java) and [`PtocaConstants.java`](https://github.com/apache/xmlgraphics-fop/blob/4029fff9b470f11e8b7b9ee3dedb28888bf261f8/fop-core/src/main/java/org/apache/fop/afp/ptoca/PtocaConstants.java), a writer
- afpbox: [`DrawInlineAxisRule.java`](https://github.com/michaelknigge/afpbox/blob/32dca194bfe33f96cc3ba77a2dc9414890535cec/afpbox/src/main/java/de/textmode/afpbox/ptoca/DrawInlineAxisRule.java), [`SetExtendedTextColor.java`](https://github.com/michaelknigge/afpbox/blob/32dca194bfe33f96cc3ba77a2dc9414890535cec/afpbox/src/main/java/de/textmode/afpbox/ptoca/SetExtendedTextColor.java) and the files beside them, a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IOCA](../i/ioca-ibm-mo-dca-image.md) and [GOCA](../g/goca-ibm-mo-dca-graphics-object.md): pictures and drawings in the same documents
- [IPDS](../i/ipds-intelligent-printer-data-stream.md): the way of such pages to the printer

## Technical specification

Numbers have the high byte first. The data is codes of letters, and commands between them.

**Command**: 2B D3, length (1 byte), kind (1), data. The length counts itself and everything behind it, but not 2B D3. If the kind is odd, the next command follows at once, without 2B D3. If it is even, letters may follow.

**Directions.** I is the way of the text, B the way to the next line. Normally they run right and down from the top left corner. The field D3B19B in front of the text sets the units and the size of the page.

| Kind (hexadecimal) | Name | Data |
|---|---|---|
| C6 | `AMI` | go to a place in direction I (2) |
| D2 | `AMB` | go to a place in direction B (2) |
| C8, D4 | `RMI`, `RMB` | go on by a distance (2, with a sign) |
| D8 | `BLN` | begin the next line |
| DA | `TRN` | letters in which no command is looked for (up to 253) |
| E4 | `DIR` | line along I: length (2), width (3, may be missing) |
| E6 | `DBR` | line along B: length (2), width (3, may be missing) |
| F0 | `SCFL` | number of the font (1) |
| F6 | `STO` | directions of I and B (2 each) |
| 74 | `STC` | colour by number |
| 80 | `SEC` | colour, see below |
| 6A | `UCT` | text in Unicode |
| 6D, 8B, 8D, 8F | `GLC`, `GIR`, `GAR`, `GOR` | glyphs by their number, with their widths and shifts |

The table shows the even numbers, apart from the last line, which has the odd ones. With 1 added the command is followed by another one.

**Lines** start at the present place, which doesn't change. The first 2 bytes of the width are whole units, the third is a fraction: its highest bit is 1/2, the next 1/4. With a length or width below 0 the line goes the other way.

**Directions in `STO`**: the upper 9 bits are degrees, clockwise, the next 6 minutes, the last is 0. So 2D 00 is 90 degrees.

**Colour in `SEC`**: 0, kind (1), four bytes 0, bits of each of four parts (4 bytes), then the values. Kinds are 1 for RGB, 4 for CMYK, 6 for highlight colours, 8 for CIELAB, 40 (hexadecimal) for colours by number.

## Open questions and notes

- The letters themselves are in font files outside. Without them the page can't be drawn exactly.
- Apache FOP always writes 0 for the fraction of the width.

## Sources

- Date: <https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ptoca-reference-presentation-text-object-content-architecture-reference.pdf>
- [Presentation Text Object Content Architecture Reference](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ptoca-reference-presentation-text-object-content-architecture-reference.pdf)
- [`PtocaBuilder.java`](https://github.com/apache/xmlgraphics-fop/blob/4029fff9b470f11e8b7b9ee3dedb28888bf261f8/fop-core/src/main/java/org/apache/fop/afp/ptoca/PtocaBuilder.java)
- [`PtocaConstants.java`](https://github.com/apache/xmlgraphics-fop/blob/4029fff9b470f11e8b7b9ee3dedb28888bf261f8/fop-core/src/main/java/org/apache/fop/afp/ptoca/PtocaConstants.java)
- [`DrawInlineAxisRule.java`](https://github.com/michaelknigge/afpbox/blob/32dca194bfe33f96cc3ba77a2dc9414890535cec/afpbox/src/main/java/de/textmode/afpbox/ptoca/DrawInlineAxisRule.java)
- [`SetExtendedTextColor.java`](https://github.com/michaelknigge/afpbox/blob/32dca194bfe33f96cc3ba77a2dc9414890535cec/afpbox/src/main/java/de/textmode/afpbox/ptoca/SetExtendedTextColor.java)
