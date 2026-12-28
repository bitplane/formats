---
id: slideshow-for-vbxe
name: "SlideShow for VBXE"
also_known_as: []
kinds: ["raster"]
extensions: ["dap"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~2009"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "SlideShow for VBXE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dap"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# SlideShow for VBXE

A picture format for the VBXE, a graphics board for Atari 8-bit computers. The wiki names a program called SlideShow for VBXE.

## How to recognise it

No signature. The file is always 77,568 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [Atariki: VBXE](https://atariki.krap.pl/index.php/VBXE) (Polish), about the board
- [VBXE FX core manual](https://www.mathyvannisselroy.nl/VBXE/VBXE%20fx_en.pdf): the board's screen modes, among them 320 pixels of one byte each, and its four palettes of 256 colours. It doesn't describe `.dap` files

## Samples

- [dexvert samples: dap](https://sembiance.com/fileFormatSamples/image/dap/)

## Original software

Not found. archive.org was searched, titles and full text, and the list of a [collection of Atari 8-bit files](https://archive.org/details/atari-8bit-non-tosec-coll) has no file with this name. A demo by The Magic Crystal has nearly the same name, [VBXE Slideshow Part III](https://archive.org/details/pouet_105311). Whether it has anything to do with the format is not known.

## Related formats

None known.

## Technical specification

320x240 pixels, one byte each, top line first. The palette of 256 colours follows: all red values, then all green, then all blue. From [RECOIL's `recoil.fu`, line 20594](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20594).

## Open questions and notes

- The wiki calls it a program for the Atari ST. The VBXE is a board for the 8-bit Atari computers.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SlideShow_for_VBXE), CC0
- [recoil: `recoil.fu` line 20594](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20594)
- <https://atariki.krap.pl/index.php/VBXE>
- [VBXE FX core manual](https://www.mathyvannisselroy.nl/VBXE/VBXE%20fx_en.pdf)
