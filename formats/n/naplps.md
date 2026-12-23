---
id: naplps
name: "NAPLPS"
also_known_as: []
kinds: ["vector"]
extensions: ["nap", "pdi"]
mime_types: ["image/naplps"]
platforms: []
developers: ["Herb Bown"]
first_released: "~1983"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NAPLPS"
  pronom: ["x-fmt/163"]
  wikidata: []
  loc: []
  dexvert: ["naplps"]
opened_by: "AI-written decoder only"
status: draft
needs: ["date", "versions", "reverse engineering"]
---

# NAPLPS

NAPLPS (North American Presentation Level Protocol Syntax) is a system for expressing graphics in terms of character-based commands which was developed beginning in the 1970s for use in videotex / teletext systems, and was used as late as the 1990s in the [Prodigy](https://fileformats.archiveteam.org/wiki/Prodigy) service and on some bulletin board systems. It can be used with 7-bit [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) (characters #0-#127 decimal), but "extended" versions also exist which define meanings for 8-bit characters outside the 7-bit range (#128-#255 decimal). It uses a variety of characters with both standard ASCII meanings and specific NAPLPS meanings, as well as multi-character escape sequences, for defining various text and graphical screen layouts in a manner that is platform-independent and capable of efficient transmission (e.g., via telephone modem, or between the frames of TV broadcast signals).

## How to recognise it

Names other tools give it: `NAPLPS graphics`, `NAPLPS Image`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| NAP Metafile | not given | [x-fmt/163](https://pronom.nationalarchives.gov.uk/x-fmt/163) |

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture: draws the kinds of command its samples use; layout from samples and the published standard's code sets; no accuracy figure |
| TelidonP5.js | partial: MIT licence; position and colour but no text or animation |
| turshow (run by dexvert, dos) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Simtel MS-DOS archive: NAPLPS](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/.index.html)
- [Kirk's Comm Disc 2 - NAPLPS drawing programs & utils](http://annex.retroarchive.org/cdrom/kirks_comm2/DOS/NAPLPS/index.html)
- [Telidon - JS Based NAPLPS Decoder/Viewer](https://github.com/n1ckfg/Telidon)
- [UCL's Netscape Navigator 2.0 plugin](http://www.ucl.co.jp/naplps/plugin-e.html)

## Documentation

- [Format description (unofficial)](http://www.martinreddy.net/gfx/2d/NAP.txt)
- [Another copy of format description](http://www.textfiles.com/programming/FORMATS/naplps.asc)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/NAPLPS)
- [NAPLPS File Format Summary](https://www.fileformat.info/format/naplps/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Television Broadcast Videotex (from Canada)](http://www.ic.gc.ca/eic/site/smt-gst.nsf/vwapj/bs14.pdf/$FILE/bs14.pdf)
- [Teletext Time Travel](http://www.transdiffusion.org/2016/01/07/teletext-time-travel)
- [Technical Information from UCL](http://www.ucl.co.jp/naplps/naptech-e.html)
- [NAPLPS Graphics Gains Legs, from Boardwatch Magazine](https://archive.org/details/Boardwatch_Magazine_Vol_06_10_1992_Dec/page/n41/mode/2up)

## Samples

- [NALPANML.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NALPANML.ZIP)
- [NAPFNTA.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NAPFNTA.ZIP)
- [NAPLPS.ZIP](http://cd.textfiles.com/simtel/simtel20/MSDOS/NAPLPS/NAPLPS.ZIP) → *.NAP
- [UCL sample pictures](http://www.ucl.co.jp/naplps/pics-e.html)
- [dexvert samples: naplps](https://sembiance.com/fileFormatSamples/image/naplps/)
- test pictures in the TelidonP5 project

## Original software

- NAPLPS drawing programs on Kirk's Comm Disc 2; DOS; not stated
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS issue 940

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NAPLPS), CC0
- [dexvert: `bin/vibe2png/naplps/naplps.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/naplps/naplps.txt)
- `sources/p3/misc/telidon.md` (survey file; public link needed) (github.com/n1ckfg/telidon)
- [dexvert: `src/format/image/naplps.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/naplps.js)
- <https://github.com/n1ckfg/telidon>
