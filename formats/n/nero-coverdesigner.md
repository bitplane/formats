---
id: nero-coverdesigner
name: "Nero CoverDesigner"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ncd", "nct"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
date_basis: "estimate, with a sourced limit of >=1997"
registry_ids:
  just_solve: "Nero CoverDesigner"
  pronom: ["fmt/1368"]
  wikidata: ["Q28206657"]
  loc: []
  dexvert: ["aheadNeroCoverDesigner"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Nero CoverDesigner

Nero CoverDesigner (also spelled Nero Cover Designer) is an application for creating covers for CDs, DVDs, etc. Two proprietary file formats associated with it are CoverDesigner Document (.ncd) and CoverDesigner Template (.nct), which contain graphics and other data.

## How to recognise it

Names other tools give it: `Ahead Nero CoverDesigner`, `Nero CoverDesigner`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Nero CoverDesigner File | not given | [fmt/1368](https://pronom.nationalarchives.gov.uk/fmt/1368) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | stored pictures only |
| PNGCrushCS | stored pictures only: unwraps the JPEG or PNG stored in the file; the cover layout is not read |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Nero Cover Designer User Guide](http://h10032.www1.hp.com/ctg/Manual/c00109443.pdf)

## Samples

- [dexvert samples: aheadNeroCoverDesigner](https://sembiance.com/fileFormatSamples/image/aheadNeroCoverDesigner/)

## Original software

- Nero CoverDesigner; Windows 32-bit; full program
- Where: on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Applications

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Nero CoverDesigner](http://www.nero.com/enu/downloads/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Claims to support NCD and NCT, but we've had no luck)

## Open questions and notes

- the wiki editors had "no luck" with XnView on these

## Sources

- Date: <https://en.wikipedia.org/wiki/Nero_Burning_ROM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nero_CoverDesigner), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 105
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/NeroCoverDesigner>
- <https://archive.org/details/nero-coverdesigner>
