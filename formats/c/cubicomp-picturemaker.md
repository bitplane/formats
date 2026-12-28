---
id: cubicomp-picturemaker
name: "Cubicomp PictureMaker"
also_known_as: ["PictureMaker", ".r8 .g8 .b8 files"]
kinds: ["raster", "texture"]
extensions: ["r8", "g8", "b8", "a8", "pix"]
mime_types: []
platforms: ["DOS"]
developers: ["Cubicomp"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Cubicomp PictureMaker

Pictures of Cubicomp's PictureMaker, a system for 3D models and animation in broadcasting. It ran on an IBM PC/AT. Cubicomp was founded by Edwin Berlin and also made the CS-5, a system for solid models on the IBM PC (1983). One picture is spread over three files, for red, green and blue, and a fourth one can hold the transparency.

## How to recognise it

Look for files with the same name and the endings `.r8`, `.g8`, `.b8` and perhaps `.a8`. The files that TrID's author looked at start with these bytes:

| File | First bytes (hex) |
|---|---|
| `.r8` | `16 0C FF 02`, then 12 zeros |
| `.g8` | `26 0C FF 02`, then 12 zeros |
| `.b8` | `36 0C FF 02`, then 12 zeros |

## Versions and variants

- True colour: three files with 8 bits per pixel each, and an optional `.a8` for transparency
- There are also single files with a palette of 8 bits. Image Alchemy couldn't read those. A NASA paper of 1989 calls this "map mode" and uses the ending `.pix` for it

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy (closed) | reads and writes the true colour files, from version 1.6 on; later versions also take the transparency |

This comes from the program's own manual. No open reader was found.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), page 116: what the files are for, but not their layout; also [on archive.org](https://archive.org/details/manualzilla-id-5894277), where the text can be searched
- [Efficient utilization of graphics technology for space animation](https://archive.org/details/NASA_NTRS_Archive_19900011347) (NASA, 1989), Appendix A: a list of file names, with the picture, header, scene, colour map and motion files of PictureMaker
- TrID signatures for [red](https://github.com/yangg1g/unpacktools/blob/95a025088a0611e7a8dec60e0bbb2e11054979b8/TrIDNet_1.8/triddefs_xml/bitmap-cubic-r.trid.xml), green and blue, made from 15 files each

## Samples

None recorded yet.

## Original software

- PictureMaker, by Cubicomp, on the market by February 1986. No copy was found. Two demo tapes show what it could do: [1986](https://archive.org/details/cubicomp-1986-demo), [1987](https://archive.org/details/cubicomp-1987-demo)
- [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16) (May 1992), DOS, and [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar) (1997), Linux: read and write the true colour files

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Each file holds one colour with 8 bits per pixel. According to the Image Alchemy manual, PictureMaker itself works only with pictures of 512 × 488 pixels.

The NASA paper says that `.r8` and `.pix` files are binary and packed by run lengths. How that is done isn't known, nor is the layout after the first 16 bytes.

## Open questions and notes

- The manual warns that this isn't the same as IBM's Picture Maker.

## Sources

- Date: the [NASA paper](https://archive.org/details/NASA_NTRS_Archive_19900011347) of August 1989 names `.r8` files. PictureMaker itself was on sale earlier: [PC World, February 1986](https://archive.org/details/pcworld42unse)
- `ADDENDUM.DOC` of [Image Alchemy 1.6](https://archive.org/details/msdos_shareware_fb_ALCH16), 20 May 1992, page 9
- The CS-5: [PC Magazine, 10 July 1984](https://archive.org/details/PC-Mag-1984-07-10), [Digital Design, November 1983](https://archive.org/details/bitsavers_DigitalDesN11198311_90633657)
- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf)
- [red](https://github.com/yangg1g/unpacktools/blob/95a025088a0611e7a8dec60e0bbb2e11054979b8/TrIDNet_1.8/triddefs_xml/bitmap-cubic-r.trid.xml)
