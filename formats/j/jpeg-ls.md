---
id: jpeg-ls
name: "JPEG-LS"
also_known_as: []
kinds: ["raster"]
extensions: ["jls"]
mime_types: ["image/jls"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG-LS"
  pronom: ["fmt/150"]
  wikidata: []
  loc: ["fdd000151"]
  dexvert: ["jpegLS"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# JPEG-LS

JPEG-LS is an image file format and compressed data format. It supports both lossy and lossless compression. The lossy compression is often called "near-lossless", because the encoder can set a limit on the maximum error. Its compression algorithm is [LOCO-I](https://fileformats.archiveteam.org/wiki/LOCO-I), developed by HP Labs.

## How to recognise it

Like [JPEG](../j/jpeg.md), JPEG-LS files begin with bytes `FF D8 FF`.

A JPEG-LS file will contain an 0xF7 ("SOF55" or "JPG7") segment somewhere in it. Often, the 4th byte in the file is 0xF7.

Names other tools give it: `JPEG-LS bitmap`, `piped jpegls sequence (jpegls_pipe)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPEG-LS | not given | [fmt/150](https://pronom.nationalarchives.gov.uk/fmt/150) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads and writes |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [CharLS](http://charls.codeplex.com/): A C++ JPEG-LS library. Includes sample files.
- [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [UBC JPEG-LS Codec](http://www.stat.columbia.edu/~jakulin/jpeg-ls/mirror.htm)
- [JPEG-LS Software](http://www.dclunie.com/jpegls.html) (David A. Clunie)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [HP JPEG-LS Reference Encoder v1.00](http://info.elf.stuba.sk/packages/pub/pc/pack/jlsref.zip) (Windows binaries)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [ITU-T Rec. T.87](http://www.itu.int/rec/T-REC-T.87/en)

### More links

- [HP Labs LOCO-I/JPEG-LS Home Page](http://www.hpl.hp.com/research/info_theory/loco/)
- [Wikipedia: Lossless JPEG: JPEG-LS](http://en.wikipedia.org/wiki/Lossless_JPEG#JPEG-LS)

## Samples

- [dexvert samples: jpegLS](https://sembiance.com/fileFormatSamples/image/jpegLS/)

## Original software

None recorded yet.

## Related formats

JPEG-LS compression can be used in some other file formats, such as [JPX](../j/jpx.md), [JPM](../j/jpm.md), [SPIFF](../s/spiff.md), and [DICOM](../d/dicom.md).

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

JPEG-LS files are very similar in structure to [JPEG](../j/jpeg.md), to the extent that JPEG-LS could be considered to be a kind of JPEG, or an extension of JPEG. However, given that they use different filename extensions, and that few applications that support JPEG support JPEG-LS, JPEG and JPEG-LS should probably be thought of as different and incompatible formats.

The terms "JPEG-LS" and "Lossless JPEG" do not have the same meaning(s). See [Lossless JPEG](https://fileformats.archiveteam.org/wiki/Lossless_JPEG) for more information.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG-LS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG-LS), CC0
- ffmpeg decoder/demuxer list
- [dexvert: `src/format/image/jpegLS.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpegLS.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 227
