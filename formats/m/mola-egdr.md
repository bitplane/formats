---
id: mola-egdr
name: "MOLA gridded topography table (EGDR)"
also_known_as: ["IEGDR", "Experiment Gridded Data Record"]
kinds: ["scientific or geospatial"]
extensions: ["tab"]
mime_types: []
platforms: []
developers: ["Mars Orbiter Laser Altimeter (MOLA) team"]
first_released: "unknown"
date_basis: "the description only shows that the data includes July 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# MOLA gridded topography table (EGDR)

Height maps of Mars as text tables, made from the laser altimeter of the Mars Global Surveyor probe. Each line is one cell of a grid of latitude and longitude.

## How to recognise it

- File names such as `IEG050_A.TAB`: `IEG`, the cell size in hundredths of a degree, and a letter for the version.
- Six columns of numbers.

## Versions and variants

Cells of 1, 0.5 and 0.25 degrees are named as examples.

## What opens it

No program made for these files was found. The files are plain tables of text.

## Documentation

- [MOLA Experiment Gridded Data Record](https://paulbourke.net/dataformats/egdr/), Paul Bourke's page with a sample and a long quote from the description that came with the data

## Samples

- The page shows the first lines of a file with cells of 1 degree.

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md): the archive standard of NASA's planetary missions

## Technical specification

Plain text, one line for each cell:

| Column | Content |
| --- | --- |
| 1 | Longitude of the cell's centre, degrees east, 0 to 360 |
| 2 | Latitude of the cell's centre |
| 3 | Average distance of the ground from the centre of Mars |
| 4 | The same for the areoid, the "sea level" of Mars |
| 5 | Median height of the ground |
| 6 | Number of measurements |

The first line of the sample is the cell at 0.5 degrees east and 89.5 degrees north. Longitude changes fastest; latitude falls from 90 to -90.

## Open questions and notes

- The description doesn't name the unit of columns 3 to 5; the sizes of the numbers fit metres only.

## Sources

- [MOLA Experiment Gridded Data Record](https://paulbourke.net/dataformats/egdr/)
