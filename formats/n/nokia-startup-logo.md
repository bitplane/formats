---
id: nokia-startup-logo
name: "Nokia Startup Logo"
also_known_as: ["NSL"]
kinds: ["raster"]
extensions: ["nsl"]
mime_types: []
platforms: ["mobile phones"]
developers: []
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Startup Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaStartupLogo"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Nokia Startup Logo

A black and white picture that some Nokia phones show when they are switched on. For the Nokia 6110 it is 84×48 pixels.

## How to recognise it

Begins with the text `FORM`, and has a block called `NSLD`. The extension is `.nsl`. [IFF](../i/ilbm.md) files also begin with `FORM`, but there the next four bytes are the length, and here only two.

Names other tools give it: `Nokia Startup Logo Editor bitmap`, `deark: nsl`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Gammu](https://wammu.eu/gammu/) (C) | reads and writes pictures of 84×48 |
| deark | decodes pictures of 84×48 |
| wuimg | decodes the picture |
| [gnokii](https://www.gnokii.org/) | seems to read it, according to the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Nokia. deark's source says that it was not made from an official description.

## Samples

- [Free Operator Logos](http://www.funsms.net/operator_logos.htm) ([archived copy](https://web.archive.org/web/20021017190640/http://www.funsms.net:80/operator_logos.htm)) → [223startuplogos.zip](http://www.funsms.net/software/logo/223startuplogos.zip) includes a few NSL files
- [dexvert samples: nokiaStartupLogo](https://sembiance.com/fileFormatSamples/image/nokiaStartupLogo/)

## Original software

None recorded yet.

## Related formats

- [Nokia Logo Manager bitmap](../n/nokia-logo-manager-bitmap.md): can hold the same picture

## Technical specification

From the source of deark and Gammu. The file is made of blocks. A block has four letters, a 2-byte big-endian length and the data. `FORM` surrounds all the others:

| Block | Meaning |
|---|---|
| `VERS` | the program that wrote the file |
| `MODL` | the phone from which the picture came |
| `COMM` | the computer's port |
| `NSLD` | the picture, 504 bytes for 84×48 |

One byte of the picture is a column of eight pixels, with the top one in the lowest bit. The bytes go from left to right, and then down by eight rows.

The size is not written in the file. According to the wiki, the program gnokii uses 768 bytes for 96×60 pixels on the Nokia 6210.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Startup_Logo), CC0
- [dexvert: `src/format/image/nokiaStartupLogo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaStartupLogo.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- [Gammu: `gsmlogo.c`](https://github.com/gammu/gammu/blob/631ec47b1af85c8d15810fe978962fc1d5c14594/libgammu/service/gsmlogo.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
