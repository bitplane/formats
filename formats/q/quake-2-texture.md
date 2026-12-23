---
id: quake-2-texture
name: "Quake 2 Texture"
also_known_as: []
kinds: ["texture"]
extensions: ["wal"]
mime_types: []
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Quake 2 Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quakeTexture"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Quake 2 Texture

Quake 2 Texture (.wal), or Quake Texture, is a raster graphics texture format associated with Quake 2, and related video games.

## How to recognise it

Names other tools give it: `Quake Texture :wal:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| XnView | named in its format list, depth unknown |
| noesis (run by dexvert, win7) | another old program |
| irfanView (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [A C file in the Quake 2 source containing a function "R_LoadWal", which presumably reads .wal files](https://github.com/id-Software/Quake-2/blob/master/ref_soft/r_image.c)
- ["Wally", a program apparently capable of reading from and writing to .wal files, among other things](https://web.archive.org/web/20000817085545/<http://www.telefragged.com/wally/)>
- [<https://www.moddb.com/mods/berserkerquake2/downloads/berserkerquake2-138-full> A [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file that includes a program (with source) called "Wal2TGA" that purportedly reads .wal files]

## Documentation

None found yet.

## Samples

- [dexvert samples: quakeTexture](https://sembiance.com/fileFormatSamples/image/quakeTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Although references to the format, and sample files, are easily found on the web, we have not identified any technical information about it.

It evidently contains multiple copies of the same image at different sizes. The dimensions of the primary image appear at offset 32.

## Open questions and notes

- opened only by calling the class directly

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_II>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Quake_2_Texture), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 380
- [dexvert: `src/format/image/quakeTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quakeTexture.js)
- [pillow: `src/PIL/WalImageFile.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/WalImageFile.py)
