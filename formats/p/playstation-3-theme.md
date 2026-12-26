---
id: playstation-3-theme
name: "PlayStation 3 theme (P3T)"
also_known_as: ["P3T", "P3TF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["p3t"]
mime_types: []
platforms: ["PlayStation 3"]
developers: ["Sony"]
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
needs: ["date", "samples", "official document"]
---

# PlayStation 3 theme (P3T)

A theme for the menu of the PlayStation 3: wallpapers, icons, pointers and sounds. The file is a tree of elements like an XML file, written in binary, with the pictures behind it.

## How to recognise it

`P3TF` at the start.

## Versions and variants

- Plain theme: the wallpapers are JPEG files
- Dynamic theme: the wallpaper is a moving 3D scene in a file of its own, which begins with `RAFO` after unpacking and has the same layout
- Themes from the shop come locked: a package (PKG) holds the theme as an `.edat` file, which needs a licence file (`.rap`) to open. [formats.md](https://github.com/jwfeniello/dynamicthemer/blob/98005d090430d7ebca2cc36a26f0a4ceee18f604/docs/formats.md) describes both

## What opens it

| Program | What it does |
|---|---|
| - [ps3theme-p3t-extract](https://github.com/hoshsadiq/ps3theme-p3t-extract) | takes everything out |
| - [dynamicthemer](https://github.com/jwfeniello/dynamicthemer) | takes everything out, also from dynamic themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ps3theme-p3t-extract, [Extractor.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Extractor.php), [Element.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Element.php), [Attribute.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Attribute.php) and [Header.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Header.php): code of a reader
- dynamicthemer, [p3t_unpack.py](https://github.com/jwfeniello/dynamicthemer/blob/98005d090430d7ebca2cc36a26f0a4ceee18f604/tools/p3t_unpack.py): code of a second reader
- dynamicthemer, [formats.md](https://github.com/jwfeniello/dynamicthemer/blob/98005d090430d7ebca2cc36a26f0a4ceee18f604/docs/formats.md): all the layers of a dynamic theme, from the package of the shop to the 3D scene

## Samples

None recorded yet.

## Original software

- Theme tools for the PlayStation 3

## Related formats

- [PlayStation GIM (PSP / PS3)](../p/playstation-gim.md), the icons
- [PlayStation 3 GTF](../p/playstation-3-gtf.md), the textures of dynamic themes
- [JPEG](../j/jpeg.md), the wallpapers

## Technical specification

Numbers have 4 bytes, high byte first.

| Offset | Meaning |
| --- | --- |
| 0 | `P3TF` or `RAFO` |
| 4 | version |
| 8, 12 | place and size of the tree |
| 16, 20 | place and size of the table of identifiers |
| 24, 28 | place and size of the texts |
| 32, 36 | place and size of the whole numbers |
| 40, 44 | place and size of the floats |
| 48, 52 | place and size of the files |

**The tree.** The first element is at the start of the tree. All places in it are counted from there, and 0xFFFFFFFF means "none".

| Offset | Meaning |
| --- | --- |
| 0 | name, as a place in the texts, ends with 0 |
| 4 | number of attributes n |
| 8 | parent |
| 12, 16 | the element before and after it on the same level |
| 20, 24 | first and last child |
| 28 | n attributes of 16 bytes |

**An attribute:** name (place in the texts), kind, a, b.

| Kind | Value |
| --- | --- |
| 1 | whole number a |
| 2 | float, the four bytes of a |
| 3 | text at a in the texts, b bytes long |
| 4 | b whole numbers from number a of the table |
| 5 | b floats from number a of the table |
| 6 | file at a in the files, b bytes long |
| 7 | identifier: a is a place in its table. There are 4 bytes with the place of the element, then the name, ending with 0 |
| 8 | points to an element by its identifier, stored like 7 |

**The files:**

- `bgimage` is a wallpaper: JPEG. If the element has an attribute `anim`, it is a dynamic one: 8 bytes, the first four `_RAF`, then a zlib stream that gives a `RAFO` file.
- `se` is a sound (VAG).
- Everything else, such as icons, pointers and the picture of `notification`, is a zlib stream that gives a GIM picture, high byte first, mostly with 4 bytes for each pixel in the order red, green, blue, alpha.

## Open questions and notes

- The first reader knows the kinds 1, 2, 3, 6 and 7 only.
- The parts of a `RAFO` scene (models, bones, movement, scripts) aren't described here.

## Sources

- Date: no source
- [Extractor.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Extractor.php)
- [Element.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Element.php)
- [Attribute.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Attribute.php)
- [Header.php](https://github.com/hoshsadiq/ps3theme-p3t-extract/blob/158980d688220a257f5cc638d8e3824acc9cca0e/src/P3TExtractor/Header.php)
- [p3t_unpack.py](https://github.com/jwfeniello/dynamicthemer/blob/98005d090430d7ebca2cc36a26f0a4ceee18f604/tools/p3t_unpack.py)
