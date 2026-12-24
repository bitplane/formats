---
id: srf-garmin-vehicle
name: "SRF (Garmin vehicle)"
also_known_as: []
kinds: ["raster"]
extensions: ["srf"]
mime_types: []
platforms: []
developers: ["Garmin"]
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "SRF (Garmin vehicle)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["garminVehicleImage"]
opened_by: "library"
status: researched
needs: ["date"]
---

# SRF (Garmin vehicle)

Garmin vehicle images file, or SRF, is a raster graphics format associated with Garmin GPS devices. An SRF file contains images that comprise an avatar of a vehicle. An SRF file will often be distributed inside a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file.

## How to recognise it

An SRF file begins with ASCII "`GARMIN BITMAP 01`".

Names other tools give it: `Garmin Bitmap file`, `Garmin vehicle image`.

## Versions and variants

The version number is in the header: 1.00, 2.00, 2.10 or 2.20. The flat view is 2881x80 pixels in version 2.00 and 2520x70 in 2.10 and 2.20.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm srftopam | reads all pictures; `pamtosrf` writes |
| abydosconvert | decodes the picture |
| srftopam | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://www.techmods.net/nuvi/> → "SRF file format details"

### More links

- [Garmin: Custom Vehicles](https://web.archive.org/web/20070216201210/http://www.garmin.com/vehicles/) (from archive.org)

## Samples

- [Garminheaven → Vehicles](http://www.garminheaven.com/vehicles/)
- [Garmin Garage → Vehicles](https://www.garmin.com.my/vehicles/)
- <http://www.techmods.net/nuvi/vehicles/>
- [dexvert samples: garminVehicleImage](https://sembiance.com/fileFormatSamples/image/garminVehicleImage/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header has the signature, some unknown numbers, the version and a product code. Two pictures follow, each with its own header: the vehicle seen at an angle, and from above. Each shows the vehicle from many directions, side by side. The transparency comes first, one byte for each pixel, where 0 is solid and 128 is clear. The colours follow, 16 bits for each pixel.

In Netpbm the header is: the signature (16), two numbers, the number of pictures, another number, a text, a number, the version as a text, a number, and the product code as a text. Numbers have 4 bytes, and a text has its length in front as such a number. The header of a picture has 12 unknown bytes, the height (2), the width (2), 2 unknown bytes, the bytes per row (2) and 4 zero bytes. The transparency and the colours each begin with a kind and a length, 4 bytes each. In a colour, bits 11 to 15 are red, 6 to 10 green and 0 to 4 blue; bit 5 is not used. A last byte makes the sum of all bytes a multiple of 256.

## Open questions and notes

- Garmin's vehicle page was online by February 2007. No date for the format was found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SRF_(Garmin_vehicle)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/garminVehicleImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/garminVehicleImage.js)
- <http://www.techmods.net/nuvi/>
- <https://netpbm.sourceforge.net/doc/srftopam.html>
