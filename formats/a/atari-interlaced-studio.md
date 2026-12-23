---
id: atari-interlaced-studio
name: "Atari Interlaced Studio"
also_known_as: ["IST"]
kinds: ["raster"]
extensions: ["ist"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["MadTeam"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: "Atari Interlaced Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ist"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Atari Interlaced Studio

Pictures for Atari 8-bit computers, made with Atari Interlaced Studio, a program for Windows. Two pictures are shown in turn, so fast that their colours mix.

## How to recognise it

There is no signature. The file has 17,184 bytes. The extension is `.ist`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: two four-colour frames with colours for each line |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIst`

### More links

- [Atari Interlaced Studio v1.4.7](http://madteam.atari8.info/index.php?prod=uzytki)

## Samples

- [dexvert samples: ist](https://sembiance.com/fileFormatSamples/image/ist/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Each of the two pictures has 160 × 200 pixels in 4 colours, two bits per pixel, 40 bytes per row. The first starts at offset 16 and the second at 8,208. From 16,384 come the colours: four lists of 200 bytes, one value per row, used for both pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Atari_Interlaced_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Atari_Interlaced_Studio), CC0
- [recoil: `recoil.fu` line 17546](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17546)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIst`
