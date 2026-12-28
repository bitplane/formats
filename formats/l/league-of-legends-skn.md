---
id: league-of-legends-skn
name: "SKN and SKL model (League of Legends)"
also_known_as: ["SimpleSkin"]
kinds: ["3D model or scene"]
extensions: ["skn", "skl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Riot Games"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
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

# SKN and SKL model (League of Legends)

The figures of the game League of Legends (2009). The `.skn` has the mesh with the weights of the bones, the `.skl` with the same name the bones. Both have changed over the years.

## How to recognise it

A `.skn` starts with the bytes 33 22 11 00. An old `.skl` starts with the letters `r3d2sklt`, a new one has the bytes C3 4F FD 22 at offset 4.

## Versions and variants

The `.skn` has the versions 0, 1, 2 and 4, the `.skl` an old and a new form. They are described below.

## What opens it

| Program | What it does |
|---|---|
| [MapgeoAddon](https://github.com/TheKillerey/MapgeoAddon) for Blender | reads the mesh with its materials and bones, versions 0, 2 and 4, and both forms of the `.skl` |
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py) | reads the mesh of the first years. The part for the bones is there but switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MapgeoAddon: skn_skl_import.py](https://github.com/TheKillerey/MapgeoAddon/blob/8d2f8bd9f57d064c47a5b9c5c7e6e55597412d76/skn_skl_import.py)
- [Noesis plugin `fmt_LeagueOfLegends_skn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py)

## Samples

None recorded yet.

## Original software

- [League of Legends 0.9.22.14](https://archive.org/details/league-of-legends-0.9.22.14-beta) (Riot Games, August 2009, Windows): closed beta
- [League of Legends, DVD](https://archive.org/details/league-of-legends-2009-riot-games-thq-dvd) (THQ, 2009)
- [League of Legends 1.0.0.106](https://archive.org/details/LOL-1.0.0.106) (2010)
- [League of Legends 1.0.0.126](https://archive.org/details/LOL-1.0.0.126) (2011)
- [League of Legends 1.0.0.132](https://archive.org/details/lol-1.0.0.132-client-bundle) (2012)
- [League of Legends 3.9](https://archive.org/details/league-of-legends-na) (2013, macOS)
- [League of Legends](https://www.leagueoflegends.com/en-us/download/): the present game, from the maker

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Coordinates are floating point numbers of 4 bytes.

**`.skn`:**

| Part | Size | Versions |
|---|---|---|
| 0x00112233 | 4 | all |
| version | 2 | all |
| second part of the version | 2 | all |
| number of parts of the mesh | 4 | all but 0 |
| the parts, 80 bytes each | | all but 0 |
| flags | 4 | 4 |
| number of indexes | 4 | all |
| number of points | 4 | all |
| size of a point | 4 | 4 |
| kind of the points: 0, 1 or 2 | 4 | 4 |
| smallest and largest corner of a box around the mesh | 24 | 4 |
| centre and radius of a ball around the mesh | 16 | 4 |
| indexes, 2 bytes each, three for a triangle | | all |
| points | | all |

**Part of the mesh:** name of the material (64 bytes, filled up with zeros), then four numbers of 4 bytes: first point, number of points, first index, number of indexes.

**Point:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | place |
| 12 | 4 | numbers of four bones, one byte each. They count in the list of used bones in the `.skl` |
| 16 | 16 | weights of the four bones |
| 32 | 12 | normal |
| 44 | 8 | place on the texture |
| 52 | 4 | colour: blue, green, red, opacity. Only kinds 1 and 2 |
| 56 | 16 | tangent, four numbers. Only kind 2 |

The y axis points up.

**Old `.skl`:** `r3d2sklt` (8), version 1 or 2 (4), a number (4), number of bones (4), then 88 bytes for each bone: name (32), number of the parent or −1 (4), radius (4), and 12 floating point numbers: three rows of four, each with three numbers for turning and scaling and one for the place. This is the place in the whole figure, not relative to the parent. In version 2 the list of used bones follows: their number, then 4 bytes for each. In version 1 all bones are used in their order.

**New `.skl`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | 4 | 0x22FD4FC3 |
| 8 | 4 | version, 0 |
| 12 | 2 | flags |
| 14 | 2 | number of bones |
| 16 | 4 | number of used bones |
| 20 | 4 | offset of the bones |
| 24 | 4 | offset of a list of bone numbers |
| 28 | 4 | offset of the list of used bones, 2 bytes each |
| 32 | 4 | offset of the name |
| 36 | 4 | offset of the name of the source |
| 40 | 4 | offset of the bone names |

A bone has 100 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 2 | number |
| 4 | 2 | parent or −1 |
| 6 | 2 | filling |
| 8 | 4 | check sum of the name |
| 12 | 4 | radius |
| 16 | 12 | place, relative to the parent |
| 28 | 12 | scaling |
| 40 | 16 | rotation as a quaternion: x, y, z, w |
| 56 | 40 | the same three values for the way back from the whole figure to the bone |
| 96 | 4 | offset of the name, counted from this field |

The files don't name a texture. Both readers look for a picture file whose name fits: `.dds`, and in later years also `.tex`.

## Open questions and notes

- For version 1 the only source is the Noesis plugin, which doesn't look at the version. The Blender add-on refuses it.
- The Noesis plugin takes the version as a yes or no for a list of materials, and the second part as a number of meshes. The add-on's reading fits better, and it is used here.
- The add-on leaves the list at offset 24 unread.

## Sources

- Date: <https://en.wikipedia.org/wiki/League_of_Legends>
- [MapgeoAddon: skn_skl_import.py](https://github.com/TheKillerey/MapgeoAddon/blob/8d2f8bd9f57d064c47a5b9c5c7e6e55597412d76/skn_skl_import.py)
- [Noesis plugin `fmt_LeagueOfLegends_skn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py)
