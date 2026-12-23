---
id: nintendo-3ds-ctpk
name: "Nintendo 3DS CTPK"
also_known_as: []
kinds: ["texture"]
extensions: ["ctpk"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of >=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples"]
---

# Nintendo 3DS CTPK

A container for one or more textures of a game on the Nintendo 3DS.

## How to recognise it

Begins with the text `CTPK`.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

## Documentation

- [CTPK](https://www.3dbrew.org/wiki/CTPK), 3dbrew

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): single pictures for menus
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md), [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): textures on other Nintendo consoles

## Technical specification

From 3dbrew: the text `CTPK`, a number that may be the version, the number of textures, then where the picture data, the name table and the other parts begin. For each texture there are 32 bytes with its name, size, format, width, height and kind (flat or cube).

## Open questions and notes

- The date is a guess from the year of the console, 2011.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- <https://www.3dbrew.org/wiki/CTPK>
