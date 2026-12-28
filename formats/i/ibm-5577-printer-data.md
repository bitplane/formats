---
id: ibm-5577-printer-data
name: "IBM 5577 printer data"
also_known_as: ["IBM 5570 series printer commands"]
kinds: ["raster", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Japanese IBM PS/55 and PC systems"]
developers: ["IBM"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# IBM 5577 printer data

The command language of IBM's Japanese printers. PC printers of other makers copied it for the Japanese market under the name of the 5577 and similar models.

## How to recognise it

Many commands start with `1B 7E` (hexadecimal), which is ESC and `~`. A job can begin with `1B 7E 01 00 00`, which resets the printer. There is no fixed signature.

## Versions and variants

None recorded.

## What opens it

No program that reads it was found.

## Documentation

- [Notes on writing data streams](https://public.dhe.ibm.com/printers/downloads/jp/manual/pdf/5573l02-c-4.pdf), a chapter of IBM's manual for the 5573-L02 (in Japanese)

## Samples

None recorded yet.

## Original software

IBM still offers its [Japanese printer drivers for Windows](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/). They turn a printed page into the data of these printers. For example:

- [557x_77_nt_330.exe](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/557x_77_nt_330.exe) and [557x_77_me_330.exe](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/557x_77_me_330.exe), dated 2008 on the server
- [5577c_77_vt_160.exe](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/5577c_77_vt_160.exe), 2008, and [5577c02_77_w7_32_180.exe](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/5577c02_77_w7_32_180.exe), 2010

None of them was opened for this page.

## Related formats

- [IBM 23XX printer raster](../i/ibm-23xx-printer-raster.md), [IBM 3852 Jetprinter raster](../i/ibm-3852-jetprinter.md): IBM's printers for the rest of the world

## Technical specification

From IBM's manual (values in hexadecimal):

| Bytes | Meaning |
|---|---|
| `1B 7E 01 00 00` | reset the printer |
| `1B 7E 02 00 01 n` | set the pitch of the characters |
| `1B 7E 03 00 01 n` | set the pitch of the lines |

Pictures are sent with three commands that begin with ESC and `%`, followed by `1`, `2` or `3`. By default a column of a picture is 3 bytes high.

## Open questions and notes

The entry began as a name in a list of page description languages. That the 5573-L02 and the 5577 share the command set is taken from the same family of printers; the manual that was read is the one for the 5573-L02.

## Sources

- Date: no source
- [Notes on writing data streams](https://public.dhe.ibm.com/printers/downloads/jp/manual/pdf/5573l02-c-4.pdf)
- [Drivers on IBM's server](https://public.dhe.ibm.com/printers/downloads/jp/download/driver/code/)
