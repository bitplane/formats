---
id: mobile-3d-graphics-m3g
name: "Mobile 3D Graphics (M3G)"
also_known_as: ["JSR 184 scene", "JSR-184"]
kinds: ["3D model or scene", "animation"]
extensions: ["m3g"]
mime_types: ["application/m3g"]
platforms: ["Java ME", "Symbian"]
developers: ["Nokia", "Java Community Process"]
first_released: "2003"
date_basis: "Standardised as JSR 184 on 22 December 2003 ([Wikipedia](https://en.wikipedia.org/wiki/Mobile_3D_Graphics_API))"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Mobile 3D Graphics (M3G)

M3G is the scene format of the 3D interface for Java phones, JSR 184. Many phone games of the 2000s keep their models, textures and animations in it. A file is a list of numbered objects – meshes, cameras, lights, images, movements – that refer to each other by number; each kind of object matches a class of the programming interface.

Nokia developed it. Its engine was released as open source through the Symbian Foundation, so the original loader can be read.

## How to recognise it

- The first twelve bytes are `AB 4A 53 52 31 38 34 BB 0D 0A 1A 0A`: the letters `JSR184` between two bytes with the top bit set, then line ends as in a PNG file.
- Some games by Fishlabs swap a stretch at the start with the same number of bytes at the end, in reverse order. Such a file *ends* with the twelve bytes backwards.

## Versions and variants

- Version 1.0 is the number that the loader demands in the header; the interface reached 1.1 in 2005 without a new number in the files that we know of. Version 2.0 was drafted as JSR 297 in 2009. Whether it changed the file format was not checked.

## What opens it

