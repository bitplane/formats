---
id: playback-bitmap-sequence
name: "Playback Bitmap Sequence"
also_known_as: []
kinds: ["animation"]
extensions: ["bms"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples"]
---

# Playback Bitmap Sequence

A picture or animation file known only from XnView's list.

## How to recognise it

According to PNGCrushCS: begins with the text `BMSWinPlay`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a Windows bitmap behind the letters BMSWinPlay and six bytes; whether real files hold more than one picture is unknown; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `PlaybackBitmapSequenceFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PlaybackBitmapSequence/PlaybackBitmapSequenceFile.cs): the only layout found, worked out from XnView's converter

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the picture inside

## Technical specification

The only layout found is from PNGCrushCS, which worked it out from XnView's converter. After the ten letters come six bytes of unknown meaning and then a complete BMP file. Whether real files hold several pictures is not known.

## Open questions and notes

- TrID has no definition for it.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PlaybackBitmapSequence`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PlaybackBitmapSequence)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 350
