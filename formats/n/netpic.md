---
id: netpic
name: "NETPIC (Jim Tucker)"
also_known_as: []
kinds: ["raster"]
extensions: ["npx"]
mime_types: []
platforms: ["DOS"]
developers: ["Jim Tucker"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "NETPIC (Jim Tucker)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["netpic"]
opened_by: "closed program only"
status: researched
needs: ["versions", "reverse engineering"]
---

# NETPIC (Jim Tucker)

A DOS program that shows one picture when it is started. The tool NETPIC, by Jim Tucker, made such programs from [GIF](../g/gif.md) files. Later versions could write them with ordinary letters and signs only, so that they could be sent by e-mail.

## How to recognise it

| Kind | How it begins |
|---|---|
| Binary, all versions | `F6 06 2F 01 FF 74`, any byte, `BA 15 01 B4 09 CD 21 B4 07` |
| Text, version 1.x | `NETPIC.COM` |
| Text, version 3.02 | `ZRX-sm-sm-Z` |
| Text, versions 3.20 to 4.20 | `XPPPYZIQD`, with `NETPIC` at byte 47 |

Text files mostly have some lines of instructions in front. Other programs by the same author, NETSEND and NETRUN, begin like the last kind. Versions 2.00 and 3.10 were not found by the wiki's editors.

Names other tools give it: `16bit COM NETPIC converted GIF`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0d | not found | Could also turn other programs into text (`-w`) | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_%28Jim_Tucker%29) |
| 1.4A | 7 April 1995 | | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_%28Jim_Tucker%29) |
| 1.41 | 29 April 1995 | | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_%28Jim_Tucker%29) |
| 2.00 to 3.02 | not found | Two ways to write as text. A tool that gives the GIF back (NPX2GIF) comes with it | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_%28Jim_Tucker%29) |
| 3.20, 4.20 | not found | A new beginning for text files | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_%28Jim_Tucker%29) |

## What opens it

| Program | What it does |
|---|---|
| NPX2GIF (DOS) | comes with NETPIC 2.00 and later; gives the GIF file back |
| dexvert | runs the program and takes a picture of the screen |

No open program that reads the file itself was found.

## Documentation

None found yet.

## Samples

- [dexvert samples: netpic](https://sembiance.com/fileFormatSamples/image/netpic/)

## Original software

- [NETPIC 1.0d](http://cd.textfiles.com/nopv16/029A/NETPIC10.ZIP)
- [NETPIC 3.20](http://cd.textfiles.com/simtel/simtel9510/disk1/DISC1/GRAPHICS/NETPIC32.ZIP), with a list of changes
- [NETPIC 4.20](https://www.sac.sk/download/graph/netpic42.zip)
- Version 1.4A is on the CD [DP Tool Club, Ascq](https://archive.org/details/cd-ascq), and version 3.02 on [Hot Shareware 1](https://archive.org/details/hot-shareware-01)

All of them write this format.

## Related formats

- [GIF](../g/gif.md): the picture inside

## Technical specification

The file is a DOS program with a GIF picture inside. Text files hold the same thing in letters: four bytes become five characters, or three bytes become four with the option `-3`. The first characters are a small program that turns the rest back.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 846](https://github.com/Hawkynt/PNGCrushCS/issues/846)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/NETPIC_(Jim_Tucker)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_(Jim_Tucker)), CC0
- [dexvert: `src/format/image/netpic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/netpic.js)
