---
id: dali
name: "Dali"
also_known_as: []
kinds: ["raster"]
extensions: ["sd0", "sd1", "sd2", "hpk", "lpk", "mpk"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: ["Thierry Decorniquet"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Dali"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dali"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Dali

Dali is a paint program for the Atari ST by Thierry Decorniquet, sold in France by Aux Logiciels Merveilleux. It saves whole-screen pictures, plain or packed, with the screen mode given only by the file extension.

## How to recognise it

Plain files (`.sd0`, `.sd1`, `.sd2`) are exactly 32,128 bytes long, and the first four bytes seem always to be 0. Packed files (`.lpk`, `.mpk`, `.hpk`) have a 32-byte palette and then two decimal numbers written as text, each ended by CR LF.

## Versions and variants

| Extension | Picture | Packed | Source |
|---|---|---|---|
| `.sd0` | 320 by 200, 16 colours | no | AtariForumWiki |
| `.sd1` | 640 by 200, 4 colours | no | AtariForumWiki |
| `.sd2` | 640 by 400, 2 colours | no | AtariForumWiki |
| `.lpk` | 320 by 200, 16 colours | yes | AtariForumWiki |
| `.mpk` | 640 by 200, 4 colours | yes | AtariForumWiki |
| `.hpk` | 640 by 400, 2 colours | yes | AtariForumWiki |

Atarimania lists program versions 3.1 (1989) and 4 (1990). Which one brought in packing was not found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, all three modes; read only |
| wuimg | decodes the picture: plain files only, by its own format list |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- <http://www.atarimania.com/utility-atari-st-dali_22804.html>
- [AtariForumWiki: Dali file format](https://temlib.org/AtariForumWiki/index.php/Dali_file_format)
- [AtariForumWiki: Dali Compressed file format](https://temlib.org/AtariForumWiki/index.php/Dali_Compressed_file_format)

## Samples

- [dexvert samples: dali](https://sembiance.com/fileFormatSamples/image/dali/)

## Original software

- Dali 3.1 (1989) and 4 (1990), Aux Logiciels Merveilleux, commercial: [Atarimania's page on version 4](https://www.atarimania.com/games/atari-st-utilities-dali-22804), with a disk image

## Related formats

None recorded yet.

## Technical specification

Not written yet.

In short: big-endian, with no header beyond the palette. Plain files hold the raw ST screen from offset 128. Packed files hold a table of repeat counts (bytes) and a table of 4-byte values; each value is repeated down the screen in strips 4 bytes wide, left to right.

What the ArchiveTeam wiki says:

### Format details

#### Dali file format

Copied from [Atari Forum Wiki](https://fileformats.archiveteam.org/wiki/Atari_Forum_Wiki).

```
Dali           *.SD0 (ST low resolution)
               *.SD1 (ST medium resolution)
               *.SD2 (ST high resolution)
        
Files do not seem to have any resolution or bit plane info stored in them. The file
extension seems to be the only way to determine the contents.
        
1 long         file id? [always 0]
16 words       palette
92 bytes       reserved? [usually 0]
32000 bytes    raw image data
-----------
32128 bytes    total for file
```

#### Dali Compressed file format

Copied from [Atari Forum Wiki](https://fileformats.archiveteam.org/wiki/Atari_Forum_Wiki).

```
Dali compressed    *.LPK (ST low resolution)
                   *.MPK (ST medium resolution)
                   *.HPK (ST high resolution)
        
Files do not seem to have any resolution or bit plane info stored in them. The file
extension seems to be the only way to determine the contents.
        
16 words    palette
?           size of byte array in bytes, stored as plain ASCII text + cr/lf
?           size of long array in bytes, stored as plain ASCII text + cr/lf
?           array of bytes
?           array of longs

?           image data:
Assuming the tables have been loaded into arrays:
uint8 *btab=malloc(size of byte array);
uint32 *ltab=malloc(size of long array);

uint8 *bmap=malloc(32000); /* st bitmap */

/* PureC example by Lonny Pursell - placed into the Public Domain 1/19/2017 */
uint8 flag;
uint16 i, index, offset;
uint32 data;
flag = index = 0;
for (i=0; i<=156; i=i+4) {
    for (offset=0; offset<=31840; offset=offset+160) {
        if (flag==0) {
            flag = btab[index];
            data = ltab[index];
            index++;
        }
        bmap[offset + i] = (data >> 24) & 0xFF;
        bmap[offset + i + 1] = (data >> 16) & 0xFF;
        bmap[offset + i + 2] = (data >> 8) & 0xFF;
        bmap[offset + i + 3] = data & 0xFF;
        flag--;
    }
}
```

## Open questions and notes

1989 is the year Atarimania gives for version 3.1. The year of the first version was not found.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dali), CC0
- [dexvert: `src/format/image/dali.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dali.js)
- [recoil: `recoil.fu` line 13174](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13174)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 112
- Date: [Atarimania: Dali](https://www.atarimania.com/games/atari-st-utilities-dali-22804) (also author, publisher, versions)
- [AtariForumWiki: Dali file format](https://temlib.org/AtariForumWiki/index.php/Dali_file_format)
- [RECOIL: `recoil.fu` line 331](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L331) (`DaliStream`) and [RECOIL: `recoil.fu` line 13090](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13090) (`DecodeSd`)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
