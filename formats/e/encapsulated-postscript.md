---
id: encapsulated-postscript
name: "Encapsulated PostScript"
also_known_as: []
kinds: ["vector"]
extensions: ["eps", "epsf", "epsi", "epi", "ept"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Encapsulated PostScript"
  pronom: ["fmt/122", "fmt/123", "fmt/124"]
  wikidata: []
  loc: []
  dexvert: ["eps"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Encapsulated PostScript

Encapsulated PostScript (EPS) is a format based on [PostScript](https://fileformats.archiveteam.org/wiki/PostScript), designed to be more like an image format than a page description language.

## How to recognise it

Files with a TIFF or WMF preview image begin with signature bytes `C5 D0 D3 C6`.

All other EPS formats begin with ASCII text "`%!PS-Adobe-x.x EPSF-x.x`" (where each `x` is a single digit).

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Encapsulated PostScript File Format | 1.2 | [fmt/122](https://pronom.nationalarchives.gov.uk/fmt/122) |
| Encapsulated PostScript File Format | 2.0 | [fmt/123](https://pronom.nationalarchives.gov.uk/fmt/123) |
| Encapsulated PostScript File Format | 3 | [fmt/124](https://pronom.nationalarchives.gov.uk/fmt/124) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | writes; reads with conditions |
| ImageMagick | writes; reads with conditions |
| deark | decodes the picture |
| ps2pdf | separate converter |
| inkscape | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| photoDraw (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Ghostscript](http://pages.cs.wisc.edu/~ghost/): A free PostScript interpreter
- [Ghostview and GSview](http://pages.cs.wisc.edu/~ghost/): Viewers based on Ghostscript
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (requires Ghostscript)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (requires Ghostscript)
- [EPS Viewer](http://epsviewer.org/)
- CorelDRAW

## Documentation

- [Encapsulated PostScript Version 3.0](https://web.archive.org/web/19970704051627/<http://www3.adobe.com/supportservice/devrelations/PDFS/TN/5002.EPSF_Spec_v3.0.pdf)>

- Specification: <https://web.archive.org/web/19970704051627/http://www3.adobe.com/supportservice/devrelations/PDFS/TN/5002.EPSF_Spec_v3.0.pdf>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Encapsulated_PostScript)
- [Encapsulated PostScript File Format Summary](https://www.fileformat.info/format/eps/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [FireEye blog post about vulnerability in Microsoft's EPS implementation in 2015](https://www.fireeye.com/blog/threat-research/2015/12/the_eps_awakens.html) (and [part 2](https://www.fireeye.com/blog/threat-research/2015/12/the-eps-awakens-part-two.html))
- [ForensicsWiki entry](https://forensics.wiki/encapsulated_postscript_%28eps%29/) (all information already copied over)
- [Apple dropping support in MacOS Ventura](https://support.apple.com/en-us/HT213250)

## Samples

- <http://aminet.net/pix/eps>
- <http://cd.textfiles.com/dtpfmwaves/>
- <https://example-files.online-convert.com/vector%20image/eps/example.eps>
- <http://file.fyicenter.com/b/sample.eps>
- [dexvert samples: eps](https://sembiance.com/fileFormatSamples/image/eps/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Formats

An EPS file may contain a "preview" version of the image, intended to be used, for example, by document editors when displaying the image on the screen. This has a surprisingly large effect on the format. The varieties of EPS are best categorized based on the type of preview image.

Also, be aware that some image viewers may display only the preview image, instead of the full-quality main image.

#### No preview

We'll call an EPS file with no preview image a "plain EPS" file, to distinguish it from the other EPS varieties.

Plain EPS is a subformat of PostScript. It is a plain text file.

#### EPSI

EPSI (Encapsulated PostScript Interchange) is the same as plain EPS, except that it has a preview image inside it. The preview uses a simple raster image format. EPSI format can be identified by the presence of a line beginning with "`%%BeginPreview`".

#### PICT preview

This variety is only relevant to the Macintosh platform. It contains a [PICT](../p/pict.md) file in the [Resource Fork](https://fileformats.archiveteam.org/wiki/Resource_Fork), and a plain EPS file in the data fork.

#### TIFF/WMF preview

This is a wrapper format containing an embedded [TIFF](../t/tiff.md) or [WMF](../w/windows-metafile.md) file, and an embedded plain EPS file. It is sometimes called DOS EPS Binary. It begins with a 30-byte or a 32-byte binary header. In most cases then the EPS text comes and finally the preview image. For the variant with the TIFF preview image sometimes the file extension `ept` is used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Encapsulated_PostScript>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Encapsulated_PostScript), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [dexvert: `src/format/image/eps.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eps.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 138
