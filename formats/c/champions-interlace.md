---
id: champions-interlace
name: "Champions' Interlace"
also_known_as: ["CIN", "CCI"]
kinds: ["raster"]
extensions: ["cci", "cin"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Champions' Interlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["championsInterlace"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Champions' Interlace

A picture from Champions' Interlace, a drawing program for the 8-bit Atari computers. Two images are shown in turn to get more colours. `.cci` files are packed `.cin` files.

## How to recognise it

A `.cci` file starts with the text `CIN 1.2 `. A `.cin` file has no signature and has 15,360, 16,004 or 16,384 bytes.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.cin`, 15,360 bytes | not found | No colours of its own; 192 lines | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.cin`, 16,004 bytes | not found | Four colours for the whole picture; 200 lines | as above |
| `.cin`, 16,384 bytes | not found | Four colours for each line; 192 lines | as above |
| `.cci` | not found | The last kind, packed | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain .cin in three sizes and packed .cci |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCin` and `DecodeCci`
### More links
- [Champion's Interlace v1.2](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Champions%27%20Interlace), in Polish

## Samples

- [dexvert samples: championsInterlace](https://sembiance.com/fileFormatSamples/image/championsInterlace/)
- [Pictures at Atari Online](<https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Grafika%20CIN>), in Polish: `Fujibaby.cin` and 27 disks called "CIN Pictures"

## Original software

- [Champions' Interlace 1.2](<https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Champions%27%20Interlace>) at Atari Online, in Polish: two disks and a program file. None of them was opened for this page.

## Related formats

None found yet.

## Technical specification

From RECOIL's source. The first half has 40 bytes for each line, 160 pixels with 2 bits each. The second half has 80 pixels per line with 4 bits, in turn colours and brightness. The computer changes between the halves on every line, and in the next image swaps them. The packed kind goes through the data column by column.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Champions%27_Interlace), CC0
- [recoil: `recoil.fu` line 17893](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17893)
