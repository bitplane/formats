---
id: zebra-ttp-kiosk-printer-font-logo
name: "Zebra TTP font and logotype"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Zebra"]
first_released: "<=2012"
date_basis: "sourced limit: the manual for the TTP 2100 is of 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# Zebra TTP font and logotype

Bitmap fonts and small pictures for the memory of kiosk printers of the TTP series, such as the TTP 2100 and TTP 8000. Zebra's program Toolbox makes and loads them.

## How to recognise it

A font starts with two zero bytes and then the width in bytes, 1 to 8. A logotype has no fixed start. When they are sent to the printer, the bytes 1B 26 00 stand in front of a font and 1B 26 01 in front of a logotype.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Zebra Toolbox (Windows) | turns black and white BMP files into logotypes and sends them to the printer. Its part FastFont makes the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Zebra: [TTP 2100 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp2100-tm-en.pdf), 2012 (PDF)
- Zebra: [TTP 8000 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp8000-tm-en.pdf), 2009 (PDF)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CPCL](../c/cpcl-comtec-printer-control-language.md): a language of other printers by Zebra

## Technical specification

**Logotype**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number, 0 to 15 |
| 1 | 1 | width in bytes |
| 2 | 1 | height in dots |
| 3 | 13 | name |
| 16 |  | bitmap, width × height bytes |

The highest bit of the first byte is the top left dot. 1 is black.

**Font**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 1 | width of a letter in bytes, 1 to 8 |
| 3 | 1 | width of the widest letter in dots, for tabs |
| 4 | 1 | height in dots, also the space between lines |
| 5 | 27 | name |
| 32 | 768 | 256 letters, 3 bytes each: width in dots, first row, number of rows |
| 800 |  | bitmaps of the letters |

A letter with the width 0 has no bitmap. For the others only the rows from the first one on are stored, each with the full number of bytes from offset 2. The highest bit is on the left.

## Open questions and notes

- The manual allows 1 to 8 bytes for the width of a letter, but only 1 to 24 dots in another place.
- The table in the manual ends with the row "first row + number of rows", which would be one row more than the number says.
- An index of format descriptions once had a text by Jonathan Hunt on "SWF, Swecoin Font Format" and "PKT, Swecoin Packet Format for Kiosk applications". Swecoin made kiosk printers with names such as [TTPM2](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttpm2-ts-en.pdf). The text can't be read any more, so whether SWF is this font format is open.

## Sources

- Date: <https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp2100-tm-en.pdf>
- <https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttpm2-ts-en.pdf>
- <http://web.archive.org/web/20051213215027id_/http://www.wotsit.org/search.asp?s=font>
- [TTP 2100 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp2100-tm-en.pdf)
- [TTP 8000 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp8000-tm-en.pdf)
