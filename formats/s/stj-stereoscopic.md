---
id: stj-stereoscopic
name: "STJ stereoscopic"
also_known_as: []
kinds: ["raster"]
extensions: ["stj"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stjStereoscopic"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# STJ stereoscopic

A photograph for viewing in 3D. It holds a picture for each eye in one [JPEG](../j/jpeg.md) file. Who first used the extension was not found.

## How to recognise it

An ordinary JPEG file, going by the readers listed. Only the extension tells it apart.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| JPEG readers (libjpeg, Pillow and others) | decodes the picture: the sample is an ordinary JPEG holding both views side by side or alike (header read, not tried) |
| [StereoPhoto Maker](https://stereo.jpn.org/eng/stphmkr/) (Windows, closed, free) | lists `STJ` in its window for opening files, by a picture in Stereo World |
| wuimg | opens it as an ordinary JPEG file |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [wuimg's list](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/comptime.py) calls it "Stereoscopic JPEG".

## Samples

- [dexvert samples: stjStereoscopic](https://sembiance.com/fileFormatSamples/image/stjStereoscopic/)

## Original software

Who first used the ending was not found. StereoPhoto Maker by Masuji Suto for Windows names it among the files it opens:

- [StereoPhoto Maker](https://stereo.jpn.org/eng/stphmkr/): the maker's page, with the newest version and older ones, free
- [StereoPhoto Maker 5.10](https://archive.org/details/stphmkre510)

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

An ordinary JPEG file with the two views next to each other.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/comptime.py`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/comptime.py)
- [dexvert: `src/format/image/stjStereoscopic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stjStereoscopic.js)
- StereoPhoto Maker: [Stereo World, volume 42, number 6 (2017)](https://archive.org/details/stereo-world-vol-42-6), an article on the program with a picture of the window
