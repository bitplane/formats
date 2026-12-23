---
id: iwc-wavel
name: "IWC (WaveL)"
also_known_as: []
kinds: ["raster"]
extensions: ["iwc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2001"
date_basis: "sourced"
registry_ids:
  just_solve: "IWC (WaveL)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# IWC (WaveL)

IWC is a [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) image file format associated with old versions of the WaveL CompressIt application by WaveL Software. 

The correct name of this format, if it has one, is unknown. It is sometimes called something like WaveL Wavelet Compressed Bitmap, or even just WaveL.

## How to recognise it

Files begin with the ASCII string "`IWC`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder; not independently checked |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: vendor's own software (the WaveL applet).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [WaveL Java-Applet](http://www.wavelsoftware.com/java.htm)
- [WaveL CompressIt v1.2](http://www.wavelsoftware.com/comprsit.zip)

## Documentation

None found yet.

## Samples

- [demo.iwc](http://www.wavelsoftware.com/demo.iwc)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IWC_(WaveL)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IWC_(WaveL)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Iwc>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 467
