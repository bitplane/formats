---
id: fractal-image-format
name: "Fractal Image Format"
also_known_as: []
kinds: ["raster"]
extensions: ["fif"]
mime_types: []
platforms: ["Windows"]
developers: ["Iterated Systems"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: "Fractal Image Format"
  pronom: ["x-fmt/320"]
  wikidata: []
  loc: []
  dexvert: ["fractalImageFormat"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "specification"]
---

# Fractal Image Format

FIF (Fractal Image Format) by Iterated Systems packs pictures by finding parts that look like other parts at a different size. This is called [fractal compression](https://fileformats.archiveteam.org/wiki/fractal_compression). Files can be shown larger than the original without visible blocks, but some detail is lost.

## How to recognise it

| Signature | Meaning | Source |
|---|---|---|
| `FIF` and `01` | complete file | TrID, ArchiveTeam wiki |
| `FTC` | needs a second file, a "template" that begins with `FTT` | TrID |

Names other tools give it: `Fractal Image Format bitmap`.

## Versions and variants

PNGCrushCS and dexvert both name versions 1.1 and 3.1 to 3.3 of the `FTC` kind, and `FIF1`. No dates were found. PRONOM: [x-fmt/320](https://pronom.nationalarchives.gov.uk/x-fmt/320).

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder for FTC 1.1, FTC 3.1 to 3.3 and progressive FIF1; comments say it follows Iterated's DECO_32.DLL 6.1; not independently checked |
| vibe2png (AI-written decoder in dexvert) | decodes the picture: FTC 1.1 and 3.1 to 3.3, FIF1 and three video kinds; its code speaks of a "reference decoder" but no accuracy figure is stated; files that need an outside template (FTT) depend on it |
| XnView | needs a closed or Windows-only part |
| fifView (run by dexvert, win7) | original program |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Genuine Fractals](https://en.wikipedia.org/wiki/Genuine_Fractals) Photoshop plug-in
- Microsoft Encarta Encyclopedia licensed FIF for image compression.
- [vibe2png:fractalImageFormat](https://github.com/Sembiance/dexvert/tree/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/fractalImageFormat)

## Documentation

- [vibe2png:fractalImageFormat/fractalImageFormat.txt](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/fractalImageFormat/fractalImageFormat.txt)

### More links

- [Fractal compression](https://en.wikipedia.org/wiki/Fractal_compression)
- [(AltaMira) Fractal Technology (archived)](https://web.archive.org/web/19970403013947/http://www.altamira-group.com/faq4.html)
- [Archived web page about discontinued Fractal Imager and Fractal Viewer products](https://web.archive.org/web/19980626190724/http://www.iterated.com/products/fractalviewer.htm)
- [Atlanta Journal Article about Iterated Systems](https://www.bizjournals.com/atlanta/stories/1999/04/12/focus11.html) (1999-04-12)
- [Fractal Image Compression, American Scientist](https://web.archive.org/web/19971210205745/http://www.sigmaxi.org:80/amsci/issues/Sciobs96/Sciobs96-09image.html) (1996 Sept-Oct issue)
- [Mathematics Awareness Week - April 1998](https://web.archive.org/web/20160831070652/http://www.mathaware.org/mam/98/articles/theme.essay.html#Fractals) - High-level explanation of technology behind the format.

## Samples

- <http://users.senet.com.au/~mjbone/Fractals.html> → [River.fif](http://users.senet.com.au/~mjbone/River.fif)
- <https://web.archive.org/web/19970722065650/http://www.altamira-group.com/gallweb.html>
- [dexvert samples: fractalImageFormat](https://sembiance.com/fileFormatSamples/image/fractalImageFormat/)

## Original software

- FIF viewer demo, 16-bit Windows, by Iterated Systems: [fifdemo.zip](http://cd.textfiles.com/wthreepack/wthreepack-1/COMPRESS/FIFDEMO.ZIP); only shows the files, and has samples
- [Genuine Fractals 2.0](https://archive.org/details/Genuine_Fractals_2.0_AltaMira_Group_Macintosh_PowerPC), Macintosh plug-in for Photoshop; whether it writes FIF was not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fractal_Image_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fractal_Image_Format), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fif>
- [dexvert: `bin/vibe2png/fractalImageFormat/fractalImageFormat.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/fractalImageFormat/fractalImageFormat.txt)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 145
- [dexvert: `src/format/image/fractalImageFormat.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fractalImageFormat.js)
- <https://archive.org/details/Genuine_Fractals_2.0_AltaMira_Group_Macintosh_PowerPC>
- <https://www.drdobbs.com/tools/inside-iterated-systems-fractal-developm/184410115>
- [dexvert: `src/program/image/fifView.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image/fifView.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Image Format bitmap (standalone))
