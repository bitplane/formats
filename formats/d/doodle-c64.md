---
id: doodle-c64
name: "Doodle! (C64)"
also_known_as: []
kinds: ["raster"]
extensions: ["dd", "ddl", "jj"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Omni Software"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Doodle! (C64)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doodleC64"]
opened_by: "open tool"
status: researched
needs: []
---

# Doodle! (C64)

Doodle! is a drawing program for the Commodore 64, written by Omni Software and published by City Software. Its pictures are in the machine's high-resolution mode, 320 by 200. It is not related to the Atari [Doodle](../d/doodle-atari.md) format.

## How to recognise it

Uncompressed files begin with `00 1C`, or possibly `00 5C`, and have 9,218 bytes. RECOIL also takes 9,026, 9,217 and 9,346 bytes for the same layout.

Names other tools give it: `Doodle bitmap (compressed)`, `Doodle C64`.

## Versions and variants

| Extension | Difference | Source |
|---|---|---|
| `.dd` | plain | C64-Wiki, RECOIL |
| `.dd` from Run Paint (9,026 bytes) or Hires-Editor (9,217 bytes) | same layout, other lengths | RECOIL |
| `.jj` | packed; C64-Wiki says the program itself neither loads nor saves it | C64-Wiki, RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain `.dd` and packed `.jj`; read only |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor, Tom's Viewer | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64-Wiki: Doodle](https://www.c64-wiki.com/wiki/Doodle)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, other load addresses and the packing. It points to issue 11 of the magazine C= Hacking for more
- [GoDot: Doodle loader](https://www.godot64.de/german/l_doodle.htm): the parts of the file and its names on disk (in German)

## Samples

- <http://recoil.sourceforge.net/examples.zip> → *.dd, *.JJ
- [DOODLEPIC1.ARC](ftp://8bitfiles.net/archives/genie-commodore-file-library/HiResGraphics/DOODLEPIC1.ARC), [DOODLEPIC2.ARC](ftp://8bitfiles.net/archives/genie-commodore-file-library/HiResGraphics/DOODLEPIC2.ARC)
- <http://whatis.rest7.com/how-to-open-dd-file>
- [dexvert samples: doodleC64](https://sembiance.com/fileFormatSamples/image/doodleC64/)

## Original software

- Doodle! 2.0, Commodore 64; writes `.dd`. The [C64-Wiki](https://www.c64-wiki.com/wiki/Doodle) links to several copies

## Related formats

None recorded yet.

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 5C` |
| 2 | `$5C00` | colours, 1,000 bytes, then 24 that aren't used |
| 1,026 | `$6000` | bitmap, 8,000 bytes |

The picture has 320 × 200 pixels with one bit each. The bitmap is stored in squares of 8 × 8 pixels, 8 bytes each. Each square has one byte with two colours: the high half for the set bits, the low half for the clear ones. RECOIL takes plain files of 9,026, 9,217, 9,218 and 9,346 bytes. The C64 format list also knows files that load to `$1C00` to `$3FFF` or to `$5C00` to `$807F`.

In a packed file, `FE` is followed by a value and how many times to repeat it; other bytes stand for themselves. On disk the names of plain files start with `DD`, those of packed files with `JJ`.

## Open questions and notes

- The ArchiveTeam wiki puts the program at about 1985; C64-Wiki gives 1983.

- The C64 format list puts the bitmap at `$7000`. RECOIL's offset and the sizes GoDot gives both mean `$6000`.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Doodle!_(C64)), CC0
- [dexvert: `src/format/image/doodleC64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/doodleC64.js)
- [recoil: `recoil.fu` line 10732](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10732)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 124
- Date: [C64-Wiki: Doodle](https://www.c64-wiki.com/wiki/Doodle)
- [RECOIL: `recoil.fu` line 1057](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1057) (packing)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Doodle loader](https://www.godot64.de/german/l_doodle.htm)
