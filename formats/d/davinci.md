---
id: davinci
name: "DaVinci"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["NEC PC-88"]
developers: ["Popcom Soft"]
first_released: "?1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DaVinci"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["daVinci"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DaVinci

DaVinci is a full-screen picture format for the NEC PC-88 computer: 640 by 200 pixels in 8 colours, packed. A program called Da Vinci by Popcom Soft exists for this computer, and by its name it is the one that made them.

## How to recognise it

Extension `.img`, shared with many other formats. No signature. RECOIL requires the file length to be a multiple of 256 bytes and the packed data to end within the last 256.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only, since version 5.1.0 (2020) |
| abydosconvert | decodes the picture; dexvert's notes say it also accepts unrelated `.img` files and turns them into rubbish |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: daVinci](https://sembiance.com/fileFormatSamples/image/daVinci/)

## Original software

- Da Vinci by Popcom Soft for the PC-88, in the [Neo Kobe set for the PC-8801](https://archive.org/details/Neo_Kobe_NEC_PC-8801_2016-02-25) at the Internet Archive, each as a 7z archive with floppy disks: [version 2.00](https://archive.org/download/Neo_Kobe_NEC_PC-8801_2016-02-25/Neo%20Kobe%20-%20NEC%20PC-8801%20%282016-02-25%29.zip/NEC%20PC-8801%2F%5BUtility%5D%20Da%20Vinci%20%28Popcom%20Soft%29%2F%5BUtility%5D%20Da%20Vinci%20%28v2.00%29%20%5BFD%5D.7z) (154,541 bytes) and [version 3.00](https://archive.org/download/Neo_Kobe_NEC_PC-8801_2016-02-25/Neo%20Kobe%20-%20NEC%20PC-8801%20%282016-02-25%29.zip/NEC%20PC-8801%2F%5BUtility%5D%20Da%20Vinci%20%28Popcom%20Soft%29%2F%5BUtility%5D%20Da%20Vinci%20%28v3.00%29%20%5BFD%5D.7z) (452,392 bytes)
- [Da Vinci for the MSX2](https://archive.org/download/MSX_MSX2_TOSEC_2012_04_23/MSX_MSX2_TOSEC_2012_04_23.zip/MSX%20MSX2%20%5BTOSEC%5D%2FMSX%20MSX2%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FDa%20Vinci%20%281989%29%28Popcom%20Soft%29%28JP%29.zip) (135,319 bytes) by the same company, in the [TOSEC set for that computer](https://archive.org/details/MSX_MSX2_TOSEC_2012_04_23). It isn't known whether it writes the same files

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 200 rows of 80 groups, each group being 8 pixels held as three bytes, one per colour plane: blue, red, green. The highest bit is the left pixel. The groups are run-length packed, row by row, across the whole picture:

- a count byte below 128 means that many groups follow as they are, with nothing added
- a count byte of 128 or more means the next group is repeated (count minus 128) times

The rest of the last 256 bytes is ignored. Pixels are twice as tall as they are wide.

## Open questions and notes

- That the format belongs to the program by Popcom Soft rests on the name and the computer alone
- The MSX2 version is dated 1988 by [Generation MSX](https://forums.generation-msx.nl/software/popcom-soft/da-vinci/1832), and 1989 in the file name of the TOSEC set. No date was found for the PC-88

## Sources

- Date: no source
- [Neo Kobe set for the PC-8801](https://archive.org/details/Neo_Kobe_NEC_PC-8801_2016-02-25): list of its files; maker and versions
- [TOSEC set for the MSX2](https://archive.org/details/MSX_MSX2_TOSEC_2012_04_23): list of its files
- [Generation MSX: Da Vinci](https://forums.generation-msx.nl/software/popcom-soft/da-vinci/1832)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DaVinci), CC0
- [recoil: `recoil.fu` line 9341](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9341)
- [RECOIL: `recoil.fu` line 1201](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1201) (`DaVinciStream`) and [RECOIL: `recoil.fu` line 1180](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1180) (`PgcStream`)
- [RECOIL release news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)
- [dexvert: `src/format/image/daVinci.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/daVinci.js)
