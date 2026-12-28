---
id: imaging-fax
name: "Imaging Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["g3n"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1994"
registry_ids:
  just_solve: "Imaging Fax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagingFax"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Imaging Fax

Imaging Fax is an image format for storing fax images. Possibly TIFF based?

## How to recognise it

Extension `.g3n`. It seems to be a [TIFF](../t/tiff.md) file.

Names other tools give it: `TIFF :g3n:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| programs that read TIFF with Group 3 packing | should read it; not checked |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: imagingFax](https://sembiance.com/fileFormatSamples/image/imagingFax/)

## Original software

Which program writes `.g3n` was not found. The Imaging programs for Windows, which the name points to:

- [Imaging for Windows Professional Edition](https://archive.org/details/ImagingforWindowsProfessionalEdition), Windows, 1997
- [Kodak Imaging Pro 2.6](https://archive.org/details/kodak-imaging-pro.-2.6), Windows, 2000, trial for 60 days

Neither was opened for this page.

## Related formats

- [TIFF](../t/tiff.md): probably the same format

## Technical specification

Probably a TIFF file with the packing of fax machines (Group 3).

## Open questions and notes

PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Imaging_Fax), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 209
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ImagingFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ImagingFax)
