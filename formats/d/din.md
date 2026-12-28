---
id: din
name: "DIN"
also_known_as: []
kinds: ["raster"]
extensions: ["din"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "DIN"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["din"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# DIN

DIN is a picture format for Atari 8-bit computers. It shows two frames in turn, one in a fine two-colour text mode and one in a four-colour text mode, both made from redefined characters. Together they give up to 10 colours at 320 by 192.

## How to recognise it

Extension `.din`. Files are exactly 17,351 bytes long and the first byte is `03`.

## Versions and variants

No versions are known. RECOIL reads it with the same code as the Interlace Character Editor formats.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both frames, blended; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL's reader](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179): `DecodeAtari8Ice`, mode 3

## Samples

- [dexvert samples: din](https://sembiance.com/fileFormatSamples/image/din/)

## Original software

The program that wrote these files is not known. The list of graphics programs at [Atari Online](<https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Envision>), in Polish, has no entry with this name.

## Related formats

- [Interlace Character Editor](../a/atari-8-bit-interlace-character-editor.md): fonts for this mode and others
- [Super IRG](../s/super-irg.md) and [ICE (Atari)](../i/ice-atari.md): pictures built in the same way

## Technical specification

From RECOIL's source. There is no packing.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | the number 3 |
| 1 | 6 | colours |
| 7 | 16,384 | character shapes |
| 16,391 | 960 | screen of 40×24 characters, one byte each, row by row, used by both frames |

The six colours are, by their places in the computer's memory: 710 for the fine frame, which is also the background (712) of the other one; 709 for the fine frame; and 708, 709, 710 and 711 for the four-colour frame.

The shapes are in eight blocks of 2,048 bytes, one for every three rows of the screen. The first 1,024 bytes of a block are 128 characters for the fine frame, one bit per pixel. The other 1,024 are those for the four-colour frame, two bits per pixel. The highest bit of a screen byte doesn't choose a character: in the four-colour frame it exchanges colour 710 for 711.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DIN>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DIN), CC0
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
- [RECOIL: `recoil.fu` line 19240](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19240) (`DecodeAtari8Ice`, mode 3)
