---
id: palette-master
name: "Palette Master"
also_known_as: []
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Kevin Cowtan"]
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Palette Master"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["paletteMaster"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Palette Master

Palette Master is an obscure paint program for the Atari ST, developed by Kevin Cowtan. It uses palette switching to display more than 16 colors at a time. It has a native .ART image format.

## How to recognise it

There is no signature. Readers look for a file of exactly 36,864 bytes. RECOIL also checks that the bytes at 0x8C80 are `FF FF`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the one size, with its palette changes; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Palette Master](http://cd.textfiles.com/atarilibrary/atari_cd12/CLASSICW/ST/GRAPHICS/PALETMST/)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

None found yet.

## Samples

- [Palette Master](http://cd.textfiles.com/atarilibrary/atari_cd12/CLASSICW/ST/GRAPHICS/PALETMST/) → *.ART
- [dexvert samples: paletteMaster](https://sembiance.com/fileFormatSamples/image/paletteMaster/)

## Original software

- Palette Master, Atari ST, with its manual (MANUAL.DOC): [directory on cd.textfiles.com](http://cd.textfiles.com/atarilibrary/atari_cd12/CLASSICW/ST/GRAPHICS/PALETMST/)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Description

The files are exactly 36864 bytes in length and consists of two areas. First is the picture area, which is 32768 bytes long. Second is the palette area, which is 4096 bytes long. All numbers are in big-endian format.

The picture is stored in television order with no gaps between scanlines, and is always 320x200. Each 16x1 area of pixels is stored as four 16-bit words, where the high-bit of each 16-bit word corresponds to the left pixel; each 16-bit word is one plane, where the low plane comes first. (Note: There are 768 unused bytes at the end of the picture.)

The palette area stores the palettes. The first one stores sixteen colours in the format described for [Atari ST color palette](https://fileformats.archiveteam.org/wiki/Atari_ST_color_palette). The others are the same except that colour index 0 is not stored (it is the same for the entire picture); instead, the first 16-bit number is the (zero-based) scanline number to start using this palette (it is then used until it is changed again). They are stored in monotonic increasing order by scanline number; at the end, scanline number -1 (or 65535) means there are no more palettes.

## Open questions and notes

- The program and its manual were not opened, so the date is still an estimate.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Palette_Master), CC0
- [recoil: `recoil.fu` line 13028](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13028)
