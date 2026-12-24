---
id: sparkmaker-wow
name: "SparkMaker print file"
also_known_as: ["WOW"]
kinds: ["3D model or scene"]
extensions: ["wow"]
mime_types: []
platforms: []
developers: []
first_released: "<=2018"
date_basis: "sourced limit: the description is of January 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["developer", "samples", "original software"]
---

# SparkMaker print file

The print file of the SparkMaker, a small 3D printer that hardens liquid resin with light, layer by layer, behind a screen of 480 by 854 pixels. It is a list of G-code commands as text with one black-and-white picture for each layer between them.

## How to recognise it

There is no signature. The text begins with G-code lines such as `G21;` and `G91;`, followed by the comments `;W:480;` and `;H:854;`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found besides the maker's own.

## Documentation

- [Sparkmaker file format, Basti Richter](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/file_format.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md): print file of an earlier kind of printer

## Technical specification

The file has a head, one block for each layer, and a tail. Text lines end with `;`.

| Size | Meaning |
|---|---|
| head | `G21` (millimetres), `G91` (relative moves), `M17` (motor on), `M106 S0` (light off), `G28 Z0` (home), `;W:480;` and `;H:854;` |
| layer | `;L:n;` with n from 1, `M106 S0`, two `G1` moves up and down again, the picture, `M106 S255` (light on), `G4 S25` (time of the light in seconds) |
| tail | light off, a last move up, a wait, `M18` (motor off) |

The picture stands between two opening and two closing braces, as bytes. Each pixel is one bit and each row has 480 pixels, so 60 bytes; the 854 rows follow one another without a gap, 51,240 bytes in all. The first byte holds the pixels 0 to 7 of the first row.

## Open questions and notes

The author wrote the description from files, before he had the printer. He does not say which bit of a byte is the first pixel, nor whether a set bit lets the light through. As the picture is binary, a reader must count its bytes and not look for the closing braces. No second description was found; the search was a single one.

## Sources

- [Sparkmaker, repository](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/README.md)
- [Sparkmaker file format, Basti Richter](https://github.com/bastirichter/Sparkmaker/blob/4b48d8c0d1e60168c8a03bbf55fdb42663c0df90/file_format.md)
