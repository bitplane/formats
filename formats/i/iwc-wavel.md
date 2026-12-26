---
id: iwc-wavel
name: "IWC (WaveL)"
also_known_as: []
kinds: ["raster"]
extensions: ["iwc"]
mime_types: []
platforms: []
developers: ["WaveL Software"]
first_released: "<=2001"
date_basis: "sourced"
registry_ids:
  just_solve: "IWC (WaveL)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: []
---

# IWC (WaveL)

IWC is a [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) image file format associated with old versions of the WaveL CompressIt application by WaveL Software. 

The correct name of this format, if it has one, is unknown. It is sometimes called something like WaveL Wavelet Compressed Bitmap, or even just WaveL.

## How to recognise it

Files begin with the ASCII string "`IWC`".

## Versions and variants

PNGCrushCS knows version 1.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes; layout worked out from the makers' own viewer |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [demo.iwc](https://web.archive.org/web/20020205162350/http://www.wavelsoftware.com/demo.iwc) (2002 archive)

## Original software

- [WaveL CompressIt 1.2](https://web.archive.org/web/20020822184713/http://www.wavelsoftware.com/comprsit.zip), Windows (2002 archive)
- [WaveL Java-Applet](https://web.archive.org/web/20010603023508/http://www.wavelsoftware.com/java.htm), a viewer (2001 archive)

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which is the only source: little-endian. `IWC`, a version byte, the width, height, number of steps and quality, then scale numbers for each step. The picture is changed into brightness and colour, then into waves, and packed with a code that adapts to the data.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IWC_(WaveL)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IWC_(WaveL)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Iwc>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 467
