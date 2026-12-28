---
id: indesign-idml
name: "InDesign Markup Language (IDML)"
also_known_as: ["IDML", "Adobe InDesign Markup Language", "InDesign Snippet", "ICML", "InCopy document"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["idml", "idms", "icml", "icmt", "icma", "icap", "idap"]
mime_types: ["application/vnd.adobe.indesign-idml-package"]
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: ["Q105857657"]
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "date"]
---

# InDesign Markup Language (IDML)

The open form of Adobe InDesign documents, for exchange and for older versions of the program. It is a ZIP archive with XML files that hold pages, frames, outlines, texts, styles and colours. InDesign CS4 was the first version with it. Adobe published a specification with a schema.

Single parts of a document are written as one XML file without an archive: snippets (`.idms`), InCopy stories (`.icml`, templates `.icmt`) and InCopy assignments (`.icma`). There are also packages: `.icap` for InCopy and `.idap` for InDesign ([Wikipedia](https://en.wikipedia.org/wiki/Adobe_InDesign)). What is inside them was not checked.

## How to recognise it

A ZIP archive (starts with `PK`). Its first entry is called `mimetype`, isn't compressed and contains `application/vnd.adobe.indesign-idml-package`. The archive also has a `designmap.xml`.

The single files are XML and have a line `<?aid … ?>` near the start:

| Kind | Line |
|---|---|
| snippet | `<?aid SnippetType="PageItem"?>` |
| InCopy story | `<?aid SnippetType="InCopyInterchange"?>` |
| InCopy assignment | `<?aid type="assignment"?>` |

## Versions and variants

The attribute `DOMVersion` gives the version of the format. It follows the inner version of InDesign. The specification is for version 8.0, which belongs to CS6, but its schema and examples still say `7.0`.

An older format, [InDesign Interchange](../i/indesign-interchange.md) (`.inx`), came with InDesign CS2 and was also XML. Adobe replaced it because it was hard to read and write outside the program.

## What opens it

| Program | What it does |
|---|---|
| [Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/plugins/import/idml/importidml.cpp) (C++) | opens `.idml` and `.idms` |
| [SimpleIDML](https://github.com/Starou/SimpleIDML/blob/842ec1b9ddfad0e9061f042d020cb26774514420/src/simple_idml/components.py) (Python) | takes packages apart and puts them together |
| [craft-libs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/idml/README.md) (Rust, partly AI-written) | reads and writes `.idml` and `.icml` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IDML File Format Specification, version 8.0](https://web.archive.org/web/20210601125047/http://wwwimages.adobe.com/content/dam/acom/en/devnet/indesign/sdk/cs6/idml/idml-specification.pdf) by Adobe (2012, archive copy): the whole format with its schema. Adobe has taken the original offline.
- [The importer of Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/plugins/import/idml/importidml.cpp): a reader written on its own.
- [SimpleIDML's parts](https://github.com/Starou/SimpleIDML/blob/842ec1b9ddfad0e9061f042d020cb26774514420/src/simple_idml/components.py): places and matrices in short comments.
- [InCopy](http://fileformats.archiveteam.org/wiki/InCopy) on the file formats wiki: the endings of the InCopy files, old and new.

## Samples

None recorded yet.

## Original software

- [Adobe InDesign on Wikipedia](https://en.wikipedia.org/wiki/Adobe_InDesign).

## Related formats

- [Adobe InDesign document (INDD)](../i/indesign-indd.md): the binary documents of the same program.
- [InDesign Interchange (INX)](../i/indesign-interchange.md): the older XML form.
- [Scribus](../s/scribus.md): the documents of a program that opens these files.
- [DesignCraft document](../d/designcraft.md): another layout program with its own format.
- [Adobe UCF](../a/adobe-ucf.md): the kind of ZIP package that this format uses.

## Technical specification

**Archive.**

| Name | Content |
|---|---|
| `mimetype` | the kind of the file, first and not compressed |
| `designmap.xml` | the start: names all other files and gives the order of the spreads and layers |
| `Resources/Graphic.xml` | colours, gradients, inks and kinds of lines |
| `Resources/Fonts.xml`, `Styles.xml`, `Preferences.xml` | fonts, styles and settings |
| `MasterSpreads/` | the master pages |
| `Spreads/` | one file per spread, with pages, frames and outlines |
| `Stories/` | one file per text |
| `XML/` | tags and XML content of the document |
| `META-INF/container.xml` | names the start file |

In `designmap.xml`, elements such as `idPkg:Spread` have an attribute `src` with the name of the file. Every object has a name in the attribute `Self`, and others point to it with this name.

**Coordinates.** The unit is always the point, 72 to the inch. x grows to the right and y downwards. The origin of a spread is in its middle: pages on the right begin there, pages on the left end there, and the middle of the pages' height is at 0.

Every object has its own coordinates and a matrix `ItemTransform` with six numbers *a b c d tx ty* that leads to those of the object around it: x′ = *a*·x + *c*·y + *tx*, y′ = *b*·x + *d*·y + *ty*. `GeometricBounds` of a page has the order top, left, bottom, right.

**Outlines.** `Rectangle`, `Oval`, `Polygon`, `GraphicLine` and `TextFrame` all have their shape in `Properties/PathGeometry`:

- `GeometryPathType` is one part; `PathOpen` says if it is open.
- `PathPointArray` holds its points as `PathPointType`, each with `Anchor`, `LeftDirection` (handle on the way in) and `RightDirection` (handle on the way out). All three are complete positions, x and y with a space between them.

Between two points runs a cubic curve. Areas are filled by the nonzero winding rule. `Group` holds more objects.

**Pictures.** `Image`, `EPS`, `PDF`, `WMF` and `PICT` always lie inside a frame and have their own matrix. The picture file is usually outside, and `Link` names it in `LinkResourceURI`. If it is embedded, it is in `Properties/Contents` as base64.

**Colours.** `Color` has `Model` (`Process`, `Spot` or `Registration`), `Space` and `ColorValue`. CMYK values go from 0 to 100, RGB values from 0 to 255, and Lab values are written as they are. `Gradient` is `Linear` or `Radial` and has `GradientStop` elements with a colour, the place (0 to 100) and the middle to the next one (13 to 87). `Tint` is a part of another colour, in percent.

**Text.** A `TextFrame` names its story in `ParentStory`. The story has `ParagraphStyleRange`, in it `CharacterStyleRange`, and in that the text in `Content`.

**Preview.** Snippets and `designmap.xml` can hold an XMP text with a small picture as JPEG in base64. Scribus shows it when choosing a file.

## Open questions and notes

- The specification speaks of `PathPoint` with an attribute `PathPointAnchor` in its text, but its examples have `PathPointType` and `Anchor`. Scribus reads the names of the examples.
- For rotations, the specification calls the matrix *cos sin −sin cos* counterclockwise. Its own table a page later gives 0 1 −1 0 as a turn by 90 degrees clockwise, which fits an axis that points down. A later example has *cos −sin sin cos* for a counterclockwise turn, which fits too.
- Scribus doesn't read WMF pictures or placed InDesign pages from these files.
- Version 8.0 is the last specification found. Newer versions of InDesign write higher numbers, and their additions were not looked at.
- Still to find: the date of InDesign CS4

## Sources

- Date: no source
- [IDML File Format Specification, version 8.0](https://web.archive.org/web/20210601125047/http://wwwimages.adobe.com/content/dam/acom/en/devnet/indesign/sdk/cs6/idml/idml-specification.pdf)
- [The importer of Scribus](https://github.com/scribusproject/scribus/blob/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/plugins/import/idml/importidml.cpp)
- [SimpleIDML's parts](https://github.com/Starou/SimpleIDML/blob/842ec1b9ddfad0e9061f042d020cb26774514420/src/simple_idml/components.py)
- [InCopy](http://fileformats.archiveteam.org/wiki/InCopy)
