---
id: sierra-expanded-embroidery
name: "Sierra Expanded embroidery (EYS, old DAT)"
also_known_as: ["EYS", "Sierra Expanded"]
kinds: ["vector"]
extensions: ["eys", "dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Sierra"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "samples", "reverse engineering"]
---

# Sierra Expanded embroidery (EYS, old DAT)

The "Expanded" stitch format of Sierra's embroidery programs, such as Stitch Era. There are two forms: the present one ends in `.eys`, the old one in `.dat`.

## How to recognise it

Only the endings are known.

## Versions and variants

| Form | Ending | Name in Stitch Era |
|---|---|---|
| Present | `.eys` | Sierra Expanded |
| Old | `.dat` | Sierra Expanded Old |

How the two differ is not known.

## What opens it

| Program | What it does |
|---|---|
| [Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) (Sierra) | reads and writes both forms |

The open library [libembroidery](https://github.com/Embroidermodder/libembroidery) has the ending `.eys` in its list, but its reader and writer are empty.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html): the names and endings
- [libembroidery: `format-eys.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-eys.c): empty functions, no layout
- [embroidery-ksy: Sierra EYS](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/sierra_eys/README.md): an empty page that asks for a sample or a description

One search found no layout anywhere else.

## Samples

None recorded yet.

## Original software

[Stitch Era](https://www.sierra-software.com/Sites/Products/StitchEraLiberty/StitchEraLiberty.aspx) and [Embroidery Office](https://www.sierra-software.com/Sites/Products/EmbroideryOffice/EmbroideryOffice.aspx) by Sierra, both still sold. They need [64-bit Windows 10 or 11](https://www.sierra-software.com/Sites/Products/StitchEraLiberty/SystemRequirements.aspx). There is no free download: a demo has to be asked for on those pages. Sierra sells them [with a dongle or without one](https://www.sierra-software.com/Sites/Products/Licensing/KeyLessBenefits.aspx).

The programs were not downloaded for this page.

## Related formats

- [Sierra DSG](../s/sierra-dsg-embroidery.md): the working file of the same programs
- [Barudan DAT embroidery](../b/barudan-dat-embroidery.md), [Sunstar DAT embroidery](../s/sunstar-dat-embroidery.md) and [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md) use `.dat` too and are other formats.

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [libembroidery: `format-eys.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-eys.c)
- [embroidery-ksy: Sierra EYS](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/sierra_eys/README.md)
- [Sierra: Stitch Era](https://www.sierra-software.com/Sites/Products/StitchEraLiberty/StitchEraLiberty.aspx), its [system requirements](https://www.sierra-software.com/Sites/Products/StitchEraLiberty/SystemRequirements.aspx), [Embroidery Office](https://www.sierra-software.com/Sites/Products/EmbroideryOffice/EmbroideryOffice.aspx) and [dongles](https://www.sierra-software.com/Sites/Products/Licensing/KeyLessBenefits.aspx)
