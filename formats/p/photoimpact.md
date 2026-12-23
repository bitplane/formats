---
id: photoimpact
name: "PhotoImpact"
also_known_as: []
kinds: ["raster"]
extensions: ["ufo"]
mime_types: []
platforms: ["Windows"]
developers: ["Ulead Systems, Corel"]
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PhotoImpact"
  pronom: []
  wikidata: ["Q75540713"]
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# PhotoImpact

PhotoImpact is a raster graphics editor developed by Ulead Systems, later owned by Corel.

It has several associated file formats, the most notable of which seems to be its .ufo (Ulead File for Objects format) graphics format. UFO format is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

## How to recognise it

A Microsoft compound file, so it begins `D0 CF 11 E0 A1 B1 1A E1`. TrID also expects a stream called `LtfHeader`.

## Versions and variants

| Program version | Date | Source |
|---|---|---|
| 3 | 1996 | [Wikipedia](https://en.wikipedia.org/wiki/Ulead_PhotoImpact) |
| 4 | 1997 | same |
| 5 | 1999 | same |
| 6 | 2000 | same |
| 7 | 2001 | same |
| 8 | 2002 | same |
| X3, the last | 2008 | same |

Whether the file changed between them is not recorded. Wikipedia also names a second format, UFP.

## What opens it

| Program | What it does |
|---|---|
| PaintShop Pro | opens `.ufo`, says Corel; the program was not tried |
| Photopea | says it opens `.ufo`; runs in the browser; closed source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Ulead PhotoImpact](https://en.wikipedia.org/wiki/Ulead_PhotoImpact)
- [PhotoImpact website](https://www.paintshoppro.com/en/products/photoimpact/)

## Samples

- [Ulead PhotoImpact 4.2](https://archive.org/details/Ulead_PhotoImpact_4.2_-_Windows95-NT_UleadENG-FRE-DE) (CD image from archive.org) → ISO IMAGE → Samples/Samples/.../*.ufo
- Random .ufo files found on the web: <https://web.archive.org/web/20191223093708/http://www.saumingps.edu.hk/plprw/> (archived copy), <http://www.vitaled.com.tw/images/products/> and <http://sabera.persiangig.com/image/Post/Religion/> (both dead links, no archived copy found)
- PhotoImpact 4.2 CD image (Samples folder)

## Original software

- PhotoImpact 4.2 on the same CD image

## Related formats

- [Imageiio/imaginfo (Ulead)](../i/imageiio-imaginfo.md)
- Compression: Microsoft compound document

## Technical specification

A Microsoft compound file. Corel says it can hold several objects, as a PSD file holds layers. The streams inside have not been described.

## Open questions and notes

- NConvert lists a second PhotoImpact format, `.upi`. FILExt says that it holds a picture and its editing details. No description was found, so it has no page of its own.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoImpact), CC0
- <https://photopea.com/tuts/open-ufo-files-without-photoimpact>
- <https://www.paintshoppro.com/en/pages/ufo-file/>
- <https://archive.org/details/Ulead_PhotoImpact_4.2_-_Windows95-NT_UleadENG-FRE-DE>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Ulead PhotoImpact Object(s))
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 450
- <https://filext.com/file-extension/UPI>
