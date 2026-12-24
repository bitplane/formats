---
id: audio-video-interleave
name: "Audio Video Interleave (AVI)"
also_known_as: ["AVI", "Video for Windows"]
kinds: ["video", "animation"]
extensions: ["avi", "divx"]
mime_types: ["video/x-msvideo"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1992"
date_basis: "sourced: Video for Windows came out in November 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Audio Video Interleave (AVI)

The film format of Windows from 1992 on. It only sets the frame: the pictures inside can be packed in hundreds of ways, among them many old ones that are used in no other place.

## How to recognise it

`RIFF` at the start and `AVI ` at offset 8.

## Versions and variants

- AVI 1.0: one part `RIFF`
- OpenDML (AVI 2.0): further parts `RIFF` with `AVIX` at 8, and larger lists of pictures

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it with most of the packings |
| [VirtualDub](https://www.virtualdub.org/) | shows and cuts it under Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Microsoft, [AVI RIFF File Reference](https://learn.microsoft.com/en-us/windows/win32/directshow/avi-riff-file-reference), [main header](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/Aviriff/ns-aviriff-avimainheader), [stream header](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/avifmt/ns-avifmt-avistreamheader) and [index](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/Aviriff/ns-aviriff-avioldindex): official description of AVI 1.0
- FFmpeg, [`avidec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/avidec.c): reader

## Samples

None recorded yet.

## Original software

- Video for Windows by Microsoft

## Related formats

- [Imagination Pilots Matte Animation](../i/imagination-pilots-matte.md) and [Karl Morton's Video Codec](../k/karl-morton-video.md) are packings that are found in this format.
- Codes of Microsoft: [Microsoft Video 1](../m/microsoft-video-1.md), [Microsoft RLE](../m/microsoft-rle-video.md), [Microsoft MPEG-4 and Windows Media Video 7 and 8](../m/ms-mpeg4-video.md)
- Codes of Intel: Indeo [2](../i/indeo-2.md), [3](../i/indeo-3.md), [4](../i/indeo-4.md), [5](../i/indeo-5.md)
- Codes without loss: [Huffyuv](../h/huffyuv.md), [Lagarith](../l/lagarith.md), [Ut Video](../u/ut-video.md), [MagicYUV](../m/magicyuv.md), [FFV1](../f/ffv1.md), [TechSmith Screen Codec](../t/techsmith-screen-codec.md)
- Others: [Cinepak](../c/cinepak.md), [Motion JPEG](../m/mjpeg-video.md), [MPEG-4 Visual](../m/mpeg-4-visual.md), [On2 VP3](../v/vp3-video.md), [On2 VP6](../v/vp6-video.md), [On2 VP7](../v/vp7-video.md)

## Technical specification

Numbers have the low byte first. The file is made of parts: name (4), size of the data (4), data, filled up to an even place. A `LIST` has a name of its own (4) in front of its parts, which counts in the size.

```
RIFF 'AVI '
  LIST 'hdrl'
    avih           head of the file
    LIST 'strl'    once for each track
      strh         head of the track
      strf         kind of the data
      strd         more data for the packing (can be missing)
      strn         name (can be missing)
  LIST 'movi'      the pictures and the sound
  idx1             list of them (can be missing)
```

**`avih`** (56 bytes, 4 for each number): microseconds for a picture, highest number of bytes in a second, filling, flags, number of pictures, number of pictures by which the sound runs ahead, number of tracks, size of a buffer, width, height, 16 unused bytes. Flags: 0x10 there is a list, 0x100 pictures and sound are mixed. Others tell that the list gives the order of showing, that the file was made for recording, or that it is protected by copyright.

**`strh`** (56 bytes):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `vids` pictures, `auds` sound, `mids` MIDI, `txts` text |
| 4 | 4 | name of the driver for the packing |
| 8 | 4 | flags. 0x10000: the palette changes |
| 12 | 2, 2 | priority, language |
| 16 | 4 | by how many pictures the sound runs ahead of them in the file |
| 20 | 4 | scale |
| 24 | 4 | rate. Rate / scale is the number of pictures in a second |
| 28 | 4 | start |
| 32 | 4 | length, in units of the scale |
| 36 | 4 | size of a buffer |
| 40 | 4 | quality |
| 44 | 4 | size of a sample, 0 if they differ |
| 48 | 2 × 4 | place on the screen: left, top, right, bottom |

**`strf`** for pictures is the head of a bitmap, 40 bytes: size (4), width (4), height (4), planes (2), bits of a pixel (2), **packing (4 letters)**, size of a picture (4), two resolutions (4, 4), number of colours (4), important colours (4). Then the palette: blue, green, red, 0. Some packings put data of their own behind the 40 bytes. For plain pictures the packing is 0, the bottom row comes first, rows are filled to a multiple of 4 bytes, and colours stand as blue, green, red.

For sound it is the head of a WAV file: format (2), channels (2), samples in a second (4), bytes in a second (4), size of a block (2), bits of a sample (2), size of further data (2), further data.

**`movi`** has parts whose names begin with the number of the track (2 digits, from `00`) and end with `db` (plain picture), `dc` (packed picture), `wb` (sound) or `pc` (change of the palette: first colour (1), number of colours (1, 0 for 256), flags (2), then red, green, blue, 0). They can be grouped in lists called `rec `. A packed picture of the size 0 means that the last one stays.

**`idx1`** has 16 bytes for each part: name (4), flags (4, 0x10 key picture), place (4), size (4). The place counts from the name `movi`. In some files it counts from the start of the file.

**OpenDML** has lists of its own (`indx` in the head of a track, `ix00` and so on between the pictures) and `dmlh` with the full number of pictures in a list `odml`.

## Open questions and notes

- The OpenDML part comes from FFmpeg's reader. The paper of the OpenDML group wasn't opened.
- Which packing is used is told by the four letters in `strf`. Those in `strh` can differ.
- AVI has no order of showing. Packings with pictures from two sides (B) need tricks in it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Audio_Video_Interleave>
- [AVI RIFF File Reference](https://learn.microsoft.com/en-us/windows/win32/directshow/avi-riff-file-reference)
- [main header](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/Aviriff/ns-aviriff-avimainheader)
- [stream header](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/avifmt/ns-avifmt-avistreamheader)
- [index](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/api/Aviriff/ns-aviriff-avioldindex)
- [`avidec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/avidec.c)
