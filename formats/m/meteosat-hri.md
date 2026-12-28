---
id: meteosat-hri
name: "Meteosat HRI"
also_known_as: ["Meteosat High Resolution Image"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["EUMETSAT"]
first_released: "<=1998"
date_basis: "the EUMETSAT document that the reader names (EUM TD 02, Revision 4) is dated April 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "second reader"]
---

# Meteosat HRI

HRI files hold the pictures that the first generation of Meteosat satellites sent to its receiving stations. The file is the received stream: frames of 364 bytes, each with a small mark in front.

## How to recognise it

- Every 364 bytes a frame starts with the same three bytes. On an Intel computer the reader expects 05, 0C, DF (hexadecimal).
- The fourth byte tells the size of the picture: 112 for the full disc (A), 48 for the smaller formats (B and X).

## Versions and variants

| Variant | Pictures |
| --- | --- |
| A | Full disc: 2500 × 2500 infrared, water vapour or thinned visible; 5000 × 5000 visible |
| B | Europe: 1250 × 625 infrared or water vapour; 2500 × 1250 visible |
| X | Pictures of other satellites (GOES East and West, GMS, GOMS): 1250 × 1250 |
| Tecnavia | The same stream as saved by receivers of this firm: 512 extra bytes in front and 2048-byte blocks, with the mark only at the first frame of a block |

## What opens it

| Program | What it does |
|---|---|
| [Meteosatlib](https://github.com/ARPA-SIMC/meteosatlib) | C++ library that reads the frames and gives the channels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HRI.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI.cpp) and [HRI.h](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI.h), Meteosatlib's reader of the frames
- [HRI_subframe_label.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_subframe_label.cpp), [HRI_subframe_identification.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_subframe_identification.cpp) and [HRI_image.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_image.cpp), the label, the satellite and the picture sizes

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for programs that receive Meteosat pictures. EUMETSAT's site, eumetsat.int, refuses automatic readers.

## Related formats

- [OpenMTP Meteosat image](../o/openmtp-meteosat.md): the archive form of the same pictures
- [LRIT and HRIT weather satellite files](../l/lrit-hrit.md): the broadcast form of the later satellites

## Technical specification

From Meteosatlib's source. No second reader was found.

A frame is 4 bytes (three fixed bytes and the format byte) and 360 bytes of content. Frames are grouped into subframes: 8 frames each in format A, 4 in formats B and X.

**First subframe**, counted from its first byte:

| Offset | Bytes | Content |
| --- | --- | --- |
| 4 | 24 | Label |
| 28 | 8 | A start value for decryption |
| 36 | 48 | Identification |
| 84 | 1360 | Interpretation data: calibration, orbit and more; it runs on in the next three frames |

In format A four more frames with key data follow.

| Label offset | Content |
| --- | --- |
| 0, 2, 4 | Frames per subframe, number of subframes, number of this subframe (2 bytes each) |
| 6 | Line number (2) |
| 8 | Number of the image since the start of the mission (4) |
| 12 | Format: 0 A, 255 B, 15 X |
| 13, 14 | The two visible detectors: 0 absent, 240 first half of a line, 15 second half, 255 thinned |
| 15, 16, 17 | Not zero if infrared, water vapour or a map grid is present |
| 18 | Encryption, one bit per channel |
| 19 | Direction of the scan: 0 south to north and east to west, 240 north to south and east to west, 15 south to north and west to east, 255 north to south and west to east |

| Identification offset | Content |
| --- | --- |
| 0 | Satellite: byte 212 for Meteosat, then 240 + its number; byte 0 for others, then 0 GOES East, 1 GOES West, 2 GMS, 3 GOMS |
| 2, 4, 6 | Year, day of the year, time as four decimal digits (2 bytes each) |
| 20, 22, 24 | Column offset, line offset, longitude (2 each) |

**Lines** have one byte per pixel. Each line is one subframe. In format A the pixels start at byte 68 of its first frame and go on in the content of the next seven, 2500 in all. In formats B and X they start at byte 36, 1250 in all. A visible line of double width comes as two halves, each in a subframe of its own.

Where a file holds two channels, their lines take turns. In format B one infrared line is followed by four halves: two visible lines.

## Open questions and notes

- Encrypted channels are not described here.
- Meteosatlib puts the second half of a double-width visible line two pixels further left than half the width. The reason is not known.
- The reader names the document that it follows: *Meteosat High Resolution Image Dissemination*, EUM TD 02, Revision 4, April 1998. We have not read it.

## Sources

- Date: [HRI.h](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI.h)
- [HRI.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI.cpp)
- [HRI_subframe_label.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_subframe_label.cpp)
- [HRI_subframe_identification.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_subframe_identification.cpp)
- [HRI_image.cpp](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI_image.cpp)
- Developer: the document that the reader follows is of EUMETSAT, [HRI.h](https://github.com/ARPA-SIMC/meteosatlib/blob/f7a4eae3e285ce157520d1e224c1e02cf9bf4f75/msat/hri/HRI.h)
