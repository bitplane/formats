---
id: navitel-map
name: "Navitel map (NM2, NM3, NM7)"
also_known_as: ["Navitel Navigator map"]
kinds: ["scientific or geospatial"]
extensions: ["nm2", "nm3", "nm7"]
mime_types: []
platforms: ["Android", "iOS"]
developers: ["Navitel"]
first_released: "<=2011"
date_basis: "sourced limit: [a thread in the OpenStreetMap forum](https://forum.openstreetmap.org/viewtopic.php?id=13096), which discusses both `.nm2` and `.nm3`, July 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Navitel map (NM2, NM3, NM7)

Road maps for Navitel Navigator, a navigation program. People also made their own from OpenStreetMap.

## How to recognise it

- `.nm7`: the letters `GNM3` at the start and `NID` within the next 30 bytes, by a [signature in the collection of G. Lepore](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/n/nm7/PRONOM_DETAILS.txt)
- `.nm2` and `.nm3`: no mark was found. Go by the ending

## Versions and variants

| Ending | What it is |
|---|---|
| `.nm2` | one map |
| `.nm3` | several `.nm2` maps and an index in one file, for Navigator 5.0.0.693 and later |
| `.nm7` | listed for Navitel 7 |

## What opens it

| Program | What it does |
|---|---|
| Navitel Navigator (closed) | the original program |
| GPSMapEdit (closed) | writes `.nm2` from other map files |
| packNM3 and upackNM3 | tools named in the forum, to make `.nm3` files and take them apart |

## Documentation

- [NM3 in the OpenStreetMap forum](https://forum.openstreetmap.org/viewtopic.php?id=13096) (in Russian)
- [Navitel in the OpenStreetMap wiki](https://wiki.openstreetmap.org/wiki/Navitel): how to make a map

## Samples

- `.nm3`: [`earth20121215.nm3`](https://archive.org/download/Navetel2017/Navetel.rar/Maps/earth20121215.nm3) (1,689,573 bytes), [`DesertMaps2015.nm3`](https://archive.org/download/Navetel2017/Navetel.rar/Maps/DesertMaps2015.nm3) (35,945,868 bytes)
- `.nm7`: [six files in the research collection of G. Lepore](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/n/nm7), named by their checksums. Each is exactly 1,048,576 bytes long, so they are probably only the beginnings of maps

## Original software

- [Download page of the maker](https://navitel.su/en/downloads/distributions), Navitel Navigator 12.6.1552, for Android
- [Navitel (World) 5.0.3.222](https://archive.org/details/Navitel__World__5.0.3.222_ios_3.1.3), for iOS

## Related formats

- [OpenStreetMap PBF](../o/openstreetmap-pbf.md): a source of the data
- [OsmAnd map (OBF)](../o/osmand-obf.md) and [Maps.me and Organic Maps map (MWM)](../m/maps-me-mwm.md): maps of other navigation programs

## Technical specification

- `.nm2` has a code for its version. GPSMapEdit writes `10`, and the makers' own maps for Navigator 5.0.0 had `12` (hexadecimal).
- `.nm3` holds an index file called `index.058.nti`.

## Open questions and notes

None recorded yet.

## Sources

- [NM3 in the OpenStreetMap forum](https://forum.openstreetmap.org/viewtopic.php?id=13096)
- [Navitel in the OpenStreetMap wiki](https://wiki.openstreetmap.org/wiki/Navitel)
