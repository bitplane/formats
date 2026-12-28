---
id: 3dace-ace
name: "3DAce model (ACE)"
also_known_as: ["ACE", "3DACE"]
kinds: ["3D model or scene"]
extensions: ["ace"]
mime_types: []
platforms: ["Windows"]
developers: ["西尾 秀規 (Nishio)"]
first_released: "<=2000"
date_basis: "sourced limit: 3DAce 2.20 of 26 May 2000 at Vector, which saves the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# 3DAce model (ACE)

The own format of 3DAce, a free Japanese polygon modeller that works much like [Rokkaku Daioh](../h/hexagreat-rokkaku-daioh.md). It is the only format that keeps everything the program knows about a model.

## How to recognise it

A text file. It has a part marked `<PALETTE>`, or `<PALLET>` in files made before version 2.22b1. How the file begins is not known, as no sample was found. ACE archives and the [ACE textures of Microsoft Train Simulator](../a/ace-texture.md) have the same ending and are something else.

## Versions and variants

From version 2.22b1 on, the mark of the palette is spelled `<PALETTE>`; before it was `<PALLET>` by mistake. Older versions of the program don't find the palette in the newer files. The author's advice is to open the file in a text editor and take one letter out of the word.

## What opens it

| Program | What it does |
|---|---|
| 3DAce (西尾 秀規; Windows) | reads and writes it, and exports to ROK, DXF, LWO, WRL, MX, OBJ, MQO, XSI, X, 3DS and TED |

## Documentation

- [What each file format keeps](http://web.archive.org/web/20151014022441/http://hp.vector.co.jp:80/authors/VA017881/3DAce/help/manual/file.html), a page of the program's help, Japanese
- [Changes up to version 2.22](http://web.archive.org/web/20011218072021/http://hp.vector.co.jp:80/authors/VA017881/3dace.html), Japanese: the two spellings of the palette mark
- [Changes up to version 2.72](http://web.archive.org/web/20160822160149/http://hp.vector.co.jp/authors/VA017881/3DAce/help/etc/history.html), Japanese

## Samples

None found yet.

## Original software

- [3DAce 2.72](http://www.vector.co.jp/soft/win95/art/se147323.html), 6 March 2007, Windows 95 to XP, freeware, at Vector: the original
- [3DAce 2.72b10](http://web.archive.org/web/20060517095535/http://hp.vector.co.jp:80/authors/VA017881/software/3DAce272b10.lzh), September 2005, saved from the author's site: only the program file
- [3DAce 2.72 in English and French](https://archive.org/details/3-dace-2.72-en). Changed copy: translated

## Related formats

- [HexaGreat, Rokkaku Daioh model](../h/hexagreat-rokkaku-daioh.md), which 3DAce reads and writes

## Technical specification

Not known, apart from the palette mark. A model has at most 15,000 points, lines or faces in the program. Materials have names and paths to texture files.

## Open questions and notes

- "Dummy faces", which only keep a hole open while faces are filled, are saved in no other format.

## Sources

- [What each file format keeps](http://web.archive.org/web/20151014022441/http://hp.vector.co.jp:80/authors/VA017881/3DAce/help/manual/file.html)
- [Changes up to version 2.22](http://web.archive.org/web/20011218072021/http://hp.vector.co.jp:80/authors/VA017881/3dace.html)
- [Changes up to version 2.72](http://web.archive.org/web/20160822160149/http://hp.vector.co.jp/authors/VA017881/3DAce/help/etc/history.html)
