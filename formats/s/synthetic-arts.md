---
id: synthetic-arts
name: "Synthetic Arts"
also_known_as: []
kinds: ["vector"]
extensions: ["srt"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Metal Ages"]
first_released: "<=1990"
date_basis: "sourced limit: work on version 2 began in 1990"
registry_ids:
  just_solve: "Synthetic Arts"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["srt"]
opened_by: "open tool"
status: researched
needs: []
---

# Synthetic Arts

Synthetic Arts is a graphics program for the Atari ST.

## How to recognise it

Files are exactly 32038 bytes long.

From the Atari Forum Wiki page (see Links):

```
Synthetic Arts    *.SRT

Images are always uncompressed ST medium resolution.

32000 bytes    image data
1 word         ?
1 word         ?
1 word         ?
16 words       palette
-----------    
32038 total    total for file

Note: This description is only relavant to Synthetic Arts version 1 as later versions
      abandoned ST medium resolution in favor of ST low resolution and existing image
      formats.
```

They have `JHSy` at 32000.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1 | 1990 or earlier | `.srt` files |
| 2.0 | 1991 | 16 colours in low resolution, with formats that already existed |
| 3.0 | May 1993 | runs on the Falcon and TT |

From the author's page and the Atari Forum Wiki.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- <https://cyber.savina.net/synthy/synthy.htm>
- [Atari Forum Wiki: Synthetic Arts file format](https://temlib.org/AtariForumWiki/index.php/Synthetic_Arts_file_format)
  - [Synthetic_Arts_file_format (google cache)](http://webcache.googleusercontent.com/search?q=cache%3Ahttp%3A%2F%2Fwww.atari-wiki.com%2Findex.php%2FSynthetic_Arts_file_format&oq=cache%3Ahttp%3A%2F%2Fwww.atari-wiki.com%2Findex.php%2FSynthetic_Arts_file_format&aqs=chrome..69i57j69i58.943j0j1&sourceid=chrome&ie=UTF-8)

## Samples

- [dexvert samples: srt](https://sembiance.com/fileFormatSamples/image/srt/)

## Original software

- [Synthetic Arts 3.0](https://cyber.savina.net/synthy/synthy.htm): the author's page. This later version works with other formats.

## Related formats

None known.

## Technical specification

An Atari ST screen in medium resolution, 640x200 pixels in four colours, not packed. The palette comes after the picture, at 32006. From [RECOIL's `recoil.fu`, line 12878](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12878).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://cyber.savina.net/synthy/synthy.htm>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Synthetic_Arts), CC0
- [recoil: `recoil.fu` line 12878](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12878)
- <https://cyber.savina.net/synthy/synthy.htm>
- <https://temlib.org/AtariForumWiki/index.php/Synthetic_Arts_file_format>
