---
id: coastwatch-imgmap
name: "CoastWatch IMGMAP (CWF)"
also_known_as: ["CWF", "image map"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["cwf", "cim"]
mime_types: []
platforms: []
developers: ["National Oceanic and Atmospheric Administration"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# CoastWatch IMGMAP (CWF)

Satellite pictures of coastal waters from NOAA's CoastWatch programme: sea surface temperature, visible light, clouds and viewing angles from the AVHRR instrument. Coastlines, grids and other drawings are kept in the same file as four extra bits for every pixel.

## How to recognise it

The first two bytes are letters in the EBCDIC code: N (`D5`) and a letter from B on for the satellite. Nothing else serves as a signature.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| not compressed | header of 2 × columns bytes; 16 bits per pixel, or 8 for a cloud mask | [CoastWatch Caribbean](https://cwcaribbean.aoml.noaa.gov/cwf.html) |
| compressed | header of 1,024 bytes; differences for the picture, runs for the drawings | [CoastWatch Caribbean](https://cwcaribbean.aoml.noaa.gov/cwf.html) |

## What opens it

No program that reads these files was found. The CoastWatch utilities still mention the format in their documentation, but their public source no longer has a reader for it.

## Documentation

- [CWF](https://cwcaribbean.aoml.noaa.gov/cwf.html): header words, packing and values, by the Caribbean node of CoastWatch.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header is made of 16-bit whole numbers. Their byte order isn't stated.

| Word | Meaning |
| --- | --- |
| 0 | Satellite, two EBCDIC letters: N and B for NOAA-6, C for NOAA-7 up to M for NOAA-17, without I |
| 1 | 0 morning, 1 afternoon satellite |
| 2 | Kind of data: 1 LAC, 2 GAC, 3 HRPT |
| 3 | Projection: 0 none, 1 Mercator, 2 polar stereographic, 3 even steps of latitude and longitude |
| 4–7 | First and last latitude, first and last longitude, × 128 |
| 8 | Resolution × 100 |
| 17, 18 | Columns and rows |
| 22 | Calibration |
| 24 | Contents: 1–5 a channel, 6 temperature, 7 plant index, 101–105 angles and time, 201–209 temperature by several formulas, 301 reflectance, 302 turbidity, 401 cloud mask |
| 25 | 0 visible, 1 infrared, 2 angles and time, 3 cloud mask, 4 drawings |
| 39 | 0 not compressed, 2 compressed |
| 50–82 | Times, errors and calibration of the first orbit; words 83–115 and 116–148 are the same for the second and third |

**Not compressed.** Visible and infrared pictures have two bytes per pixel. The first byte holds a sign bit (always 0) and the 7 highest bits of the value, the second byte the 4 lowest bits of the value and 4 bits for the drawings. Angles and times are 16-bit numbers. A cloud mask has one byte per pixel; each bit is the result of one test, 1 meaning cloud.

**Compressed.** Only visible and infrared pictures are compressed. First come the values of all pixels:

- For the first pixel, and whenever the difference to the pixel before is more than 63: two bytes. The upper half of the first byte is 1000 in binary, the 12 bits after it are the sign bit and the 11 bits of the value.
- Otherwise one byte. The highest bit is 0, the next bit is the sign (1 for minus), and the 6 lowest bits are the size of the difference.

Then come the drawings as pairs of bytes: a value and the number of pixels that have it.

**Values.** With v for the 11-bit number:

| Contents | Real value |
| --- | --- |
| Visible | albedo = v ÷ 20.47 |
| Infrared, v from 1 to 920 | (v − 1) × 0.1 + 178 kelvin |
| Infrared, v from 921 to 1720 | (v − 921) × 0.05 + 270 kelvin |
| Infrared, v from 1721 to 2047 | (v − 1721) × 0.1 + 310 kelvin |
| Angles | v ÷ 128 degrees |
| Time | v ÷ 100 hours |

## Open questions and notes

- The description numbers the bits of the one-byte form wrongly: it gives bits 6 to 0 to the difference and bit 7 to the sign, which leaves nine bits. The layout above is the only one that fits a limit of 63.
- Its sample code for the runs starts each run after the first at 0 and moves on without counting the new pixel. It also never writes the last run. Whether real files count one pixel too few isn't known.

## Sources

- Date: no source
- [CWF](https://cwcaribbean.aoml.noaa.gov/cwf.html)
