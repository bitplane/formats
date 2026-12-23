---
id: objectgraphics-ogl
name: "ObjectGraphics OGL"
also_known_as: []
kinds: ["vector"]
extensions: ["ogl"]
mime_types: []
platforms: ["Windows"]
developers: ["The Whitewater Group"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ObjectGraphics OGL"
  pronom: []
  wikidata: ["Q105855615"]
  loc: []
  dexvert: ["actorObjectGraphic"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# ObjectGraphics OGL

Drawings with lines and shapes, saved by ObjectGraphics. This was a set of ready-made parts for programmers who used Actor, a programming language for early versions of Windows by The Whitewater Group.

## How to recognise it

Begins with the text `OGL_FILE`. The extension is `.ogl`, but programs made with ObjectGraphics use others too: TribalDraw `.tdf`, JurassicCad `.jcf`.

Names other tools give it: `Actor ObjectGraphics`.

## Versions and variants

None recorded yet.

## What opens it

No program that opens it by itself was found. dexvert only recognises it.

## Documentation

- [ObjectGraphics Quick Reference Guide](http://cd.textfiles.com/psl/pslv3nv08/PRGMMING/WIN/PAS_MISC/OGLREF.ZIP), which mentions the format according to the ArchiveTeam wiki
- [Wikipedia: Actor](https://en.wikipedia.org/wiki/Actor_%28programming_language%29)
- [Wikipedia: Whitewater Group](https://en.wikipedia.org/wiki/Whitewater_Group)

## Samples

- [TRIBALDR.ZIP](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) → *.TDF, *.OGL
- [JURRCAD1.ZIP](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP) → *.OGL, *.FRM
- [Software Tool Chest](https://archive.org/details/Software_Tool_Chest_CMS_Software_CDR-1760_1994) → winutilc/wtj008.zip → ORG.ZIP → SAMPLE*.ORG
- [dexvert samples: actorObjectGraphic](https://sembiance.com/fileFormatSamples/image/actorObjectGraphic/)
- 33 on DiscMaster

## Original software

- [Actor 3.x](https://winworldpc.com/product/actor/3x) and [Actor 4.1](https://winworldpc.com/product/actor/41) ([archived copy](https://web.archive.org/web/20210510081204/https://winworldpc.com/product/actor/41)), the programming language. Whether ObjectGraphics is included was not checked.
- [TribalDraw](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) and [JurassicCad](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP), drawing programs that may use it, according to the wiki

## Related formats

- [LEONARD's Sketch](../l/leonard-s-sketch.md): files from a program that also used ObjectGraphics

## Technical specification

Not known.

## Open questions and notes

- The Whitewater Group existed from 1988 to 1992, and Actor is from 1988. The format is probably from those years.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ObjectGraphics_OGL), CC0
- [dexvert: `src/format/image/actorObjectGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/actorObjectGraphic.js)
- <https://winworldpc.com/product/actor/3x>
- <https://en.wikipedia.org/wiki/Whitewater_Group>
- <https://en.wikipedia.org/wiki/Actor_%28programming_language%29>
