---
id: mmfw-resource-file
name: "MMFW resource file"
also_known_as: ["MMFW Pictures"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mmp", "pic", "mma", "mms", "snd"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1996"
date_basis: "sourced limit: archiveteam"
registry_ids:
  just_solve: "MMFW_resource_file"
  pronom: []
  wikidata: ["Q105861702"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "second reader", "documentation"]
---

# MMFW resource file

A container for the pictures, sounds and films of multimedia programs from the middle of the 1990s, used by Disney Interactive, PrintPaks, ImageBuilder Software and Pacific Interactive, among others. Each file holds one kind of thing; the file of pictures is usually called `.mmp`. Who made the system behind it isn't known.

## How to recognise it

The file starts with the text `MMFW ` and the kind of content: `Pictures`, `Sounds`, `Movies`, `Films`, `Blobs`, `Script`, `Scripts` or `3 Script`. Zero bytes fill the 16 bytes up. `MM` or `II` follows at offset 16.

## Versions and variants

- **By kind:** pictures (`.mmp`, `.pic`), sounds (`.mma`, `.mms`, `.snd`), movies and others.
- **By version:** the number at offset 18 is 0 to 3 in the known files. The position and the order of the tables depend on it.
- **By picture:** at least eight ways to store a picture occur, packed and unpacked. No field is known that tells them apart.

## What opens it

| Program | What it does |
|---|---|
| [Deark](https://entropymine.com/deark/) (`mmfw`) | takes out pictures, sounds and films; it guesses how each picture is stored, and doesn't know all the ways |
| [mmex](https://github.com/david47k/mmex) | takes the items out as they are, without decoding pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mmfw.c](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mmfw.c), Deark's reader, with the author's guesses marked as such
- [fmtutil-cmpr.c](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/src/fmtutil-cmpr.c), Deark's unpacker for the LZSS variant
- [mmex.c](https://github.com/david47k/mmex/blob/5ea6b93c7aff61b815859a4d9993126ceb1a79e7/mmex.c), which finds the table of offsets and takes the items out
- [archiveteam wiki](http://fileformats.archiveteam.org/wiki/MMFW_resource_file), with a list of programs that use it

## Samples

- dexvert's collection, named on the [archiveteam page](http://fileformats.archiveteam.org/wiki/MMFW_resource_file)
- On the disc of Magic Artist below: `HD.MMP` (42,827,189 bytes), `app.MMP` (25,683,457 bytes), `stmp1.MMP`, `HD.MMA` (16,943,564 bytes) and `Hd.mms`; named by their endings only, the contents were not looked at

## Original software

Programs whose file lists show such files:

- [Disney's Magic Artist, demo](https://archive.org/details/dma_20211102), Windows, 1997: `DMA/Data/HD.mms` (45,304 bytes), `pack.mms` (85,795 bytes)
- [Disney's Magic Artist](https://archive.org/details/Magic_Artist_G0996_Disney_1997), Windows
- [Disney's The Little Mermaid Print Studio](https://archive.org/details/Disneys_Little_Mermaid_Print_Studio_Disney_1997), Windows, 1997: `MPS.MMS` (409,991 bytes)
- [Print Paks Family Fun Kit 1.1](https://archive.org/details/print-pack-family-fun-kitv-1.1-1996), Windows, 1996: `FUNKIT.MMS` (148,175 bytes)
- [Print Paks Family Fun Kit 2.0](https://archive.org/details/print-paks-family-fun-kit), Windows, 1996
- [Print Paks Pop-Up Greetings Kit II](https://archive.org/details/greeting_202311), Windows, 1997
- [Bill Nye the Science Guy: Stop the Rock!](https://archive.org/details/bill-nye-the-science-guy-stop-the-rock-1996_202408), Windows, 1996, by Pacific Interactive: `DATA/THEROCK.MMS` (430,192 bytes)

None of them was opened for this page.

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md): the films in a file of movies

## Technical specification

All of this was worked out from files by the author of Deark, unless noted. The two bytes at offset 16 give the byte order of the numbers: `MM` high byte first, `II` low byte first. Deark's author has seen `II` only in script files.

**Start**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 16 | `MMFW ` and the kind of content, filled up with zeros |
| 16 | 2 | `MM` or `II` |
| 18 | 2 | version, 0 to 3 |

**Where the tables start.** The number of items (2 bytes) is at offset 102 in version 0 and at 30 in version 1. In versions 2 and 3 it is at 26 or at 34. Deark takes 26 if the byte at offset 21 is 0 and 34 otherwise, which its author calls a guess. mmex has a list of known file names instead.

**Tables of a file of pictures.** Each table has one entry per item and they follow each other without gaps. The order differs:

| Version, position of the count | Order of the parts |
|---|---|
| 0, at 102 | count; offsets; sizes; 2-byte flags; names; two tables of 4 bytes, unknown; 2-byte palette numbers; palettes |
| 1, at 30 | count; offsets; 2 bytes; names; 4 bytes, unknown; 2 bytes; two tables of 1-byte flags; sizes; 4 bytes, unknown; 1-byte palette numbers; palettes |
| 2 and 3, at 34 | the same as version 1 |
| 2, at 26 | count; offsets; names; 4 bytes, unknown; 2-byte flags; sizes; 4 bytes, unknown; 2-byte palette numbers; palettes |
| 3, at 26 | count; offsets; names; 4 bytes, unknown; 1-byte flags; sizes; 4 bytes, unknown; 1-byte palette numbers; palettes |

- **Offsets:** 4 bytes each, counted from the start of the file. There is one more than there are items; the last one is the end of the file.
- **Names:** 32 bytes each, ending with a zero byte.
- **Sizes:** height, then width, 2 bytes each.
- **Palettes:** their number (2 bytes), then 1024 bytes for each: 256 entries of an unused byte, red, green, blue.

**How the pictures are stored.** The top row is first. Deark tries these, by the size of the item and by values that have to fit:

1. One byte per pixel, rows filled up to a multiple of 4 bytes, with a palette of the file.
2. The same with the picture's own palette of 1024 bytes in front.
3. Four bytes per pixel: an unused one, red, green, blue.
4. One byte per pixel, packed by runs. The item starts with width and height (2 bytes each) and 4 bytes of unknown use. An offset for each row follows (4 bytes each), counted from the start of the item.
5. Sprites with see-through parts, as described below. They use a palette of the file, or have their own in front, or none that is known.

**Runs of way 4:**

| First byte | Meaning |
|---|---|
| 0 to 127 | repeat the next byte this many times plus one |
| 128 to 254 | take over the next (value - 126) bytes, so 2 to 128 |
| 255 | not known |

**Sprites (way 5).** After the palette, if there is one, stands a table of 2 × height + 1 offsets, 2 bytes each, counted from the start of the table. The first half leads to the masks, one per row; the second half to the pixels, one string per row; the last one is the end. A mask is a list of lengths of one byte each: see-through pixels, solid pixels, and so on in turn, starting with see-through ones. The strings of pixels hold only the solid ones, one byte each.

**LZSS.** Such a sprite can be packed as a whole once more. The unpacker has a ring of 1024 bytes and starts writing at position 958. A flag byte comes before each eight steps, lowest bit first. A 1 takes over one byte. A 0 means a copy given by two bytes: the position in the ring is the lower 2 bits of the first byte times 256 plus the second byte, the length is the upper 6 bits of the first byte plus 3.

**Sounds and films.** Sounds are raw samples of 8 bits; Deark plays them as one channel at 22,050 Hz, which is a guess. Movies are QuickTime files whose inner offsets count from the start of the whole file, so a film that is cut out needs them corrected.

## Open questions and notes

- Some items fit none of the ways above. One unknown kind often starts with the bytes 15 FF 00 00 00.
- Some pictures of one byte per pixel have no known palette. Deark shows them in greys, which is probably not how they looked.
- Only Deark's reader is known for the pictures. mmex does not decode them.

## Sources

- Platform: [the programs on archive.org](https://archive.org/details/Magic_Artist_G0996_Disney_1997)
- Date: [archiveteam wiki](http://fileformats.archiveteam.org/wiki/MMFW_resource_file)
- [mmfw.c](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mmfw.c)
- [fmtutil-cmpr.c](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/src/fmtutil-cmpr.c)
- [mmex.c](https://github.com/david47k/mmex/blob/5ea6b93c7aff61b815859a4d9993126ceb1a79e7/mmex.c)
