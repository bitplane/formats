---
id: zebra-ttp-kiosk-printer-font-logo
name: "Zebra TTP font and logotype"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Zebra"]
first_released: "<=2009"
date_basis: "sourced limit: the manual of the TTP 8000"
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

Perhaps: [TTP52x0 Fonts with Euro character](http://web.archive.org/web/20021129014353/http://www.swecoin.se:80/support/fonts/content/TTP52x0Fonts%20.exe), fonts for older printers by Swecoin ([page about them](http://web.archive.org/web/20010418015247/http://www.swecoin.com:80/support/Fonts/index.htm), March 2000). It was not opened for this page.

## Original software

No copy of Zebra Toolbox was found. The items of the Internet Archive were searched by title and maker, and the web was searched. The pages for these printers on Zebra's site gave only errors.

Programs for the older TTP printers by Swecoin. Whether their files are the same is not known:

- [TTP Editor 6.20](http://web.archive.org/web/20020206141643/http://www.swecoin.com:80/support/utilities/files/ttp_edit.exe) (Windows 3.1 or later, 15 September 1997), saved from the [site of Swecoin](http://web.archive.org/web/20020131175020/http://www.swecoin.com:80/support/utilities/utilities.htm). It loads fonts into the printer and converts pictures and logotypes for it
- [SWFedit 1.0.2](https://sourceforge.net/projects/swfedit/files/) (Linux, 2001, open source), an editor for the fonts of Swecoin printers

None of them was opened for this page.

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
- An index of format descriptions once had a text by Jonathan Hunt on "SWF, Swecoin Font Format" and "PKT, Swecoin Packet Format for Kiosk applications". Swecoin made kiosk printers with names such as [TTPM2](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttpm2-ts-en.pdf). The text can't be read any more. The font files of Swecoin's printers did have the ending SWF, says the [project page of SWFedit](https://sourceforge.net/projects/swfedit/). Whether they are the same as the font described here is open; the source code of SWFedit should tell.
- Swecoin's [questions and answers](http://web.archive.org/web/20040120175350/http://www.swecoin.com:80/support/faq/faq.htm) say that the picture format of its printers is similar to the ART format of Graphic Workshop.

## Sources

- Date: <https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp8000-tm-en.pdf>
- <https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttpm2-ts-en.pdf>
- <http://web.archive.org/web/20051213215027id_/http://www.wotsit.org/search.asp?s=font>
- [TTP 2100 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp2100-tm-en.pdf)
- [TTP 8000 Technical Manual](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ttp8000-tm-en.pdf)
- [Utilities of Swecoin](http://web.archive.org/web/20020131175020/http://www.swecoin.com:80/support/utilities/utilities.htm), archived copy of January 2002
- [Fonts of Swecoin](http://web.archive.org/web/20010418015247/http://www.swecoin.com:80/support/Fonts/index.htm), archived copy of April 2001
- [Questions and answers of Swecoin](http://web.archive.org/web/20040120175350/http://www.swecoin.com:80/support/faq/faq.htm), archived copy of January 2004
- [SWFedit](http://swfedit.sourceforge.net/) and its [project page](https://sourceforge.net/projects/swfedit/)
