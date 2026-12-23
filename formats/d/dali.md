---
id: dali
name: "Dali"
also_known_as: []
kinds: ["raster"]
extensions: ["sd0", "sd1", "sd2", "hpk", "lpk", "mpk"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Dali"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dali"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Dali

Dali is a graphics program for the Atari ST.

`SD0` files are 320x200 with 16 colors

`SD1` files are 640x200 with 4 colors

`SD2` files are 640x400 in mono

## How to recognise it

`.sc?` files are exactly 32128 bytes long.

`.?pk` files are compressed.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain .sd0 to .sd2 and packed .lpk, .mpk, .hpk |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- <http://www.atarimania.com/utility-atari-st-dali_22804.html>
- [AtariForumWiki: Dali file format](https://temlib.org/AtariForumWiki/index.php/Dali_file_format)
- [AtariForumWiki: Dali Compressed file format](https://temlib.org/AtariForumWiki/index.php/Dali_Compressed_file_format)

## Samples

- [dexvert samples: dali](https://sembiance.com/fileFormatSamples/image/dali/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dali), CC0
- [dexvert: `src/format/image/dali.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dali.js)
- [recoil: `recoil.fu` line 13174](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13174)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 112
