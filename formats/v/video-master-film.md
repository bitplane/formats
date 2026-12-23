---
id: video-master-film
name: "Video Master Film"
also_known_as: ["VideoMaster"]
kinds: ["animation"]
extensions: ["flm", "vid", "vsq"]
mime_types: []
platforms: ["Atari ST", "Amiga"]
developers: ["Microdeal"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Video Master Film"
  pronom: []
  wikidata: ["Q105859898"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Video Master Film

Short films from Video Master, a video capture product by Microdeal for the Atari ST and the Amiga.

## How to recognise it

Files start with the text `VMAS`, followed by the version, such as `1x`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.vid` | not found | Pictures only | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/Video_Master_file_format) |
| `.flm` | not found | Pictures and sound | as above |
| `.vsq` | not found | Pictures, sound and a sequence of keys | as above |

## What opens it

| Program | What it does |
|---|---|
| deark | saves each frame as a picture; leaves out the sound and the sequence |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [AtariForumWiki: Video Master file format](https://temlib.org/AtariForumWiki/index.php/Video_Master_file_format)

## Samples

- <https://archive.org/details/Videomaster_v1.2_1992_Microdeal> → Videomaster_v1.2_1992_Microdeal.adf → VIDEO/DEMO.VSQ
- [dexvert samples: videoMasterFilm](https://sembiance.com/fileFormatSamples/video/videoMasterFilm/)

## Original software

- [Video Master 1.2 for the Amiga](https://archive.org/details/Videomaster_v1.2_1992_Microdeal) (1992)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format Specification

```
               Video Master file format: (VID,FLM & VSQ)
               -----------------------------------------

Header (32 bytes)
size    name            Description
-------------------------------------------------------------------------
long    header          Contains 'VMAS'
word    version         Contains '1x' for version 1.x
word    no_frames       No. of frames of video...
word    frame_rate      Playback rate of video (see table)
long    sample_size     Amount of audio in file... (0=no audio - VID )
word    sample_rate     Sample playback rate (Hz)
word    seq_length      Size of sequence data...  (0=no seq - FLM )
word    no_keys         How many keys there are...
.
.
.
Padded to 32 bytes

Video frames
------------
16 words of palette, 1 word for each colour 0 to 15
(the palette data is in the AMIGA format... xxxxrrrr/ggggbbbb).
8000 bytes of picture per frame, no. of frames in header.

Audio data
----------
8 bit signed samples, size of sample in header.

Sequence data
-------------
No. of bytes given in the header. Each byte represents 1/10s interval.
0 = no event, 128+key = event

Key data
--------
No. of keys as given in the header, each key definition contains the
following:

word    start_frame     First video frame for this key
word    last_frame      Last video frame for this key
word    video_speed     Speed of video for this key (see table)
long    audio_start     Offset to start of audio for this key
long    audio_length    Length of audio for this key
word    audio_rate      Sample speed of this key (Hz) 0=audio off
byte    video_loop      Flag - loop video
byte    audio_loop      Flag - loop audio

Speed of video playback
-----------------------
Value   PAL     NTSC    Units
-------------------------------------
0       25      30      frames/second
1       12      15      frames/second
2       8       10      frames/second
3       6       7       frames/second
4       4       5       frames/second
5       3       3       frames/second
6       2       2       frames/second
7       1       1       frame/second
8       2       2       seconds/frame
9       3       3       seconds/frame
10      4       4       seconds/frame
11      5       5       seconds/frame
12      6       6       seconds/frame
13      7       7       seconds/frame
14      8       8       seconds/frame
15      9       9       seconds/frame
```

## Open questions and notes

- The frames are 160 × 100 pixels in 16 colours, by deark's source.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Video_Master_Film), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/atari-img.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/atari-img.c)
