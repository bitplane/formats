---
id: hr-trs-80
name: "HR (TRS-80)"
also_known_as: []
kinds: ["raster"]
extensions: ["hr"]
mime_types: []
platforms: ["TRS-80"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1984"
registry_ids:
  just_solve: "HR (TRS-80)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["trs80HR"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# HR (TRS-80)

HR (High-Resolution graphics) is an image format that was used on TRS-80 computers. It is a bi-level 640×240 [raw bitmap](../r/raw-bitmap.md) format. It is probably associated with the Grafyx expansion board and/or similar products, without which it was impossible to satisfactorily display such images.

HR files are usually exactly 19200 bytes in size, though we've observed some that are slightly larger.

## How to recognise it

Names other tools give it: `deark: hr`, `TRS-80 :hr:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture; read only |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [The Model 4 Grafyx Solution](http://www.trs-80.org/model-4-grafyx-solution/)
- [Links to various utilities for dealing with TRS-80 data](http://www.trs-80.com/wordpress/dsk-and-dmk-image-utilities/)

## Samples

- <http://whatis.rest7.com/how-to-open-hr-file>
- <http://www.classiccmp.org/cpmarchives/trs80/Software/Model%204/> ...
  - [A/Assorted HR Files.zip](http://www.classiccmp.org/cpmarchives/trs80/Software/Model%204/A/Assorted%20HR%20Files%20(19xx)(Author%20Unknown)%5bHR%5d.zip) (some images are adult-oriented)
  - [G](http://www.classiccmp.org/cpmarchives/trs80/Software/Model%204/G/)/Geography*.zip
  - [H/High Resolution Graphics Files.zip](http://www.classiccmp.org/cpmarchives/trs80/Software/Model%204/H/High%20Resolution%20Graphics%20Files%20(19xx)(Author%20Unknown)%5bHR%5d.zip) (some images are adult-oriented)
- [dexvert samples: trs80HR](https://sembiance.com/fileFormatSamples/image/trs80HR/)

## Original software

Not found. archive.org was searched on 28 December 2026 for Grafyx Solution and for graphics programs of the TRS-80. It has only [the manual of another board, High Resolution Graphics by Microware and Micro-Firm](https://archive.org/details/High_Resolution_Graphics_19xx_Microware-Microfirm).

## Related formats

None recorded yet.

## Technical specification

From deark and RECOIL: no header. 240 lines of 80 bytes, with one bit per pixel. Extra bytes at the end are ignored. The pixels are twice as high as they are wide.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HR_(TRS-80)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 324
- [dexvert: `src/format/image/trs80HR.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/trs80HR.js)
- [recoil: `recoil.fu` line 5347](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5347)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 440
