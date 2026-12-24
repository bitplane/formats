---
id: sweet-home-3d-sh3t
name: "SH3T texture library (Sweet Home 3D)"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["sh3t"]
mime_types: []
platforms: ["Windows", "Mac OS X", "Linux"]
developers: ["eTeks"]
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
needs: ["date"]
---

# SH3T texture library (Sweet Home 3D)

Collections of textures for walls and floors in Sweet Home 3D, a program for planning rooms. A file is a ZIP archive with pictures and a list of their names and sizes.

## How to recognise it

It is a ZIP file, which starts with `PK`, and has a file `PluginTexturesCatalog.properties` in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Sweet Home 3D](https://www.sweethome3d.com/) | installs the libraries and uses the textures |
| Textures Library Editor | makes and changes the libraries; from the same author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Textures import](http://www.sweethome3d.com/importTextures.jsp), Sweet Home 3D
- [`DefaultTexturesCatalog.PropertyKey`](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/io/DefaultTexturesCatalog.PropertyKey.html), Sweet Home 3D's description for programmers
- [TrID's list](https://mark0.net/soft-trid-deflist-s.html)

## Samples

[Textures import](http://www.sweethome3d.com/importTextures.jsp) has two libraries with 57 and 340 textures, under the licence CC BY.

## Original software

None recorded yet.

## Related formats

- [Sweet Home 3D home (SH3D)](../s/sweet-home-3d-sh3d.md): the homes drawn with the same program

## Technical specification

From the maker's description for programmers. The list is a Java properties file: text with one `key=value` on a line. There can be further files for other languages. Each texture has a number:

| Property | Contents |
|---|---|
| id | its identifier. May be left out |
| name | its name |
| category | the group in which it is shown |
| image | path of the picture in the archive, or an address |
| image digest | SHA-1 checksum of the picture in Base64. May be left out |
| width, height | its size in centimetres |
| creator | who made it. May be left out |

## Open questions and notes

How the names of the keys are spelled in the file, with the number, was not found in the pages read.

## Sources

- Date: no source
- [Textures import](http://www.sweethome3d.com/importTextures.jsp)
- [`DefaultTexturesCatalog.PropertyKey`](https://www.sweethome3d.com/javadoc/com/eteks/sweethome3d/io/DefaultTexturesCatalog.PropertyKey.html)
- [TrID's list](https://mark0.net/soft-trid-deflist-s.html)
