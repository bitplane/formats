---
id: krita
name: "Krita"
also_known_as: ["Krita document"]
kinds: ["raster"]
extensions: ["kra", "krz"]
mime_types: ["application/x-krita"]
platforms: []
developers: ["Krita Foundation"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Krita"
  pronom: ["fmt/999"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification"]
---

# Krita

The layered picture file of Krita, a free painting program from the KDE community. It is a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) archive, much like [OpenRaster](../o/openraster.md).

## How to recognise it

Similar to OpenRaster, one of the files in the ZIP container is named "`mimetype`", and its contents are the ASCII string "`application/x-krita`". Ideally, that's the first file in the container, and it's stored without compression. This means that, because of the way ZIP works, Krita documents should have "`mimetypeapplication/x-krita`" at offset 30, but we've observed some that lack this signature.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.kra` | 2004 or 2005 | The normal file, with a finished picture inside for other programs | [Krita manual](https://docs.krita.org/en/general_concepts/file_formats/file_kra.html), [Krita history](https://krita.org/en/about/history/) |
| `.krz` | not given | The same without the finished picture, and always compressed | [Krita manual](https://docs.krita.org/en/general_concepts/file_formats/file_kra.html) |

PRONOM lists it as [fmt/999](https://pronom.nationalarchives.gov.uk/fmt/999).

## What opens it

| Program | What it does |
|---|---|
| Krita | reads and writes everything, layers included |
| [KImageFormats](https://github.com/KDE/kimageformats) (KDE) | reads only the finished picture inside |
| Scribus | uses the finished picture, according to Krita's manual |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Krita manual: `.kra`](https://docs.krita.org/en/general_concepts/file_formats/file_kra.html)

### More links

- [Krita website](https://krita.org/)
  - [Krita History](https://krita.org/about/history/) ([archived copy](https://web.archive.org/web/20141214231330/https://krita.org/about/history/))
  - [KRITA Documentation: *.kra](https://docs.krita.org/*.kra) - Very minimal information about the .kra format
- [Krita](https://en.wikipedia.org/wiki/Krita)

## Samples

- <https://github.com/KDE/krita/tree/master/krita/data/templates/> .../*.kra

## Original software

- [Krita](https://krita.org/), free. It writes the format.

## Related formats

- [OpenRaster](../o/openraster.md): a similar format shared between programs
- [Krita palette](../k/krita-palette.md): the palettes of the program

## Technical specification

A ZIP archive. The parts described in public:

- `mimetype`: the text `application/x-krita`
- `mergedimage.png`: the whole picture, always RGBA or grey

How the layers are stored was not found in any document. Krita's own source is the reference.

## Open questions and notes

- Krita's history page says the first public release came with KOffice 1.4 in 2004. Wikipedia gives 21 June 2005.
- `.krz` is also [mySewnet Cross Stitcher](../m/mysewnet-cross-stitcher-krz.md), a cross stitch chart.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Krita>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Krita), CC0
- [Krita history](https://krita.org/en/about/history/)
- [Krita manual](https://docs.krita.org/en/general_concepts/file_formats/file_kra.html)
- [KImageFormats README](https://github.com/KDE/kimageformats/blob/master/README.md)
- <https://en.wikipedia.org/wiki/Krita>
