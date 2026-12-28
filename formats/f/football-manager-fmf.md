---
id: football-manager-fmf
name: "Football Manager resource archive (FMF)"
also_known_as: ["FMF", "Resource Archive"]
kinds: ["document, catalogue or container"]
extensions: ["fmf", "qfm"]
mime_types: []
platforms: ["Windows"]
developers: ["Sports Interactive"]
first_released: "<=2008"
date_basis: "sourced limit: the maker introduced the archives with Football Manager 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["MIME type"]
---

# Football Manager resource archive (FMF)

An archive in which the Football Manager games keep groups of their files: pictures, fonts, screens, settings and, from Football Manager 2018 on, the parts of the 3D match too. People who make logos, faces and new looks for the game unpack these archives and make their own.

## How to recognise it

The file starts with the bytes `02 01`. Next come the letters `fmf` or, in some files, `tad`. In a newer kind the letters are `afe.`. The list of files near the end has a head with `02 01` and `fmf` again.

## Versions and variants

| Kind | List of files | Contents | Source |
|---|---|---|---|
| Football Manager 2009 to 2011 | zlib; names with 2 bytes for a letter | plain or zlib | Game Extractor |
| Football Manager 2020 | zlib; names with 1 byte for a letter, places and lengths with 8 bytes | plain or zlib | Game Extractor |
| starts with `fmf.`, Football Manager 27 | Zstandard | Zstandard | fm27-trainer |
| starts with `afe.`, Football Manager 26 and 27 | Zstandard | Zstandard, then encrypted | FMSuperScout, fm27-trainer |

What the kind with `tad` is for isn't known; it has 9 more bytes in its head.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | unpacks the kinds with zlib; names Football Manager 2009, 2010, 2011 and 2020 |
| [fmf_unpack.py](https://github.com/SemHiel2003/fm27-trainer/blob/9189043542202ab9f0c1eeb51a97bd6e983b448f/tools/fmf_unpack.py) | unpacks the kinds with Zstandard, both plain and encrypted |
| Resource Archiver | the maker's own program, unpacks and makes archives; see below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor, [`Plugin_FMF_FMF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_FMF_FMF.java): the older kinds
- fm27-trainer, [`fmf_unpack.py`](https://github.com/SemHiel2003/fm27-trainer/blob/9189043542202ab9f0c1eeb51a97bd6e983b448f/tools/fmf_unpack.py) and [`fmf.rs`](https://github.com/SemHiel2003/fm27-trainer/blob/9189043542202ab9f0c1eeb51a97bd6e983b448f/app/src/fmf.rs): the newer kinds
- FMSuperScout, [`fmf-format.md`](https://github.com/FMSuperScout/FMSuperScout/blob/bd5c6fe1b96e8190df821bdfc7cb6f09d7579b7a/docs/fmf-format.md): notes on lists of players saved by Football Manager 26
- [How to extract defaults and understanding the file structure](https://www.fmscout.com/a-fm18-tutorial-how-to-extract-defaults-and-understanding-file-structure.html), FM Scout: which archives of Football Manager 2018 hold what

## Samples

- In `Football Manager 2009.zip` of the item [Football Manager 2009](https://archive.org/details/football-manager-2009), in the folder `data`: `localised.fmf` (1,232 bytes), `ads.fmf` (74,487 bytes), `fonts.fmf` (140,952 bytes), `graphics.fmf` (356,078,851 bytes) and others
- In the folder `data` of [Football Manager 2010](https://archive.org/details/Football_Manager_2010_CSF): the same names, for example `advisors.fmf` (97,002 bytes)

## Original software

- [Resource Archiver 1.2](https://www.fmscout.com/i-647-Resource-Archiver-for-FM-2010.html), Windows, 2008, by Sports Interactive, at FM Scout: made for Football Manager 2009 and said to work for 2010 too. For later games it is in the Steam library of those who own the game, under Tools; every year has its own version

Games:

- [Football Manager 2009](https://archive.org/details/Football_Manager_2009_CSF), Windows, November 2008, the files as Steam gives them out
- [Football Manager 2009](https://archive.org/details/football-manager-2009), Windows, 2008
- [Football Manager 2010](https://archive.org/details/Football_Manager_2010_CSF), Windows, October 2009, the files as Steam gives them out
- [Football Manager 2010](https://archive.org/details/football-manager-2010), British edition, image of the disc

None of them was opened for this page.

## Related formats

- [Zstandard](https://datatracker.ietf.org/doc/html/rfc8878): the packing of the newer kinds

## Technical specification

All numbers are low byte first.

**Older kinds, by Game Extractor**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `02 01` |
| 2 | 3 | `fmf`, or `tad` with 9 more bytes after it |
| 5 | 4 | not known; 814 in the files the author saw. Its first byte reads as a full stop, so other sources write `fmf.` |
| 9 | 4 | place of the list, less 9 |

The offsets after 2 are for `fmf`. The list starts with 9 bytes like the first 9 of the file, and the rest of it is one zlib stream. Unpacked, it is a tree of folders:

| Part | 2009 to 2011 | 2020 |
|---|---|---|
| name of the folder | length (4 bytes), letters of 2 bytes, 2 zero bytes; in the first folder only the length, 0 | length (4), letters of 1 byte |
| number of files | 2 bytes | 4 bytes |
| for each file: name, ending | both like the name of the folder | both like the name of the folder |
| place, packed length, length | 4 bytes each | 8 bytes each, then 16 bytes that are perhaps two times |
| number of folders inside | 2 bytes, then the folders | 4 bytes, then the folders |

The place of a file counts from offset 18 in the first kind and from 26 in the second; `tad` files add 9. If the two lengths differ, the file is packed with zlib.

**Newer kinds, by fm27-trainer**

The number at offset 9 has 8 bytes. The letters `fmf.` of the list stand 11 bytes after the place it gives, and a Zstandard stream starts 18 bytes after it. The tree is that of 2020 with the name of the first folder in front. Each file is a Zstandard stream. With `afe.` at the start of the archive, each file is encrypted with AES in counter mode, and what is needed to undo it stands in front of the file itself.

## Open questions and notes

- FMSuperScout's notes say that the contents of the encrypted kind can't be read without the game. The later reader fm27-trainer does read them.
- When the packing changed from zlib to Zstandard isn't known; it was after Football Manager 2020.

## Sources

- Date, maker: [Resource Archiver 1.2 at FM Scout](https://www.fmscout.com/i-647-Resource-Archiver-for-FM-2010.html): "Starting with Football Manager 2008, SI has added the ability to package up groups of game resources into single files"
- [`Plugin_FMF_FMF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_FMF_FMF.java)
- [`fmf_unpack.py`](https://github.com/SemHiel2003/fm27-trainer/blob/9189043542202ab9f0c1eeb51a97bd6e983b448f/tools/fmf_unpack.py)
- [`fmf.rs`](https://github.com/SemHiel2003/fm27-trainer/blob/9189043542202ab9f0c1eeb51a97bd6e983b448f/app/src/fmf.rs)
- [`fmf-format.md`](https://github.com/FMSuperScout/FMSuperScout/blob/bd5c6fe1b96e8190df821bdfc7cb6f09d7579b7a/docs/fmf-format.md)
- [How to extract defaults and understanding the file structure](https://www.fmscout.com/a-fm18-tutorial-how-to-extract-defaults-and-understanding-file-structure.html)
