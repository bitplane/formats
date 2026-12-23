---
id: pabx-background
name: "PABX background"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PABX background"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pabxBackground"]
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# PABX background

PABX background is a raster image format.

We have not located any information about its origin, but because [XnView](https://fileformats.archiveteam.org/wiki/XnView) supports writing it, we can deduce some things about it.

## How to recognise it

Names other tools give it: `PABX Background bitmap`, `PABX background :pabx:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- Notes: plain text: a "PIX width height colours" line, a palette and one character per pixel; the wiki shows a whole file

## Samples

- [dexvert samples: pabxBackground](https://sembiance.com/fileFormatSamples/image/pabxBackground/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PABX_background), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 314
- <http://fileformats.archiveteam.org/wiki/PABX_background> samples/pabxBackground
