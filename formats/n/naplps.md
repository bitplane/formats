---
id: naplps
name: "NAPLPS"
also_known_as: ["North American Presentation Level Protocol Syntax", "NAP Metafile"]
kinds: ["vector"]
extensions: ["nap", "pdi"]
mime_types: ["image/naplps"]
platforms: []
developers: ["Communications Research Centre Canada", "AT&T"]
first_released: "1983"
date_basis: "sourced; the year of the standard"
registry_ids:
  just_solve: "NAPLPS"
  pronom: ["x-fmt/163"]
  wikidata: []
  loc: []
  dexvert: ["naplps"]
opened_by: "open tool"
status: researched
needs: []
---

# NAPLPS

A language of short codes for drawing pictures and text, made for videotex: information services on the home television, before the web. It grew out of the Canadian system Telidon of 1978, with additions by AT&T. Files are recordings of such code.

## How to recognise it

There is no fixed signature. TrID describes files that begin with `18 1B 22 46`. The extension is `.nap`.

Names other tools give it: `NAPLPS graphics`, `NAPLPS Image`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ANSI X3.110-1983 / CSA T500-1983 | 1983 | The standard | [Dillon](http://www.martinreddy.net/gfx/2d/NAP.txt) |
| CSA T500 supplement 1 | 1991 | Makes some points clearer, such as the spacing of letters | [Dillon](http://www.martinreddy.net/gfx/2d/NAP.txt) |

PRONOM lists one kind, [x-fmt/163](https://pronom.nationalarchives.gov.uk/x-fmt/163).

## What opens it

| Program | What it does |
|---|---|
| [TelidonP5.js](https://github.com/n1ckfg/telidon) (JavaScript) | shows files in a browser |
| vibe2png, in dexvert | draws files; its own notes say "Vibe coded by Codex" |
| TURSHOW | old program for DOS that dexvert uses |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NAPLPS](http://www.martinreddy.net/gfx/2d/NAP.txt), a long description by Michael Dillon, 1993; [another copy](http://www.textfiles.com/programming/FORMATS/naplps.asc). It explains the standard but does not replace it
- [NAPLPS File Format Summary](https://www.fileformat.info/format/naplps/egff.htm), from the Encyclopedia of Graphics File Formats
- [NAPLPS on Wikipedia](https://en.wikipedia.org/wiki/NAPLPS)
- [NAPLPS Graphics Gains Legs](https://archive.org/details/Boardwatch_Magazine_Vol_06_10_1992_Dec/page/n41/mode/2up), Boardwatch Magazine, December 1992
- [NAPLPS.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FNAPLPS%2FNAPLPS.TXT): the text by Michael Dillon on the companion CD of the Encyclopedia of Graphics File Formats, 1996

The standard itself is sold by ANSI and CSA.

## Samples

- [NALPANML.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NALPANML.ZIP), [NAPFNTA.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NAPFNTA.ZIP) and [NAPLPS.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NAPLPS.ZIP)
- pictures in the [TelidonP5.js](https://github.com/n1ckfg/telidon) project
- [dexvert samples: naplps](https://sembiance.com/fileFormatSamples/image/naplps/)
- [MEMRA2.NAP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FNAPLPS%2FMEMRA2.NAP) on the same CD

## Original software

- [Programs for DOS on the Simtel archive](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/.index.html)
- [Drawing programs on Kirk's Comm Disc 2](http://annex.retroarchive.org/cdrom/kirks_comm2/DOS/NAPLPS/index.html) ([archived copy](https://web.archive.org/web/20240520072635/http://annex.retroarchive.org/cdrom/kirks_comm2//DOS/NAPLPS/index.html))

## Related formats

- [Teletext](../t/teletext.md): the simpler British system for text and blocks on television

## Technical specification

The file is a row of codes without a header. Special codes switch between text and drawing. A drawing command is one byte, such as line, arc, rectangle or polygon. The bytes after it hold positions, with six bits of data in each. Positions are fractions of the screen, so a picture fits any screen. Pictures can also define their own letters and short programs ("macros").

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 940](https://github.com/Hawkynt/PNGCrushCS/issues/940)

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NAPLPS), CC0
- [dexvert: `bin/vibe2png/naplps/naplps.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/naplps/naplps.txt)
- [dexvert: `src/format/image/naplps.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/naplps.js)
- <https://github.com/n1ckfg/telidon>
- Date: <http://www.martinreddy.net/gfx/2d/NAP.txt>
- <https://en.wikipedia.org/wiki/NAPLPS>
- The name "NAP Metafile" in CorelDRAW: [Creating great Web graphics](https://archive.org/details/creatinggreatweb00mcca_0) (1997), found by full-text search
