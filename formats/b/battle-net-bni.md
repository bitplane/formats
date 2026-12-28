---
id: battle-net-bni
name: "Battle.net icons (BNI)"
also_known_as: ["icons.bni", "Battle.net icon file"]
kinds: ["icon or cursor"]
extensions: ["bni"]
mime_types: []
platforms: ["Windows"]
developers: ["Blizzard Entertainment"]
first_released: "<=2003"
date_basis: "sourced limit: description of 2 January 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date"]
---

# Battle.net icons (BNI)

The small pictures beside the names in the chat rooms of Battle.net, the online service of Blizzard. One file, such as `icons.bni` or `icons_STAR.bni`, has all icons.

## How to recognise it

The first number is 10 (hexadecimal), the length of the header, and the next one is the version, 1. So a file begins `10 00 00 00 01 00 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Nothing opened | the description below is enough to read the files |

## Documentation

- [Loading icons.bni](https://github.com/BNETDocs/bnetdocs-web/blob/812fbc8bed97a60b28e178453d647f11c4074b2f/src/Static/a/loading-icons-bni.txt): description by tA-Kane, January and February 2003, kept by BNETDocs

## Samples

From PvPGN, a free server that works like Battle.net:

- [`icons_STAR.bni`](https://github.com/pvpgn/pvpgn-server/raw/2d6ff18d61bf60f716255bd1d075f3be22dee7bf/files/icons_STAR.bni) (24,555 bytes)
- [`icons.bni`](https://github.com/pvpgn/pvpgn-server/raw/2d6ff18d61bf60f716255bd1d075f3be22dee7bf/files/icons.bni) (26,090 bytes)
- [`icons-WAR3.bni`](https://github.com/pvpgn/pvpgn-server/raw/2d6ff18d61bf60f716255bd1d075f3be22dee7bf/files/icons-WAR3.bni) (36,931 bytes)

The first two begin as described above.

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md): the picture inside

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the header, 16 |
| 4 | 2 | version, 1 |
| 6 | 2 | 0 |
| 8 | 4 | number of icons |
| 12 | 4 | where the picture begins |

For each icon there are flags, width and height, with 4 bytes each, and a list of software codes with 4 bytes each that ends with a zero. The list is there only if the flags are zero. The flags say for whom the icon is: 1 for Blizzard, 2 for an operator, 4 for a moderator and 8 for Battle.net.

The picture is a TGA file with run-length packing in 24-bit colour. The icons stand one above the other in it. The author says that the games also take 32-bit pictures. In old files the picture starts in the top right corner, in newer ones at the bottom left.

## Open questions and notes

None recorded yet.

## Sources

- [Loading icons.bni](https://github.com/BNETDocs/bnetdocs-web/blob/812fbc8bed97a60b28e178453d647f11c4074b2f/src/Static/a/loading-icons-bni.txt)
- [Wikipedia: Battle.net](https://en.wikipedia.org/wiki/Battle.net): the platform
