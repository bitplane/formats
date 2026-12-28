---
id: pabx-background
name: "PABX background"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it"
registry_ids:
  just_solve: "PABX background"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pabxBackground"]
opened_by: "closed program only"
status: researched
needs: ["date", "original software"]
---

# PABX background

A small text file holding a picture with a palette, one letter per pixel. XnView writes it under the name "PABX background". Who made it, and for which program, is not known.

## How to recognise it

The file begins with the text `PIX ` followed by the size.

Names other tools give it: `PABX Background bitmap`, `PABX background :pabx:`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| XnView | listed as `pabx` in the NConvert format table; the ArchiveTeam wiki says XnView can write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: plain text: a "PIX width height colours" line, a palette and one character per pixel; the wiki shows a whole file

## Samples

- [dexvert samples: pabxBackground](https://sembiance.com/fileFormatSamples/image/pabxBackground/)

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The site pabx.org is about telephones.

## Related formats

None recorded yet.

## Technical specification

Plain text. The first line is `PIX`, the width, the height and the number of colours. One line per colour follows: a character and a `#` colour with 16 bits per channel in hexadecimal. The rows come last, one character per pixel. The palette in the example has unused entries filled with black. This is read from the one example below, not from a specification.

What the ArchiveTeam wiki says:

### Format details

It is apparently a text-based format, and always uses a color palette. It is possibly related to [XPM](../x/xpm.md).

Here is an example file:

 PIX 23 12 8
 ` #ffffffffffff
 . #00002626ffff
 # #7f7f00000000
 a #00007f7f0e0e
 b #000000000000
 c #000000000000
 d #000000000000
 e #000000000000
 ```````````````````````
 ```````````````````````
 ``.....````````````#```
 ````.``````````````#```
 ````.```aaa```bbb`###``
 ````.``a```a`b```b`#```
 ````.``aaaaa``bb```#```
 ````.``a````````b``#```
 ````.``a```a`b```b`#```
 ````.```aaa```bbb``##``
 ```````````````````````
 ```````````````````````

## Open questions and notes

- easy to read, but no open reader found
- A web search for the name found nothing about where it comes from.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PABX_background), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 314
- <http://fileformats.archiveteam.org/wiki/PABX_background> samples/pabxBackground
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PABX Background bitmap)
