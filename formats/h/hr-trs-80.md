---
id: hr-trs-80
name: "HR (TRS-80)"
also_known_as: []
kinds: ["raster"]
extensions: ["hr"]
mime_types: []
platforms: ["TRS-80/Tandy"]
developers: []
first_released: "?1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HR (TRS-80)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["trs80HR"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# HR (TRS-80)

HR (High-Resolution graphics) is an image format that was used on TRS-80 computers. It is a bi-level 640×240 [raw bitmap](../r/raw-bitmap.md) format. It is probably associated with the Grafyx expansion board and/or similar products, without which it was impossible to satisfactorily display such images.

HR files are usually exactly 19200 bytes in size, though we've observed some that are slightly larger.

## How to recognise it

Names other tools give it: `deark: hr`, `TRS-80 :hr:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain 640 by 240 black-and-white screen |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [deark](https://entropymine.com/deark/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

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

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HR_(TRS-80)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 324
- [dexvert: `src/format/image/trs80HR.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/trs80HR.js)
- [recoil: `recoil.fu` line 5347](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5347)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 440
