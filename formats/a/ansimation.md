---
id: ansimation
name: "ANSIMation"
also_known_as: ["ANSI animation", "VT100 animation"]
kinds: ["text or character art"]
extensions: ["ans", "vt"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: "ANSIMation"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ANSIMation

ANSI Animation, or ANSIMation (also capitalized as ANSiMation, ANSImation, Ansimation), is the practice of using [ANSI escape code](https://fileformats.archiveteam.org/wiki/ANSI_escape_code)s, in conjunction with some timing mechanism (such as processing a fixed number of bytes per second), to create animated character graphics. It is essentially the animated form of [ANSI Art](../a/ansi-art.md).

A variant of it called VT100 Animation specifically targets VT100 terminals.

ANSIMation data might be stored in a file, or it might be transmitted in realtime by a server (e.g. a telnet server).

## How to recognise it

There is no way to tell these files from ordinary [ANSI Art](../a/ansi-art.md), except that they draw over the same places many times.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ANSI animation | 1992 or earlier | For DOS computers and bulletin boards; samples from 1992 exist | [Artscene](http://artscene.textfiles.com/acid/ARTPACKS/1992/) |
| VT100 animation | not found | For VT100 terminals; the extension is `.vt` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSIMation) |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | decodes the picture |

FFmpeg's support is named by the ArchiveTeam wiki. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [ACiD Art Packs: 1992](http://artscene.textfiles.com/acid/ARTPACKS/1992/) →  [acdu0992.zip](http://artscene.textfiles.com/acid/ARTPACKS/1992/acdu0992.zip) → BOGACID1.ANS
- [VT100 Art and Animations](http://artscene.textfiles.com/vt100/)
- [Nyan Cat in telnet-accessible ANSI animation](http://nyancat.dakko.us/)

## Original software

None recorded yet.

## Related formats

- [ANSI Art](../a/ansi-art.md): the same codes for still pictures

## Technical specification

See [ANSI Art](../a/ansi-art.md). The file holds no timing. The speed is that of the modem line or a number of bytes per second chosen by the viewer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ANSIMation>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSIMation), CC0
