---
id: super-street-fighter-2-turbo-spr
name: "Super Street Fighter II Turbo SPR"
also_known_as: ["SPR", "Super Street Fighter II TURBO sprite"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS"]
developers: ["Eurocom"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# Super Street Fighter II Turbo SPR

The fighters and other pictures of Super Street Fighter II Turbo in the DOS version from 1995. Each file has one or more pictures with clear parts and 256 colours.

## How to recognise it

Most files are packed with the general packer RNC, and then start with `RNC`. When unpacked they have no signature: they start with the width and height as 2-byte numbers.

## Versions and variants

None recorded.

## What opens it

ModdingWiki has the source of a reader in C#. No ready tool was found.

## Documentation

- [ModdingWiki: Super Street Fighter II TURBO Sprite Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Sprite_Format), by aybe

## Samples

- Hundreds of `.SPR` files in `DOSBOX_SSF2T.ZIP` of [this copy of the game](https://archive.org/details/dosbox-ssf-2-t_202302), for example in the folders `CONTINUE`, `INTRO`, `MISC`, `PLAYSELE` and `VS`. They are dated January to April 1995

## Original software

Super Street Fighter II Turbo for DOS, published by GameTek.
- [The game](https://archive.org/details/dosbox-ssf-2-t_202302), set up for DOSBox

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian. A picture starts with its width and its height, 2 bytes each. Then the rows follow. A row is a list of codes:

| Code | Meaning |
|---|---|
| 0 | the row ends. The reader only counts these and doesn't move to a new row, so the codes before it have to fill the whole width |
| 1 to 127 | that many pixels are clear |
| 128 to 255 | code - 128 plain pixels follow |

The pixels are indexes into a palette of 256 colours. It is in a file with the same name, or in one that several pictures share. A file can hold several pictures, one after the other. There is no count.

## Open questions and notes

- `LEVELS\DHALSIM\ANIMS.SPR` can't be read this way. Why isn't known.
- One search found no other description.

## Sources

- Date: [Wikipedia: Super Street Fighter II Turbo](https://en.wikipedia.org/wiki/Super_Street_Fighter_II_Turbo)
- [ModdingWiki: Super Street Fighter II TURBO Sprite Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Sprite_Format)
