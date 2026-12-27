---
id: bc-moep
name: "MOEP map file"
also_known_as: ["BC MOEP"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Ministry of Environment, Lands and Parks, British Columbia"]
first_released: "<=1991"
date_basis: "sourced limit: the oldest specification found is of November 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "second reader"]
---

# MOEP map file

Topographic maps from British Columbia in Canada. The province used the format to hand out its digital maps, first of all the TRIM maps at 1:20 000. A set of files makes up one map sheet: heights, contour lines, the plan and other data. There is a form in plain text and a packed binary one, and the province published a full description of both. The specifications come from the Ministry of Environment, Lands and Parks. They also call it Ministry of Environment and Parks, which fits the four letters.

## How to recognise it

- No mark at the start is known for the binary form. Its head has 26 bytes: the kind of file (1, 2, 4 or 5, or 101 to 105 for maps at small scales), then the number of the map sheet and the date as six digits, both as text. The last byte is `FF`
- The text form has lines of 80 characters. The first one starts with `07` and has the kind of file (1 to 4) in byte 4, the map sheet from byte 15 and the date as six digits in bytes 45-50. The last one starts with `99` and has the number of lines before it. The sample in the specification has 34 lines and counts as 2,720 bytes, so nothing stands between the lines

## Versions and variants

- **MOEP ASCII**, also called the expanded form: text. FME doesn't read it
- **MOEP Binary**, also called the compressed form. Places are whole numbers of 16 bits for maps at 1:50 000 and larger, and of 32 bits for smaller scales

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm) | commercial converter, reads and writes the binary form |
| TRIM View (DOS) | British Columbia's own viewer for the binary form |
| EXPAND2 (DOS) | the province's converter from the binary form to the text form |
| PCCMPRSS (DOS) | the province's converter from the text form to the binary form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/Feature_Representation.htm)
- [Specification for data on fish habitats](https://www.env.gov.bc.ca/cariboo/env_stewardship/wrp/reports/fhap/woodjam/fhapsp2.html), British Columbia, which names "the original MOEP binary format" for the province's base maps
- [British Columbia Specifications and Guidelines for Geomatics, Volume 3](https://web.archive.org/web/20061229063948/http://ilmbwww.gov.bc.ca/bmgs/trim/1to20specs/specs20.pdf): Digital Baseline Mapping at 1:20 000, Release 2.0, January 1992. Section 7 describes both forms, with examples
- [Volume 4](https://web.archive.org/web/20061229064051/http://ilmbwww.gov.bc.ca/bmgs/trim/5000spcs/specs5.pdf): the same for 1:5 000 and 1:2 500, November 1991
- [List of the TRIM specifications](https://web.archive.org/web/20061229012530/http://ilmbwww.gov.bc.ca/bmgs/trim/trim_specs.html), with later additions

## Samples

- [MOEP.zip](https://web.archive.org/web/20061229023004/http://ilmbwww.gov.bc.ca/bmgs/2mil/IJ/MOEP.zip) (2.3 MB): the digital map of British Columbia in the binary form. The [page it comes from](https://web.archive.org/web/20061228220219/http://ilmbwww.gov.bc.ca/bmgs/freestuff.html) has the same map in DXF, SAIF, Shape, ARC/INFO and IGDS form too, which helps to compare
- The [specification](https://web.archive.org/web/20061229063948/http://ilmbwww.gov.bc.ca/bmgs/trim/1to20specs/specs20.pdf) has a sample as text on pages 46 to 48: the same eight objects in the text form and in the binary form, field by field. They have 2,720 and 367 bytes

## Original software

From the province's [page with free data and programs](https://web.archive.org/web/20061228220219/http://ilmbwww.gov.bc.ca/bmgs/freestuff.html), copy of 2006 in the web archive. All three are for DOS:

- [TRIMVIEW.ZIP](https://web.archive.org/web/20061229024542/http://ilmbwww.gov.bc.ca/bmgs/utils/TRIMVIEW.ZIP) (222 kB): TRIM View, shows the binary form
- [EXPAND2.ZIP](https://web.archive.org/web/20061229024525/http://ilmbwww.gov.bc.ca/bmgs/utils/EXPAND2.ZIP) (50 kB): turns the binary form into the text form
- [pccmprs1.exe](https://web.archive.org/web/20061229022522/http://ilmbwww.gov.bc.ca/bmgs/utils/pccmprs1.exe) (64 kB): PCCMPRSS, turns the text form into the binary form

None of them was opened for this page.

## Related formats

- [Spatial Archive and Interchange Format](../s/saif.md), a later format from British Columbia

## Technical specification

From section 7 of the province's specification. Volumes 3 and 4 say the same.

**Text form.** Each line has a type in bytes 1-2 and a code for what the object is in bytes 4-13. Places are in millimetres: x in bytes 15-24, y in 26-35 and z in 37-44, and a second point in 46-55, 57-66 and 68-75.

| Type | Meaning |
|---|---|
| 00 | goes on with the object before it |
| 01 | point, with an angle and two scales |
| 02 | simple line, two or more points |
| 03 | curved line, three or more points |
| 04 | arc: start, end, then origin and direction (0 counter-clockwise, 1 clockwise) |
| 05 | up to 66 characters that belong to the next object |
| 06 | text: place, angle and size, with the characters in the next 00 line |
| 07 | head: kind of file (1 heights, 2 contours, 3 without places, 4 plan), map sheet, date |
| 12, 13 | the same as 02 and 03 for lines that repeat another line |
| 99 | number of lines |

**Binary form, head.**

| Bytes | Meaning |
|---|---|
| 1 | kind of file: 1 heights, 2 contours, 4 plan, 5 land register. 100 more if places have 32 bits |
| 2-12 | map sheet, as text |
| 13-18 | date as year, month and day, as text |
| 19-22 | UTM east of the middle of the sheet |
| 23-26 | UTM north of the middle of the sheet |

**Binary form, objects.** Each starts with a key byte:

- hundreds: 1 if a code of 10 bytes follows, 0 if the code is the same as in the object before
- tens, for lines: the count of points has one byte (1) or two (2). 3 and 4 mean the same for contour lines
- tens, for points and texts: 0 nothing more, 1 an angle, 2 scales, 3 both
- ones: 1 point, 2 to 5 lines (types 02, 03, 12, 13), 6 text, 7 arc

Then come the code, one byte with the length of the type 05 text (-1 if there is none), that text, the count of points for lines, and the places. These are in metres, measured from the middle of the sheet: x and y with 16 or 32 bits, z with 16 bits. A contour line has its height once, before the points. After the places, an arc has a byte for its direction. A point can have an angle (32 bits, in 1/10,000 of a degree) and two scales (16 bits each, times 100). A text can have an angle, then its size in metres (16 bits), a byte with the number of characters, and the characters.

The specification speaks of a VAX with records of 512 bytes. It doesn't say in which order the bytes of a number stand.

From FME's description:

- Each feature has a code of up to 10 characters for what it shows
- A feature of type 05 holds up to 66 characters of text that belong to another feature
- The type 05 text of a text can hold `FFFWWWGGGGGG`: font, weight and number of a group of texts

## Open questions and notes

- In which order the bytes of a number stand. The sample file can show it.
- The specification lists kind 5, the land register, only for the binary form, and kind 3 only for the text form.

## Sources

- Date: [Volume 4 of the specification](https://web.archive.org/web/20061229064051/http://ilmbwww.gov.bc.ca/bmgs/trim/5000spcs/specs5.pdf), November 1991
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/moep.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/moep/Feature_Representation.htm)
- [Specification for data on fish habitats](https://www.env.gov.bc.ca/cariboo/env_stewardship/wrp/reports/fhap/woodjam/fhapsp2.html)
- [Specifications and Guidelines for Geomatics, Volume 3](https://web.archive.org/web/20061229063948/http://ilmbwww.gov.bc.ca/bmgs/trim/1to20specs/specs20.pdf), section 7
- [Free data and programs of British Columbia](https://web.archive.org/web/20061228220219/http://ilmbwww.gov.bc.ca/bmgs/freestuff.html)
