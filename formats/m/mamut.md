---
id: mamut
name: "Mamut"
also_known_as: []
kinds: ["raster"]
extensions: ["rys"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Mamut"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rys"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Mamut

A picture format for 8-bit Atari computers. Almost nothing is known about the program that made it.

## How to recognise it

Files are exactly 3,840 bytes long and have no signature. The extension is `.rys`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture, with the computer's standard colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: rys](https://sembiance.com/fileFormatSamples/image/rys/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The file holds only pixels: 160×96, two bits each, 40 bytes to a row. The colours are not in the file.

## Open questions and notes

- Tools can take these files for Truevision TGA, which they are not.
- The program is not in the graphics section of Atarionline.pl.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mamut), CC0
- [recoil: `recoil.fu` line 16675](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16675)
- <https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Mamut>
