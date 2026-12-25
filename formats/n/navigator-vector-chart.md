---
id: navigator-vector-chart
name: "Navigator and VRTool vector chart"
also_known_as: ["CHT"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["cht"]
mime_types: []
platforms: ["Windows"]
developers: ["Omar F. Reis (Tecepe)"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "second reader"]
---

# Navigator and VRTool vector chart

Sea charts with coast lines for Navigator, a program for finding a ship's position by the stars, and for VRTool, the charting program that goes with it. Both come from the website tecepe.com.br.

## How to recognise it

Only the ending `.cht` is known. No description of the first bytes was found.

## Versions and variants

Navigator also uses scanned charts. Those are ordinary GIF or JPEG pictures and not this format.

## What opens it

| Program | What it does |
|---|---|
| [Navigator](https://www.tecepe.com.br/nav/) | the original program. The Windows version includes the VRTool charts. VRTool also exists as a free app of its own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the file was found.

## Samples

- [Navigator chart library](https://www.tecepe.com.br/nav/chartlib.htm), with charts of the world, Denmark, the USA, the North Atlantic, New Zealand and many countries, each packed as ZIP

## Original software

Navigator for Windows and iOS, and VRTool for Windows, iOS and Android. That the versions for phones read `.cht` files is not stated.

## Related formats

None known.

## Technical specification

The layout is not known. The makers' page tells two things about the content:

- the charts hold polygons, and a polygon with more than about 32,000 points had to be split in two because of a limit of Windows 9x;
- many of the charts were converted from the Digital Chart of the World (see [Vector Product Format](../v/vector-product-format.md)), and others were made from the GSHHS coast lines of NOAA.

## Open questions and notes

- The makers call the charts vector charts. Whether the file is text or binary was not checked.

## Sources

- Date: no source
