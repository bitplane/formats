---
id: mercury-steam-mtxt
name: "MTXT texture (MercurySteam)"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Nintendo 3DS", "Nintendo Switch"]
developers: ["MercurySteam"]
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
needs: ["date", "samples"]
---

# MTXT texture (MercurySteam)

The textures of games by the Spanish studio MercurySteam on Nintendo consoles. The file is a small header round a texture file made by Nintendo's or NVIDIA's own tools.

## How to recognise it

Begins with the text `MTXT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MercurySteam/plugin_mercury_steam/Images/Mtxt.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture (3DS) |
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/MTXT.cs) (Windows) | shows, exports and replaces the picture (Switch) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Mtxt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MercurySteam/plugin_mercury_steam/Images/Mtxt.cs): the 3DS
- [Switch Toolbox, `MTXT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/MTXT.cs): the Switch

## Samples

None recorded yet.

## Original software

- [Metroid: Samus Returns](https://archive.org/details/metroid-samus-returns) (MercurySteam, Nintendo 3DS)
- [Castlevania: Lords of Shadow - Mirror of Fate](https://archive.org/details/castlevania-lords-of-shadow-mirror-of-fate-usa-en-fr-es) (MercurySteam, Nintendo 3DS)

None of them was opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the file inside on the 3DS

## Technical specification

Numbers have 4 bytes, low byte first.

On the 3DS:

| Offset | Meaning |
|---|---|
| 0x00 | `MTXT` |
| 0x04 | not known, 2 numbers |
| 0x0C | width |
| 0x10 | height |
| 0x14 | format |
| 0x18 | where the name is |
| 0x1C | where the texture is |
| 0x20 | size of the texture |

At the place of the texture is a complete CTPK file. The name follows it and ends with a zero.

On the Switch everything after the first 8 bytes is packed with gzip. After unpacking come 8 bytes that aren't known, width, height, number of mipmaps, a number that is −1, where the name is, 0, where the texture is, 0 and the size of the texture. The places count from the start of the file with its first 8 bytes, so 8 has to be taken off in the unpacked data. The texture inside is a complete XTX file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Kuriimu2, `Mtxt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/MercurySteam/plugin_mercury_steam/Images/Mtxt.cs)
- [Switch Toolbox, `MTXT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/MTXT.cs)
