---
id: navico-at5-map
name: "Navico AT5 map (Lowrance)"
also_known_as: ["Atlas Type 5", "Lowrance AT5"]
kinds: ["scientific or geospatial", "vector", "raster"]
extensions: ["at5"]
mime_types: []
platforms: ["GPS devices"]
developers: ["Navico"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# Navico AT5 map (Lowrance)

Maps for the chart plotters and fish finders of Lowrance, Simrad and B&G. One file can hold both lines and pictures, for example depth lines over a coloured sea floor.

## How to recognise it

By the ending `.at5`. No first bytes are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Insight Map Creator (Windows, closed) | the maker's own free program for making these maps |
| [ReefMaster](https://reefmaster.com.au/reference/topics/idh-topic460.htm) (closed) | makes maps by running Insight Map Creator |
| [AT5 Map Builder](https://github.com/tocoma0201/at5-map-builder/blob/d7b56f6c423a07e215477b5f7ec10bfe92634507/README.md) | makes picture maps by running Insight Map Creator |

## Documentation

- [Exporting Navico AT5 maps](https://reefmaster.com.au/reference/topics/idh-topic460.htm): what the format can do
- [Tutorials: AT5 satellite charts](https://twoatsea.com/tutorials-at5-satellite-chart-creation-for-navico-chartplotters-simrad-lowarnce-bg/)
- [AT5 Map Builder](https://github.com/tocoma0201/at5-map-builder/blob/d7b56f6c423a07e215477b5f7ec10bfe92634507/README.md): in Japanese, with an English version beside it
- [Navico AT5 Format](https://www.memotech.franken.de/FileFormats/Navico_AT5_Format.pdf) by Herbert Oppmann (not checked: the site refuses automated readers)

## Samples

- [Waterways](http://waterways.cz/lowrance.php): a map of waterways, `waterways_at5.zip`

## Original software

None recorded yet.

## Related formats

- [Garmin map (IMG)](../g/garmin-img.md): the maps of another maker's devices

## Technical specification

Herbert Oppmann's description, linked above, could not be checked. Only the devices and the maker's own program are known to read the file.

## Open questions and notes

- The author of the tutorials says that Insight Map Creator is no longer supported and hard to find.

## Sources

- Date: no source
- [Exporting Navico AT5 maps](https://reefmaster.com.au/reference/topics/idh-topic460.htm)
- [Tutorials: AT5 satellite charts](https://twoatsea.com/tutorials-at5-satellite-chart-creation-for-navico-chartplotters-simrad-lowarnce-bg/)
- [AT5 Map Builder](https://github.com/tocoma0201/at5-map-builder/blob/d7b56f6c423a07e215477b5f7ec10bfe92634507/README.md)
