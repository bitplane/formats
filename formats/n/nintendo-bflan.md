---
id: nintendo-bflan
name: "Nintendo layout animation (BRLAN, BCLAN, BFLAN)"
also_known_as: ["RLAN", "CLAN", "FLAN"]
kinds: ["animation"]
extensions: ["bflan", "bclan", "brlan"]
mime_types: []
platforms: ["Wii", "Nintendo 3DS", "Wii U", "Nintendo Switch"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "original software"]
---

# Nintendo layout animation (BRLAN, BCLAN, BFLAN)

The movement for a screen layout. It holds curves for position, colour, picture and other values, and names the pane or the material that each curve moves. It has no pictures of its own.

## How to recognise it

Begins with `RLAN` (Wii), `CLAN` (3DS) or `FLAN` (later ones), with the sections `pat1` and `pai1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | plays and edits the animation together with its layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`BFLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/BFLAN.cs), [`BCLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CTR/BCLAN.cs), [`BRLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Rev/BRLAN.cs), [`Common.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Common.cs) and [`LytAnimGroup.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Animation/LytAnimGroup.cs)
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/bflan.ksy)

## Samples

None recorded yet.

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [Splatoon](https://archive.org/details/splatoon_202511) (Nintendo, Wii U). Changed copy: unpacked; an unchanged full game was not found
- [Mario Kart 8 Deluxe, demo for shops](https://archive.org/details/mk8d-kiosk-demo) (Nintendo, Nintendo Switch)

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [Nintendo screen layout (BRLYT, BCLYT, BFLYT)](../n/nintendo-bflyt.md): the layout it moves

## Technical specification

The header and the frame of the sections are the same as in the layout file. Places count from the start of the thing that holds them: a section, an entry, a tag, a curve.

**`pat1`**: order (2 bytes), number of groups (2), place of the name (4), place of the names of the groups (4), first frame (2), last frame (2), and whether children are bound (1). From version 8 on 4 bytes stand before the first frame.

**`pai1`**: number of frames (2), loop (1), a filler byte, number of textures (2), number of entries (2), place of the list of entries (4), then the places of the texture names (4 each), counted from the start of this list. In `RLAN` they count from the start of the section.

**Entry**: the name of a pane or material (28 bytes in `FLAN`, 20 in the other two), number of tags (1), target (1: 0 is a pane, 1 a material), 2 unused bytes, and the places of the tags (4 each).

**Tag**: name of 4 letters, number of curves (1), 3 unused bytes, and the places of the curves (4 each).

| Tag | Moves |
|---|---|
| `FLPA` | 0 to 2 position, 3 to 5 rotation, 6 and 7 scale, 8 and 9 size |
| `FLTS` | texture: 0 and 1 position, 2 rotation, 3 and 4 scale |
| `FLVI` | visible or not |
| `FLVC` | 0 to 15 the colours of the four corners, 16 alpha of the pane |
| `FLMC` | colours of the material: 0 to 3 black, 4 to 7 white |
| `FLTP` | which texture is shown |

The older kinds have the same names with `R` or `C` in front. In `RLAN` the colours of the material have more numbers.

**Curve**: index (1), what it moves (1), kind (1), a filler byte, number of keys (2), 2 unused bytes, place of the keys (4). In kind 2 a key has the frame, the value and the slope, each 4 bytes in floating point, and the curve between two keys is a Hermite curve. In kind 1 it has the frame (4 bytes, floating point), a whole number (2) and 2 unused bytes, and the value stays until the next key.

## Open questions and notes

- If the target is 2, Switch Toolbox finds 4 more bytes in front of the tag, which the places don't count.
- The length of the group names in `pat1` isn't clear. Switch Toolbox reads 28 bytes for `FLAN` and 20 for the others, the Kaitai description 36.

## Sources

- Date: no source
- [`BFLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CAFE/BFLAN.cs)
- [`BCLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/CTR/BCLAN.cs)
- [`BRLAN.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Rev/BRLAN.cs)
- [`Common.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Common.cs)
- [`LytAnimGroup.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Layout/Animation/LytAnimGroup.cs)
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/bflan.ksy)
