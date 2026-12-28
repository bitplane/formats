---
id: easydraw-draw
name: "Easydraw drawing (X68000)"
also_known_as: ["DRAW"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Sharp X68000"]
developers: ["Sharp"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Easydraw drawing (X68000)

Drawing data of Easydraw SX-68K, a drawing program by Sharp for its own X68000, a Japanese home computer. The program runs under SX-WINDOW, the graphical system of that computer. It puts a drawing on the clipboard in two forms: as PICT and as DRAW. DRAW is an extended PICT, for example with filled Bézier curves.

## How to recognise it

No ending and no mark are known. The converter named below does not work on files, but on the clipboard.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Easydraw SX-68K (X68000, closed) | the program itself |
| シャーペン (Sharpen), the text editor of SX-WINDOW (X68000, closed) | takes DRAW data from the clipboard |
| [PICTtoDRAW](https://www.vector.co.jp/soft/x68/art/se014183.html) (X68000, closed) | turns PICT data in the clipboard into DRAW data for Easydraw |

## Documentation

No description was found.

- [PICTtoDRAW at Vector](https://www.vector.co.jp/soft/x68/art/se014183.html), in Japanese
- [Oh!X, August 1994](https://archive.org/details/OhX_1994-08), in Japanese: an article on PICT in SX-WINDOW by 石上達也. It tells how DRAW and PICT differ in use, without a layout of DRAW
- [Oh!X, November 1993](https://archive.org/details/OhX_1993-11), in Japanese: review of the program

## Samples

None recorded yet.

## Original software

- [Easy Draw SX-68K](https://archive.org/download/Sharp_X68000_TOSEC_2012_04_23/Sharp_X68000_TOSEC_2012_04_23.zip/Sharp%20X68000%20%5BTOSEC%5D%2FSharp%20X68000%20-%20Applications%20%28TOSEC-v2006-04-22_CM%29%2FEasy%20Draw%20SX-68K%20%281991%29%28First%20Class%20Technology%29%5Ba%5D.zip) (444,599 bytes) in the [TOSEC set for the X68000](https://archive.org/details/Sharp_X68000_TOSEC_2012_04_23) at the Internet Archive. The set's file name gives 1991 and the maker First Class Technology
- SX-Window, which it needs, is in the same folder in the versions 1.0, 2.0, 3.0 and 3.1

None of them was opened for this page. Programs called Easy Draw for the Atari ST, the Amstrad CPC and DOS are other programs.

## Related formats

- [PICT](../p/pict.md): what the converter reads

## Technical specification

An extended form of the PICT of SX-WINDOW, by the article in Oh!X. The additions are not described there.

## Open questions and notes

- The year and the maker: the set of programs has 1991 and First Class Technology in its file name, the magazine has August 1993 and Sharp
- Whether the converter's text file says more about the data. It is inside a packed program file that was not opened

## Sources

- Date and maker: [Oh!X, November 1993](https://archive.org/details/OhX_1993-11): its sales list has the program with the date 5 August 1993
- [TOSEC set for the X68000](https://archive.org/details/Sharp_X68000_TOSEC_2012_04_23): list of its files
- [Oh!X, August 1994](https://archive.org/details/OhX_1994-08): the article on PICT
- [PICTtoDRAW at Vector](https://www.vector.co.jp/soft/x68/art/se014183.html)
- [PICTtoDRAW 1.03 at Vector, the page for loading it](https://www.vector.co.jp/soft/dl/x68/art/se014183.html): its file `ptod103.lzh` is of 15 January 1995
