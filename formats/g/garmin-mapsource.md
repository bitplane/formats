---
id: garmin-mapsource
name: "Garmin MapSource GDB and MPS"
also_known_as: ["Garmin GPS Database", "Garmin MapSource"]
kinds: ["scientific or geospatial"]
extensions: ["gdb", "mps"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Garmin"]
first_released: "<=1999"
date_basis: "sourced limit: build date of version 3.02 in GPSBabel's writer for MPS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Garmin MapSource GDB and MPS

Files of MapSource, the program with which owners of Garmin satellite navigation devices planned routes and kept their tracks. They hold waypoints with a symbol, routes and recorded tracks. Up to version 5 the program wrote MPS, from version 6 on GDB; Garmin's later program BaseCamp uses GDB too.

## How to recognise it

- Both start with `MsRc`; next comes `d` in MPS and `f` in GDB, then a zero byte
- The first record holds `D` and a letter for the version (see below)

## Versions and variants

| Letter after `D` | Version |
|---|---|
| `d` | MPS 3 |
| `e` to `h` | MPS 4 (`g`: program 4.06) |
| `i` | MPS 5 |
| `k` | GDB 1 |
| `l` | GDB 2, used by MapSource 6.3 and 6.5 |
| `m` | GDB 3, strings in UTF-8 |

## What opens it

| Program | What it does |
|---|---|
| [GPSBabel](https://www.gpsbabel.org/) | converts GDB to and from many formats. It also had MPS until June 2020 |
| [FME](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/garmin_mps/garmin_mps.htm) | MPS, with the help of GPSBabel |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdb.cc](https://github.com/gpsbabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/gdb.cc) and [gdb.xml](https://github.com/gpsbabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/xmldoc/formats/gdb.xml), GPSBabel's reader and writer for GDB, with its help text
- [mapsource.cc](https://github.com/gpsbabel/gpsbabel/blob/ab8cc82d0195dd6e5f7e2b44be0d126558150beb/mapsource.cc) and [mapsource.xml](https://github.com/gpsbabel/gpsbabel/blob/ab8cc82d0195dd6e5f7e2b44be0d126558150beb/xmldoc/formats/mapsource.xml), the same for MPS, from the last version that had them
- Garmin published no description. Both readers rest on reverse engineering

## Samples

None recorded yet.

## Original software

- [MapSource 6.16.3](https://archive.org/details/map-source-6163), Garmin, October 2010, for Windows

It was not opened for this page.

## Related formats

- [GPS Exchange Format](../g/gpx.md): open format for the same things
- [Garmin JNX tile map](../g/garmin-jnx-tile-map.md) and [Garmin Quickdraw Contours](../g/garmin-quickdraw-contours.md): other Garmin files
- [GPS TrackMaker file](../g/gps-trackmaker-gtm.md)

## Technical specification

Little-endian. Strings end with a zero byte. The names of the fields are GPSBabel's; it marks many bytes as unknown.

### File

| Bytes | Content |
|---|---|
| 6 | `MsRc`, `d` or `f`, 0 |
| 4 | length, 2 |
| 3 | `D`, letter of the version, 0 |
| 4 | length |
| length + 1 | `A` and what program wrote the file: number of the version times 100 (16 bits), texts, date and time |
| string | only in GDB: `MapSource` or `BaseCamp` |

Then follow records: a 32-bit length, one byte for the type, and as many bytes as the length says (the type is not counted).

| Type | Record |
|---|---|
| `W` | waypoint |
| `R` | route |
| `T` | track |
| `L` | piece of a map to be loaded into the device: number of the map and of the piece (32 bits each), names of the map, the piece and the area, 32 bits |
| `V` | name of the set of maps and a byte that says whether the program chose it; last record |

### Common parts

- **Position:** latitude and longitude, signed 32-bit numbers. 2<sup>31</sup> stands for 180 degrees
- **Optional number:** a flag byte, then a 64-bit float. In MPS the 8 bytes are always there; in GDB only if the flag is 1. Altitude, proximity, depth and temperature are kept so
- **Time:** a flag byte, then seconds in 32 bits. In MPS the 4 bytes are always there
- **Box:** a zero byte (with any other value nothing follows), then the largest position with altitude and the smallest position with altitude

### Waypoint

1. Name; class (32 bits, 0 for a user's own point); country code (string)
2. 17 bytes in MPS 3, otherwise 22 bytes
3. Position, altitude
4. Remark (string), proximity
5. Way of display, colour, symbol (32 bits each)
6. City, state, facility (strings), one byte, depth

In MPS 3 two more bytes end the record; in MPS 4 and 5 six bytes and a string of notes.

GDB goes on differently. Versions 1 and 2 have 2 bytes, a flag byte, 3 bytes more if the flag is 0 and 2 otherwise, a string and a web address. Version 3 has the address, one byte, a 32-bit time, a string with instructions, and a counted list of web addresses. Then come the category (16 bits), the temperature, in versions 1 and 2 one more byte if the flag byte above was not 0, and the time of creation (flag, 32 bits). Version 3 ends with a 32-bit number (if it is 1, two phone numbers follow), the country and the postcode.

### Track

Name, a byte for display, colour (32 bits), number of points (32 bits). Each point has a position, altitude, time (flag, 32 bits) and depth, in GDB also the temperature. GDB puts a web address, or in version 3 a list of them, at the end.

### Route

Name, a byte that says whether the program chose the name, a box, the number of points. Each point repeats the name, class, country code and the 17 or 22 bytes of a waypoint, then bytes of unknown use (18 in MPS 3; in the others a part of variable length and 18), then the number of steps to the next point and the steps, each a position with altitude, and a box. The first step is the point itself.

In MPS the last point has no steps, only 5 bytes. GDB 2 adds 8 bytes to every point and GDB 3 two more. After the points GDB 1 and 2 have a web address. GDB 3 has a list of them, the colour of the line (32 bits), a flag byte, only if it is 1 the settings for planning the way with five speeds, and a description.

## Open questions and notes

- GPSBabel's authors call parts of the layout guesswork. The GDB reader itself is built on the one for MPS. A second reader that doesn't rest on their work was not found
- GPSBabel names a further description of MPS and GDB, a PDF of www.memotech.franken.de; it was not opened for this page
- The symbol of a waypoint is only a number

## Sources

- Program versions and BaseCamp: [gdb.xml](https://github.com/gpsbabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/xmldoc/formats/gdb.xml)
- Removal of MPS: [mapsource.cc](https://github.com/gpsbabel/gpsbabel/blob/ab8cc82d0195dd6e5f7e2b44be0d126558150beb/mapsource.cc) is from the commit before it
- [gdb.cc](https://github.com/gpsbabel/gpsbabel/blob/6b0822b81ac054c1b7792e8adbcb955d93baa662/gdb.cc)
- [mapsource.xml](https://github.com/gpsbabel/gpsbabel/blob/ab8cc82d0195dd6e5f7e2b44be0d126558150beb/xmldoc/formats/mapsource.xml)
