---
id: cover-girl-strip-poker-font
name: "Cover Girl Strip Poker font"
also_known_as: ["PPP font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ppp"]
mime_types: []
platforms: ["DOS"]
developers: ["Emotional Pictures"]
first_released: "<=1991"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Cover Girl Strip Poker font

The file `FONT.PPP` of the card game Cover Girl Strip Poker. It has letters in 256 colours for the screen where the player types a name and for the credits. Pictures of the game also end in `.ppp`, and are packed in the same way.

## How to recognise it

There is no signature. After unpacking, the length less 512 can be divided by 289.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEmo.cs) (Windows) | opens, saves and converts the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Cover Girl Strip Poker Font](https://moddingwiki.shikadi.net/wiki/Cover_Girl_Strip_Poker_Font) for the font, and [Nova Format](https://moddingwiki.shikadi.net/wiki/Nova_Format) for the packing and the pictures
- Westwood Font Editor: [`FontFileEmo.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEmo.cs), the reader, and [`PppCompression.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/Compression/PppCompression.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Packing.** The whole file is packed. The byte FF starts a repeat: after it come the byte to repeat, and how often in 2 bytes, the low byte first. All other bytes stand for themselves.

**Unpacked:**

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 256 | for each character, the number of its picture |
| 0x100 | 256 | for each character, its width, up to 17 |
| 0x200 | 289 × number of pictures | the pictures |

A picture always has 17 × 17 pixels with one byte each, a palette number. Only the columns on the left, up to the character's width, are used. Several characters can share a picture.

Character 255 isn't used. Its width seems to be meant for the space, but the game always makes the space 4 pixels wide.

## Open questions and notes

- The pictures of the game have the name `NOVA`, then the width and the height with 2 bytes each, then one byte for each pixel, all packed in the same way. Their palette is in a `.pal` file. They have no page here yet.

## Sources

- Date: [Wikipedia, Cover Girl Strip Poker](https://en.wikipedia.org/wiki/Cover_Girl_Strip_Poker): the game came out in 1991. The format is at least as old
- [Cover Girl Strip Poker Font](https://moddingwiki.shikadi.net/wiki/Cover_Girl_Strip_Poker_Font)
- [Nova Format](https://moddingwiki.shikadi.net/wiki/Nova_Format)
- [`FontFileEmo.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEmo.cs)
- [`PppCompression.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/Compression/PppCompression.cs)
