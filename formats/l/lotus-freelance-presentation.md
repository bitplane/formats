---
id: lotus-freelance-presentation
name: "Lotus Freelance presentation"
also_known_as: ["Freelance SmartMaster"]
kinds: ["document, catalogue or container"]
extensions: ["prz", "mas", "pre", "dgm", "sym"]
mime_types: ["application/vnd.lotus-freelance"]
platforms: ["Windows", "OS/2"]
developers: ["Lotus Development"]
first_released: "~1991"
date_basis: "sourced limit: the year of the first version of the program for Windows"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/335"]
  wikidata: []
  loc: []
  dexvert: ["lotusFreelancePresentation", "freelanceGraphicsSmartmaster"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "documentation", "specification", "reverse engineering"]
---

# Lotus Freelance presentation

Slide shows (`.prz`) and their designs, called SmartMasters (`.mas`), from Freelance Graphics, a program by Lotus for business charts and slides.

## How to recognise it

| Extension | Begins with | What it is |
|---|---|---|
| `.prz` | `00 01 0F 00`, then `FREELANCE` | presentation |
| `.mas`, `.pre` | `00 01 40 00`, then `DEBR@`; `CHAG` at offset 26 | SmartMaster, or an older presentation |

PRONOM has almost the same beginning for the SmartMaster, with the text `Bulleted List` further on.

## Versions and variants

Freelance keeps two libraries beside its SmartMasters: `.dgm` for diagrams and `.sym` for clip art, according to a [Japanese list of endings](http://web.archive.org/web/20001026183921id_/http://www.jisyo.com:80/viewer/list/T_presentation.shtml). How these files start was not found.

## What opens it

| Program | What it does |
|---|---|
| Freelance Graphics | the original; later versions can save PowerPoint files |
| Oracle Outside In (sold to companies) | lists Freelance for Windows up to Millennium 9.6 and for OS/2 up to 2.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [CD of the magazine PC Plus, December 1998](https://archive.org/details/lotus-freelance-97-for-windows-pc-plus-super-cd-edition-december-1998-issue-146-1998-12-english-cd), with a trial of Freelance: 12 `.prz` and 125 `.mas` files, for example [CAPITALS.PRZ](https://archive.org/download/lotus-freelance-97-for-windows-pc-plus-super-cd-edition-december-1998-issue-146-1998-12-english-cd/PCPLUS146B.iso/trial%2Fmilleni%2FLOTUS%2FFLG%2FCAPITALS.PRZ) and [3LINE.MAS](https://archive.org/download/lotus-freelance-97-for-windows-pc-plus-super-cd-edition-december-1998-issue-146-1998-12-english-cd/PCPLUS146B.iso/trial%2Fmilleni%2FLOTUS%2FSMASTERS%2FFLG%2F3LINE.MAS)

## Original software

- [Freelance Graphics 1.0 for Windows](https://archive.org/details/lotusfreelancegraphics1.0forwindows1.0199110english3.51.44mb) (1991) on archive.org
- [Freelance Graphics](https://winworldpc.com/product/freelance-graphics) at WinWorld, in several versions
- Freelance Graphics for Windows [2.0](https://archive.org/details/lotus-freelance-graphics-for-windows-2.0-2.0-1993-01-english-3.5-1.44-mb) (1993) and [2.1](https://archive.org/details/lotusfreelancegraphics2.1forwindows3.0199408english3.51.44mb) (1994)
- [SmartMaster set for version 2.0](https://archive.org/details/lotus-freelance-graphics-2.0-smartmaster-set-1993-03-english-3.5-720-k) (1993)
- [Demo of version 1](https://archive.org/details/FGW1_ZIP) (1991), which can not save
- [Trial on the CD of PC Plus](https://archive.org/details/lotus-freelance-97-for-windows-pc-plus-super-cd-edition-december-1998-issue-146-1998-12-english-cd) (1998)

None of them was opened for this page.

## Related formats

- [Lotus Freelance Graphics drawing](../l/lotus-freelance-graphics-drawing.md)
- [Freelance metafile](../f/freelance-metafile.md)

## Technical specification

Not known.

## Open questions and notes

- That `.pre` is an older presentation is a guess from the extension. TrID puts it together with the SmartMaster.

## Sources

- Date, the first version for Windows: <https://archive.org/details/lotusfreelancegraphics1.0forwindows1.0199110english3.51.44mb>
- [PRONOM x-fmt/335](https://pronom.nationalarchives.gov.uk/x-fmt/335)
- <https://docs.oracle.com/cd/E29542_01/doc.1111/e26693/dc_file_formats.htm>
- <https://pptfaq.com/FAQ00345_Converting_from_Freelance_to_PowerPoint.htm>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Lotus Freelance Graphics Presentation; Freelance Graphics Smartmaster)
- [dexvert's list of formats it cannot open](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
- File list of the [CD of PC Plus, December 1998](https://archive.org/details/lotus-freelance-97-for-windows-pc-plus-super-cd-edition-december-1998-issue-146-1998-12-english-cd)
- `.dgm` and `.sym`: [list of endings on jisyo.com](http://web.archive.org/web/20001026183921id_/http://www.jisyo.com:80/viewer/list/T_presentation.shtml), in Japanese
