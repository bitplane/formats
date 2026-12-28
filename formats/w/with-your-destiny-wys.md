---
id: with-your-destiny-wys
name: "WYS texture (With Your Destiny)"
also_known_as: []
kinds: ["texture"]
extensions: ["wys"]
mime_types: []
platforms: ["Windows"]
developers: ["JoyImpact"]
first_released: "<=2003"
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

# WYS texture (With Your Destiny)

A texture of the online game With Your Destiny. It is a DDS file in light disguise: one more byte at the front, and other letters for the kind of the blocks.

## How to recognise it

At offset 85 comes the text `2z73` or `7x0s`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_WithYourDestiny_wys.py) (Windows) | shows and converts the texture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_WithYourDestiny_wys.py): the only reader opened

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the full name and for "WYD". The web archive's index has no saved program from joyimpact.com.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the header this one follows

## Technical specification

The file begins with 5 bytes in place of the 4 of a DDS file. After them all fields are the same as in DDS and so one byte later: height at 13, width at 17, each 4 bytes with the low byte first. The text for the kind is at 85: `2z73` means DXT1 and `7x0s` means DXT3. The picture data begins at 129.

## Open questions and notes

- That it is a changed DDS header isn't said in the plugin. It follows from the places of all the fields.

## Sources

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_WithYourDestiny_wys.py)
- Date and maker: <https://en.wikipedia.org/wiki/With_Your_Destiny>
