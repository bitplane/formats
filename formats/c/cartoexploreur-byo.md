---
id: cartoexploreur-byo
name: "CartoExploreur map"
also_known_as: ["BYO map", "Bayo map"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["byo"]
mime_types: []
platforms: ["Windows", "Windows Mobile"]
developers: ["Bayo"]
first_released: "2000"
date_basis: "sourced: a manual says that the discs were published from 2000 on"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# CartoExploreur map

Scanned maps of France on the discs of CartoExploreur, a map program by the French company Bayo. The maps are the paper maps of the IGN, the French mapping institute, at 1:25,000 and 1:100,000. The program shows the maps, prints parts of them, and marks the place that a GPS receiver reports.

## How to recognise it

Extension `.byo`. No first bytes are known.

## Versions and variants

The discs of versions 1 and 2 came out from 2000 to 2003, and version 3 at the end of 2003. Whether the map files differ isn't known.

## What opens it

| Program | What it does |
|---|---|
| CartoExploreur (Windows and Pocket PC, closed) | the program itself, which came with each disc |

## Documentation

No description of the layout was found.

- [Guide to CartoExploreur 3](https://archive.org/details/manualzilla-id-6444640) by the riders' committee of the Ain (French), with the history of the discs
- [CartoExploreur 3](http://plansetguides.free.fr/guides/cdrom_ign.htm) at Plans & Guides (French): names the format BYO and lists the 179 discs at 1:25,000 and the 24 at 1:100,000

## Samples

- The disc of the eastern Morbihan below has 58 `.byo` files in its folder `Cartes`, from 2.8 to 16.8 MB each
From the disc of the eastern Morbihan:

- [`Cartes/959_879F.byo`](https://archive.org/download/56-est/56%20EST.ISO/Cartes%2F959_879F.byo) (2,791,566 bytes)
- [`Cartes/069_879F.byo`](https://archive.org/download/56-est/56%20EST.ISO/Cartes%2F069_879F.byo) (6,321,620 bytes)

From the disc of Brittany:

- [`Cartes/3800CS.byo`](https://archive.org/download/bretagne_202402/BRETAGNE.ISO/Cartes%2F3800CS.byo) (3,812,459 bytes)
- [`Cartes/2889CS.byo`](https://archive.org/download/bretagne_202402/BRETAGNE.ISO/Cartes%2F2889CS.byo) (4,218,478 bytes)

## Original software

- [CartoExploreur 3, eastern Morbihan](https://archive.org/details/56-est) (2003): the program and a map disc
- [CartoExploreur 3, all of Brittany](https://archive.org/details/bretagne_202402) (2003): the program and a map disc

## Related formats

- [OziExplorer map / OZF](../o/oziexplorer-map-ozf.md): scanned maps of another map program

## Technical specification

The layout isn't known.

## Open questions and notes

- Beside the maps the disc has the files `Nyme.vtb`, `histobyo.his` and `info.cd`.

## Sources

- Date: [guide to CartoExploreur 3](https://archive.org/details/manualzilla-id-6444640)
- [CartoExploreur 3](http://plansetguides.free.fr/guides/cdrom_ign.htm)
