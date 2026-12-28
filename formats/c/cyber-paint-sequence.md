---
id: cyber-paint-sequence
name: "Cyber Paint Sequence"
also_known_as: []
kinds: ["animation"]
extensions: ["seq"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Jim Kent"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Cyber Paint Sequence"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Cyber Paint Sequence

Animations from Cyber Paint, a program for drawn animation on the Atari ST by Jim Kent. They have 320 × 200 pixels and 16 colours. Jim Kent later wrote Autodesk Animator for the PC.

## How to recognise it

The files start `FE DB 00 00` or `FE DC 00 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| SEQConverter (Java) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SEQConverter](http://www.randelshofer.ch/seqconverter/) (Java app)

## Documentation

- [Atari Forum Wiki: Cyber Paint Sequence](https://temlib.org/AtariForumWiki/index.php/Cyber_Paint_Sequence_file_format)
- [Atari ST Graphics Formats File Format Summary](https://www.fileformat.info/format/atari/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

### More links

- [Cyber Paint history](http://doudoroff.com/atari/cyberpaint.html)

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/SEQ/>
- Some files on [The Crawly Crypt Collection CD 2](http://cd.textfiles.com/crawlycrypt2/demos/), such as [jack.seq](http://cd.textfiles.com/crawlycrypt2/demos/jack/jack.seq)
- [Atari ST Animations](http://www.randelshofer.ch/animations/atari.html) - Some of the animations are offered in SEQ format, such as [landscp.seq.zip](http://www.randelshofer.ch/animations/anims_atari/chris_harmon/atari/landscp.seq.zip)
- [dexvert samples: cyberPaintSeq](https://sembiance.com/fileFormatSamples/video/cyberPaintSeq/)
- [Lexicor Phase IV](https://archive.org/details/lexicor-phase-iv): `CYBPAINT.2TT/ANIMATOR.004/BOUNCER.SEQ` and `CYBPAINT.2TT/TUTORIAL/STARS_1.SEQ` of December 1992, and `SEQ2FLM/MANTA.SEQ` of December 1990 (not opened)

## Original software

- [Lexicor Phase IV, Limited Edition](https://archive.org/details/lexicor-phase-iv), a CD with the programs that Lexicor sold for the Atari ST, TT and Falcon. Cyber Paint is in the folder `CYBPAINT.2TT`, with `CYPAINT2.PRG` of December 1992

It was not opened for this page.

## Related formats

- [Cyber Paint Cell](../c/cyber-paint-cell.md): single pictures of the same program
- [FLI](../f/fli-flc.md): the animations of Autodesk Animator

## Technical specification

From the Atari Forum Wiki. Numbers have the high byte first. The header has 128 bytes: the signature (2 bytes, `FEDB` or `FEDC`), a version (2), the number of frames (4), the speed (2; its high byte is the number of screen refreshes per frame) and 118 bytes that aren't used. Each frame has a header of 128 bytes, and then its pixels:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | type, perhaps not looked at |
| 2 | 2 | screen mode, always 0 (320 × 200) |
| 4 | 32 | 16 colours |
| 36 | 12 | file name, usually empty apart from the dot |
| 48 | 6 | three numbers for moving colours, not used |
| 54 | 2 | place from the left |
| 56 | 2 | place from the top |
| 58 | 2 | width in pixels |
| 60 | 2 | height in pixels |
| 62 | 1 | 0 copy, 1 exclusive or |
| 63 | 1 | 0 plain, 1 packed |
| 64 | 4 | length of the data; for packed data, of the packed data |
| 68 | 60 | not used |

A frame only has the smallest box around what changed. The box is either copied onto the last picture or combined with it (exclusive or). If the width or the height is 0, nothing changed. The pixels are plain or packed; the packing splits the picture into its bit layers and shortens runs going down the columns.

Packed data consists of control numbers of 2 bytes with a sign, and data in units of 2 bytes. A number below 0 takes that many units as they are; a number above 0 repeats the next unit that many times; 0 is possible but means nothing. The control numbers are apart from the data, as in [Tiny Stuff](../t/tiny-stuff.md); the wiki doesn't say how their count is stored. The unpacked units go down each column of 16 pixels, column by column, first for bit layer 0 and then for the other three.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Cyber_Paint_Sequence>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cyber_Paint_Sequence), CC0
- <http://www.randelshofer.ch/seqconverter/>
- [Cyber Paint history](https://doudoroff.com/atari/cyberpaint.html)
- [Atari Forum Wiki: Cyber Paint Sequence](https://temlib.org/AtariForumWiki/index.php/Cyber_Paint_Sequence_file_format)
- [Atari ST Graphics Formats File Format Summary](https://www.fileformat.info/format/atari/egff.htm)
- [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Cyber Paint history](http://doudoroff.com/atari/cyberpaint.html)
