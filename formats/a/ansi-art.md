---
id: ansi-art
name: "ANSI Art"
also_known_as: ["ANSI graphics", "ANSI animation", "VT100 animation", "ANSIMation"]
kinds: ["text or character art"]
extensions: ["ans", "vt"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ANSI Art"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ans"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# ANSI Art

ANSI Art is a variant on [ASCII Art](../a/ascii-art.md) which uses [ANSI escape sequences](https://fileformats.archiveteam.org/wiki/ANSI_escape_code) in addition to ASCII characters in order to do things like changing colors. It also uses characters from the [IBM PC code page](https://fileformats.archiveteam.org/wiki/MS-DOS_encodings) which aren't part of ASCII, allowing a wider range of characters including various graphical symbols and box-drawing characters. This sort of art was popular on bulletin board systems in the late 1980s and early 1990s, and in other communities through the early 2000s. It is still being made in small quantities today.

## How to recognise it

There is no reliable signature. Files often start with an escape code, `1B 5B`. The end of the file may hold a SAUCE record, whose first bytes are `SAUCE00`. The usual extension is `.ans`; `.ice` and others are rarer.

## Versions and variants

There are no numbered versions. The wiki notes many variants and extensions, usually with nothing in the file to tell them apart.

### ANSIMation

ANSI Animation, or ANSIMation (also capitalized as ANSiMation, ANSImation, Ansimation), is the practice of using [ANSI escape code](https://fileformats.archiveteam.org/wiki/ANSI_escape_code)s, in conjunction with some timing mechanism (such as processing a fixed number of bytes per second), to create animated character graphics. It is essentially the animated form of [ANSI Art](../a/ansi-art.md).

A variant of it called VT100 Animation specifically targets VT100 terminals.

ANSIMation data might be stored in a file, or it might be transmitted in realtime by a server (e.g. a telnet server).

There is no way to tell these files from ordinary ANSI art, except that they draw over the same places many times.

| Version | Date | What changed | Source |
|---|---|---|---|
| ANSI animation | 1992 or earlier | For DOS computers and bulletin boards; samples from 1992 exist | [Artscene](http://artscene.textfiles.com/acid/ARTPACKS/1992/) |
| VT100 animation | not found | For VT100 terminals; the extension is `.vt` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSIMation) |

Date: ~1987 (estimate, with a sourced limit of <=1992).

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture |
| ansilove | decodes the picture |
| deark | decodes the picture: the common escape codes; picture output has to be asked for, HTML is the default |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Ansilove](https://www.ansilove.org/): Open-source tools to convert ANSI art and similar formats to [PNG](../p/png.md) images
- [ACiD View](https://sourceforge.net/projects/acidview6-win32/): ANSI art (and other format) viewer for Windows
- [PabloDraw](http://picoe.ca/products/pablodraw/)
- [Moebius](http://www.andyh.org/moebius/)
- [piece](https://github.com/tehmaze/piece)
- [TheDraw (Wikipedia)](https://en.wikipedia.org/wiki/TheDraw)
- [MegaZeux](https://fileformats.archiveteam.org/wiki/MegaZeux)
- See also GitHub repository zzo38/superzz0 files misc/cbgconv.c and misc/cbgconv.doc

### ANSIMation

| Program | What it does |
|---|---|
| FFmpeg | decodes the picture |

FFmpeg's support is named by the ArchiveTeam wiki. No files have been opened to test it.

## Documentation

### More links

- [ANSI art (Wikipedia)](https://en.wikipedia.org/wiki/ANSI_art)
- [Sixteen Colors: Video about ANSI art](https://www.youtube.com/watch?v=ILNs1GChGDk)
- [Blocktronics ACiD Trip (2013)](https://www.youtube.com/watch?v=6zpUb3mUExA) (video of really huge ANSI art)
- [BBS: The Documentary Part 5 - Artscene](https://www.youtube.com/watch?v=Zl9yejh92tc) (video)
- [Birthday screens using GIF -> ANSI converters](http://breakintochat.com/blog/2013/09/20/birthday-screens-using-gif-ansi-converters/)

## Samples

- <https://16colo.rs/>
- [Sixteen Colors Archive at GitHub](https://github.com/sixteencolors/sixteencolors-archive)
- [TEXTFILES: The ANSI Art Collection](http://artscene.textfiles.com/ansi/)
- <http://cd.textfiles.com/darkdomain/artpacks/>
- [Artpacks.org](https://artpacks.org/)
- [dexvert samples: ans](https://sembiance.com/fileFormatSamples/image/ans/)
- [BBS Ninja](http://bbs.ninja/) (the site refuses automated readers; not checked)
- [ACiD Art Packs: 1992](http://artscene.textfiles.com/acid/ARTPACKS/1992/) →  [acdu0992.zip](http://artscene.textfiles.com/acid/ARTPACKS/1992/acdu0992.zip) → BOGACID1.ANS
- [VT100 Art and Animations](http://artscene.textfiles.com/vt100/)
- [Nyan Cat in telnet-accessible ANSI animation](http://nyancat.dakko.us/)

## Original software

None recorded yet.

## Related formats

- [ANSI escape code](https://fileformats.archiveteam.org/wiki/ANSI_escape_code)
- [AN2](../a/an2.md)
- [ArtWorx Data Format](../a/artworx-data-format.md)
- [BIN (Binary Text)](../b/bin-binary-text.md)
- [ComAnsi](../c/comansi.md)
- [iCEDraw](../i/icedraw.md)
- [SAUCE](https://fileformats.archiveteam.org/wiki/SAUCE)
- [sMAUG ANSI Executable](../s/smaug-ansi-executable.md)
- [TheDraw font](https://fileformats.archiveteam.org/wiki/TheDraw_font)
- [TheDraw Save File](../t/thedraw-save-file.md)
- [XBIN](../x/xbin.md)

## Technical specification

What the ArchiveTeam wiki says:

### Disambiguation

The term "ANSI Art" sometimes refers to the file format (text with ANSI control sequences), and sometimes to the artwork itself. In the latter sense, "ANSI Art" graphics might be stored in a file format other than ANSI Art format, such as [BIN](../b/bin-binary-text.md) or [iCEDraw](../i/icedraw.md).

### Format details

As far as we know, there is no formal specification of ANSI Art format. It has many variants and extensions, and there is usually no easy way to tell what variant you are dealing with.

In general, it consists of plain text interspersed with [ANSI escape sequences](https://fileformats.archiveteam.org/wiki/ANSI_escape_code). There may be [SAUCE](https://fileformats.archiveteam.org/wiki/SAUCE) data at the end of the file. The text is usually (at least for English language artwork) encoded in [CP437](https://fileformats.archiveteam.org/wiki/CP437). The characters in the PC BIOS font at code points 1 through 31 are allowed, with some exceptions that are treated as [C0 controls](https://fileformats.archiveteam.org/wiki/C0_controls) instead: 9 (tab), 10 (LF), 13 (CR), 26 (end of data), 27 (ESC). In the DOS world the behavior implemented in ansi.sys became the de facto standard. This includes some oddities, such as that clear screen also moves the cursor to the upper left corner (most implementations leaves the cursor in place). This is probably also the reason that code points below 32 are considered valid, since they are typed that way in DOS with ansi.sys loaded.

Older ANSI Art files sometimes begin with a "preamble" consisting of Email/Usenet headers, or other plain text metadata or comments. The preamble will be immediately erased by the ANSI codes, so it is invisible when the file is viewed in a normal way.

A few programs implement "doorway mode" which allows all character codes 0 to 31 to be displayed, although I think most programs that are not terminal emulators do not implement this mode (MegaZeux and cbgconv are two programs that do implement doorway mode).

### Specifications and references

For information about the escape codes used in ANSI Art files, see [ANSI escape code](https://fileformats.archiveteam.org/wiki/ANSI_escape_code). Only documents with information specific to ANSI Art are listed here.

- [24-bit Ansi](http://picoe.ca/2014/03/07/24-bit-ansi/)
- [abydos information about ANSI graphics](http://snisurset.net/code/abydos/ansi.html)

### ANSIMation

The file holds no timing. The speed is that of the modem line or a number of bytes per second chosen by the viewer.

## Open questions and notes

- The date of about 1985 has no source. TheDraw, the best-known early editor, came out in 1986.
- `.ans` is also [Art and Stitch](../a/art-and-stitch-ans.md), an embroidery and quilting design.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSI_Art), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/ans.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ans.js)
- [deark: `modules/ansiart.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ansiart.c)
- [Wikipedia: ANSI art](https://en.wikipedia.org/wiki/ANSI_art)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ANSI escape sequence text`, `ANSI Art with SAUCE metadata`
- Date of ANSIMation: <http://fileformats.archiveteam.org/wiki/ANSIMation>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSIMation), CC0
