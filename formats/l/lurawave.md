---
id: lurawave
name: "LuraWave"
also_known_as: []
kinds: ["raster"]
extensions: ["lwf"]
mime_types: []
platforms: []
developers: []
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "LuraWave"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["luraWave"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# LuraWave

LuraWave (LWF) is a proprietary raster image format developed by LuraTech. It uses [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression). Some parts of it were incorporated into the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard.

At one time, LuraTech offered software such as a Netscape plugin, Photoshop plugin, and an application called LuraWave SmartCompress. It appears to have more-or-less abandoned the format around 2002.

## How to recognise it

Files apparently begin with ASCII characters "`WV`".

Names other tools give it: `LuraWave Format bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder; its specification was checked against LuraTech's decoder and three vendor files; not independently checked |
| XnView | needs a closed or Windows-only part |
| MBF ImageJ plug-in collection (licensed LuraTech decoder, proprietary) | needs a closed or Windows-only part: needs a licence key |
| luraWave (run by dexvert, win7) | original program |

PNGCrushCS says its layout came from: vendor's own software (LuraTech's decoder).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [LuraWave 2.0](https://archive.org/download/plug-in-power-pack-for-netscape-communicator/Plug-In%20Power%20Pack%20for%20Netscape%20Communicator.iso/plugins%2Flw20free.exe)

## Documentation

- Notes: none found; the decoder was only ever sold as a binary SDK; reverse-engineered SPEC.md in PNGCrushCS, derived in part by decompiling the vendor's code

### More links

- [2002 archive of the LuraTech website](http://web.archive.org/web/20020124111936/<http://www.luratech.com/)>

## Samples

- [dexvert samples: luraWave](https://sembiance.com/fileFormatSamples/image/luraWave/)

## Original software

- Where: LuraWave Browser Plug-In on archive.org

## Related formats

- [LuraDocument Format](../l/luradocument-format.md)
- Compression: LuraDocument LDF, and the LuraWave segments in Bio-Formats' Opera Flex files

## Technical specification

Not written yet.

## Open questions and notes

- McMaster University bought a redistributable licence for ImageJ's plug-in collection
- the decoder itself is closed

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LuraWave>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LuraWave), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/LuraWave>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 254
- <https://imagej.net/imagej-wiki-static/LuraWave>
- [dexvert: `src/format/image/luraWave.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/luraWave.js)
- <https://archive.org/details/tucows_59712_LuraWave_Browser_Plug-In>
