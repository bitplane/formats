---
id: complete-animator-film
name: "The Complete Animator film"
also_known_as: ["Euclid film", "ACE film"]
kinds: ["animation"]
extensions: ["tca"]
mime_types: []
platforms: ["RISC OS", "Windows"]
developers: ["Iota Software"]
first_released: "<=1994"
date_basis: "sourced limit: the date of the maker's description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "samples", "original software", "software that opens it", "specification"]
---

# The Complete Animator film

Animations made with The Complete Animator by Iota Software, a program for Acorn computers with RISC OS and later for Windows. A film is a file of blocks: the packed frames, the palette, and optionally sounds, speed and fades. It grew out of an older kind, the ACE film, which is only the first block.

## How to recognise it

The first four letters are the name of a block, `ACEF` or `PALE` for instance. The ending on Windows is `.tca`. On RISC OS the file has a type number instead.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [Iota Software: format.txt](http://www.cap.iota.co.uk/tca/filefmt/format.txt), 1994
- [Iota Software: The Complete Animator File Format](http://www.cap.iota.co.uk/tca/index78f5.html?page=filefmt/default) and [its page on the palette](http://www.cap.iota.co.uk/tca/indexe466.html?page=filefmt/pale)

## Samples

None recorded yet.

## Original software

- The Complete Animator (Iota Software)

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first. Each block starts with a name of 4 letters and its size, which includes these 8 bytes. There is no mark for the end of the file.

| Block | Holds |
|---|---|
| `ACEF` | the frames; always there |
| `PALE` | palette and screen mode; always there |
| `RATE` | speed; 8 frames a second without it |
| `FULL` | screen mode for showing it full screen, only for RISC OS |
| `FADE` | fades and pauses |
| `DIR1`, `SOUN` | sounds, only together |

**`ACEF`.** Places count from the end of the 8 bytes above.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the film, with this head and the 0 at the end |
| 4 | 12 | name, up to 11 letters and a control character |
| 16 | 4 | place of the first frame, set to 64 |
| 20 | 4 | width in units of the RISC OS screen |
| 24 | 4 | height in the same units |
| 28 | 4 | screen mode it was made in |
| 32 | 4 | packing: 0 runs (RLE), 1 LZW |
| 36 | 4 | bits 0 and 1: 0 whole frames, 1 changes from the frame before; bits 2 and 3: 0 stop at the end, 1 start again, 2 play backwards |

Each frame begins and ends with its length, so a film can be played in both directions. A length of 0 ends the film.

**`PALE`**, with places from the start of the block:

| Offset | Meaning |
|---|---|
| 8 | colour of the pencil |
| 12 | colour of the paper |
| 16 | flags; bit 7 for a free palette of 256 colours |
| 20 | bits for a pixel, as a power of two: 0 is 1 bit, 3 is 8, 5 is 32 |
| 24 | the same, except in some old modes |
| 28 | shape of a pixel across |
| 32 | shape of a pixel down |
| 36 | palette |

A colour of the palette is one number: from the highest byte, red, green, blue and one to ignore, by the web page. There is a colour for each pixel value, but never more than 256. Films with 16 or 32 bits have a palette too.

**`DIR1`** is a chain of blocks, each with its size in front and behind. For each of up to 8 sounds it has the number of the sound, loudness, pitch and length.

## Open questions and notes

- The packing of a frame isn't described. The document leaves it to `EuclidX`, a module for RISC OS in the public domain that came with the program.
- The document gives the type number &C2A for RISC OS, the web page &C27.
- The web page has red in the highest byte of a colour. The document says the palette can go to the system call `ColourTrans_SelectTable` as it is, and the [manual of RISC OS](http://www.riscos.com/support/developers/prm/colourtrans.html) has blue there. This should be checked with a real file.

## Sources

- [Iota Software: format.txt](http://www.cap.iota.co.uk/tca/filefmt/format.txt)
- [Iota Software: The Complete Animator File Format](http://www.cap.iota.co.uk/tca/index78f5.html?page=filefmt/default)
- [its page on the palette](http://www.cap.iota.co.uk/tca/indexe466.html?page=filefmt/pale)
