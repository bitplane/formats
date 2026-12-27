---
id: smoothmove-pan-viewer
name: "SmoothMove Pan Viewer"
also_known_as: ["SmoothMove Panorama"]
kinds: ["raster"]
extensions: ["pan"]
mime_types: []
platforms: ["Windows"]
developers: ["Infinite Pictures"]
first_released: "<=1997"
date_basis: "sourced limit: a magazine of April 1997 announces the programs"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["smoothMovePanViewerImage"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# SmoothMove Pan Viewer

A picture that shows the view all around a point, for the SmoothMove Pan Viewer of Infinite Pictures in Portland, Oregon. The picture is a map of the whole sphere (equirectangular). The viewer cuts out the part that the user looks at.

## How to recognise it

Not recorded yet. A note from an earlier look at a sample says that it starts with `IPSM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pan Viewer, Infinite Pictures (closed) | the maker's viewer for Windows; it opens only this format, says a [court paper](https://archive.org/details/micro_IA40386010_1358) |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Infinite Pictures v. Interactive Pictures](https://archive.org/details/micro_IA40386010_1358), papers for the US Supreme Court, 2002: how the program PhotoSeamer makes a `.pan` file out of three pictures and how the viewer uses it, page 6a of the appendix
- [CAD Világ, 1999 no. 5](https://archive.org/details/cadvilag_1997_2008), in Hungarian: an article on making these files with 3D Studio VIZ R2, with pictures of the viewer
- [NewTekniques, February 1998](https://archive.org/details/NewTekniques_Volume_2_No._01_1998-02_Advanstar_Communications_US), page 37: a review of the version for LightWave

The [file-extensions.org page on `.pan`](https://www.file-extensions.org/extension/pan) only lists the name.

## Samples

- `BOORA.PAN` (299 kB, October 1997) on the [demo CD of 3D Studio VIZ R2](https://archive.org/details/3-d-studio-viz-r-2-demo-cd), in the folder `PAN VIEWER`
- [dexvert samples: smoothMovePanViewerImage](https://sembiance.com/fileFormatSamples/image/smoothMovePanViewerImage/)

## Original software

- Pan Viewer for Windows (March 1998), in the folder `PAN VIEWER` of the [demo CD of 3D Studio VIZ R2](https://archive.org/details/3-d-studio-viz-r-2-demo-cd), Kinetix, 1998
- [3D Studio VIZ R2](https://archive.org/details/3-d-studio-viz-r-2.7z), Kinetix, 1998: the full program. It came with SmoothMove Panorama SE, which writes `.pan` files, says CAD Világ

None of them was opened for this page.

Infinite Pictures also sold the SmoothMove Panorama Web Builder and plug-ins for LightWave, 3D Studio MAX and AutoCAD. No copy of these was found.

## Related formats

- [JPEG](../j/jpeg.md): the picture inside, says the note below

## Technical specification

Not written yet.

## Open questions and notes

- the sample is tagged blocks: "IPSM", then a "BTMP" block holding a whole JPEG at byte 64, then "HSPT" (read in the header, not tried)
- no named open reader, but any JPEG extractor should do
- The extension `.pan` is also used by CorelDRAW, Chromeleon, Panorama and The Panorama Factory, for files that are not pictures.

## Sources

- Date: [NewTekniques, April 1997](https://archive.org/details/NewTekniques_Volume_1_No._01_1997-04_Advanstar_Communications_US)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 413
- <https://www.file-extensions.org/extension/pan>
- [Infinite Pictures v. Interactive Pictures](https://archive.org/details/micro_IA40386010_1358), appendix
- [CAD Világ, 1999 no. 5](https://archive.org/details/cadvilag_1997_2008)
- [NewTekniques, April 1997](https://archive.org/details/NewTekniques_Volume_1_No._01_1997-04_Advanstar_Communications_US), and [February 1998](https://archive.org/details/NewTekniques_Volume_2_No._01_1998-02_Advanstar_Communications_US)
- [List of the files on the demo CD](https://archive.org/download/3-d-studio-viz-r-2-demo-cd/3D%20Studio%20VIZ%20R2%20Demo.iso/)
