---
id: mpeg-program-stream
name: "MPEG program stream"
also_known_as: ["MPG", "VOB", "PSS", "PMF", "PSMF", "PAMF", "Sofdec"]
kinds: ["video"]
extensions: ["mpg", "mpeg", "vob", "pss", "pmf", "pam", "pamf", "sfd"]
mime_types: ["video/mpeg"]
platforms: ["any", "PlayStation 2", "PlayStation 3", "PlayStation Portable"]
developers: ["ISO/IEC (MPEG)"]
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
needs: ["date"]
---

# MPEG program stream

The frame for pictures and sound of MPEG-1 and MPEG-2, known from Video CD and DVD. Many game consoles use it with a head or sound of their own. These versions are described here too.

## How to recognise it

0, 0, 1, 0xBA at the start. PMF: `PSMF`. PAMF: `PAMF`.

## Versions and variants

- MPEG-1 (ISO/IEC 11172-1) and MPEG-2 (ISO/IEC 13818-1)
- PSS, PlayStation 2: MPEG-2 pictures and Sony's sound
- PMF, PlayStation Portable: H.264 pictures and ATRAC3plus sound, with a head
- PAMF, PlayStation 3: the same idea, with larger pictures
- Sofdec (`.sfd`) by CRI, for the Dreamcast and others: MPEG-1 pictures and ADX sound

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, also most of the versions |
| [PPSSPP](https://www.ppsspp.org/) | plays PMF in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0), the same text as ISO/IEC 13818-1: official description, free (edition of 2023)
- FFmpeg, [`mpeg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpeg.c): reader
- Reverse Engineering Wiki, [PSS](https://rewiki.miraheze.org/wiki/PlayStation_PSS_Video) and [PAMF](https://rewiki.miraheze.org/wiki/PlayStation_Advanced_Movie_Format_PAM_PAMF): description
- PPSSPP, [`scePsmf.cpp`](https://github.com/hrydgard/ppsspp/blob/6b88fce24877c1cbb3f2edca38ee6a41e4fc0ac5/Core/HLE/scePsmf.cpp): reader for the head of PMF
- RPCS3, [`cellPamf.h`](https://github.com/RPCS3/rpcs3/blob/127867be7ace3eb40b2bdc0ac0b2e75bfedce18b/rpcs3/Emu/Cell/Modules/cellPamf.h): the head of PAMF as C++ structures

## Samples

None recorded yet.

## Original software

Many programs write this format. For the kind with the ending `.sfd` there are two old development kits of CRI Middleware. CRI did not publish them:

- [CRI SDK 1.13 for the Xbox](https://archive.org/details/CRISDK113XB), January 2001 by its description, for the first Xbox, with the library for Sofdec films
- [CRI SDK 1.10 for the PlayStation 2, patch 5](https://archive.org/download/cri-sdk/CRISDK_ps2_110_patch5.zip)

None of them was opened for this page.

## Related formats

- [MPEG transport stream](../m/mpeg-transport-stream.md)
- [MPEG-1 video](../m/mpeg-1-video.md) and [MPEG-2 video](../m/mpeg-2-video.md), the codes of the pictures
- [CRI Sofdec2 USM](../c/cri-sofdec2-usm.md), the follower of Sofdec

## Technical specification

Numbers have the high byte first. Everything starts with 0, 0, 1 and a byte:

| Byte | Meaning |
| --- | --- |
| 0xBA | pack: time and speed. MPEG-1: 8 more bytes, the first with the upper bits 0010. MPEG-2: 10 more bytes, the first with the upper bits 01, the last with the size of a filling in its lower 3 bits |
| 0xBB | list of the tracks: size (2), data |
| 0xBC | table with the kinds of the tracks (MPEG-2): size (2), data |
| 0xBD | own data 1: size (2), data. AC-3 sound and subtitles on DVD, Sony's sound |
| 0xBE | filling: size (2), data |
| 0xBF | own data 2: size (2), data |
| 0xC0 to 0xDF | sound: size (2), data |
| 0xE0 to 0xEF | pictures: size (2), data |
| 0xB9 | end |

**Data of a track in MPEG-2:** 2 bytes with flags (the first has the upper bits 10, the upper two bits of the second one tell about times: 2 one, 3 two), size of the head data (1), head data, then the piece of the track.

In **MPEG-1:** filling with 0xFF, then 2 bytes if the upper bits are 01, then a time (5 bytes, upper bits 0010), two times (10, 0011) or 0x0F.

A **time** has 33 bits in units of 1/90000 second: 4 bits kind, 3 bits, 1, 15 bits, 1, 15 bits, 1.

**PSS.** Sound is in own data 1. At its start stands a head with the low byte first: `SShd`, 24 (4), kind (4: 0 plain with the high byte first, 1 plain with the low byte first, 2 ADPCM of the PlayStation 2), samples in a second (4), channels (4), bytes of one channel before the next (4, 512), start and end of a loop (4, 4), then `SSbd`, the size of the sound (4) and the sound.

**PMF.** The head is followed by a normal stream.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `PSMF` |
| 4 | 4 | version as text |
| 8 | 4 | size of the head: the stream starts there |
| 12 | 4 | size of the stream |
| 0x80 | 2 | number of tracks |
| 0x82 | 16 each | tracks |

A track: number as in the stream (1), second number for own data (1), 2 bytes, place (4) and number (4) of the entries of a list for seeking. For pictures the width and the height follow, divided by 16 (1 each).

**PAMF.** `PAMF`, version `0040` or `0041`, size of the head (4) and of the stream (4), both in units of 2048 bytes. At 0x50 follow times, speed and the tracks, 48 bytes each.

**Sofdec.** A piece of own data 2 near the start has the text `Sofdec`. The sound tracks are in ADX, not in MPEG.

## Open questions and notes

- The part on MPEG-1 comes from FFmpeg's reader. ISO/IEC 11172-1 wasn't opened.

## Sources

- Date: no source
- [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0)
- [`mpeg.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mpeg.c)
- [PSS](https://rewiki.miraheze.org/wiki/PlayStation_PSS_Video)
- [PAMF](https://rewiki.miraheze.org/wiki/PlayStation_Advanced_Movie_Format_PAM_PAMF)
- [`scePsmf.cpp`](https://github.com/hrydgard/ppsspp/blob/6b88fce24877c1cbb3f2edca38ee6a41e4fc0ac5/Core/HLE/scePsmf.cpp)
- [`cellPamf.h`](https://github.com/RPCS3/rpcs3/blob/127867be7ace3eb40b2bdc0ac0b2e75bfedce18b/rpcs3/Emu/Cell/Modules/cellPamf.h)
