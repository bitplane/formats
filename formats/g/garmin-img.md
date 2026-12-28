---
id: garmin-img
name: "Garmin map (IMG)"
also_known_as: ["Garmin IMG"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["img"]
mime_types: []
platforms: ["GPS devices"]
developers: ["Garmin"]
first_released: "<=1999"
date_basis: "sourced limit: [osm2cdr on the IMG format](https://osm2cdr.com/en/blog/format-garmin-img-deep-dive/), which has the ending in use by late 1999"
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

# Garmin map (IMG)

The map files of Garmin's satellite navigation devices. Garmin never published the format, but volunteers worked out most of it, and free maps from OpenStreetMap are made in it.

## How to recognise it

At byte 16 stands `DSKIMG` and a zero byte. Demo maps have `DSDIMG` there. If the first byte of the file is not zero, every byte must first be combined with it by XOR.

## Versions and variants

The file holds smaller files, each with a job of its own:

- TRE, RGN, LBL: the index of map levels, the shapes and the names.
- NET, NOD: roads and the data for finding a route.
- DEM: heights.
- TYP: how things are drawn.
- MDR, SRT, GMP and TRK also occur.

A device looks for a file called `gmapsupp.img`. Beside the maps on a computer lies a `.tdb` file.

## What opens it

| Program | What it does |
|---|---|
| [mkgmap](https://www.mkgmap.org.uk/) (Java, open) | makes maps from OpenStreetMap data, and joins maps |
| [imgdecode](https://github.com/burto/imgdecode-mb/tree/57caa2322cb868bec8f168d44dea787be6eef9bc) (open) | prints what is in a file, for study |
| Garmin MapSource (Windows, closed) | the maker's own program |

## Documentation

- [IMG file format](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Garmin/IMG_File_Format) on the OpenStreetMap wiki
- [Exploring Garmin's IMG format](https://www.pinns.co.uk/osm/docs/expl_img2015.pdf) by N. Willink, 2015
- [RGN header](https://www.pinns.co.uk/osm/RGN.html)
- [Garmin IMG in depth](https://osm2cdr.com/en/blog/format-garmin-img-deep-dive/): history and tools
- [Garmin IMG Subfiles Format](https://www.memotech.franken.de/FileFormats/Garmin_IMG_Subfiles_Format.pdf) by Herbert Oppmann (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

- [MapSource United States TOPO 3.00](https://archive.org/details/garminmapsourceunitedstatestopoversion3.00) (2000) at the Internet Archive
- [MapSource City Select North America 4.01](https://archive.org/details/Garmin_MapSource_City_Select_North_America_v4.01) (2002) at the Internet Archive

## Related formats

- [Garmin MapSource GDB and MPS](../g/garmin-mapsource.md): waypoints and routes of the same program
- [Garmin JNX tile map](../g/garmin-jnx-tile-map.md): Garmin's format for map pictures
- [Garmin Quickdraw Contours](../g/garmin-quickdraw-contours.md): depth lines recorded by the user

## Technical specification

The header gives the version at bytes 8 and 9, a checksum at byte 15 and the place of the file table at byte 64. The table lists the smaller files and the blocks they use, much like an old DOS disk. The wiki has a page for each kind of smaller file.

## Open questions and notes

- A list of endings has `.rgn` as a Garmin "regional map". Here RGN is a part inside the `.img` file. No map file with the ending `.rgn` was found.

## Sources

- [IMG file format](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Garmin/IMG_File_Format)
- [Exploring Garmin's IMG format](https://www.pinns.co.uk/osm/docs/expl_img2015.pdf)
- [RGN header](https://www.pinns.co.uk/osm/RGN.html)
- [Garmin IMG in depth](https://osm2cdr.com/en/blog/format-garmin-img-deep-dive/)
