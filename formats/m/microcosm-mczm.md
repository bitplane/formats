---
id: microcosm-mczm
name: "Microcosm (Mczm)"
also_known_as: ["Mczm", "Digital Anarchy Microcosm"]
kinds: ["video"]
extensions: ["mov"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Digital Anarchy"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "official document"]
---

# Microcosm (Mczm)

A packing without loss for QuickTime films, made for work with 8 and 16 bits for each colour and with transparency. Each picture stands alone.

## How to recognise it

The packing `Mczm` in a QuickTime file.

## Versions and variants

- Files by version 1.3 and by an older version differ in the order of bytes at 16 bits and in the last bytes

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Digital Anarchy Microcosm (Mczm) — specification](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/microcosm-codec-spec.md): description

## Samples

- FFmpeg's sample collection, [`Mczm.mov`](https://samples.ffmpeg.org/V-codecs/Mczm.mov)

## Original software

- Microcosm by Digital Anarchy

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md) is the file around it

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | version, 0x00010001 or 0x00010000 |
| 4 | 4 | size of the picture with this head |
| 8 | 3 | 0 |
| 11 | 1 | flags. Bit 0: 16-bit values that aren't range coded have the low byte first |
| 12 | 2 | 0 |
| 14 | 2 | number of planes |
| 16 | 2 | number of channels: 1, 3 or 4 |
| 18 | 2 | bits of a value: 8 or 16 |
| 20 | 2 | 1: colours are changed, see below |
| 22 | 2 | 0 |
| 24 | | planes, each filled up to a multiple of 4 |

**Plane:** version (4: 0x00010000, 0x00010001 or 0x00010002), size p (4), 0 (4), method (2), 1 if differences are stored (2), and only in version 0x00010002 six bytes for the way of guessing (6) and 0 (2). The data has **p − 24 bytes in all versions**, though the head has only 16 bytes in the older two.

The planes are red, green, blue and transparency, or grey, with the top row first.

| Method | Meaning |
| --- | --- |
| 0 | plain values |
| 1 | range coder |
| 0x8000 | runs |
| 0x8001 | runs, range coded |

**Runs.** A number c comes first. With 8 bits: below 0x80, c + 1 values follow; otherwise the next value counts c − 0x7D times. With 16 bits: below 0x8000, c + 1 values follow; otherwise the next value counts c − 0x7FFD times.

**Range coder.** Start: skip the first byte, b = second byte, low = b >> 1, range = 0x80. Before each symbol, as long as range is at most 0x800000: read the byte n (0 behind the end), low = low × 256 + (b & 1) × 128 + (n >> 1), b = n, range × 256. Then h = range >> 12, t = min(low / h, 4095). The symbol s is the one with cf[s] ≤ t < cf[s + 1]. Then low −= h × cf[s]. The new range is h × (cf[s + 1] − cf[s]), or for the last symbol range − h × cf[s].

*Tables:* 256 tables A, 256 tables B and one for the numbers c, each for 256 symbols with the total 4096. An 8-bit value uses the table A of the value before (0 at the start). For 16 bits the high byte uses the table A of the high byte before, the low byte the table B of the high byte. Numbers c use their own table, with 16 bits the high byte first.

*A table changes like this:*

```
start: all n[i] = 16; step = 18; next = 0; rescale

rescale:
  if next > 0: add += 1; left = next; next = 0
  else:
    if step < 2000: step = min(2 × step, 2000)
    c = rest = 4096
    for i = 255 down to 1:
      c −= n[i]; cf[i] = c; n[i] = (n[i] >> 1) | 1; rest −= n[i]
    n[0] = (n[0] >> 1) | 1; rest −= n[0]
    add = rest / step; next = rest mod step; left = step − next
  (cf[0] = 0 and cf[256] = 4096 always)

after each symbol s:
  if left ≤ 0: rescale
  left −= 1; n[s] += add
```

**Differences.** The first value is plain, the rest of the first row is told from the left value a, the first column from the one above, b. For the others c is the value above on the left, and a, b and c are compared **with sign**: k = 4 if c < b, + 2 if c < a, + 1 if b < a. T[k] tells the guess: 0 a + b − c, 1 c, 2 b, 3 a. The six bytes of the plane are T[7], T[6], T[3], T[1], T[4], T[0]. Version 0x00010000 has the fixed bytes 3, 2, 0, 2, 0, 3. The sum of guess and stored value is cut to 8 or 16 bits. Version 0x00010001 has a way that learns; the description has it.

**Changed colours:** green = p0 − (p2 >> 1), blue = p2 − (p1 >> 1) + green, red = p1 + blue. p1 and p2 are taken with sign for the shift, and the results are cut.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Digital Anarchy Microcosm (Mczm) — specification](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/microcosm-codec-spec.md)
