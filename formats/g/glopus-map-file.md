---
id: glopus-map-file
name: "Glopus Map File (GMF)"
also_known_as: ["GMF"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["gmf"]
mime_types: []
platforms: ["Windows CE", "Symbian"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.8 beta 1 of 24 August 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "developer", "documentation"]
---

# Glopus Map File (GMF)

A map made of many pictures with their places on the earth, for Glopus, a navigation program for handheld computers with Windows CE, and for AFTrack on Symbian phones.

## How to recognise it

The file begins with the bytes `02 00 00 FF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobile Atlas Creator, [`GlopusMapFile.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/GlopusMapFile.java)
- Mobile Atlas Creator, [`README.HTM`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/README.HTM): advice on the size of the tiles

A search of the web and of GitHub found no description by the makers of Glopus and no program that reads the files.

## Samples

None recorded yet.

## Original software

- [Home page of Glopus](http://www.glopus.de): the last version for handheld computers, for the PC and for Android. The program is no longer supported

## Related formats

- [OziExplorer map / OZF](../o/oziexplorer-map-ozf.md): another map with calibration points

## Technical specification

This is what Mobile Atlas Creator writes. All numbers are stored low byte first.

The file starts with `02 00 00 FF` and the number of pictures (4 bytes). Then follows an entry for each picture:

| Bytes | Meaning |
|---|---|
| 4 | length of the name in letters |
| 2 per letter | name, UTF-16, for example `00000000.png` |
| 4 | place of the picture in the file |
| 4 | width |
| 4 | height |
| 4 | number of calibration points, here 4 |
| 24 per point | x and y in the picture (4 bytes each), then longitude and latitude (8-byte floating point numbers) |

After the last entry come the pictures, whole PNG or JPEG files, one after the other.

The four points are the corners of the picture. According to the guide of Mobile Atlas Creator, Glopus works best with pictures of 1024 × 1024 pixels and AFTrack with 256 × 256. AFTrack can handle at most 4,096 pictures.

## Open questions and notes

- Mobile Atlas Creator mixes up width and height in the calibration points: x is the height of a tile and y the width. With square tiles this makes no difference.
- The format has nothing to do with the GMF files of the game Halloween Harry, or with GMF2 models.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [OpenStreetMap wiki: User:Glopus](https://wiki.openstreetmap.org/wiki/User:Glopus)
- [`GlopusMapFile.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/GlopusMapFile.java)
- [`README.HTM`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/README.HTM)
