---
id: ripscrip
name: "RIPscrip"
also_known_as: ["Remote Imaging Protocol", "RIPscript"]
kinds: ["vector"]
extensions: ["rip"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["TeleGrafix Communications", "Jeff Reeder"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "RIPscrip"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ripScrip"]
opened_by: "open tool"
status: researched
needs: []
---

# RIPscrip

A language for drawing pictures, menus and buttons on the screen of a caller to a bulletin board (BBS). It is plain text, so it could be sent quickly over a slow telephone line. RIPterm was the best known program for it.

## How to recognise it

The commands begin with `!|`. The extension is `.rip`.

Names other tools give it: `RIPscript`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.52 | April 1993 | | [BBS Documentary](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/) |
| 1.53 | 12 May 1993 | | [BBS Documentary](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/) |
| 1.54 | not found | | [BBS Documentary](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/) |
| 2.0 | January 1995 | A second way of writing numbers, smooth fonts and JPEG pictures | [White paper](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/whitepap.htm), [Wikipedia](https://en.wikipedia.org/wiki/Remote_Imaging_Protocol) |
| 3.0 | white paper of 6 December 1996 | Very different from 1.0 | [White paper](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/whitepap.htm) |

Sources disagree about the first year: the BBS Documentary gives 1993 and Wikipedia 1992.

## What opens it

| Program | What it does |
|---|---|
| [PabloDraw](https://github.com/cwensley/pablodraw) (C#) | shows and edits |
| [RIPtermJS](https://github.com/cgorringe/RIPtermJS) (JavaScript) | shows files of version 1.54 |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| vibe2svg | converts to SVG; its own files say that it was written by AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RIPscrip specifications [1.52](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripspecs.zip), [1.53](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripspec.zip) and [1.54](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripsc154.zip), TeleGrafix
- [RIPscrip 3.0 white paper](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/whitepap.htm), Jeff Reeder, 6 December 1996
- [RIPscript](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/), BBS Documentary library
- [Wikipedia: Remote Imaging Protocol](https://en.wikipedia.org/wiki/Remote_Imaging_Protocol)

## Samples

- [Sample collection (1993)](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/somerips.zip)
- [More samples](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripple.zip)
- [dexvert samples: ripScrip](https://sembiance.com/fileFormatSamples/image/ripScrip/)

## Original software

None recorded yet.

## Related formats

- [RIPscrip icon](../r/ripscrip-icon.md): small pictures for it
- [NAPLPS](../n/naplps.md): an older language for the same purpose
- [ANSI art](../a/ansi-art.md): the usual pictures on bulletin boards

## Technical specification

The files are text. A line begins with `!|`, and more commands on it are divided by `|`. Each is a letter with numbers after it, for lines, circles, filled areas, text, icons and mouse areas. In versions 1.x the commands do what Borland's graphics library (BGI) does, and the fonts come from there too.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RIPscrip>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip), CC0
- [dexvert: `src/format/image/ripScrip.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ripScrip.js)
- [abydos' format list](http://snisurset.net/code/abydos/)
- <https://github.com/cwensley/pablodraw>
- <http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/>
- <http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/whitepap.htm>
- <https://en.wikipedia.org/wiki/Remote_Imaging_Protocol>
