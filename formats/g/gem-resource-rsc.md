---
id: gem-resource-rsc
name: "GEM resource file (RSC)"
also_known_as: ["Atari ST resource", "Digital Research GEM resource"]
kinds: ["document, catalogue or container", "icon or cursor"]
extensions: ["rsc"]
mime_types: []
platforms: ["Atari ST", "Atari TT", "Atari Falcon", "DOS"]
developers: ["Digital Research"]
first_released: "<=1985"
date_basis: "sourced limit: the year of the first GEM"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GEM resource file (RSC)

The menus, dialogues, icons and small pictures of a program for GEM, the graphical desktop of the Atari ST that also ran on the PC. The file is a picture of the memory that the system's own library uses, with offsets in place of pointers.

## How to recognise it

There is no signature. The first number is the version: 0 or 1, or 4 if there are colour icons. The size of the file is at 34 unless it is a file with colour icons. deark finds out the byte order by trying whether the size and the offsets make sense.

## Versions and variants

- **Atari:** high byte first
- **PC:** low byte first. In colour icons of PC-GEM the two pointers of an icon lead to descriptions of bitmaps and not to the pixels, says the document
- **With colour icons:** version bit 4 set, and an extra list at the end
- **Large files** over 64 KB, made by the editors Interface and Resource Master: version 3, with offsets and counts of 4 bytes

## What opens it

| Program | What it does |
|---|---|
| [deark](https://entropymine.com/deark/) | saves the icons and pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The documentation for TOS, structures of the AES](https://freemint.github.io/tos.hyp/en/aes_structures.html): RSHDR, RSXHDR, OBJECT, ICONBLK, CICONBLK and BITBLK
- [deark, `rsc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/rsc.c): the reader

## Samples

- [Gemini 1.2.2](https://archive.org/details/gemini-v.1.2.2-atari-st-desktop): a desktop for the Atari ST by Gereon Steffens and Stefan Eissing; the ZIP file has for example `gemini-main/GEMINIIC.RSC` (39,408 bytes), `gemini-main/NEWICONS.RSC` (39,280 bytes), `gemini-main/VENUS/HELLO.RSC` (1,290 bytes) and `gemini-main/VENUS/VENUS.RSC` (23,788 bytes)

## Original software

- [GEM 2.2](https://archive.org/details/digital-research-gem-release-2.2-2.2-1987-05-english-5.25-360-kb): May 1987, Digital Research, for DOS, five disk images
- [GEM/3](https://archive.org/details/digital-research-gem3): 1989, Digital Research, for DOS, two disk images
- [GEM collection](https://archive.org/details/GEMCOLLECTION): 1988, Swedish, with Desktop, Paint and Write
- [WERCS 1.09](https://archive.org/details/wimp-environment-resource-construction-set-wercs): 16 January 1989, HiSoft, for the Atari ST: an editor for resource files by another company

The first three use such files. Digital Research's own editor, the Resource Construction Set, was not found by its name among the titles of archive.org.

## Related formats

- [GEM Raster](../g/gem-raster.md): pictures of the same system

## Technical specification

The header has 36 bytes. Each number has 2 bytes, and offsets count from the start of the file:

| Offset | Meaning |
|---|---|
| 0 | version |
| 2 | offset of the objects |
| 4 | offset of the text fields |
| 6 | offset of the icons |
| 8 | offset of the pictures |
| 10 | offset of the list of free texts |
| 12 | offset of the texts |
| 14 | offset of the pixels |
| 16 | offset of the list of free pictures |
| 18 | offset of the list of object trees |
| 20 | number of objects |
| 22 | number of trees |
| 24 | number of text fields |
| 26 | number of icons |
| 28 | number of pictures |
| 30 | number of free texts |
| 32 | number of free pictures |
| 34 | size of the file, or with colour icons the offset of the extra list |

**Icon**, 34 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the mask |
| 4 | 4 | offset of the pixels |
| 8 | 4 | offset of the text |
| 12 | 2 | letter in the lowest 8 bits; colour of the icon in the highest 4, of its background in the next 4 |
| 14 | 4 | place of the letter, x and y |
| 18 | 4 | place of the icon |
| 22 | 4 | width and height |
| 26 | 4 | place of the text |
| 30 | 4 | width and height of the text |

**Picture**, 14 bytes: offset of the pixels (4), width in bytes, always even (2), height (2), place x and y (4), colour (2).

**Pixels:** one bit each, 1 is black. A row is filled up to whole words of 2 bytes. The highest bit of a word is the left pixel, so on the PC the two bytes of a word are swapped. In the mask a 1 is a pixel that is drawn.

**Object**, 24 bytes: next one, first child, last child (2 each, −1 for none), kind (2; the low byte counts: 23 picture, 31 icon, 33 colour icon), flags, state (2 each), offset of its icon, picture or text (4), place and size (8).

**Colour icons.** At the offset given at 34 stand the size of the file (4 bytes) and the offset of the colour icons (4). There is a list of zeros (4 bytes each) that ends with −1; the number of zeros is the number of icons. The icons follow without gaps:

1. an icon record as above (34 bytes) and the number of colour versions (4)
2. pixels and mask with one bit, each width in whole words × height
3. the text (12 bytes)
4. for each colour version: number of planes (2), two pointers that mean nothing in the file (4 each), a number that isn't 0 if there is a second picture for the chosen state (4), a pointer (4), a number that isn't 0 if another version follows (4). Then the pixels and a mask with one bit, and the same again for the chosen state

The pixels of a colour version are stored plane by plane: the whole first plane, then the second. The colours are those of the system and not in the file.

## Open questions and notes

- deark warns that its colours for icons with 16 and 256 colours may not be right, and that its colour icons probably don't work for the PC form.
- deark takes the number of colour versions from the count in front, and only prints the last number of a version.

## Sources

- Date: <https://en.wikipedia.org/wiki/Graphics_Environment_Manager>
- [The documentation for TOS, structures of the AES](https://freemint.github.io/tos.hyp/en/aes_structures.html)
- [deark, `rsc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/rsc.c)
- [GEM Resource Construction Set, manual](https://archive.org/details/GEM_Resource_Construction_Set_undated), without a date
- [GEM Programmer's Toolkit 2.0, volume 3](https://archive.org/details/bitsavers_digitalResToolkit50742024201GEMVersion2.0Vol3GEMRe_4999924), Digital Research, June 1986
- [Atari ST/E/TT toolkit: GEM Resource Construction Set](https://archive.org/details/rearc_atari-st-e-tt-toolkit-b-2-20-gem-resource-construction-set-19xx)
