---
id: coke-atari-falcon
name: "COKE (Atari Falcon)"
also_known_as: ["COKE", "TG1"]
kinds: ["raster"]
extensions: ["tg1"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1993"
date_basis: "estimate, with a sourced limit of >=1992"
registry_ids:
  just_solve: "COKE (Atari Falcon)"
  pronom: ["fmt/1587"]
  wikidata: []
  loc: []
  dexvert: ["tg1"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# COKE (Atari Falcon)

A simple picture format for the Atari Falcon, with 16 bits for each pixel.

## How to recognise it

The files start with the text `COKE format.`

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.00 | not found | The header is 18 bytes long | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/COKE_file_format) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header COKE format., 16-bit true colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [COKE file format](https://temlib.org/AtariForumWiki/index.php/COKE_file_format), from the Atari Forum Wiki
- [Atari Forum Wiki: COKE file format](https://temlib.org/AtariForumWiki/index.php/COKE_file_format)
- [PRONOM: fmt/1587](https://pronom.nationalarchives.gov.uk/fmt/1587)

## Samples

- <http://cd.textfiles.com/atarilibrary/atari_cd07/DEMOS/XPERIENC/> → *.TG1
- [dexvert samples: tg1](https://sembiance.com/fileFormatSamples/image/tg1/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki. After the 12 letters come the width, the height and the place where the pixels start, 2 bytes each. The pixels have 2 bytes each: 5 bits of red, 6 of green and 5 of blue. All numbers are big-endian, and there is no packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Atari Falcon](https://en.wikipedia.org/wiki/Atari_Falcon) (the computer came out in 1992)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/COKE_(Atari_Falcon)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 162
- [dexvert: `src/format/image/tg1.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tg1.js)
- [recoil: `recoil.fu` line 14822](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14822)
