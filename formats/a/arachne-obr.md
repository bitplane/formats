---
id: arachne-obr
name: "Arachne screen picture (OBR)"
also_known_as: ["OBR"]
kinds: ["raster"]
extensions: ["obr"]
mime_types: []
platforms: ["DOS"]
developers: ["Arachne Labs"]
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
needs: ["date", "samples", "documentation"]
---

# Arachne screen picture (OBR)

The file into which a function of Arachne, a web browser for DOS, saves a part of the screen. It has a header of 512 or 1,024 bytes and unpacked pixels.

## How to recognise it

No signature. The first two bytes are the length of the header, `00 02` or `00 04`, followed by four zero bytes.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 2 colours | One bit per pixel | [x_tofile.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/lopif/x_tofile.c) |
| 16 colours | One byte per pixel, palette at byte 16 | [x_tofile.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/lopif/x_tofile.c) |
| 256 colours | One byte per pixel, palette at byte 254 | [x_tofile.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/lopif/x_tofile.c) |

## What opens it

Only the writing function in Arachne's source was found, and no program that reads these files.

## Documentation

- [x_tofile.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/lopif/x_tofile.c): the function that writes the file.

## Samples

None recorded yet.

## Original software

- [Arachne](https://github.com/sraase/arachne-browser), the source of the DOS version.
- [Arachne 1.70, revision 3](https://archive.org/details/archn170) (2001)
- [Arachne](https://archive.org/details/msdos_arachne), a copy that is dated 1996 there

The two copies were not opened for this page.

## Related formats

- [Arachne icon](../a/arachne-ikn.md), the icons of the same program.

## Technical specification

The header is made of 16-bit words, low byte first. All words that aren't named are 0.

| Word | Byte | Meaning |
| --- | --- | --- |
| 0 | 0 | Length of the header: 512, or 1,024 with 256 colours |
| 3 | 6 | Width, cut down to a multiple of 8 |
| 4 | 8 | Height |
| 5 | 10 | 256, or 2 with 2 colours |
| 6 | 12 | Number of colours: 2, 16 or 256 |
| 7 | 14 | 2, meaning not known |
| 33 | 66 | Width again |
| 34 | 68 | Height again |

**Palette.** Red, green and blue, from 0 to 63.

- *16 colours:* 48 bytes from byte 16.
- *256 colours:* 768 bytes from byte 254.
- *2 colours:* only bytes 19 to 21 are set, to 63. That makes colour 0 black and colour 1 white.

**Pixels** follow the header, rows from the top. Pictures of 16 and 256 colours have one byte per pixel. Pictures of 2 colours have one bit per pixel, width / 8 bytes per row, in the order in which the screen memory gives them.

## Open questions and notes

- The file name ending and the word "obr" (Czech *obraz*, picture) come from a comment in the source.

## Sources

- Date: no source
- [x_tofile.c](https://github.com/sraase/arachne-browser/blob/a444140a148f474d3f2b19d38b6998e5e317e344/lopif/x_tofile.c)
