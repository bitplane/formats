---
id: objectgraphics-ogl
name: "ObjectGraphics OGL"
also_known_as: []
kinds: ["vector"]
extensions: ["ogl"]
mime_types: []
platforms: ["Windows"]
developers: ["The Whitewater Group"]
first_released: "<=1990"
date_basis: "sourced limit: the first review of ObjectGraphics, October 1990"
registry_ids:
  just_solve: "ObjectGraphics OGL"
  pronom: []
  wikidata: ["Q105855615"]
  loc: []
  dexvert: ["actorObjectGraphic"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# ObjectGraphics OGL

Drawings with lines and shapes, saved by ObjectGraphics. This was a set of ready-made parts for programmers who used Actor, a programming language for early versions of Windows by The Whitewater Group.

## How to recognise it

Begins with the text `OGL_FILE`. The extension is `.ogl`, but programs made with ObjectGraphics use others too: TribalDraw `.tdf`, JurassicCad `.jcf`.

Names other tools give it: `Actor ObjectGraphics`.

## Versions and variants

ObjectGraphics came out for Actor 3 in 1990, and later for Turbo Pascal for Windows and Borland C++. Whether their files differ is not known. PC Magazine wrote in 1992 that every program made with ObjectGraphics can read and write them.

## What opens it

ObjectDraw, the drawing program that came with ObjectGraphics as an example, saves and opens the files. dexvert only recognises them.

## Documentation

- [ObjectGraphics Quick Reference Guide](http://cd.textfiles.com/psl/pslv3nv08/PRGMMING/WIN/PAS_MISC/OGLREF.ZIP), which mentions the format according to the ArchiveTeam wiki
- [Wikipedia: Actor](https://en.wikipedia.org/wiki/Actor_%28programming_language%29)
- [Wikipedia: Whitewater Group](https://en.wikipedia.org/wiki/Whitewater_Group)
- [PC Magazine, 14 April 1992](https://archive.org/details/PC-Mag-1992-04-14), article by Neil J. Rubenking: ObjectGraphics and what is in its files
- [.EXE Magazine, October 1991](https://archive.org/details/exe-1991-10-v-6-5): review of the version for Turbo Pascal for Windows

## Samples

- [TRIBALDR.ZIP](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) → *.TDF, *.OGL
- [JURRCAD1.ZIP](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP) → *.OGL, *.FRM
- [Software Tool Chest](https://archive.org/details/Software_Tool_Chest_CMS_Software_CDR-1760_1994) → winutilc/wtj008.zip → ORG.ZIP → SAMPLE*.ORG
- [dexvert samples: actorObjectGraphic](https://sembiance.com/fileFormatSamples/image/actorObjectGraphic/)
- 33 on DiscMaster

## Original software

- [Actor 3.x](https://winworldpc.com/product/actor/3x) and [Actor 4.1](https://winworldpc.com/product/actor/41) ([archived copy](https://web.archive.org/web/20210510081204/https://winworldpc.com/product/actor/41)), the programming language. ObjectGraphics was sold separately.
- [TribalDraw](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) and [JurassicCad](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP), drawing programs that may use it, according to the wiki

## Related formats

- [LEONARD's Sketch](../l/leonard-s-sketch.md): files from a program that also used ObjectGraphics

## Technical specification

The layout is not known. PC Magazine says that the file has a head, then an object called `TGraphSpace` and one called `TPicture`, stored one after another by the stream functions of Borland's ObjectWindows. `TGraphSpace` keeps the system of coordinates, and `TPicture` is a list of shapes.

## Open questions and notes

- The Whitewater Group existed from 1988 to 1992, and Actor is from 1988. The format is probably from those years.

## Sources

- Date: [.EXE Magazine, October 1990](https://archive.org/details/EXE-Vol-05), a review of the program
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ObjectGraphics_OGL), CC0
- [dexvert: `src/format/image/actorObjectGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/actorObjectGraphic.js)
- <https://winworldpc.com/product/actor/3x>
- <https://en.wikipedia.org/wiki/Whitewater_Group>
- <https://en.wikipedia.org/wiki/Actor_%28programming_language%29>
- [PC Magazine, 14 April 1992](https://archive.org/details/PC-Mag-1992-04-14)
- [.EXE Magazine, volume 5: October and November 1990](https://archive.org/details/EXE-Vol-05)
- [.EXE Magazine, October 1991](https://archive.org/details/exe-1991-10-v-6-5)
