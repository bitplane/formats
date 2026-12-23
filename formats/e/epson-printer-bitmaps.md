---
id: epson-printer-bitmaps
name: "Epson Printer Bitmaps"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Epson printers"]
developers: ["Epson"]
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: "Epson Printer Bitmaps"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Epson Printer Bitmaps

Pictures in the form that is sent to Epson printers, as part of the printer language [ESC/P](https://fileformats.archiveteam.org/wiki/ESC/P). They are plain or run-length packed. The manual describes them on page C-172.

## How to recognise it

There is no signature. The data is mixed with other printer commands, which begin with the byte `1B`.

## Versions and variants

ESC/P began with the MX-80 printer in 1980. Not all printers know all commands. Variants include ESC/P2, ESC/P-R for inkjet printers, and ESC/POS for receipt printers.

## What opens it

| Program | What it does |
|---|---|
| PrinterToPDF | turns printer data into a PDF |
| Netpbm `escp2topbm` | converts ESC/P2 pictures only |
| Netpbm `pbmtoepson`, `pbmtoescp2` | write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ESC/P Reference Manual](https://files.support.epson.com/pdf/general/escp2ref.pdf), Epson
- [Question about writing a bitmap to an Epson TM88IV](http://stackoverflow.com/questions/13715950/writing-a-bitmap-to-epson-tm88iv-through-esc-p-commands-write-to-nvram)

## Samples

None recorded yet.

## Original software

- [Convert BMP to Epson Bitmap](https://pos.epson.com/download/?AssetPK=21605&File=bmpfileconverter_v100.exe), Windows; writes; reported not to work in Windows 7

## Related formats

- [Epson ESC/P2 raster](../e/epson-esc-p2-raster.md): the newer commands

## Technical specification

From Epson's manual: pictures are part of the stream of printer commands. `ESC *` selects a bit image, which all kinds of ESC/P printers have. `ESC .` prints raster graphics, and `ESC . 2` starts a compressed mode; these two are only in ESC/P 2. See the manual for each command.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Epson_Printer_Bitmaps), CC0
- <https://raw.githubusercontent.com/RWAP/PrinterToPDF/master/README.md>
- Date: [Wikipedia: ESC/P](https://en.wikipedia.org/wiki/ESC/P) (the language; the graphics commands may be later)
- [ESC/P Reference Manual](https://files.support.epson.com/pdf/general/escp2ref.pdf), Epson
