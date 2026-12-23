---
id: ludek-maker
name: "Ludek Maker"
also_known_as: []
kinds: ["vector"]
extensions: ["ldm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Ludek Maker"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ldm"]
opened_by: "open tool"
status: researched
needs: ["versions", "specification"]
---

# Ludek Maker

Shapes for small animated figures, made with Ludek Maker, a drawing program for 8-bit Atari computers by Zbigniew Chyla.

## How to recognise it

Begins with `CC F5 E4 E5 EB A0 CD E1 EB E5 F2 A0 E4 E1 F4 E1 A0 E6 E9 EC E5`. That is the text `Ludek Maker data file` with 128 added to every byte.

Names other tools give it: `Ludek Maker bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Ludek Maker 2.0 | September 1994 | No earlier version was found | [Atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ludek%20Maker#Ludek%20Maker) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the shapes and shows them eight to a row |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: ldm](https://sembiance.com/fileFormatSamples/image/ldm/)

## Original software

- [Ludek Maker 2.0 on Atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ludek%20Maker#Ludek%20Maker): disk images, a program file and text notes, in Polish

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Meaning |
|---|---|
| 0 | the 21-byte text |
| 21, 22 | two colours |
| 23, 24 | number of the first shape, and of the one after the last |
| 281 | shapes, 120 bytes each |

A shape is 16 pixels wide and 30 high. It is built from four Atari players (hardware sprites) of 30 bytes: two for the left half, one in each colour, then two for the right half.

## Open questions and notes

- What bytes 25 to 280 hold is not known.
- TrID names WaXSoft as the maker, while Atarionline.pl names Zbigniew Chyla.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Ludek_Maker>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ludek_Maker), CC0
- [recoil: `recoil.fu` line 17250](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17250)
- [Atarionline.pl: Ludek Maker](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ludek%20Maker#Ludek%20Maker)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
