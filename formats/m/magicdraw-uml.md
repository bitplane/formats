---
id: magicdraw-uml
name: "MagicDraw UML diagram"
also_known_as: ["Magic Draw UML model", "MDXML", "MDZIP"]
kinds: ["vector"]
extensions: ["mdxml", "mdzip"]
mime_types: []
platforms: []
developers: ["No Magic"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# MagicDraw UML diagram

Models and diagrams from MagicDraw, a program by No Magic for UML drawings. A file is a UML model in the XMI form of XML, with the drawings added as separate XML pieces. It has nothing to do with the paint program [Magicdraw](../m/magicdraw.md) for the TRS-80.

## How to recognise it

`.mdxml` is an XML text with the root element `xmi:XMI` and the text `MagicDraw UML` in its `Documentation` element. `.mdzip` is a ZIP archive with the entry `com.nomagic.magicdraw.uml_model.model`, or `com.nomagic.magicdraw.uml_model.shared_model` for a profile.

## Versions and variants

| Form | Where the drawings are |
|---|---|
| version 14 (`.mdxml`) | in an element `mdOwnedDiagrams`. The example has none, so their look isn't known here |
| version 17 and later (`.mdxml`) | in elements `filePart` at the end of the same file |
| `.mdzip` | in archive entries of their own, whose names start with `BINARY-` |

## What opens it

| Program | What it does |
|---|---|
| [Enterprise Architect Toolpack](https://github.com/GeertBellekens/Enterprise-Architect-Toolpack/blob/444467baa03fc09f4f4dca19e2581e0ea83af609/MagicdrawMigrator/MagicDrawReader.cs) | its MagicDraw migrator reads `.mdzip` files with their diagrams. The repository has files for AI tools (`.github/copilot-instructions.md`) |
| [ModelScript](https://github.com/modelscript/modelscript) | reads the model out of `.mdzip` and `.mdxml` files. The repository has files for AI tools (`AGENTS.md`) |
| [Gaphor MagicDraw import](https://github.com/pbrown12303/GaphorMDImportPlugin) | reads the model part into the drawing program Gaphor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MagicDrawReader.cs](https://github.com/GeertBellekens/Enterprise-Architect-Toolpack/blob/444467baa03fc09f4f4dca19e2581e0ea83af609/MagicdrawMigrator/MagicDrawReader.cs) and [MDDiagramObject.cs](https://github.com/GeertBellekens/Enterprise-Architect-Toolpack/blob/444467baa03fc09f4f4dca19e2581e0ea83af609/MagicdrawMigrator/UML/MDDiagramObject.cs)
- [mdzip-archive.ts](https://github.com/modelscript/modelscript/blob/b46561f60999998869348bc8d7b42aa183c3b27a/languages/magicdraw/src/parser/mdzip-archive.ts), the entries of the archive
- [MagicDraw](https://en.wikipedia.org/wiki/MagicDraw) on Wikipedia, about the program

## Samples

- [ActiveResourceKit.mdxml](https://github.com/royratcliffe/ActiveResourceKit/blob/fbcfebd632169b4acdf58ba5e2e44775fceea3df/Documents/ActiveResourceKit.mdxml) with class diagrams, version 17.0.1
- [TimeModule.mdxml](https://github.com/PlanetaryRobotics/IrisRoverPackage/blob/e7217f25f55fec089cc377e3863fc07de4717728/Apps/FlightSoftware/fprime/Fw/Time/TimeModule.mdxml), version 17.0.5
- [oven.xmi.xml](https://github.com/sinelabore/examples/blob/a6939ff612b7ddb0223317a1528121267bfe802d/LinuxMacBSD/microwave_magic_draw_c/oven.xmi.xml), version 19.0
- [template.mdxml](https://github.com/pdenno/moss/blob/a855472073aee9eca9188a9713e4a8b2b364ac1b/source/qvt/examples/template.mdxml), version 14.0, without diagrams

## Original software

MagicDraw by No Magic, written in Java. No Magic is now a company of Dassault Systèmes.

## Related formats

None known.

## Technical specification

This was read from the example files and the readers named above.

## The model

The model follows the XMI standard: `uml:Model` with nested elements, each with its `xmi:id`. MagicDraw's own data stand in elements `xmi:Extension` with the attribute `extender`.

A diagram is an element `ownedDiagram` with a name and an `ownerOfDiagram`. Deep inside it, `diagramContents` holds two things: a `binaryObject` whose `streamContentID` is the name of the piece with the drawing (`BINARY-` and a long number), and a list `usedObjects` of the model elements that are shown.

## The pieces

In an `.mdxml` file each piece is an element `filePart` with these attributes:

| Attribute | Meaning |
|---|---|
| `name` | the name, as in `streamContentID` |
| `type` | `XML` for text that stands there as it is; `BINARY` for gzip data written in Base64 |
| `header` | the XML declaration of the piece |

In an `.mdzip` file the piece is the archive entry with that name. In spite of the name a drawing is XML text. Other entries with such names can be attached pictures or PDF files: ModelScript looks at their first bytes to tell them apart.

## The drawing

The root is `mdOwnedViews`. It holds one `mdElement` for each thing on the page, with the kind in `elementClass`: `DiagramFrame`, `Class`, `Interface`, `Association`, `Generalization`, `Role`, `TextBox` and others.

| Child element | Meaning |
|---|---|
| `elementID` | link to the element of the model (`xmi:idref`), which has the name and the other texts |
| `geometry` | place, see below |
| `linkFirstEndID`, `linkSecondEndID` | for a line: the two drawn elements that it joins |
| `text` | text of a note or a label, sometimes as HTML |
| `properties` | settings of the look |
| `mdOwnedViews` | parts inside this element |

`geometry` of a box is `x, y, width, height`: `21, 126, 184, 89`. For a line it is a list of points, `205, 151; 256, 151; 256, 67; 294, 67; `. Coordinates are whole numbers with y going down.

## Open questions and notes

- The migrator names the third and fourth number of a box "right" and "bottom". In the example file they are width and height: a line leaves the box of 21 + 184 exactly at x = 205.
- What the kinds of element look like is not in the file. A reader has to know how UML draws them.
- Archives can also be password-protected, or hold only a pointer to a server; ModelScript tests for both.

## Sources

- Date: no source
- [MagicDrawReader.cs](https://github.com/GeertBellekens/Enterprise-Architect-Toolpack/blob/444467baa03fc09f4f4dca19e2581e0ea83af609/MagicdrawMigrator/MagicDrawReader.cs)
- [MDDiagramObject.cs](https://github.com/GeertBellekens/Enterprise-Architect-Toolpack/blob/444467baa03fc09f4f4dca19e2581e0ea83af609/MagicdrawMigrator/UML/MDDiagramObject.cs)
- [mdzip-archive.ts](https://github.com/modelscript/modelscript/blob/b46561f60999998869348bc8d7b42aa183c3b27a/languages/magicdraw/src/parser/mdzip-archive.ts)
- [MagicDraw](https://en.wikipedia.org/wiki/MagicDraw)
