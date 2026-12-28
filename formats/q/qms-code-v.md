---
id: qms-code-v
name: "Code V (QMS printer language)"
also_known_as: ["Code-V", "Magnum Code V", "IGP/VGL"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["QMS"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Code V (QMS printer language)

A language by QMS (Quality Micro Systems) for forms, labels and bar codes on line printers. Other makers built it into their printers. Printronix calls its version VGL.

## How to recognise it

Text with commands that start with a chosen sign, mostly `^`. `^PY^-` turns the graphics on and `^PN^-` turns them off.

## Versions and variants

- Version I and Version II. The commands of Version II start with `I`, such as `IBARC` for bar codes and `IPLOT` for bitmaps.
- **VGL**: the version of Printronix, also in printers for labels. It adds PCX and TIFF pictures.

## What opens it

| Program | What it does |
|---|---|
| Printers with Code V or VGL | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from QMS.

- [Tally Genicom 6600 user manual](https://archive.org/details/manualsbase-id-386013), with a chapter on Code V
- [QMS 2025 User's Guide](https://archive.org/details/manualzz-id-1135197): names Code V as a trademark of QMS
- [Printronix: IGP/VGL Emulation for Thermal Printers, Programmer's Reference Manual](https://fs.tscprinters.com/de/dl/3/6562), 2016 (PDF), on the site of TSC: the commands of VGL
- [Undocumented Printing: Code-V](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/code_v), archived: what the language is for

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): a format for pictures in VGL
- [TIFF](../t/tiff.md): the other one

## Technical specification

From the VGL manual. The sign that starts a command can be chosen; it is `^` here. `^G` ends a command with parameters.

| Command | Meaning |
|---|---|
| `^PY^-`, `^PN^-` | graphics on, off |
| `^Mhhwwjjj` text `^-` | text; three numbers for height, width and place |
| `^IPLOT,type,id,width,data^G` | makes a bitmap |
| `^IPLOT,E,id^G` | prints it |
| `^IPCX,Cname,size^G` data `^IPCX,END^G` | stores a PCX picture |
| `^IPCX,Ename^G` | prints it |
| `^ITIFF,...` | the same for TIFF |

`IPLOT`: *type* 4 means that each data byte is written as two hexadecimal digits, and 8 that it is one plain byte. *id* is 0–9. *width* is 1–999 bytes. Commas may stand between the bytes. Shorter ways to write repeats, with a count of 1–999:

- `^Bhh,count`: the byte hh
- `^Wcount`: bytes 00 (white)
- `^Dcount`: bytes FF (dark)

Bitmaps stay in memory until the printer is turned off.

## Open questions and notes

- Made for: QMS Magnum

## Sources

- Date: no source
- [Printronix: IGP/VGL Emulation for Thermal Printers, Programmer's Reference Manual](https://fs.tscprinters.com/de/dl/3/6562)
- [Undocumented Printing: Code-V](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/code_v)
