---
id: gremlin-gdv
name: "Gremlin Digital Video (GDV)"
also_known_as: ["GDV"]
kinds: ["video"]
extensions: ["gdv"]
mime_types: []
platforms: ["DOS"]
developers: ["Gremlin Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the films on the disc of Normality are dated March and April 1996, [archive.org](https://archive.org/details/NormalityNLDOS)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Gremlin Digital Video (GDV)

The film format of games by Gremlin Interactive, with 256 colours. To save space, pictures can be stored with half the width or half the height.

## How to recognise it

The file begins with the bytes `94 19 11 29`. As a number this is 0x29111994, which looks like a date: 29 November 1994.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`gdv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/gdv.c): reader of the file
- FFmpeg, [`gdv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/gdv.c): the packing of the pictures

## Samples

- The disc of Normality, linked below, has films in `GDV/INTRO`: `CREDITS.GDV` (4,012,647 bytes), `GREMPRES.GDV` (1,783,607 bytes), `INTRO1.GDV` (2,471,599 bytes), `INTRO2.GDV` (9,327,586 bytes) and `INTRO3.GDV` (8,492,740 bytes)

## Original software

- [Normality, Dutch](https://archive.org/details/NormalityNLDOS): 1996, for DOS, disc image
- [Realms of the Haunting, USA](https://archive.org/details/RealmsOfTheHauntingUSA): 1997, images of the four discs
- [Realms of the Haunting](https://archive.org/details/msdos_Realms_of_the_Haunting_1997): 1997, for DOS

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x29111994 |
| 4 | 2 | number of a fixed size, see below |
| 6 | 2 | number of pictures |
| 8 | 2 | pictures in a second |
| 10 | 2 | sound: 1 there is sound, 2 stereo, 4 16 bits, 8 packed |
| 12 | 2 | sound samples in a second |
| 14 | 2 | depth. If the lowest bit is set, a palette follows |
| 16 | 4 | not known |
| 20 | 2, 2 | width, height |
| 24 | 768 | palette, if there is one: red, green and blue, each from 0 to 63 |

If the width or the height is 0, the number at offset 4 gives the size:

| Number | Size | | Number | Size | | Number | Size |
|---|---|---|---|---|---|---|---|
| 0 | 320 × 200 | | 6 | 160 × 85 | | 16 | 640 × 400 |
| 1 | 640 × 200 | | 7 | 160 × 83 | | 17 | 640 × 200 |
| 2 | 320 × 167 | | 8 | 160 × 90 | | 18 | 640 × 180 |
| 3 | 320 × 180 | | 9 | 280 × 128 | | 19 | 640 × 167 |
| 4 | 320 × 400 | | 10 | 320 × 240 | | 20 | 640 × 170 |
| 5 | 320 × 170 | | 11 | 320 × 201 | | 21 | 320 × 240 |

After the head, each frame has first the sound (if there is any), then the picture. The size of the sound is always the same: samples in a second ÷ pictures in a second (rounded down) × channels × bytes of a sample, half of that if it is packed.

### Pictures

| Size | Meaning |
|---|---|
| 2 | 0x1305 |
| 2 | size of the data |
| 4 | flags |
| size | the data |

| Flags | Meaning |
|---|---|
| bits 0–3 | method |
| 0x10 | stored with half the width, each pixel counts twice |
| 0x20 | stored with half the height, each row counts twice |
| bits 8 and up | number of pixels at the start that stay as they are (only for methods 5, 6 and 8) |

All methods change the last picture. If this one has another combination of 0x10 and 0x20 than the last, the reader first brings the last picture to the new form.

| Method | Meaning |
|---|---|
| 0 | only new colours: 768 bytes, 0 to 63 |
| 1 | the same, and the whole field becomes 0 |
| 2, 5, 6, 8 | see below |
| 3 | nothing changes |

The methods copy from the pixels before the current one. In front of the first pixel there are 4096 more bytes with a fixed content, so that copies can also reach there. At first they are twice the values 0 to 255, each 8 times. When method 2 comes, they are set to the values 0 to 255, each 16 times, and stay so.

A **distance** below is counted back from the current pixel. If it is smaller than the length, the copied pixels repeat.

### Method 2

Codes of 2 bits are taken from bytes, the highest bits first. A new byte is taken from the data when the last one is used up.

| Code | Meaning |
|---|---|
| 0 | a pixel follows |
| 1 | two bytes, *a* and *b*. Copy (*a* & 15) + 3 pixels; distance 4096 − (*b* × 16 + (*a* >> 4)) |
| 2 | the next byte + 2 pixels stay as they are |
| 3 | end |

### Method 5

The codes 0 and 1 are as in method 2.

| Code | Meaning |
|---|---|
| 2 | a byte: 0 ends the picture; 255 means that the real number follows in 2 bytes. That number + 1 pixels stay as they are |
| 3 | a byte. Copy (byte & 3) + 2 pixels; distance (byte >> 2) + 1 |

### Methods 6 and 8

The bits are taken from a store of 32 bits, the lowest first. It begins with the first 4 bytes of the data. Whenever 16 bits or fewer are left after reading, the next 2 bytes of the data are added on top. Bytes for pixels and lengths come from the same data, from where the store has got to. The first two bits are the code:

**0.** One more bit:

- 0: a pixel follows
- 1: several pixels follow. Their number starts at 2. Read 1 bit, then 2 bits, then 3 and so on, and add each to the number, until one of them isn't all ones

**1.** Pixels that stay as they are. One more bit:

- 0: their number is 4 more bits + 2
- 1: a byte *b*. Below 128 their number is *b* + 18. Otherwise it is (*b* & 127) × 256 + the next byte + 146

**2.** Short copies. Two more bits:

- 3: a byte. Copy 2 pixels, or 3 if its top bit is set; distance (byte & 127) + 1
- 0, 1 or 2: 4 more bits are the upper part of a number, a byte the lower part. With 1 and 2, and with 0 if the number is at most 0xF80: copy the two bits + 3 pixels; distance 4096 − number
- 0 with a number above 0xF80: 0xFFF ends the picture. Otherwise the two pixels at the distance ((number >> 4) & 7) + 1 and right after it are read, and the pair is written (number & 15) + 2 times

**3.** Long copies. In method 6, a byte *b*: the upper half + 6 is the length; if the upper half is 15, the next byte + 21. Then a last byte *c*; distance 4096 − ((*b* & 15) × 256 + *c*).

In method 8, a byte *b*:

| *b* | Length | Distance |
|---|---|---|
| 0–127 | (*b* >> 4) + 6 | 4096 − ((*b* & 15) × 256 + the next byte) |
| 128–191 | (*b* & 63) + 14 | 4096 − (4 more bits × 256 + the next byte) |
| 192–255 | (*b* & 63) + 8 | see the notes |

## Open questions and notes

- In method 8 with *b* from 192 up, the source takes 4 more bits × 256 + the next byte + 1 as a number, and copies from that many pixels **after** the current one. All other copies go back. This may be meant, or it may be a missing minus sign.
- With distance 1, FFmpeg repeats the last pixel.

This rests on one reader. No search for a second one was made.

## Sources

- FFmpeg, [`gdv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/gdv.c): the name of the format
- [`gdv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/gdv.c)
- [Disc of Normality](https://archive.org/details/NormalityNLDOS)
