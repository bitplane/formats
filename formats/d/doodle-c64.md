---
id: doodle-c64
name: "Doodle! (C64)"
also_known_as: []
kinds: ["raster"]
extensions: ["dd", "jj"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Doodle! (C64)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doodleC64"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Doodle! (C64)

Doodle! is a raster image format associated with the Doodle! drawing program for Commodore 64 computers. It is not related to the Atari [Doodle](../d/doodle-atari.md) format.

There is an uncompressed and a compressed version of the format. On platforms that use filename extensions, uncompressed files use extension .dd, and compressed files use extension .jj.

## How to recognise it

Uncompressed files begin with `00 1C`, or possibly `00 5C`. Some sources say they are 9218 bytes in size, while others imply that sizes of 9026 and 9346 are also possible.

Names other tools give it: `Doodle bitmap (compressed)`, `Doodle C64`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: plain .dd and packed .jj |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Doodle](http://www.c64-wiki.com/index.php/Doodle), from the C64-Wiki

## Samples

- <http://recoil.sourceforge.net/examples.zip> → *.dd, *.JJ
- [DOODLEPIC1.ARC](ftp://8bitfiles.net/archives/genie-commodore-file-library/HiResGraphics/DOODLEPIC1.ARC), [DOODLEPIC2.ARC](ftp://8bitfiles.net/archives/genie-commodore-file-library/HiResGraphics/DOODLEPIC2.ARC)
- <http://whatis.rest7.com/how-to-open-dd-file>
- [dexvert samples: doodleC64](https://sembiance.com/fileFormatSamples/image/doodleC64/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Doodle!_(C64)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Doodle!_(C64)), CC0
- [dexvert: `src/format/image/doodleC64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/doodleC64.js)
- [recoil: `recoil.fu` line 10732](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10732)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 124
