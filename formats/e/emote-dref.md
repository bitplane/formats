---
id: emote-dref
name: "DREF layered picture"
also_known_as: ["DREF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["dref"]
mime_types: []
platforms: ["Windows"]
developers: ["M2"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# DREF layered picture

A text file that names the layers of a picture. The layers are kept in another file, a PSB archive of the E-mote and KiriKiri family (`.dpak`). It has no pixels of its own.

## How to recognise it

Text in UTF-16, or UTF-8 with a mark at the start. Every line begins with `psb://`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | puts the layers together and shows the picture, if the archive lies next to the file |
| [galgame-unpack](https://github.com/creek-night/galgame-unpack), `dref_restore.py` | joins a base picture and one layer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDREF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Emote/ImageDREF.cs)
- [galgame-unpack, `dref_restore.py`](https://github.com/creek-night/galgame-unpack/blob/2e9acfba9c24b62c5db8688f72ca3c3ecf3a7822/skills/galgame-unpack/scripts/dref_restore.py)

## Samples

None recorded yet.

## Original software

The maker of E-mote, M2, offers the free edition of its tool, [E-mote Free Movie Maker](https://emote.mtwo.co.jp/download/), with templates, in Japanese. It was not opened for this page. Whether it writes files of this kind is not known. No game was found; the format was only looked for under the name of the engine.

## Related formats

- [PNG](../p/png.md): the layers, in the files that galgame-unpack reads
- [PSB](../p/psb.md): Photoshop's large document, which has nothing to do with the PSB archives here

## Technical specification

Each line has the form `psb://` archive `/` name. The archive is a file in the same folder. The name is that of a picture in it.

The first line is the base, and it gives the size and place of the whole picture. Each of the others is drawn over it, with its alpha values. In the files that galgame-unpack reads, the layers are PNG pictures: the block `oFFs` gives the place of a layer, and `vpAg` the size of the whole picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageDREF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Emote/ImageDREF.cs)
- [galgame-unpack, `dref_restore.py`](https://github.com/creek-night/galgame-unpack/blob/2e9acfba9c24b62c5db8688f72ca3c3ecf3a7822/skills/galgame-unpack/scripts/dref_restore.py)
