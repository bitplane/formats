---
id: esm-software-pix
name: "Esm Software PIX"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["Windows"]
developers: ["Esm Software"]
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Esm Software PIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["esmSoftwarePIX"]
opened_by: "open tool"
status: researched
needs: []
---

# Esm Software PIX

Esm Software PIX is an image format associated with products (e.g., screen savers) from Esm Software, a Canadian software company. The format is a trivial container for a [JPEG](../j/jpeg.md) file.

## How to recognise it

A PIX file starts with ASCII text "`Esm Software PIX file`". An embedded [JPEG](../j/jpeg.md) file follows, at offset 21.

Names other tools give it: `Esm Software PIX bitmap`, `deark: esm_pix`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the picture inside |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Esm Software website](https://web.archive.org/web/19990220085542/http://ourworld.compuserve.com/homepages/esmsoftware/) (1999 archive)

## Samples

- [Screensavers 98](https://archive.org/details/Screensavers98) → SCREENSAVERS/SWIMSUITS/*.PIX
- [500 Screen Savers Volume 2](https://archive.org/details/500-screen-savers-volume-2) → Software/People/leo.zip → *.pix
- [dexvert samples: esmSoftwarePIX](https://sembiance.com/fileFormatSamples/image/esmSoftwarePIX/)

## Original software

- Screen savers by Esm Software, Windows; on [Screensavers 98](https://archive.org/details/Screensavers98). Whether a program that writes the files was sold was not found

## Related formats

- [JPEG](../j/jpeg.md): the picture inside

## Technical specification

21 bytes of text, `Esm Software PIX file`, then a whole JPEG file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Esm_Software_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Esm_Software_PIX), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 131
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 249
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Esm Software PIX bitmap)
