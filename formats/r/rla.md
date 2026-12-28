---
id: rla
name: "RLA"
also_known_as: ["Wavefront Raster"]
kinds: ["raster"]
extensions: ["rla", "rlb"]
mime_types: []
platforms: []
developers: ["Wavefront Technologies"]
first_released: "<=1990"
date_basis: "sourced limit: the Encyclopedia of Graphics File Formats says that RLB came in 1990, after RLA"
registry_ids:
  just_solve: "RLA"
  pronom: ["x-fmt/188"]
  wikidata: []
  loc: []
  dexvert: ["rla"]
opened_by: "library"
status: researched
needs: ["date"]
---

# RLA

Computed pictures and films from the Advanced Visualizer, a program by Wavefront for making three-dimensional animation. Besides the colours it can keep extra values for each pixel, such as the distance.

## How to recognise it

There is no signature. The extensions are `.rla` and `.rlb`. XnView also lists `.rpf`.

Names other tools give it: `Alias Wavefront Raster bitmap`, `Wavefront Raster Image :rla:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| first RLA | before 1990 | Ordinary pictures | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/wavefrontrla/egff.htm) |
| RLB | 1990 | Pictures made of two half pictures, as in television | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/wavefrontrla/egff.htm) |
| new RLA | with Advanced Visualizer 3.0 | Several channels | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/wavefrontrla/egff.htm) |

PRONOM has one entry, [x-fmt/188](https://pronom.nationalarchives.gov.uk/x-fmt/188).

## What opens it

| Program | What it does |
|---|---|
| OpenImageIO | reads and writes |
| ImageMagick | reads |
| Netpbm | `rlatopam` decodes the picture |
| imconv (SDSC) | used by dexvert to convert |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RLA_SPEC.PS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FWAVERLA%2FRLA_SPEC.PS), the specification in PostScript, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

### More links

- [Wavefront RLA File Format Summary](https://www.fileformat.info/format/wavefrontrla/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: rla](https://sembiance.com/fileFormatSamples/image/rla/)
- [MARBLES.RLA](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FWAVERLA%2FMARBLES.RLA) on the same CD

## Original software

None recorded yet.

## Related formats

- [Alias PIX](../a/alias-pix.md): another format. The two are easily confused, because the companies later became one, Alias|Wavefront

## Technical specification

Numbers are big-endian. The header has 740 bytes, with the size of the picture and of its used part, the number of channels, and many text fields. Then comes a table with the place of each row. The rows are packed in runs, one channel after another.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: <https://www.fileformat.info/format/wavefrontrla/egff.htm>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RLA), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/rla.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rla.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 468
- <https://www.fileformat.info/format/wavefrontrla/egff.htm>
