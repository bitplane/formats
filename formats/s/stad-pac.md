---
id: stad-pac
name: "STAD PAC"
also_known_as: []
kinds: ["raster"]
extensions: ["pac", "seq"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "STAD PAC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stadPAC"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# STAD PAC

STAD PAC is a raster graphics format associated with the STAD (ST Aided Design) graphics application for Atari ST computers, developed by Peter Melzer.

## How to recognise it

Files begin with ASCII characters "`pM85`" or "`pM86`".

Names other tools give it: `STAD hi-res`, `Atari ST STAD bitmap image data`, `Stad :stad:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: packed by rows or by columns |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ataripac2pbm](http://scara.com/~schirmer/o/ataripac2pbm/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Atari ST Graphics Formats File Format Summary](https://www.fileformat.info/format/atari/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [examples.zip](http://recoil.sourceforge.net/examples.zip) → *.PAC
- <http://cd.textfiles.com/crawlycrypt2/graphics/album_92/bilder/>
- <http://cd.textfiles.com/crawlycrypt2/graphics/ps_plus/images/>
- <http://cd.textfiles.com/atarilibrary/atari_cd11/GRAFIK/STAD/STADPICS/>
- [dexvert samples: stadPAC](https://sembiance.com/fileFormatSamples/image/stadPAC/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/STAD_PAC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STAD_PAC), CC0
- [dexvert: `src/format/image/stadPAC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stadPAC.js)
- [recoil: `recoil.fu` line 12513](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12513)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 424
