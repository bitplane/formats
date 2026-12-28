---
id: calamus-vector-document
name: "Calamus vector document (CVD)"
also_known_as: ["CVD", "Calamus Vektor Dokument"]
kinds: ["vector"]
extensions: ["cvd"]
mime_types: []
platforms: ["Atari ST", "Windows", "Classic Mac OS"]
developers: ["DMC GmbH", "invers Software"]
first_released: "1991"
date_basis: "sourced: new in Calamus SL, tested in September 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["calamusVectorDocument"]
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# Calamus vector document (CVD)

Part of a page laid out in Calamus SL, kept as one drawing. Calamus is a desktop publishing program that began on the Atari ST.

The older [Calamus Vector Graphic](../c/calamus-vector-graphic.md) holds paths only. This one was made so that drawings could be stored together with set text and pictures. It can also keep colours as CMYK, which the older one can't.

## How to recognise it

The file starts with the text `DMC CALAMUS  CVD`. The extension is `.cvd`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Calamus SL (Atari ST; later also Windows and Macintosh; closed) | reads and writes, with its driver `CVDx` |

The last version found is SL 2015 R4, of April 2017. It is still for sale, and has a Windows edition. No other program was found.

## Documentation

- [ST-Computer, September 1991](https://archive.org/details/st-computer_1991-09), page 29, German: test of Calamus SL. It says what the new format is for, and that no other program could read it yet
- [Letter with the 1995 update](https://archive.org/details/calamus-1995-07-03), German: says that only this format carries CMYK colours
- [List of the program's modules and drivers](https://www.calamus.net/modules/acronyms.php?lan=en)
- The [French manual of Calamus SL](https://archive.org/details/atari-calamus-sl-manuel-francais) doesn't name the format

No description of the layout was found.

## Samples

- [Drawings of molecules](https://www.calamus.net/download/logos.php?lan=en) at the maker's site, under "Chemie": `chimie.zip` holds `BATEAU_1.CVD`, `CHEPTANE.CVD`, `CHEXENE.CVD` and `ORTOFEN.CVD`. The first is there as `.CVG` too, so the two formats can be compared
- The update of July 1995 came with `FARBKEIL.CVD`, a strip of colours. No copy was found
- TrID's definition was made from 18 files

## Original software

- [Calamus SL 2015 R4](https://www.calamus.net/download/sl2015.php?lan=en), from the maker, for Windows and for Atari and Macintosh. It needs a code that is sold
- [Calamus SL 2006 and 2003](https://www.calamus.net/download/sl_archives.php?lan=en), from the maker
- [Calamus lite edition](https://www.calamus.net/calamus/lite.php?lan=en), from the maker: free for 30 days. Whether it has the driver for `.cvd` was not found
- [Calamus 1.09n](https://archive.org/details/dmc-calamus-v1.09n), 1990, at the Internet Archive. It is older than this format

None of them was opened for this page.

## Related formats

- [Calamus Vector Graphic](../c/calamus-vector-graphic.md): the older drawing format of the same program, which has a reader. By ST-Computer, Calamus SL took a `.cvg` file that had been saved as a group for a `.cvd`; how much the two share was not found
- [Calamus Raster Graphic](../c/calamus-raster-graphic.md)

## Technical specification

Not written yet.

## Open questions and notes

- The program's page files (`.cdk`) start `DMC CALAMUS`, then `CDK` at offset 13.

## Sources

- [ST-Computer, September 1991](https://archive.org/details/st-computer_1991-09)
- [Letter with the 1995 update](https://archive.org/details/calamus-1995-07-03)
- [Vector graphics at calamus.net](https://www.calamus.net/download/logos.php?lan=en)
- [Calamus SL 2015](https://www.calamus.net/download/sl2015.php?lan=en)
- [Archive of older versions](https://www.calamus.net/download/sl_archives.php?lan=en)
- [Calamus lite edition](https://www.calamus.net/calamus/lite.php?lan=en)
- [Module abbreviations](https://www.calamus.net/modules/acronyms.php?lan=en)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Calamus Vector Document)
- <https://archive.org/details/dmc-calamus-v1.09n>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Calamus Vector Document`
