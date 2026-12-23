---
id: character-studio-thumbnail
name: "Character Studio thumbnail"
also_known_as: ["BIP"]
kinds: ["raster"]
extensions: ["bip"]
mime_types: []
platforms: ["Windows"]
developers: ["Discreet"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["characterStudioThumbnail"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Character Studio thumbnail

A small preview picture inside `.bip` files. Character Studio, an addition to the 3D program 3D Studio MAX, uses these files for the movements of a figure with two legs.

## How to recognise it

The file starts with `90 01`, a changing byte, then `00 00 00 58 01`. The extension is `.bip`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | depth unclear |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: characterStudioThumbnail](https://sembiance.com/fileFormatSamples/image/characterStudioThumbnail/)

## Original software

- Character Studio Release 2 (2000); Windows 32-bit; full program
- Where: Release 2 on archive.org

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- The picture is only a part of a file with movements, so this may not be an image format of its own.
- TrID found the text `TRUEVISION-XFILE.` in all 747 files it used. TGA files end with that text, so the preview may be a [TGA](../t/tga.md) picture.

## Sources

- Date: <https://archive.org/details/character-studio-discreet-release-2-patched>
- <https://archive.org/details/Character_Studio_Discreet_Release_2_13902-014831-0011_2000>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Character Studio Biped motion`
- [Wikipedia: 3ds Max](https://en.wikipedia.org/wiki/3ds_Max)
