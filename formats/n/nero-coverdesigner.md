---
id: nero-coverdesigner
name: "Nero CoverDesigner"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ncd", "nct"]
mime_types: []
platforms: ["Windows"]
developers: ["Ahead Software (later Nero)"]
first_released: "~1999"
date_basis: "estimate, with a sourced limit of >=1997"
registry_ids:
  just_solve: "Nero CoverDesigner"
  pronom: ["fmt/1368"]
  wikidata: ["Q28206657"]
  loc: []
  dexvert: ["aheadNeroCoverDesigner"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Nero CoverDesigner

Covers and labels for CDs and DVDs, from the program Nero CoverDesigner. `.ncd` files are finished documents and `.nct` files are templates. They hold pictures, texts and their places on the page.

## How to recognise it

Begins with the text `COVER EDITOR`. Names other tools give it: `Ahead Nero CoverDesigner`, `Nero CoverDesigner`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Nero CoverDesigner File | not given | [fmt/1368](https://pronom.nationalarchives.gov.uk/fmt/1368) |

## What opens it

| Program | What it does |
|---|---|
| Nero CoverDesigner | the original program |
| XnView | in its format list. The wiki editors had no luck with it |
| [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) | listed by the ArchiveTeam wiki |
| PNGCrushCS | takes out the JPEG or PNG picture inside. It does not read the cover's layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nero Cover Designer User Guide](http://h10032.www1.hp.com/ctg/Manual/c00109443.pdf), about the program and not the files

## Samples

- [dexvert samples: aheadNeroCoverDesigner](https://sembiance.com/fileFormatSamples/image/aheadNeroCoverDesigner/)

## Original software

- [Nero CoverDesigner](https://archive.org/details/nero-coverdesigner) on archive.org. It writes both kinds of file.

## Related formats

- [JPEG](../j/jpeg.md), [PNG](../p/png.md): the pictures inside

## Technical specification

Only the beginning is known: the text `COVER EDITOR`, then data of unknown meaning, with whole JPEG or PNG files further on.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nero_Burning_ROM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nero_CoverDesigner), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 105
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NeroCoverDesigner>
- <https://archive.org/details/nero-coverdesigner>
- <https://pronom.nationalarchives.gov.uk/fmt/1368>
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
