---
id: jpeg-ls
name: "JPEG-LS"
also_known_as: ["ISO/IEC 14495", "ITU-T T.87"]
kinds: ["raster"]
extensions: ["jls"]
mime_types: ["image/jls"]
platforms: []
developers: ["Joint Photographic Experts Group", "HP Labs"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG-LS"
  pronom: ["fmt/150"]
  wikidata: []
  loc: ["fdd000151"]
  dexvert: ["jpegLS"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# JPEG-LS

JPEG-LS is an image file format and compressed data format. It supports both lossy and lossless compression. The lossy compression is often called "near-lossless", because the encoder can set a limit on the maximum error. Its compression algorithm is [LOCO-I](https://fileformats.archiveteam.org/wiki/LOCO-I), developed by HP Labs.

## How to recognise it

Like [JPEG](../j/jpeg.md), JPEG-LS files begin with bytes `FF D8 FF`.

A JPEG-LS file will contain an 0xF7 ("SOF55" or "JPG7") segment somewhere in it. Often, the 4th byte in the file is 0xF7.

Names other tools give it: `JPEG-LS bitmap`, `piped jpegls sequence (jpegls_pipe)`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Part 1, baseline | June 1998 (ITU-T T.87), 1999 (ISO/IEC 14495-1) | The format most programs mean | [ITU](https://www.itu.int/rec/T-REC-T.87/en), [jpeg.org](https://jpeg.org/jpegls/workplan.html) |
| Part 2, extensions | 2002 (ITU-T T.870), 2003 (ISO/IEC 14495-2, second edition) | Extra coding options. CharLS does not support it | [jpeg.org](https://jpeg.org/jpegls/workplan.html), [CharLS](https://github.com/team-charls/charls) |

PRONOM lists it once, as [fmt/150](https://pronom.nationalarchives.gov.uk/fmt/150).

## What opens it

| Program | What it does |
|---|---|
| [pillow-jpls](https://pypi.org/project/pillow-jpls/) (Pillow plugin) | reads and writes |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| XnView | needs a closed or Windows-only part |
| [CharLS](https://github.com/team-charls/charls) (C++) | reads and writes all common features of part 1, lossless and near-lossless. Leaves out subsampled scans, point transform, writing restart markers, and part 2 |
| [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg) | listed by the ArchiveTeam wiki as JPEG-LS software |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.87](http://www.itu.int/rec/T-REC-T.87/en)

### More links

- [HP Labs LOCO-I/JPEG-LS Home Page](http://www.hpl.hp.com/research/info_theory/loco/)
- [Wikipedia: Lossless JPEG: JPEG-LS](http://en.wikipedia.org/wiki/Lossless_JPEG#JPEG-LS)
- [JPEG-LS mirror page](http://www.stat.columbia.edu/~jakulin/jpeg-ls/mirror.htm) (not checked: the site refuses automated readers)

## Samples

- [dexvert samples: jpegLS](https://sembiance.com/fileFormatSamples/image/jpegLS/)

## Original software

None recorded yet.

## Related formats

JPEG-LS compression can be used in some other file formats, such as [JPX](../j/jpx.md), [JPM](../j/jpm.md), [SPIFF](../s/spiff.md), and [DICOM](../d/dicom.md).

- [Lossless JPEG](../l/lossless-jpeg.md): a different, older lossless mode of JPEG
- [JPEG](../j/jpeg.md): same marker structure, different compression

## Technical specification

What the ArchiveTeam wiki says:

### Disambiguation

JPEG-LS files are very similar in structure to [JPEG](../j/jpeg.md), to the extent that JPEG-LS could be considered to be a kind of JPEG, or an extension of JPEG. However, given that they use different filename extensions, and that few applications that support JPEG support JPEG-LS, JPEG and JPEG-LS should probably be thought of as different and incompatible formats.

The terms "JPEG-LS" and "Lossless JPEG" do not have the same meaning(s). See [Lossless JPEG](https://fileformats.archiveteam.org/wiki/Lossless_JPEG) for more information.

## Open questions and notes

- The old CharLS address on CodePlex is dead; the project is on GitHub.
- The standard was not opened, so the coding itself is not described here.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG-LS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG-LS), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/jpegLS.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpegLS.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 227
- [CharLS README](https://raw.githubusercontent.com/team-charls/charls/9c0a42b0d89432dbc4880b1e574711c9559198d8/README.md)
- [jpeg.org: JPEG LS parts](https://jpeg.org/jpegls/workplan.html)
