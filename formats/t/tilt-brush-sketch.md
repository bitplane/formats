---
id: tilt-brush-sketch
name: "Tilt Brush and Open Brush sketch"
also_known_as: ["TILT", "Open Brush sketch"]
kinds: ["3D model or scene"]
extensions: ["tilt"]
mime_types: []
platforms: ["Windows"]
developers: ["Google"]
first_released: "<=2016"
date_basis: "sourced limit: the release of Tilt Brush"
registry_ids:
  just_solve: "Tilt_Brush"
  pronom: ["fmt/2073"]
  wikidata: ["Q125364051"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Tilt Brush and Open Brush sketch

The file of Tilt Brush, Google's program for painting in the air with a virtual reality headset, and of Open Brush, which goes on from it since Google opened the source in 2021. It stores the strokes as the hand made them, with position, orientation and pressure. The surface that one sees is not in the file; the program builds it from the kind of brush.

## How to recognise it

The bytes `tilT` stand at the beginning, then a 16-bit header size of 16 and a ZIP archive behind the header.

## Versions and variants

The toolkit from Google also accepts a folder with the same files in place of one packed file.

## What opens it

| Program | What it does |
|---|---|
| Open Brush | free and open-source successor of Tilt Brush |
| Tilt Brush Toolkit | Google's own Python code; reads and writes sketches |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Open Brush file format, documentation of Open Brush](https://docs.openbrush.app/developer-notes/open-brush-file-format)
- [tilt.py of the Tilt Brush Toolkit](https://github.com/googlevr/tilt-brush-toolkit/blob/a00160639c0b231fd2acd1a05f85084d9970c353/Python/tiltbrush/tilt.py): reader and writer
- [unpack.py of the same toolkit](https://github.com/googlevr/tilt-brush-toolkit/blob/a00160639c0b231fd2acd1a05f85084d9970c353/Python/tiltbrush/unpack.py): turns a sketch into a folder and back
- [Tilt Brush, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Tilt_Brush)

## Samples

- In Google's source: [`OneStroke.tilt`](https://github.com/googlevr/tilt-brush/blob/c5fb8671934fe4f164ce315c675367d46267b1b5/Assets/Scripts/Export/Tests/OneStroke.tilt) (25,408 bytes), [`Intro_Sketch_Simple.tilt`](https://github.com/googlevr/tilt-brush/blob/c5fb8671934fe4f164ce315c675367d46267b1b5/Support/Sketches/Intro/Intro_Sketch_Simple.tilt) (3,107,396) and [`sketch1.tilt`](https://github.com/googlevr/tilt-brush-toolkit/blob/a00160639c0b231fd2acd1a05f85084d9970c353/tests/data/sketch1.tilt) (53,287)

## Original software

- [Tilt Brush at Steam](https://store.steampowered.com/app/327140/), Google, 5 April 2016, Windows, free
- [Source of Tilt Brush](https://github.com/googlevr/tilt-brush/tree/c5fb8671934fe4f164ce315c675367d46267b1b5), Google
- [Open Brush, older builds](https://archive.org/details/openbrushwinbuilds), Icosa Foundation, Windows, free
- [Source of Open Brush](https://github.com/icosa-foundation/open-brush/tree/bab2f7291f0e26fb09c74f31a94511f67eb29342)

## Related formats

None known.

## Technical specification

All numbers are little-endian. The header stands in front of an ordinary ZIP archive.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `tilT` |
| 4 | 2 | header size, 16 |
| 6 | 2 | header version, 1 |
| 8 | 4 | reserved |
| 12 | 4 | reserved |

The archive holds a thumbnail, `metadata.json` and `data.sketch`. The JSON file has among others `BrushIndex`, a list of the identifiers of the brushes in use, the authors, the placing of the scene and of the thumbnail camera (translation, rotation as four numbers, scale), and the models that were brought in.

`data.sketch`

| Size | Meaning |
|---|---|
| 4 | marker |
| 4 | version |
| 4 | reserved |
| 4 | size of extra header data, n |
| n | extra header data |
| 4 | number of strokes (signed) |

Each stroke:

| Size | Meaning |
|---|---|
| 4 | index into `BrushIndex` (signed) |
| 16 | colour: four floats for red, green, blue and alpha, 0 to 1 |
| 4 | size of the brush, float, in decimetres |
| 4 | mask of the extensions of the stroke |
| 4 | mask of the extensions of the control points |
| varies | one item for each bit that is set in the mask of the stroke, lowest bit first |
| 4 | number of control points (signed) |
| varies | the control points |

An item for one of the lower 16 bits has 4 bytes. An item for one of the upper 16 bits begins with a 32-bit size and has so many bytes. A reader can therefore pass over what it does not know. Known bits:

| Bit | Item |
|---|---|
| 1 | flags; the lowest bit joins the stroke to the group of the one before |
| 2 | scale, float; the size of the brush is multiplied by it |
| 4 | group number |
| 8 | seed for the random numbers of the brush |

Each control point has a position as three floats, an orientation of the hand controller as a quaternion of four floats in the order x, y, z, w, and 4 bytes for each bit in its mask: bit 1 is the pressure as a float from 0 to 1, bit 2 a time in milliseconds.

## Open questions and notes

Both descriptions come from the makers. No independent reader was looked for. Neither text says which way the axes point.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tilt_Brush>
- [Open Brush file format, documentation of Open Brush](https://docs.openbrush.app/developer-notes/open-brush-file-format)
- [tilt.py of the Tilt Brush Toolkit](https://github.com/googlevr/tilt-brush-toolkit/blob/a00160639c0b231fd2acd1a05f85084d9970c353/Python/tiltbrush/tilt.py)
- [unpack.py of the same toolkit](https://github.com/googlevr/tilt-brush-toolkit/blob/a00160639c0b231fd2acd1a05f85084d9970c353/Python/tiltbrush/unpack.py)
- [Tilt Brush, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Tilt_Brush)
