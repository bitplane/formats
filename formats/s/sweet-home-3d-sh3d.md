---
id: sweet-home-3d-sh3d
name: "Sweet Home 3D home (SH3D)"
also_known_as: ["SH3D"]
kinds: ["3D model or scene"]
extensions: ["sh3d"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["eTeks"]
first_released: "<=2006"
date_basis: "sourced limit: the program"
registry_ids:
  just_solve: "SH3D"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Sweet Home 3D home (SH3D)

A plan of a house or flat made with Sweet Home 3D: walls, rooms, doors, furniture, texts and measures, together with all the models and pictures that they need.

## How to recognise it

- A ZIP archive with an entry named `Home`, and in newer files `Home.xml`.

## Versions and variants

| Version of the program | Change |
|---|---|
| up to 4.3 | `Home` and the numbered contents |
| from 4.4 | also `ContentDigests`, checksums of the contents |
| from 5.3 | also `Home.xml`, which is read in place of `Home` if it is there |

## What opens it

| Program | What it does |
|---|---|
| [Sweet Home 3D](https://www.sweethome3d.com/) | the original program, open source |
| sh3d.py | Python library, reads `Home` or `Home.xml` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's document type for the XML: [SweetHome3D.dtd](http://www.sweethome3d.com/SweetHome3D.dtd)
- The maker's notes for programmers: [HomeFileRecorder](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/io/HomeFileRecorder.html), [HomePieceOfFurniture](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/model/HomePieceOfFurniture.html), [LengthUnit](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/model/LengthUnit.html)
- Reader: sh3d.py, [FileLoader.py](https://github.com/Salamek/sh3d.py/blob/3507d5b8dcea1e2dbeeadad9e5b5719c778f64cc/sh3d/FileLoader.py), [AssetManager.py](https://github.com/Salamek/sh3d.py/blob/3507d5b8dcea1e2dbeeadad9e5b5719c778f64cc/sh3d/AssetManager.py)
- Just Solve: [SH3D](http://fileformats.archiveteam.org/wiki/SH3D)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SH3T texture library (Sweet Home 3D)](../s/sweet-home-3d-sh3t.md), the libraries of textures

## Technical specification

| Entry | Holds |
|---|---|
| `Home` | the home as a serialised Java object |
| `Home.xml` | the same home as XML |
| `ContentDigests` | text: the line `ContentDigests-Version: 1.0`, then blocks with `Name:` and `SHA-1-Digest:` (base64), parted by empty lines |
| numbered entries or folders | models, icons and pictures; the XML names them |

The XML has the root element `home`, with the version, the name, the height of the walls, the chosen camera and level. Its main elements are:

| Element | Main attributes |
|---|---|
| `level` | elevation, floorThickness, height |
| `wall` | xStart, yStart, xEnd, yEnd, height, heightAtEnd, thickness, arcExtent; wallAtStart and wallAtEnd name the neighbours; textures and baseboards lie inside |
| `room` | a list of `point` elements; colours or textures of floor and ceiling |
| `pieceOfFurniture`, `doorOrWindow`, `light`, `shelfUnit` | x, y, elevation, angle, width, depth, height, model, icon, color, modelRotation (nine numbers) |
| `furnitureGroup` | holds other pieces |
| `dimensionLine`, `polyline`, `label` | measures, lines and texts of the plan |
| `camera`, `observerCamera` | x, y, z, yaw, pitch, fieldOfView |
| `environment`, `backgroundImage`, `compass`, `print` | surroundings, scanned plan, north and place, page layout |

Angles are in radians. The program works in centimetres and converts them for the reader.

## Open questions and notes

- To read `Home` a program must know the Java classes of Sweet Home 3D.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sweet_Home_3D>
- [SweetHome3D.dtd](http://www.sweethome3d.com/SweetHome3D.dtd)
- [HomeFileRecorder](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/io/HomeFileRecorder.html)
- [HomePieceOfFurniture](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/model/HomePieceOfFurniture.html)
- [LengthUnit](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/model/LengthUnit.html)
- [FileLoader.py](https://github.com/Salamek/sh3d.py/blob/3507d5b8dcea1e2dbeeadad9e5b5719c778f64cc/sh3d/FileLoader.py)
- [AssetManager.py](https://github.com/Salamek/sh3d.py/blob/3507d5b8dcea1e2dbeeadad9e5b5719c778f64cc/sh3d/AssetManager.py)
- [SH3D](http://fileformats.archiveteam.org/wiki/SH3D)
