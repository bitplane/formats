---
id: microsoft-comic-chat
name: "Microsoft Comic Chat"
also_known_as: []
kinds: ["vector"]
extensions: ["avb", "bgb"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Microsoft Comic Chat"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Microsoft Comic Chat

Microsoft Comic Chat was an IRC chat client that tried to represent a chat in the style of a comic book, with participants as graphical characters and their messages displayed in speech bubbles. It could use custom background and character graphics, given the extensions ".bgb" and ".avb", respectively. Characters and backgrounds were initially greyscale, but version 2.1 allowed the inclusion of color. (source: <https://www.mermeliz.com/cchars.htm#mschat21)> It was conceived, and its development led, by David Kurlander. (source: <https://kurlander.net/DJ/Projects/ComicChat/resources.html)> Comic Chat was released 1996 and last updated in 1999. (source: [Microsoft Comic Chat](https://en.wikipedia.org/wiki/Microsoft_Comic_Chat)) The source code was released in 2026.

## How to recognise it

AVB v2.1: Files begin with (hex) byte pattern `81 00 ?? 00 01 00`, where the "??" byte is `01` or `02`. The next two bytes (offset 6) might always be `01 00`, though this is not a signature -- it's a tag for the "Name" chunk that (always?) appears first in the file.

AVB v2.5: Files begin with `81 81 ?? 00 02 00`, where the "??" byte is `01` or `02`.

BGB v2.5: Files begin with `81 81 03 00 02 00`. The byte at offset 7 (the high byte of the first tag ID) might always be `01`.

All files normally end with bytes `07 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Microsoft Comic Chat itself
  - [Source code](https://github.com/microsoft/comic-chat)
- [AVBuster](https://archive.org/details/AVBuster), [C++](https://fileformats.archiveteam.org/wiki/C%2B%2B) program to extract images
  - [Annotated source](https://pastebin.com/NdHLHRPJ)
- [Page with creation programs](https://www.mermeliz.com/programs.htm)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [David Kurlander's Comic Chat Resources](https://kurlander.net/DJ/Projects/ComicChat/resources.html)
  - [Comic Chat - How to Get Started](https://kurlander.net/DJ/Projects/ComicChat/GettingStarted.html)
- [Mermaid Elizabeth's Microsoft Comic Chat Resources Link Page & Support](https://mermeliz.com/) (Somehow still being updated in 2020)
  - [Phoenix Comic Chat Help](https://www.mermeliz.com/phoenix-online/helpsite/cchelp.htm)
- [Microsoft Comic Chat How2](http://www.angelfire.com/comics/botender/how2.html)
- [Sniffles' Comic Chat Place](https://web.archive.org/web/20090706192510/http://sniffles.ca/)
- [Microsoft Comic Chat](https://en.wikipedia.org/wiki/Microsoft_Comic_Chat)

## Samples

Various:
AVB v2.1:
- Most files at <http://www.phoenix-online-nexus.com/Nexus_21/index.htm>, "Add-On Characters" section
- [MSCHAT2.CAB](http://cd.textfiles.com/btucows2/SETUP95/MSCHAT2.CAB) → *.avb
AVB v2.5:
- [Directory of pages with characters](https://www.mermeliz.com/cchars.htm) (most files)
- <https://archive.org/details/Digital_Concepts_Inc_PCWorld_SUPER_HOT_SHAREWARE> → Win98/Msie540/mschat25.cab → *.avb
BGB:
- [Directory of pages with backgrounds](https://www.mermeliz.com/ccbacks.htm)
- <https://archive.org/details/Digital_Concepts_Inc_PCWorld_SUPER_HOT_SHAREWARE> → Win98/Msie540/mschat25.cab → *.bgb
- [dexvert samples: microsoftComicChat](https://sembiance.com/fileFormatSamples/archive/microsoftComicChat/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

A file consists of a 6-byte header, followed by a sequence of tagged "chunks", followed by a data section sandwiched between tags `06 00` and `07 00`.

There seem to be two major versions of the format:
- The format used by Comic Chat v1.0-2.1. The format version number is 1, but we'll call it "v2.1" format.
- The format used by Comic Chat v2.5. The format version number is 2, but we'll call it "v2.5" format.

The format version number is at offset 4-5.

The field at offset 2-3 is 1 for a "simple" avatar, 2 for a "complex" avatar, or 3 for a background (or "backdrop") image.

V2.1 files contain images in [BMP](../b/bmp.md) format, though not necessarily interpreted in the standard way.

In v2.5 files, the image data is compressed with [zlib](https://fileformats.archiveteam.org/wiki/zlib).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Microsoft_Comic_Chat>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_Comic_Chat), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