| Program | What it does |
|---|---|
| m3gcore | Nokia's own engine and loader in C, open source |
| PyM3G | Python library that reads and writes the objects |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [m3g_loader.c](https://github.com/toaarnio/m3gcore/blob/1b921b3ae476b27d7359083babcbfab81d6e532f/src/m3g_loader.c), the loader of Nokia's engine: the source for the layout below.
- PyM3G: [reader.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/reader.py) and one file for each object, for example [mesh.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/objects/mesh.py), [vertex_array.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/objects/vertex_array.py); names of the constants in [util.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/util.py).
- The specification belongs to [JSR 184](https://jcp.org/en/jsr/detail?id=184). It was not opened for this page.

## Samples

None recorded yet.

## Original software

- [M3G Tools](https://archive.org/details/M3G-Tools) (Wizzer Works, 2006 to 2008, Windows): a viewer and a converter for FBX files

This is a program of another maker; Nokia's own was not looked for. It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian; floats have 32 bits; a flag is one byte. Colours stand as red, green, blue and, where there are four bytes, alpha.

**Sections.** After the twelve bytes come sections until the end of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | compression: 0 none, 1 zlib |
| 1 | 4 | length of the whole section including these 9 bytes and the checksum |
| 5 | 4 | length of the content when unpacked |
| 9 | ? | content: objects one after the other |
|  | 4 | Adler-32 checksum of the section, from its first byte up to here, as stored |

The first section begins with the header object. References to other files are allowed only in the second section, and only if the header announces them. The scene follows.

**Objects.** One byte for the kind, 32 bits for the length of what follows, and the content. Objects are numbered from 1 in the order in which they stand, and the header is number 1. So 0 means "none", and an object may only refer to one that came before it.

| Kind | Object | Content |
|---|---|---|
| 0 | Header | version (two bytes, 1 and 0), flag for outside references, size of the file, size with everything that belongs to it, text with a zero at the end |
| 1 | AnimationController | speed, weight, start and end of the active time, reference time of the sequence (float) and of the world |
| 2 | AnimationTrack | number of the keyframes, of the controller, and what is moved |
| 3 | Appearance | layer (one byte), then numbers of compositing mode, fog, polygon mode and material, then a count and numbers of textures |
| 4 | Background | colour, image, two bytes for repetition, crop x, y, width and height, flags for clearing depth and colour |
| 5 | Camera | one byte: 48 free matrix (16 floats), 49 parallel, 50 perspective (angle of view, aspect, near, far) |
| 6 | CompositingMode | four flags (test and write depth, write colour and alpha), blending, smallest alpha (one byte), two floats of depth offset |
| 7 | Fog | colour (three bytes), kind: 80 with one float of density, 81 with near and far |
| 8 | PolygonMode | three bytes (culling, shading, which way a front face turns), three flags |
| 9 | Group | count and numbers of the children |
| 10 | Image2D | format, flag "changeable", width, height; if not changeable also a palette and pixels, each with its length first |
| 11 | TriangleStripArray | see below |
| 12 | Light | three floats of attenuation, colour (three bytes), kind, intensity, angle and exponent of the spot |
| 13 | Material | ambient (3 bytes), diffuse (4), emissive (3), specular (3), shininess (float), flag |
| 14 | Mesh | number of the vertex buffer, count, and for each part the numbers of its triangle strips and its appearance |
| 15 | MorphingMesh | a mesh, then a count and for each target a vertex buffer and a weight |
| 16 | SkinnedMesh | a mesh, then the skeleton group, a count, and for each entry: bone, first vertex, count of vertices, weight as a whole number |
| 17 | Texture2D | image, blend colour (three bytes), five bytes: blending, wrapping in two directions, two filters |
| 18 | Sprite | image, appearance, flag "scaled", crop x, y, width, height |
| 19 | KeyframeSequence | see below |
| 20 | VertexArray | see below |
| 21 | VertexBuffer | see below |
| 22 | World | a group, then the numbers of the active camera and the background |
| 255 | external reference | address of another file, zero at the end |

Objects share a common beginning. All except the header and the outside references start with a user number, a count and list of animation tracks, and a count of user parameters (number, length, bytes). What can be moved – textures and everything that stands in the scene – goes on with a flag and, if it is set, shift, scale, angle and axis (3 + 3 + 1 + 3 floats), then a second flag and a matrix of 16 floats, row by row. What stands in the scene adds two flags (draw, pick), one byte of alpha, a 32-bit mask, and a flag for alignment: two bytes for the targets of the Z and Y axes and two numbers of reference objects.

**VertexArray**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | size of a component in bytes: 1 or 2, signed |
| 1 | 1 | components in each vertex, 2 to 4 |
| 2 | 1 | encoding: 0 plain, 1 each value is the difference to the vertex before |
| 3 | 2 | count of vertices |
| 5 | ? | the values |

**VertexBuffer.** Default colour (4 bytes); number of the array of positions with three floats of shift and one of scale; numbers of the arrays of normals and colours; a count, and for each set of texture coordinates the number of its array, shift and scale. The real coordinate is value × scale + shift.

**TriangleStripArray.** One byte for the encoding. With 0, 1 and 2 the vertices run on without a list and only the first index is given, in 4, 1 or 2 bytes. With 128, 129 and 130 a 32-bit count follows and then the indices, in 4, 1 or 2 bytes each. In both cases a count and the lengths of the strips, 32 bits each, come last.

**KeyframeSequence.** Interpolation, repetition and encoding (a byte each); duration, first and last valid key, components in a key, count of keys (32 bits each). With encoding 0 follow time and floats for each key. With 1 and 2 come first a shift and a scale for each component, then for each key the time and one or two bytes for each component; the value is shift + scale × number / 255 or 65535.

**Constants of Image2D:** 96 alpha, 97 luminance, 98 luminance and alpha, 99 RGB, 100 RGBA. With a palette a pixel is one byte and the palette has at most 256 colours of that format.

## Open questions and notes

- PyM3G reads the colours of background, light and fog as floats and leaves out the kind of the light; Nokia's loader reads bytes. The page follows Nokia.
- PyM3G also knows 32-bit floats as a third size of vertex components; Nokia's loader takes every size other than 1 as two bytes.

## Sources

- [m3g_loader.c](https://github.com/toaarnio/m3gcore/blob/1b921b3ae476b27d7359083babcbfab81d6e532f/src/m3g_loader.c)
- [reader.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/reader.py)
- [mesh.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/objects/mesh.py)
- [vertex_array.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/objects/vertex_array.py)
- [util.py](https://github.com/Zi9/PyM3G/blob/f03062e84e61fb331478fd4f8ed2be345fad4170/PyM3G/util.py)
- [JSR 184](https://jcp.org/en/jsr/detail?id=184)
