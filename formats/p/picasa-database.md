---
id: picasa-database
name: "Picasa database and thumbnails"
also_known_as: ["PMP", "thumbindex.db", "Picasa thumbnail cache"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["pmp", "db"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Google"]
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
needs: ["date", "samples"]
---

# Picasa database and thumbnails

The store in which Google's picture manager Picasa kept its list of pictures, albums and faces, and small copies of all pictures. Each column of a table is a file of its own, and the small pictures lie one behind the other in large files.

## How to recognise it

- A `.pmp` file starts with the bytes CD CC CC 3F.
- `thumbindex.db` starts with 66 66 46 40.
- The files with small pictures, `thumbs_index.db`, `thumbs_0.db` and so on, start with CD CC CC 3F as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PicasaDBReader](https://github.com/skisoo/PicasaDBReader/blob/0fcb1fe3fb70ed3c536387d2fb938c18b7b0569b/src/PMPDB.java) (Java) | turns the tables into text and cuts out the faces |
| [picasaparser](https://github.com/sydp/picasaparser/blob/6e4f5163a671af250ed1a40d3c8c346cd87210fd/picasa_thumbs.py) (Python) | reads the list, the tables and the small pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- S. B. T., [Decoding Picasa's PMP format](https://sbktech.blogspot.com/2011/12)

## Samples

None recorded yet.

## Original software

- Picasa

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

All numbers have the low byte first.

**Table column (`imagedata_….pmp`, `albumdata_….pmp`, `catdata_….pmp`)**

The name is the table, `_` and the name of the column. The rows are counted from 0, and the same row in all files of a table belongs to the same picture.

| Place | Size | Meaning |
|---|---|---|
| 0 | 4 | CD CC CC 3F |
| 4 | 2 | kind of value |
| 6 | 2 | 1332 (hexadecimal) |
| 8 | 4 | 2 |
| 12 | 2 | kind of value again |
| 14 | 2 | 1332 (hexadecimal) |
| 16 | 4 | number of rows |
| 20 | – | the values |

Kinds: 0 and 6 text with a zero at the end, 1 and 7 number of four bytes, 2 date (eight bytes, floating point, days since 30 December 1899), 3 one byte, 4 number of eight bytes, 5 number of two bytes.

**List of files (`thumbindex.db`)**

66 66 46 40, the number of entries (4 bytes), then for each entry its name with a zero at the end, 26 bytes that nobody has explained, and the number of its folder (4 bytes). For a folder that number is FFFFFFFF. An empty name is a deleted picture or a face. The number of the entry is the row in the table `imagedata`.

**Small pictures (`bigthumbs`, `thumbs`, `thumbs2`, `previews`)**

- `…_index.db` starts with CD CC CC 3F and four bytes with no known meaning. Three lists follow, each with its count (4 bytes) and four bytes for each picture: one not known, the place, and the size.
- In the size only the lower three bytes count. The highest byte is the number of the file: 0 for `…_0.db`, 1 for `…_1.db`.
- `…_0.db` and so on hold the pictures as whole JPEG files, at the places given.

## Open questions and notes

- Google has published nothing about it. Everything was worked out by users.
- Picasa also left a text file `.picasa.ini` in each folder with stars, cuts and faces. It holds no pictures and is not described here.

## Sources

- Date: no source
- [S. B. T., December 2011](https://sbktech.blogspot.com/2011/12)
- [PicasaDBReader, PMPDB.java](https://github.com/skisoo/PicasaDBReader/blob/0fcb1fe3fb70ed3c536387d2fb938c18b7b0569b/src/PMPDB.java)
- [PicasaDBReader, Indexes.java](https://github.com/skisoo/PicasaDBReader/blob/0fcb1fe3fb70ed3c536387d2fb938c18b7b0569b/src/Indexes.java)
- [PicasaDBReader, PicasaFaces.java](https://github.com/skisoo/PicasaDBReader/blob/0fcb1fe3fb70ed3c536387d2fb938c18b7b0569b/src/PicasaFaces.java)
- [picasaparser, picasa_index.py](https://github.com/sydp/picasaparser/blob/6e4f5163a671af250ed1a40d3c8c346cd87210fd/picasa_index.py)
- [picasaparser, picasa_thumbs.py](https://github.com/sydp/picasaparser/blob/6e4f5163a671af250ed1a40d3c8c346cd87210fd/picasa_thumbs.py)
- [picasaparser, picasa_imagedata.py](https://github.com/sydp/picasaparser/blob/6e4f5163a671af250ed1a40d3c8c346cd87210fd/picasa_imagedata.py)
