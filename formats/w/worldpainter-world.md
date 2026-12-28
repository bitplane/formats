---
id: worldpainter-world
name: "WorldPainter world"
also_known_as: []
kinds: ["scientific or geospatial", "game graphics, sprite or bitmap font"]
extensions: ["world"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Pepsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type"]
---

# WorldPainter world

The project file of WorldPainter, a program that paints landscapes for the game Minecraft. The user shapes the ground and paints forests or snow on a map seen from above. The program then exports the result as a [Minecraft world](../m/minecraft-world.md).

## How to recognise it

The file is packed with gzip, so it starts with `1F 8B`. The data inside are Java objects. The extension is `.world`. The Spartan game engine uses the same extension for an XML file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [WorldPainter](https://github.com/Captain-Chaos/WorldPainter/blob/8e3329aa7e7014dcda08f7ad25b8cb8fa97b4d2b/WorldPainter/WPCore/src/main/java/org/pepsoft/worldpainter/WorldIO.java) | the original program (Java), with open source |

## Documentation

- [WorldPainter: `WorldIO.java`](https://github.com/Captain-Chaos/WorldPainter/blob/8e3329aa7e7014dcda08f7ad25b8cb8fa97b4d2b/WorldPainter/WPCore/src/main/java/org/pepsoft/worldpainter/WorldIO.java): how a file is written and read
- [TrID: Spartan Engine World](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/world-spartan.trid.xml): the other format with this extension

## Samples

None recorded yet.

## Original software

- [WorldPainter](https://www.worldpainter.net/), the maker's page

## Related formats

- [Minecraft world (McRegion and Anvil)](../m/minecraft-world.md): the game's own world, which the program exports

## Technical specification

From the source. The gzip data hold two objects in the form that Java uses to store its objects. The first is a table with the name of the world, the version and build of the program, the time and the plug-ins. The second is the world itself. Very old files have only the world.

The source also has a function that writes a ZIP file with an entry `metadata.json`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [WorldPainter: `WorldIO.java`](https://github.com/Captain-Chaos/WorldPainter/blob/8e3329aa7e7014dcda08f7ad25b8cb8fa97b4d2b/WorldPainter/WPCore/src/main/java/org/pepsoft/worldpainter/WorldIO.java)
- [TrID: Spartan Engine World](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/world-spartan.trid.xml)
