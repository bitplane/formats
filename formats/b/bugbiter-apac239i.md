---
id: bugbiter-apac239i
name: "Bugbiter APAC239i"
also_known_as: ["BGP"]
kinds: ["raster"]
extensions: ["bgp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2008"
date_basis: "estimate, with a sourced limit of <=2014"
registry_ids:
  just_solve: "Bugbiter APAC239i"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bgp"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Bugbiter APAC239i

Bugbiter APAC239i is a graphics format for the Atari line of home computers.

## How to recognise it

The file starts with the text `BUGBITER_APAC239I_PICTURE_V1.0`. The extension is `.bgp`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | The only version known | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header BUGBITER_APAC239I_PICTURE_V1.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBgp`

### More links

- <https://atariage.com/forums/topic/216997-apac-256-color-mode-80x240-interlaced-has-this-been-done/> (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: bgp](https://sembiance.com/fileFormatSamples/image/bgp/)

## Original software

Not found. The titles on archive.org gave nothing for the name.

## Related formats

None found yet.

## Technical specification

From RECOIL's source. The picture has 80 × 239 wide pixels with up to 256 colours, made by showing two screens in turn. After the text come the bytes `FF 50 EF`, the last two being the size. The length of a comment is at offset 37 (2 bytes), and the comment starts at 39. Two screens of 9,560 bytes follow, each with its length (`58 25`) in front. The first holds the brightness for all rows and the second the colour, 40 bytes per row and 4 bits per pixel. They take turns from line to line only when the computer shows them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 3.0.0, 2014-02-26)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Bugbiter_APAC239i), CC0
- [recoil: `recoil.fu` line 17744](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17744)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
