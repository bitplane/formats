---
id: hrpt-minor-frame
name: "HRPT raw frame file (AVHRR)"
also_known_as: ["HRPT level 0", "unpacked HRPT minor frames", "HMF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["hmf"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# HRPT raw frame file (AVHRR)

What a ground station stores while a NOAA weather satellite passes over: the stream of the satellite's direct picture transmission, HRPT, frame by frame. Each frame holds one line of the AVHRR camera in five channels, with the time, the calibration readings and the data of the other instruments.

## How to recognise it

There is no file header. A file is a row of frames of 11,090 words of 16 bits, 22,180 bytes each, so the length is a multiple of 22,180. Each word holds a number of 10 bits, so its upper six bits are empty. Every frame starts with the same six sync words.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| satpy | reads the five channels and the time, in its reader `hrpt` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [satpy, `hrpt.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/hrpt.py): a frame word by word, the time code, the satellite numbers and the calibration. Its repository has files for Claude and other helpers (`CLAUDE.md`, `AGENTS.md`), and many commits are marked as written with them.
- [AAPP documentation, data formats, version 8.1](https://nwp-saf.eumetsat.int/site/download/documentation/aapp/NWPSAF-MF-UD-003_Formats_v8.1.pdf): PDF. Section 4 describes the unpacked frames as input of AAPP, and names the NOAA manuals that define the frame itself.

## Samples

None recorded yet.

## Original software

There is no original program: the frames come from the satellite, and each ground station has its own program to store them.

## Related formats

- [AAPP level 1b, 1c and 1d](../a/aapp-level-1b.md): what AAPP makes of these frames.
- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): NOAA's own archive format for the same camera.

## Technical specification

All words are 16 bits. satpy takes them as high byte first, but looks at the first six words of the first frame: if their middle value is above 1,024, which a 10-bit number can't be, it takes the other order.

| Word | Words | Content |
|---|---|---|
| 0 | 6 | Sync words |
| 6 | 1 | Identity: bits 3 to 6 are the satellite's number |
| 7 | 1 | Spare |
| 8 | 4 | Time code |
| 12 | 10 | Telemetry: five words of the ramp calibration, three of the thermometers on the warm target, one with the temperature of the channel 3 target, one spare |
| 22 | 30 | View of the warm target: ten samples of three channels |
| 52 | 50 | View of space: ten samples of five channels |
| 102 | 1 | Sync |
| 103 | 520 | TIP data, from the other instruments |
| 623 | 127 | Spare |
| 750 | 10,240 | The picture line: 2,048 pixels of five channels |
| 10,990 | 100 | Second sync |

The picture is stored pixel by pixel: channels 1, 2, 3, 4 and 5 of the first pixel, then those of the second. Channel 3 is 3A by day or 3B by night on the satellites that have both.

- **Time:** the day of the year is the first time word divided by two. The milliseconds of the day are ((word 2 and 127) × 1,024 + (word 3 and 1,023)) × 1,024 + (word 4 and 1,023). There is no year in the frame; satpy takes it from the file name.
- **Satellite numbers in satpy:** 3 is NOAA 16, 7 is NOAA 15, 13 is NOAA 18 and 15 is NOAA 19.

The numbers are raw counts. To turn them into reflection or temperature a program needs the readings of the warm target and of space in the same frame, and the coefficients of the satellite.

## Open questions and notes

- AAPP's documentation says that the exact form depends on the receiving station: the number may sit at the right of the word, as here, or the words may be packed.
- satpy expects file names of the form `YYYYMMDDHHMMSS_<satellite>.hmf`.
- One search of public code found no other reader for these files, only an example that receives the signal by radio.

## Sources

- Date: no source
- [satpy, `hrpt.py`](https://github.com/pytroll/satpy/blob/86fdd6660b20739529e9e01660464eb294d65eb7/satpy/readers/hrpt.py)
- [AAPP documentation, data formats, version 8.1](https://nwp-saf.eumetsat.int/site/download/documentation/aapp/NWPSAF-MF-UD-003_Formats_v8.1.pdf)
