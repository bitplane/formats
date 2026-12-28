---
id: stad-pac
name: "STAD PAC"
also_known_as: []
kinds: ["raster"]
extensions: ["pac", "seq"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Peter Melzer"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "STAD PAC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stadPAC"]
opened_by: "open tool"
status: researched
needs: []
---

# STAD PAC

STAD PAC is a raster graphics format associated with the STAD (ST Aided Design) graphics application for Atari ST computers, developed by Peter Melzer.

## How to recognise it

Files begin with ASCII characters "`pM85`" or "`pM86`".

Names other tools give it: `STAD hi-res`, `Atari ST STAD bitmap image data`, `Stad :stad:`.

## Versions and variants

| Signature | Packed |
|---|---|
| `pM85` | line by line |
| `pM86` | column by column |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | reads both kinds; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ataripac2pbm](http://scara.com/~schirmer/o/ataripac2pbm/)

## Documentation

- [STAD file format](https://temlib.org/AtariForumWiki/index.php/STAD_file_format)

## Samples

- [examples.zip](http://recoil.sourceforge.net/examples.zip) → *.PAC
- <http://cd.textfiles.com/crawlycrypt2/graphics/album_92/bilder/>
- <http://cd.textfiles.com/crawlycrypt2/graphics/ps_plus/images/>
- <http://cd.textfiles.com/atarilibrary/atari_cd11/GRAFIK/STAD/STADPICS/>
- [dexvert samples: stadPAC](https://sembiance.com/fileFormatSamples/image/stadPAC/)

## Original software

- [STAD 1.3](https://archive.org/details/atarist-vectronix-2), Atari ST, in German, `FILES_07/STAD13D.ZIP` and `FILES_01/STAD13D.LZH` on a CD. Perhaps a changed copy: the CD is a collection of a group that cracked programs; no unchanged copy was found

The [page of AtariUpToDate](https://atariuptodate.de/en/687/stad) names a demo, number 0810 of Floppyshop.

## Related formats

None known.

## Technical specification

Black and white, 640x400 pixels. Three bytes follow the signature: a marker, the most common byte in the picture, and a second marker. The first marker and a count repeat the most common byte. The second marker, a byte and a count repeat that byte. The real number of repeats is one more than the count. Every other byte stands for itself. The data starts at 7.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/STAD_PAC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STAD_PAC), CC0
- [dexvert: `src/format/image/stadPAC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stadPAC.js)
- [recoil: `recoil.fu` line 12513](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12513)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 424
- <https://temlib.org/AtariForumWiki/index.php/STAD_file_format>
