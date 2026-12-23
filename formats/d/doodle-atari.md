---
id: doodle-atari
name: "Doodle (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["doo"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Doodle (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doodleAtari"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Doodle (Atari)

Doodle is a raster image format used on Atari ST computers. It is apparently the native format of a paint program named Dr. Doodle.

## How to recognise it

Names other tools give it: `deark: doodle`, `Doodle Atari :doodle:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: plain 640 by 400 black-and-white screen |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) (Supports only HiRes images)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Doodle)
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

#### High res
- [ELMRSESN.DOO](http://samples.libav.org/image-samples/atarist/doodle/ELMRSESN.DOO)
- [DLS_11.DOO](http://cd.textfiles.com/atarilibrary/atari_cd09/VOLLVERS/LICENSE/PR_PRESS/CLIPS/DLS_11.DOO), [DLS_12.DOO](http://cd.textfiles.com/atarilibrary/atari_cd09/VOLLVERS/LICENSE/PR_PRESS/CLIPS/DLS_12.DOO)
#### Medium res
- [MEDRES.DOO](http://samples.libav.org/image-samples/atarist/doodle/MEDRES.DOO)
- [diskedit.doo](http://cd.textfiles.com/crawlycrypt2/utility/disk/diskedit/diskedit.doo)
#### Low res
- [MAGICMTN.DOO](http://samples.libav.org/image-samples/atarist/doodle/MAGICMTN.DOO)
- [MEDUSABL.DOO](http://samples.libav.org/image-samples/atarist/doodle/MEDUSABL.DOO)
- [joust.doo](http://cd.textfiles.com/crawlycrypt2/games/joust/joust.doo)
- [dexvert samples: doodleAtari](https://sembiance.com/fileFormatSamples/image/doodleAtari/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Files are exactly 32000 bytes in size, and are essentially just a dump of video memory.

Doodle is supposed to be a high resolution (640×400) bi-level format, but in practice some .doo files contain a medium resolution (640×200) or low resolution (320×200) image instead. It is not possible to determine the resolution just by looking at the file, and presumably only high resolution format is portable.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Doodle_(Atari)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 219
- [dexvert: `src/format/image/doodleAtari.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/doodleAtari.js)
- [recoil: `recoil.fu` line 12455](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12455)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 123
