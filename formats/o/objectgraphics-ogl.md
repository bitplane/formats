---
id: objectgraphics-ogl
name: "ObjectGraphics OGL"
also_known_as: []
kinds: ["vector"]
extensions: ["ogl"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ObjectGraphics OGL"
  pronom: []
  wikidata: ["Q105855615"]
  loc: []
  dexvert: ["actorObjectGraphic"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "original software", "reverse engineering"]
---

# ObjectGraphics OGL

OGL is a proprietary vector graphics format associated with ObjectGraphics. ObjectGraphics is a library for Actor. Actor is a programming language and software development system for Windows 2.x and 3.x, developed by the Whitewater Group.

## How to recognise it

Files start with ASCII "`OGL_FILE`".

Names other tools give it: `Actor ObjectGraphics`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Software that may support OGL:
- [TribalDraw](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) (uses .TDF file extension)
- [JurassicCad](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP) (uses .JCF file extension)

Related:
- [Actor 3.x, at WinWorld](https://winworldpc.com/product/actor/3x)
- [Actor 4.1, at WinWorld](https://winworldpc.com/product/actor/41)

## Documentation

### More links

- [ObjectGraphics Quick Reference Guide](http://cd.textfiles.com/psl/pslv3nv08/PRGMMING/WIN/PAS_MISC/OGLREF.ZIP) - Mentions OGL format.

- [Actor (programming language)](https://en.wikipedia.org/wiki/Actor_%28programming_language%29)
- [Whitewater Group](https://en.wikipedia.org/wiki/Whitewater_Group)

## Samples

- [TRIBALDR.ZIP](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/TRIBALDR.ZIP) → *.TDF, *.OGL
- [JURRCAD1.ZIP](http://cd.textfiles.com/cream02/WINDOWS/JURRCAD1.ZIP) → *.OGL, *.FRM
- [Software Tool Chest](https://archive.org/details/Software_Tool_Chest_CMS_Software_CDR-1760_1994) → winutilc/wtj008.zip → ORG.ZIP → SAMPLE*.ORG
- [dexvert samples: actorObjectGraphic](https://sembiance.com/fileFormatSamples/image/actorObjectGraphic/)
- 33 on DiscMaster

## Original software

- Actor 3.x and 4.1; Windows 16-bit; full program
- Where: Actor 3.x and 4.1 at WinWorld (library, not a viewer)
- Best starting point available: only sample files
- Remark: a programming language; whether it carries the ObjectGraphics library was not checked

## Related formats

- [LEONARD's Sketch](../l/leonard-s-sketch.md) - Related to ObjectGraphics
- Compression: LEONARD's Sketch OGF

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ObjectGraphics_OGL), CC0
- [dexvert: `src/format/image/actorObjectGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/actorObjectGraphic.js)
- <https://winworldpc.com/product/actor/3x>
