---
id: lurawave
name: "LuraWave"
also_known_as: []
kinds: ["raster"]
extensions: ["lwf"]
mime_types: []
platforms: []
developers: ["LuraTech"]
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "LuraWave"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["luraWave"]
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# LuraWave

A wavelet picture format by LuraTech, also called LWF. LuraTech sold it with programs such as a Netscape plug-in, a Photoshop plug-in and LuraWave SmartCompress. The ArchiveTeam wiki says parts of it went into [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000), and that LuraTech seems to have dropped it around 2002.

## How to recognise it

Newer files begin with `57 56 02 00` (`WV`, then the version), followed by the letters `GE`. The extension is `.lwf`.

Names other tools give it: `LuraWave Format bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older form | by 1998 | Not divided into chunks | [PNGCrushCS notes](https://github.com/Hawkynt/PNGCrushCS/blob/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave/SPEC.md) |
| Version 2 | by 2002 | Divided into named chunks | [PNGCrushCS notes](https://github.com/Hawkynt/PNGCrushCS/blob/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave/SPEC.md) |

## What opens it

| Program | What it does |
|---|---|
| LuraWave browser plug-in and SmartCompress | LuraTech's own programs |
| [MBF plug-ins for ImageJ](https://imagej.net/imagej-wiki-static/LuraWave) | include LuraTech's closed decoder, under a licence bought by McMaster University |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave) (C#) | has a reader and a writer for version 2, checked by its author against LuraTech's decoder |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | in its format list, but needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: LuraWave notes](https://github.com/Hawkynt/PNGCrushCS/blob/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave/SPEC.md): LuraTech never published the format. These notes were worked out by taking LuraTech's programs apart, and are the only description found.
- [LuraTech website, 2002](http://web.archive.org/web/20020124111936/http://www.luratech.com/) (archived copy)

## Samples

- [dexvert samples: luraWave](https://sembiance.com/fileFormatSamples/image/luraWave/)

## Original software

- [LuraWave Browser Plug-In](https://archive.org/details/tucows_59712_LuraWave_Browser_Plug-In), dated May 2000: only shows pictures
- [LuraWave 2.0](https://archive.org/download/plug-in-power-pack-for-netscape-communicator/Plug-In%20Power%20Pack%20for%20Netscape%20Communicator.iso/plugins%2Flw20free.exe), on a disc of Netscape plug-ins

## Related formats

- [LuraDocument Format](../l/luradocument-format.md): uses LuraWave for its colour layers
- Flex files from the Opera microscope: some hold LuraWave pictures, which Bio-Formats can only read with a licence code

## Technical specification

For version 2, from the PNGCrushCS notes. Big-endian. After the four-byte start come chunks, each with a two-letter name and a two-byte length that includes the name and the length itself.

| Chunk | Meaning |
|---|---|
| `GE` | width, height (4 bytes each), colour mode (1), flags (1) |
| `CB` | size of the coded area, height of a stripe, number of wavelet levels |
| `QU` | quality |
| `ST` | length of each stripe |
| `DP` | dots per inch |
| `MV` | largest value, in the deeper modes |
| `PW` | password check |
| `ER` | areas kept in better quality |
| `PR` | other data |
| `DT` | last chunk; the picture data follows |

The picture is split with the reversible 5/3 wavelet, which works in whole numbers. The notes also describe how the numbers are packed and the 13 colour modes. A reader needs both, and they are too long for this page.

## Open questions and notes

- McMaster University bought a redistributable licence for ImageJ's plug-in collection
- the decoder itself is closed

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LuraWave>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LuraWave), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 254
- <https://imagej.net/imagej-wiki-static/LuraWave>
- [dexvert: `src/format/image/luraWave.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/luraWave.js)
- <https://archive.org/details/tucows_59712_LuraWave_Browser_Plug-In>
- [PNGCrushCS: LuraWave notes](https://github.com/Hawkynt/PNGCrushCS/blob/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/LuraWave/SPEC.md)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
