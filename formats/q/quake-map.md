---
id: quake-map
name: "Quake map source (MAP)"
also_known_as: ["Quake .map", "Worldcraft map", "Valve 220 map", "id Tech map"]
kinds: ["3D model or scene"]
extensions: ["map"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["id Software", "Valve"]
first_released: "<=1996"
date_basis: "sourced limit: Quake came out in 1996, [Quake](https://en.wikipedia.org/wiki/Quake_%28video_game%29)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Quake map source (MAP)

The text file from which the levels of Quake and of many later games are built. It doesn't hold triangles but solid blocks, called brushes. A brush is the space that is enclosed by a number of planes. The same file holds the lamps, monsters, doors and all other things of the level as lists of keys and values. A compiler turns it into a [BSP file](../q/quake-bsp.md) for the game.

Quake II, Quake III Arena and Valve's Half-Life added their own details. The map editor Worldcraft, later called [Valve Hammer Editor](https://en.wikipedia.org/wiki/Worldcraft), writes the same kind of file for Half-Life.

## How to recognise it

There is no signature. Apart from comments that begin with `//`, the file begins with `{`, followed by keys and values in quotation marks. The first entity has the line `"classname" "worldspawn"`. Lines with three points in round brackets, a texture name and numbers follow:

`( 0 0 0 ) ( 0 1 0 ) ( 1 0 0 ) WALL 0 0 0 1 1`

Unrelated files also end in `.map`, among them the lists of addresses that linkers write.

## Versions and variants

| Variant | How to tell it apart |
|---|---|
| Quake | five numbers after the texture name |
| Quake II, Quake III Arena | up to three more whole numbers at the end of the line |
| Hexen II | one more number at the end of the line |
| Daikatana | the three numbers of Quake II, then red, green and blue; both groups may be missing |
| Valve 220 | `"mapversion" "220"` in the first entity; two groups in square brackets after the texture name |
| Quake III Arena, curved surfaces | `patchDef2` inside the brackets of a brush |
| Quake III Arena, brush primitives | `brushDef` inside the brackets of a brush |

TrenchBroom also reads and writes Valve's texture axes together with the three numbers of Quake II and III.

## What opens it

| Program | What it does |
|---|---|
| TrenchBroom | map editor, open source; reads and writes the variants of Quake, Quake II, Hexen II, Daikatana and Valve; the version read here skips curved surfaces and brush primitives |
| GtkRadiant | map editor for Quake III Arena and related games, open source |
| qbsp, qbsp3, qcsg, q3map2 | the compilers for Quake, Quake II, Half-Life and Quake III Arena, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No official description was found. The layout below comes from the compilers and was compared with TrenchBroom.

- [MAP.C](https://github.com/id-Software/Quake-Tools/blob/c0d1b91c74eb654365ac7755bc837e497caaca73/qutils/QBSP/MAP.C) of Quake's compiler QBSP
- [map.c](https://github.com/id-Software/Quake-2-Tools/blob/707e849167cb520a5592aa2181308ab947f2a2fd/bsp/qbsp3/map.c) of Quake II's compiler
- [map.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/map.c), [patch.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/patch.c), [brush.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/brush.c), [surface.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/surface.c) and [brush_primit.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/brush_primit.c) of q3map2
- [map.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qcsg/map.c) and [textures.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qcsg/textures.c) of Half-Life's compiler
- [StandardMapParser.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/StandardMapParser.cpp) and [MapFileSerializer.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/MapFileSerializer.cpp), reader and writer of TrenchBroom

## Samples

None recorded yet.

## Original software

- [GtkRadiant](https://github.com/id-Software/GtkRadiant), published by id Software
- [Quake-Tools](https://github.com/id-Software/Quake-Tools), the tools of Quake with source

## Related formats

- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md), [Quake II map (BSP 38)](../q/quake-ii-bsp.md), [Quake III Arena map (BSP 46 and 47)](../q/quake-iii-bsp.md): what the compilers write
- [Half-Life / Quake WAD texture (MIP)](../h/half-life-quake-wad-texture.md): the textures that the lines name
- [Quake PAK](../q/quake-pak.md): the archive in which a game keeps its files
- [Worldcraft Rich Map Format (RMF)](../w/worldcraft-rmf.md): the binary map file of Worldcraft
- [J.A.C.K. map (JMF)](../j/jackhammer-map-jmf.md): the binary map file of a later editor

## Technical specification

The file is plain text. Words are separated by blanks and line ends. A word with blanks in it stands in quotation marks. `//` begins a comment that goes to the end of the line. A word may have up to 127 characters in QBSP.

**Entities.** The file is a list of entities, each in curly brackets:

`{ "key" "value" … brushes … }`

The first entity is the world itself, with the class `worldspawn`. Entities without brushes are points, such as lamps, and have a key `origin` with three numbers. Entities with brushes are parts that move or trigger something. The brushes of a `func_group` are added to the world by the compilers of Quake II, Half-Life and Quake III Arena; the group only helps the editor.

**Brushes.** A brush is a pair of curly brackets with one line for each plane:

`( x y z ) ( x y z ) ( x y z ) TEXTURE xoffset yoffset rotation xscale yscale`

The three points p1, p2 and p3 give the plane. Its normal is (p1 − p2) × (p3 − p2), brought to length 1, and its distance from the origin is p2 · normal. Seen from the side to which the normal points, the three points run clockwise. The normal points out of the brush: the solid part is the space behind all planes.

The compiler finds the corners by cutting the planes with each other. A corner of the brush therefore need not appear in the file. z points up. The compilers of Quake, Quake II and Half-Life read the points as whole numbers. q3map2 and TrenchBroom also take numbers with a decimal point.

**Texture, classic form.** The compiler first picks two axes, s and t, from the direction of the normal n. It takes the row whose base direction has the largest scalar product with n. The first row wins if two are equal.

| Base direction | s axis | t axis |
|---|---|---|
| (0, 0, 1) floor | (1, 0, 0) | (0, −1, 0) |
| (0, 0, −1) ceiling | (1, 0, 0) | (0, −1, 0) |
| (1, 0, 0) west wall | (0, 1, 0) | (0, 0, −1) |
| (−1, 0, 0) east wall | (0, 1, 0) | (0, 0, −1) |
| (0, 1, 0) south wall | (1, 0, 0) | (0, 0, −1) |
| (0, −1, 0) north wall | (1, 0, 0) | (0, 0, −1) |

Both axes are then turned by the rotation in degrees. For each axis, let a be its part along the coordinate that s uses and b its part along the coordinate that t uses. The new parts are

- a′ = a · cos r − b · sin r
- b′ = a · sin r + b · cos r

The turned axes S and T are divided by the scales. A scale of 0 counts as 1. The place in the texture, in pixels, is

- s = p · S / xscale + xoffset
- t = p · T / yscale + yoffset

**Texture, Valve 220.** The line gives the axes itself:

`TEXTURE [ sx sy sz xoffset ] [ tx ty tz yoffset ] rotation xscale yscale`

The rotation is there for the editor only; the axes already contain it. The formulas for s and t are the same as above. Half-Life's compiler uses this form if `mapversion` is 220 or more.

**Numbers at the end.** In Quake II three whole numbers may follow: the contents of the brush (such as water or ladder), the flags of the surface (such as sky or see-through) and a value. If they are missing, the settings stored with the texture apply. q3map2 uses only one bit of the first number, the mark for details, and skips the other two.

**Curved surfaces.** Quake III Arena puts a patch in place of a brush:

`{ patchDef2 { TEXTURE ( width height 0 0 0 ) ( … ) } }`

The first list has five numbers, of which q3map2 uses the first two. The block that follows has `width` groups in round brackets. Each group has `height` points `( x y z s t )`. The texture coordinates are fractions of the texture here, not pixels. TrenchBroom calls the first number the height and the second the width, but reads them in the same order.

**Brush primitives.** The word `brushDef` and another pair of curly brackets stand around the lines, which have the form

`( x y z ) ( x y z ) ( x y z ) ( ( a b c ) ( d e f ) ) TEXTURE contents flags value`

The two rows give the texture place as s = a · x + b · y + c and t = d · x + e · y + f. Here x and y are measured on the plane along two axes that follow from its normal: with R = atan2(ny, nx), the x axis is (−sin R, cos R, 0). The y axis lies in the plane at right angles to it and points down. A file may not mix brush primitives and classic brushes; q3map2 stops with an error.

q3map2 puts `textures/` in front of every texture name.

## Open questions and notes

- The meaning of the last three numbers in the list of a patch isn't explained in the sources that were read.
- TrenchBroom's authors note that the extra number of Hexen II is not understood.
- q3map2 knows the word `terrainDef` but doesn't read what follows.
- The renaming of Worldcraft to Valve Hammer Editor is told in Wikipedia's article on GoldSrc.

## Sources

- [MAP.C](https://github.com/id-Software/Quake-Tools/blob/c0d1b91c74eb654365ac7755bc837e497caaca73/qutils/QBSP/MAP.C)
- [map.c](https://github.com/id-Software/Quake-2-Tools/blob/707e849167cb520a5592aa2181308ab947f2a2fd/bsp/qbsp3/map.c)
- [map.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/map.c)
- [patch.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/patch.c)
- [brush.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/brush.c)
- [surface.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/surface.c)
- [brush_primit.c](https://github.com/id-Software/GtkRadiant/blob/0991a5ce8b8ccb86a5b0d54c089369d84f53dc10/tools/quake3/q3map2/brush_primit.c)
- [map.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qcsg/map.c)
- [textures.c](https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/utils/qcsg/textures.c)
- [StandardMapParser.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/StandardMapParser.cpp)
- [MapFileSerializer.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/MapFileSerializer.cpp)
- [GoldSrc](https://en.wikipedia.org/wiki/Worldcraft)
