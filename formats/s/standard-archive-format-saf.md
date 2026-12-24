---
id: standard-archive-format-saf
name: "Standard Archive Format (SAF)"
also_known_as: ["SAF", "AMSC Archive Format", "POD"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["saf", "pod"]
mime_types: []
platforms: []
developers: ["Advanced Missile Signature Center"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "platform", "samples", "software that opens it"]
---

# Standard Archive Format (SAF)

A format of an American missile test centre for pictures and measured series, mostly from infrared cameras. The head is plain text with a long list of possible fields on camera, target and flight.

## How to recognise it

`HdSize` at the start.

## Versions and variants

| Value of `KeyWrd` | Content |
| --- | --- |
| `IMG` | values, the usual kind |
| `CMAP` | palette and colour numbers |
| `PAV` | single points with place and value |
| `POD` | several measured values for the same steps, extension `.pod` |
| `XYPT`, `XYFN`, `XYTM`, `XYDI` | pairs of values |
| `YPT`, `YFN`, `YTM`, `YDI`, `YWL`, `YWN` | single values against point, file, time, distance, wavelength, wave number |

## What opens it

None known.

## Documentation

- Encyclopedia of Graphics File Formats, [SAF](https://www.fileformat.info/format/saf/egff.htm), with the list of all fields

## Samples



## Original software



## Related formats



## Technical specification

**Head.** Text, lines end with LF or CR LF. Each field has a name, a space and a value. The order is free, big and small letters don't matter. Fields that aren't needed are left out. The first field is `HdSize`: the size of the head in bytes, or `auto`. With `auto` the head ends with the word `data`.

The fields that a picture needs:

| Field | Meaning |
| --- | --- |
| `KeyWrd` | kind of data, see above |
| `XPixls`, `YPixls` | width and height |
| `DaType` | type of a value, see below |
| `BytOrd` | order of the bytes |
| `NClrs`, `FrstCl` | number of colours and the first one |
| `ComPrs` | packing |
| `ImSize` | size of the picture in bytes, after packing |
| `FldFrm`, `Intrlc` | half pictures in a picture, and whether they are interlaced in the file |
| `StdUnt`, `DaUnit`, `SclFac` | unit and scale of the values |

| `DaType` | Value |
| --- | --- |
| `ASCII` | text |
| `Int8` | 1 byte, 0 to 255 |
| `Int16`, `Int32`, `Int64` | whole numbers of 2, 4 and 8 bytes |
| `Flt32`, `Flt64` | floats of 4 and 8 bytes |
| `RGB24` | red, green, blue, a byte each |

**Data**, straight after the head:

- `IMG`: `XPixls` × `YPixls` values, row by row from the top. A tail can follow with values of the background as 4-byte floats, to be subtracted.
- `CMAP`: 768 bytes with 256 colours (red, green, blue), then a colour number for each pixel.
- `PAV`: groups of x, y and value. The program sets them into a picture of `XPixls` × `YPixls`. The point 0, 0 is at the top left.

## Open questions and notes

- The description says the packing is gzip, but not what stands in `ComPrs` or which part is packed. It doesn't list the values of `BytOrd`.
- This rests on one description. The full specification was on the CD-ROM of the book and wasn't opened.

## Sources

- Date: no source
- [SAF](https://www.fileformat.info/format/saf/egff.htm)
