---
id: jfire-editor2d
name: "JFire Editor2D drawing and voucher"
also_known_as: ["NightLabs Editor2D"]
kinds: ["vector"]
extensions: ["e2d", "v2d", "e2t"]
mime_types: ["application/x-nightlabs-editor2d", "application/x-nightlabs-jfire-voucher", "application/x-nightlabs-editor2dtemplate"]
platforms: []
developers: ["NightLabs"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright line of the source code says 2004-2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# JFire Editor2D drawing and voucher

Drawings and voucher designs from the graphical editor of JFire, a free business system written in Java. A file is a ZIP archive with one XML file for the drawing and a folder for its pictures.

## How to recognise it

A ZIP archive whose entries are `meta-inf/`, `meta-inf/manifest.properties`, `meta-inf/manifest.xml`, `content.xml` and, if there are pictures, `images/`. The small file `manifest.properties` is not compressed and comes first, so the text `media-type=application/x-nightlabs-` can be read near the start of the file.

## Versions and variants

| Ending | Content | Media type |
|---|---|---|
| `.e2d` | drawing | `application/x-nightlabs-editor2d` |
| `.e2t` | template for a drawing | `application/x-nightlabs-editor2dtemplate` |
| `.v2d` | design of a voucher | `application/x-nightlabs-jfire-voucher` |

The source code writes version `0.9.6`.

## What opens it

| Program | What it does |
|---|---|
| [JFire Editor2D](https://github.com/hothing/JFire) | the original program, as source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XStreamFilter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/iofilter/XStreamFilter.java), which reads and writes the archive
- [ManifestWriter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/iofilter/ManifestWriter.java), the list of contents
- [VoucherXStreamFilter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/JFireVoucherEditor2D/src/org/nightlabs/jfire/voucher/editor2d/iofilter/VoucherXStreamFilter.java), the voucher type
- [Editor2DFactoryImpl.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/impl/Editor2DFactoryImpl.java), shapes as text

## Samples

None recorded yet.

## Original software

JFire by NightLabs. The code is under the LGPL.

## Related formats

- [SVG](../s/scalable-vector-graphics.md), which the same editor can write

## Technical specification

From the source code of the editor; no file was seen.

**`meta-inf/manifest.properties`** has two lines, `media-type=` and `version=`, in ISO 8859-1.

**`meta-inf/manifest.xml`** has the namespace `http://jfire.nightlabs.org/editor2d/manifest`. After the version comes a `manifest:file-entry` for the whole document (path `/`), one for `content.xml` and one for each picture, each with a media type and a path. The reader stops with an error if a picture named here is missing.

**`content.xml`** is UTF-8. It is not a designed format: the Java library XStream writes the objects of the program with their fields, so the element names are the names of classes and fields in the source code. The main ones:

- The root object holds the current page, the resolution of the drawing, the zoom, the rulers and the last number given to an object
- Pages contain layers, and layers contain objects
- Each object has `id`, `name` (in several languages), `x`, `y`, `width`, `height`, `rotation` in degrees, `visible` and `editable`. The numbers for place and size are whole dots at the resolution of the drawing
- Shapes also have `fill`, `fillColor`, `lineColor`, `lineWidth`, `lineStyle`, `showStroke` and `originalShape`
- A shape or text can also have its own transformation, `affineTransform`
- Texts have `fontName`, `fontSize`, `bold` and `italic`

**Outlines** are written as one text of drawing steps. Each step is the letter `T` and a digit, then its coordinates, separated by blanks:

| Step | Coordinates | Meaning |
|---|---|---|
| `T0` | x y | go to a point |
| `T1` | x y | line |
| `T2` | x1 y1 x y | quadratic curve |
| `T3` | x1 y1 x2 y2 x y | cubic curve |
| `T4` | none | close the outline |

The digits are Java's own [numbers for the parts of a path](https://docs.oracle.com/javase/8/docs/api/constant-values.html).

**Transformations** are six numbers separated by commas, in the order of Java's [getMatrix](https://docs.oracle.com/javase/8/docs/api/java/awt/geom/AffineTransform.html): x scale, y shear, x shear, y scale, x shift, y shift.

**Pictures** lie in `images/` in their original format and without an ending. The name is the MD5 sum of the picture's data: its 16 bytes are written as signed decimal numbers one after the other, with minus signs and nothing in between. A picture used twice is stored once.

## Open questions and notes

- The entries can stand in any order; the reader allows for it

## Sources

- [XStreamFilter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/iofilter/XStreamFilter.java)
- [ManifestWriter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/iofilter/ManifestWriter.java)
- [VoucherXStreamFilter.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/JFireVoucherEditor2D/src/org/nightlabs/jfire/voucher/editor2d/iofilter/VoucherXStreamFilter.java)
- [Editor2DFactoryImpl.java](https://github.com/hothing/JFire/blob/495ad9ecbf19bc53bcb1d0f9e086331316d44879/org.nightlabs.editor2d/src/org/nightlabs/editor2d/impl/Editor2DFactoryImpl.java)
