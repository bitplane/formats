---
id: pulse-pxf-embroidery
name: "Pulse PXF embroidery"
also_known_as: ["PXF", "POF", "PED", "KWK", "Tajima DG/ML design"]
kinds: ["vector"]
extensions: ["pxf", "pof", "ped", "kwk", "psf"]
mime_types: []
platforms: ["Windows"]
developers: ["Pulse Microsystems"]
first_released: "<=2016"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Pulse PXF embroidery

The working file of Tajima DG/ML by Pulse, a professional embroidery program. It keeps shapes with their stitch settings, such as density, underlay and pull compensation, and settings for the machine, so that a design can be changed later. Pulse's older endings are here too: POF, PED and KWK, and PSF for stitches alone.

## How to recognise it

Only the endings are known. `.pxf` is also the project file of the icon editor Pixelformer and a flying site of the Phoenix RC simulator. `.kwk` is also [KwikDraw](../k/kwikdraw.md), and [Barudan](../b/barudan-psf-embroidery.md) and others have a `.psf`.

## Versions and variants

| Ending | What is told about it |
|---|---|
| `.pxf` | the working file of versions 10 and later |
| `.pof` | a working file of DG/ML; a user recalls it as the one before PXF |
| `.ped`, `.kwk` | working files of DG/ML; nothing says how they differ |
| `.psf` | stitches only |

Apart from the user's remark, this is from one Spanish table. Whether the four older kinds share a layout with PXF isn't known.

## What opens it

| Program | What it does |
|---|---|
| Tajima DG/ML by Pulse, now Tajima DG17 | reads and writes PXF |
| [Pulse Ambassador](https://ambassador.pulsemicro.com/) (free, needs an account) | reads and writes PXF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tajima Software: PXF](https://www.tajimasoftware.com/pxf): what the file keeps
- [Pulse: DG/ML 14](https://dgml14.pulsemicro.com/pulse-products.htm): outlines and stitches in one PXF file
- [Table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish): all five endings
- [embroidery-ksy](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/pulse_pxf/README.md): an empty entry that says nothing is known of the layout

Two searches found no layout and no open reader.

## Samples

None found with a clear licence. Pulse Ambassador can write PXF files.

## Original software

Tajima DG17 is the present version. [Tajima Software Solutions](https://www.tajimasoftware.com/), the new name of Pulse, sells it through dealers and has no free download. No copy of DG/ML was found.

- [Pulse Ambassador](https://ambassador.pulsemicro.com/): free, in the browser, with an account. It writes PXF.
- Tajima Ambassador, an older free program for Windows, is kept in the web archive: [11.0.20.2680](http://web.archive.org/web/20060518162028/http://www.pulsemicro.com:80/pulseweb/FreeDownloads.nsf/65d855fc09e8f76c85256404004e488e/52ae0f7fdcd247d985257142005cca64/$FILE/TajimaAmbassador%2011.0.20.2680.exe) (May 2006) and [11.0.25.2696](http://web.archive.org/web/20061113064052/http://www.pulsemicro.com/pulseweb/FreeDownloads.nsf/65d855fc09e8f76c85256404004e488e/6abe8721053e5916852571b000544c67/$FILE/TajimaAmbassador%2011.0.25.2696.exe) (November 2006). Whether it reads PXF isn't said. The [page of version 2.0](http://web.archive.org/web/20030114135742/http://www.pulsemicro.com:80/ambassadordownload) (2002) names Windows 95 to 2000.

None of them was opened for this page.

## Related formats

- [Tajima DST](../t/tajima-dst-embroidery.md): the stitches alone, for the machine

## Technical specification

No description of the layout was found.

## Open questions and notes

- When PXF took over from POF. The [user](https://community.pulsemicro.com/topic84-changing-a-bunch-of-pxf-files-into-dst.aspx) wrote in January 2016 that it was "some years ago" and that there was a way to convert many files at once.

## Sources

- Date: <https://community.pulsemicro.com/topic84-changing-a-bunch-of-pxf-files-into-dst.aspx> (13 January 2016, PXF had been in use for "some years")
- [Tajima Software: PXF](https://www.tajimasoftware.com/pxf)
- [Pulse: DG/ML 14](https://dgml14.pulsemicro.com/pulse-products.htm)
- [Pulse's user forum](https://community.pulsemicro.com/topic84-changing-a-bunch-of-pxf-files-into-dst.aspx)
- [Table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
- [Tajima Software Solutions](https://www.tajimasoftware.com/)
- [Pulse: Tajima Ambassador 2.0](http://web.archive.org/web/20030114135742/http://www.pulsemicro.com:80/ambassadordownload) (web archive)
