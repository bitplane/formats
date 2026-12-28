---
id: idea-factory-art2
name: "Idea Factory ART2"
also_known_as: ["ART2", "UNI2"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["uni"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Idea Factory"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the oldest of the games named here"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "second reader"]
---

# Idea Factory ART2

Pictures of PlayStation 2 games such as Asobi ni Iku yo!, Lost Aya Sophia, Hiiro no Kakera and Steady x Study. The reader files the games under the name Idea Factory. The pictures lie in containers with the ending `.uni`.

## How to recognise it

A picture begins with `ART2`, a newer container with `UNI2`.

## Versions and variants

Older containers have no signature.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ideaFactory.gd) (GDScript) | unpacks the containers and converts pictures of 4 and 8 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `ideaFactory.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ideaFactory.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ART2` |
| 4 | 1 | bits for each pixel: 4, 8 or 16 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 16 | name in Shift JIS |
| 32 | | pixels, then the palette |

The palette of a picture with 8 bits has 256 times red, green, blue and alpha. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**`UNI2` container.** The number of files is at 8 and the start of the data at 16, in units of 2,048 bytes. The entries start at 2,048 and take 16 bytes: number of the file, start (in units of 2,048 bytes, counted from the start of the data), size in units of 2,048 bytes, size in bytes.

**Older container.** Entries of 4 bytes from the start of the file: number of the file (2 bytes) and size in units of 2,048 bytes (2 bytes). The data starts at 0xA000, one file after another.

## Open questions and notes

- For 4 bits the reader takes colours of 16 bits with red in the high bits. That is unusual for the PlayStation 2, which has red in the low bits. It wasn't possible to check this without a file.
- Pictures of 16 bits are saved by the reader without converting them.
- No other reader was found under this name in GARbro or Verviewer.
- Wikipedia lists Lost Aya Sophia, Steady x Study (both 2004) and Hiiro no Kakera (2006) among the games of Idea Factory for this console. Asobi ni Iku yo! was not found there
- Still to find: how pictures of 16 bits are stored

## Sources

- Date and maker: [Wikipedia: Idea Factory](https://en.wikipedia.org/wiki/Idea_Factory)
- [PS2 Visual Novel Tool, `ideaFactory.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ideaFactory.gd)
