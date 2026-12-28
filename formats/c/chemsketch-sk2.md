---
id: chemsketch-sk2
name: "ChemSketch document (SK2)"
also_known_as: ["ACD/ChemSketch"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sk2"]
mime_types: []
platforms: ["Windows"]
developers: ["Advanced Chemistry Development"]
first_released: "<=2001"
date_basis: "sourced limit: [ACD/ChemSketch User's Guide](https://www.cs.gordon.edu/courses/organic/chemsk.pdf), copyright 1994-2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# ChemSketch document (SK2)

Chemical structures and drawings from ChemSketch. A document can have many pages.

## How to recognise it

Four files that were looked at begin with 0A 00 (hexadecimal), the text `(C) ACD $$`, 0E 00 and the text `.RPT.( V 2.0 )`. Other versions may differ.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ACD/ChemSketch (Windows, closed) | the original program; also saves structures as MDL molfiles |

## Documentation

- [ACD/ChemSketch 5.0 User's Guide](https://www.cs.gordon.edu/courses/organic/chemsk.pdf), section 3.5

## Samples

From a [collection of ChemSketch files](https://github.com/by-student-2017/ChemSketch_data_sk2/tree/26fc13e539683d8557280808a1c141a7913f34a3) by a student in Japan:

- [`マーカス理論.sk2`](https://github.com/by-student-2017/ChemSketch_data_sk2/raw/26fc13e539683d8557280808a1c141a7913f34a3/UV-vis/%E3%83%9E%E3%83%BC%E3%82%AB%E3%82%B9%E7%90%86%E8%AB%96.sk2) (1,796 bytes)
- [`マーカス理論_cross.sk2`](https://github.com/by-student-2017/ChemSketch_data_sk2/raw/26fc13e539683d8557280808a1c141a7913f34a3/UV-vis/%E3%83%9E%E3%83%BC%E3%82%AB%E3%82%B9%E7%90%86%E8%AB%96_cross.sk2) (2,315 bytes)
- [`MS_No4_ハロゲン化物.sk2`](https://github.com/by-student-2017/ChemSketch_data_sk2/raw/26fc13e539683d8557280808a1c141a7913f34a3/MS/MS_No4_%E3%83%8F%E3%83%AD%E3%82%B2%E3%83%B3%E5%8C%96%E7%89%A9.sk2) (2,490 bytes)
- [`化学的等価.sk2`](https://github.com/by-student-2017/ChemSketch_data_sk2/raw/26fc13e539683d8557280808a1c141a7913f34a3/NMR/%E5%8C%96%E5%AD%A6%E7%9A%84%E7%AD%89%E4%BE%A1.sk2) (2,973 bytes)

## Original software

- [ChemSketch 10](https://archive.org/details/chemsk10_) at the Internet Archive

## Related formats

- [ChemDraw drawing (CDX and CDXML)](../c/chemdraw-cdx-cdxml.md): the files of another program for chemical structures
- [SK2](../s/sk2.md): shares the ending and nothing else

## Technical specification

The guide says that the maker offered a paper called "SK2 Format document" for download. No copy of it was found. The four files show that texts have their length before them. After the first two texts comes a 4-byte number, 44 less than the size of the file in the smallest one.

## Open questions and notes

None recorded yet.

## Sources

- [ACD/ChemSketch 5.0 User's Guide](https://www.cs.gordon.edu/courses/organic/chemsk.pdf)
- [Collection of ChemSketch files](https://github.com/by-student-2017/ChemSketch_data_sk2/tree/26fc13e539683d8557280808a1c141a7913f34a3): the first bytes
