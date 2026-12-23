---
id: srf-garmin-vehicle
name: "SRF (Garmin vehicle)"
also_known_as: []
kinds: ["raster"]
extensions: ["srf"]
mime_types: []
platforms: []
developers: []
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "SRF (Garmin vehicle)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["garminVehicleImage"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# SRF (Garmin vehicle)

Garmin vehicle images file, or SRF, is a raster graphics format associated with Garmin GPS devices. An SRF file contains images that comprise an avatar of a vehicle. An SRF file will often be distributed inside a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file.

## How to recognise it

An SRF file begins with ASCII "`GARMIN BITMAP 01`".

Names other tools give it: `Garmin Bitmap file`, `Garmin vehicle image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm srftopam | decodes the picture |
| abydosconvert | decodes the picture |
| srftopam | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): srftopam, pamtosrf

## Documentation

- <http://www.techmods.net/nuvi/> → "SRF file format details"

### More links

- [Garmin: Custom Vehicles](https://web.archive.org/web/20070216201210/<http://www.garmin.com/vehicles/)> (from archive.org)

## Samples

- [Garminheaven → Vehicles](http://www.garminheaven.com/vehicles/)
- [Garmin Garage → Vehicles](https://www.garmin.com.my/vehicles/)
- <http://www.techmods.net/nuvi/vehicles/>
- [dexvert samples: garminVehicleImage](https://sembiance.com/fileFormatSamples/image/garminVehicleImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SRF_(Garmin_vehicle)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/garminVehicleImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/garminVehicleImage.js)
