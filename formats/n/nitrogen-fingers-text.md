---
id: nitrogen-fingers-text
name: "Nitrogen Fingers Text"
also_known_as: ["NFT"]
kinds: ["text or character art"]
extensions: ["nft"]
mime_types: ["image/nft"]
platforms: ["ComputerCraft"]
developers: []
first_released: "~2013"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nitrogen Fingers Text"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Nitrogen Fingers Text

Text pictures for the computers inside ComputerCraft, an addition to the game Minecraft. Unlike [Nitrogen Fingers Paint](../n/nitrogen-fingers-paint.md), it has letters, with a colour for the letter and one for the background.

## How to recognise it

A text file with the bytes 30 and 31 (hexadecimal `1E` and `1F`), each followed by a digit or a letter from `a` to `f`. The extension is `.nft`.

## Versions and variants

None. The CraftOS standard describes it as version 1.0.0.

## What opens it

| Program | What it does |
|---|---|
| CC: Tweaked nft module (open source) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [COS 6: Nitrogen Fingers Text](https://github.com/oeed/CraftOS-Standards/blob/master/standards/6-nft.md), CraftOS Standards
- [nft.lua](https://github.com/SquidDev-CC/CC-Tweaked/blob/66e42e0817484702d3be7ab880e60246097f7ecb/src/main/resources/data/computercraft/lua/rom/modules/main/cc/image/nft.lua), CC: Tweaked: a reader
- [colors](https://tweaked.cc/module/colors.html), CC: Tweaked: the colour table

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nitrogen Fingers Paint](../n/nitrogen-fingers-paint.md): only coloured pixels, with the same colour codes

## Technical specification

The byte 30 sets the background colour and the byte 31 sets the colour of the letters. The character after it is the colour, `0` to `f`. All other characters are drawn with the colours set last. A new line begins a new row.

## Open questions and notes

- The format has nothing to do with the crypto tokens called NFT.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nitrogen_Fingers_Text), CC0
- <https://github.com/oeed/CraftOS-Standards/blob/master/standards/6-nft.md>
