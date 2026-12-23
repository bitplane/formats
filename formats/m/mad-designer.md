---
id: mad-designer
name: "Mad Designer"
also_known_as: []
kinds: ["vector"]
extensions: ["mbg"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Mad Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mbg"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Mad Designer

One-colour pictures from Mad Designer, a drawing program for 8-bit Atari computers.

## How to recognise it

Files are exactly 16,384 bytes long and have no signature. The extension is `.mbg`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

- [Mad Designer](http://gury.atari8.info/software/1330.php) in the Atari 8-bit Forever software list

## Samples

- [dexvert samples: mbg](https://sembiance.com/fileFormatSamples/image/mbg/)

## Original software

- [Mad Designer on Atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=MAD%20Designer#MAD%20Designer)

## Related formats

None recorded yet.

## Technical specification

A plain bitmap of 512×256 pixels, one bit each, with no header. RECOIL shows a 1 as white and a 0 as black.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mad_Designer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mad_Designer), CC0
- [recoil: `recoil.fu` line 16550](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16550)
- <https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=MAD%20Designer>
