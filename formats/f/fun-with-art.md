---
id: fun-with-art
name: "Fun with Art"
also_known_as: []
kinds: ["animation"]
extensions: ["fwa"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Fun with Art"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fwa"]
opened_by: "open tool"
status: researched
needs: []
---

# Fun with Art

Fun with Art is a paint program from 1983 for the Atari 8-bit computers. A picture is 160 by 192 pixels, and the colours can change from line to line.

## How to recognise it

Extension `.fwa`. Files begin with `FE FE`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fun With Art](http://gury.atari8.info/software/208.php): a page about the program

## Samples

- [dexvert samples: fwa](https://sembiance.com/fileFormatSamples/image/fwa/)

## Original software

- [Fun With Art](https://archive.org/details/a8b_Fun_With_Art_19xx_), Atari 8-bit, disk image

It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a few colours, then the list of screen lines from offset 6, and the pixels with 2 bits each from offset 262. From offset 7,960 there is a small piece of machine code that changes the colours on some lines. A reader has to follow this code.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fun_with_Art>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fun_with_Art), CC0
- [recoil: `recoil.fu` line 18340](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18340)
