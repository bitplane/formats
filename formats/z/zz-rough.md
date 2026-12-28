---
id: zz-rough
name: "ZZ ROUGH"
also_known_as: []
kinds: ["raster"]
extensions: ["rgh"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["F. Marchal"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "ZZ ROUGH"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rgh"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# ZZ ROUGH

Packed pictures from ZZ_ROUGH, a program for the Atari ST. The signature in the files names F. Marchal.

## How to recognise it

`.rgh` files begin with ASCII "`(c)F.MARCHAL`".

Names other tools give it: `ZZ ROUGH bitmap`, `ZZ Rough :zzrough:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: ZZ ROUGH file format](https://temlib.org/AtariForumWiki/index.php/ZZ_ROUGH_file_format)
- [ZZ_ROUGH v1.0](https://demozoo.org/productions/132440/) on Demozoo (not checked)

## Samples

- [dexvert samples: rgh](https://sembiance.com/fileFormatSamples/image/rgh/)

## Original software

Not found. archive.org was searched. An advertisement in [ST Magazine 14](https://archive.org/details/st-magazine-014) of November 1987 offers the program for 495 francs.

## Related formats

- [Dali](../d/dali.md): packed in the same way

## Technical specification

The picture has 320x200 pixels in 16 colours. After the signature comes a number in text, the size of the first list below, and then the palette of 32 bytes. Two lists follow: counts of one byte, and groups of four bytes. Each group is drawn as often as its count says, going down the screen in columns of four bytes. From [RECOIL's `recoil.fu`, line 13182](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13182).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ZZ_ROUGH>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZZ_ROUGH), CC0
- [recoil: `recoil.fu` line 13182](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13182)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 502
- <https://temlib.org/AtariForumWiki/index.php/ZZ_ROUGH_file_format>
