---
id: super-3d-drawing
name: "Super 3D drawing"
also_known_as: ["Aldus Super 3D"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Silicon Beach Software", "Aldus"]
first_released: "<=1988"
date_basis: "sourced limit: reviewed in MacWEEK in September 1988; announced in 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Super 3D drawing

3D drawings from Super 3D, a drawing and modelling program for the Macintosh. A drawing is made of flat faces and lines in colour, and of named parts that can hold other parts. The program also has files with a single solid, and text files with key frames for animation.

## How to recognise it

A drawing begins with `00 01`, then `00 00` or `00 01`. Its size, less the start described below, is a whole number of 32-byte records. The last record has the code 9. A solid has no mark at the start: its first 256 bytes are for a description, with its length in the first byte.

## Versions and variants

Silicon Beach announced the program in 1987, and version 2.0 was on sale in 1989. All samples come with version 2.5, some from older versions. With 1 in the second word, a drawing has its colours at the start.

## What opens it

Super 3D. No open reader was found.

## Documentation

None found.

## Samples

- 9 drawings, 21 solids, 8 alphabets and a robot with key frames, in the Super 3D 2.5 folder of [Apple Reference and Presentations Library, spring 1992](https://discmaster.textfiles.com/browse/29119/) on DiscMaster

## Original software

- Super 3D 2.5 in the same folder

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples. All 21 solids and 18 drawings were read to the last byte, and eight drawings were drawn and look right. The direction stored with each face agrees with its corners in 3,189 faces of 3,190; another 40 faces have no area and were left out. The program was not run or taken apart.

Numbers have the high byte first. Coordinates are 80-bit floats of 10 bytes, with sign and exponent in 2 bytes and then 8 bytes with the leading 1 written out.

### Records

Both kinds of file end in a row of 32-byte records: a 2-byte code and three 80-bit floats.

| Code | Meaning | The three numbers |
|---|---|---|
| 0 | start of a line | place |
| 1 | next point of the line | place |
| 25 | start of a face | its direction |
| 2 | next corner of the face | place |
| 11 | colour of lines | red, green, blue, 0 to 65535 |
| 12 | colour of faces | the same |
| 8 | placed part | number of the part, from 1 |
| 3, 4, 5 | always follow 8 | place; turn about x, y and z in degrees; scale |
| 14, 15 | start and end of a group | 14 has a point, probably its centre |
| 19 | before 3 and 4, in a part called `Camera` | 0 |
| 6, 7, 16, 17 | text: place; characters, 30 to a record; two records with size and the like | |
| 9 | end of the drawing or part | 0 |

A turn about x comes first, then y, then z. The samples look right that way, but only seven parts have more than one turn.

### Solids

| Offset | Size | Contents |
|---|---|---|
| 0 | 256 | description, with its length in the first byte. The rest is junk |
| 256 | 4 | number of records |
| 260 | | records, with corners from about -1 to 1 |

### Drawings

| Part | Contents |
|---|---|
| Start | u16 1, u16 1 if colours follow |
| Colours | 12 bytes, 256 entries of 8 bytes, then u16 last index and 8 bytes for each colour in use. An entry is a u16 number and red, green and blue |
| Parts | u32 number of parts, then 260 bytes for each: u32 its first record, counted from 0, and 256 bytes that begin with the length of the name and the name |
| Views | u16 number of views, then 390 bytes for each. A view begins with three rows of four floats: a direction and a shift |
| Records | to the end of the file |

The records of the drawing itself come first, up to the first code 9. The parts follow, each up to its own 9. After a name, and in some records at the end of the file, there is junk from the memory of the computer, so follow the numbers of the parts and don't read on past a 9.

### Key frames

A text file with tabs and CR line ends. A frame begins with `time`, then has lines such as `23;`, tab, `scale` and three numbers, for the place (`origin`), `rotate` and `scale` of one record. A line with `*` ends the frame.

## Open questions and notes

- The rest of the view, and codes 16, 17 and 19

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
- [MacWEEK, 1987: announcement](https://archive.org/details/mac-week-v-1-n-7)
- [MacWEEK, 6 September 1988: review](https://archive.org/details/mac-week-v-2-n-36)
- [MacWEEK, 1989: version 2.0](https://archive.org/details/mac-week-v-3-n-21)
