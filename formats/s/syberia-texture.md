---
id: syberia-texture
name: "Syberia Texture"
also_known_as: []
kinds: ["texture"]
extensions: ["syj"]
mime_types: []
platforms: []
developers: []
first_released: "2002"
date_basis: "sourced"
registry_ids:
  just_solve: "Syberia Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["syberiaTexture"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Syberia Texture

Syberia Texture (.syj) is a raster graphics format associated with the video game Syberia, by Microïds.

## How to recognise it

An SYJ file almost certainly starts with bytes `00 01 ?? ?? ?? ?? ?? ?? 00 00 ff`, and ends with `ff d9`.

Names other tools give it: `deark: syberia_syj`, `Syberia Texture :syj:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | separate converter: writes an ordinary JPEG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Syberia (video game)](https://en.wikipedia.org/wiki/Syberia_%28video_game%29)

## Samples

- [K-CD 2003-02](https://archive.org/details/KCD200302) → Syberia/... (data1.cab → ... → *.syj)
- [dexvert samples: syberiaTexture](https://sembiance.com/fileFormatSamples/image/syberiaTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The format is what you get if you start with a typical [JPEG](../j/jpeg.md)/[JFIF](../j/jfif.md) file, and delete the first 10 bytes. To reconstruct the original file, prepend the bytes `ff d8 ff e0 00 10 4a 46 49 46`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Syberia_Texture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Syberia_Texture), CC0
- [deark: `modules/jpeg.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jpeg.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 434
