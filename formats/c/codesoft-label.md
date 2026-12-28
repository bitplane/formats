---
id: codesoft-label
name: "Teklynx CODESOFT label"
also_known_as: ["LAB"]
kinds: ["document, catalogue or container"]
extensions: ["lab"]
mime_types: []
platforms: ["Windows"]
developers: ["Teklynx"]
first_released: "<=2012"
date_basis: "sourced limit: the tutorial of CODESOFT 10, which names such files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples"]
---

# Teklynx CODESOFT label

Labels with bar codes, made with CODESOFT.

## How to recognise it

A Microsoft Compound File. TrID's samples have streams named `Contents`, `General` and `Printer`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CODESOFT | makes and opens the files |
| [codesoft-lab-analyzer](https://github.com/gsimonini70/codesoft-lab-analyzer/blob/68a547323485fcd8df5373d1b92cf4c23ce0dfcd/codesoft_lab_analyzer/ole_parser.py), Python, MIT | lists the objects of a label and where their data comes from; it does not draw the label |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CODESOFT 10 tutorial](https://archive.org/details/manualzilla-id-6802926) (2012), in German: how to make and open labels. It does not describe the file. The sample labels that it uses, such as `PRODUCTION_00.LAB`, were installed with the program in the folder `Samples\Forms\Tutorial`
- [Can Brady Workstation import CODESOFT files?](https://support.bradyid.com/articles/en_US/Knowledge/Can-Brady-Workstation-import-Codesoft-files), Brady: names the ending
- [TrID's list](https://mark0.net/soft-trid-deflist-l.html)
- [Source of codesoft-lab-analyzer](https://github.com/gsimonini70/codesoft-lab-analyzer/blob/68a547323485fcd8df5373d1b92cf4c23ce0dfcd/codesoft_lab_analyzer/ole_parser.py), with [analyzer.py](https://github.com/gsimonini70/codesoft-lab-analyzer/blob/68a547323485fcd8df5373d1b92cf4c23ce0dfcd/codesoft_lab_analyzer/analyzer.py)

## Samples

None recorded yet.

## Original software

- [Teklynx](https://www.teklynx.com/blog/labeling-best-practices-make-labeling-easier), the maker

## Related formats

None known.

## Technical specification

No full layout was found. The source of codesoft-lab-analyzer shows a part:

- The compound file has the streams `Objects` and `Variables`.
- A text is stored as FF FE FF (hexadecimal), one byte with its length, and the characters in UTF-16 with the low byte first.
- In `Objects` each object follows the name `CDocObjectProperty` and a zero byte. The first text after it is the name of the object, such as `Text2`, `Barcode1`, `Image1`, `Rectangle1` or `Line1`.
- After that comes the variable or formula that fills the object, for example `FORMULA1`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [CODESOFT 10 tutorial](https://archive.org/details/manualzilla-id-6802926)
- [Can Brady Workstation import CODESOFT files?](https://support.bradyid.com/articles/en_US/Knowledge/Can-Brady-Workstation-import-Codesoft-files)
- [TrID's list](https://mark0.net/soft-trid-deflist-l.html)
- [ole_parser.py](https://github.com/gsimonini70/codesoft-lab-analyzer/blob/68a547323485fcd8df5373d1b92cf4c23ce0dfcd/codesoft_lab_analyzer/ole_parser.py)
