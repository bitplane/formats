---
id: sbig-st-4-st-6-camera-image
name: "SBIG ST-4 / ST-6 camera image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["st4", "st6"]
mime_types: []
platforms: []
developers: ["Santa Barbara Instrument Group"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["st6CompressedAstrocameraBitmap"]
opened_by: "library"
status: researched
needs: ["date"]
---

# SBIG ST-4 / ST-6 camera image

Pictures from the ST-4 and ST-6, early digital cameras for astronomy by the Santa Barbara Instrument Group (SBIG). The two cameras use different formats.

## How to recognise it

ST-6 files begin `ST-6 Image` or `ST-6 Compressed Image`. ST-4 files have no signature, but are always 31,680 bytes long.

## Versions and variants

| Camera | Picture | Layout |
|---|---|---|
| ST-4 | 192x165, 8-bit grey | no header; a last row of text |
| ST-6 | 375x242, 16-bit grey | 2048-byte text header |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin | reads `.st4` only |
| netpbm st4topgm | reads ST-4 files only |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CCD Astrocamera formats for SBIG ST4 and ST6](https://web.archive.org/web/20210610121116/http://hwiegman.home.xs4all.nl/fileformats/sbig/sbig.txt), 5 August 2002 (archived copy)

## Samples

- [dexvert samples: st6CompressedAstrocameraBitmap](https://sembiance.com/fileFormatSamples/image/st6CompressedAstrocameraBitmap/)

## Original software

None recorded yet.

## Related formats

- [SBIG CCDOPS image](../s/sbig-ccdops-image.md): the later, more general kind

## Technical specification

An ST-4 file is the plain picture. A 166th row of text holds a note, the exposure time and details of the telescope.

An ST-6 file has a header of text lines that ends with `End`. The pixels follow, low byte first. When compressed, each row starts with its length and first pixel. Each further byte is the difference from the pixel before; the byte 128 means that a whole 16-bit pixel follows.

## Open questions and notes

- the plugin takes .st4 only

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 394
- <https://pypi.org/project/pillow-netpbm/>
- <https://web.archive.org/web/20210610121116/http://hwiegman.home.xs4all.nl/fileformats/sbig/sbig.txt>
- <https://netpbm.sourceforge.net/doc/st4topgm.html>
