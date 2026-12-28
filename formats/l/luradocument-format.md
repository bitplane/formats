---
id: luradocument-format
name: "LuraDocument Format"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ldf"]
mime_types: []
platforms: []
developers: ["LuraTech"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "LuraDocument Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples"]
---

# LuraDocument Format

A format for scanned pages by LuraTech. Each page is split into a black-and-white layer with the text, and a foreground and a background with the colours at lower detail. The layers are kept in a [TIFF](../t/tiff.md) file, and the colour ones are [LuraWave](../l/lurawave.md) pictures. The ArchiveTeam wiki says it is apparently not related to the "LuraDocument PDF Compressor" product.

## How to recognise it

Begins like any little-endian TIFF, with `49 49 2A 00`. The private tag 37637 names each layer: `bit`, `thm`, `for` or `bac`. The extension is `.ldf`, which many other programs use too.

Names other tools give it: `LuraDocument Format bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| IrfanView | has a plug-in, `LDF.DLL`, that reads and writes the format |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LuraDocument) (C#) | has a reader and a writer, checked by its author against IrfanView's plug-in |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | in its format list, but needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: LuraDocument notes](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LuraDocument/SPEC.md): LuraTech never published the format. These notes were worked out by taking IrfanView's plug-in apart, and are the only description found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LuraWave](../l/lurawave.md): compresses the colour layers
- [TIFF](../t/tiff.md): the container

## Technical specification

All of this comes from the PNGCrushCS notes. Each page has a page directory followed by directories for its layers.

| Name | Holds | TIFF compression |
|---|---|---|
| `bit` | the page, with the black-and-white mask | 34690 (JBIG, scrambled) |
| `thm` | small preview, optional | 34692 (LuraWave) |
| `for` | foreground colours | 34692 |
| `bac` | background colours | 34692 |

For each pixel the mask chooses between foreground and background.

## Open questions and notes

- The author of the notes found no LuraDocument file made by any program other than IrfanView's plug-in.
- `.ldf` is also a [quilting file](../q/quilting-ldf.md).

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LuraDocument_Format), CC0
- <https://github.com/Hawkynt/PNGCrushCS/issues/935>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 252
- [PNGCrushCS: LuraDocument notes](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LuraDocument/SPEC.md)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
