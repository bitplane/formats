---
id: pegasus-pic2
name: "Pegasus PIC2"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Pegasus Imaging"]
first_released: "<=1998?"
date_basis: "sourced"
registry_ids:
  just_solve: "Pegasus PIC2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Pegasus PIC2

Pegasus PIC2 (or whatever it's called) is a raster image format associated with some products from Pegasus Imaging Corporation. It is presumably the successor to [Pegasus PIC](../p/pegasus-pic.md), which we'll refer to here as "PIC". 

Like PIC, it is possibly a version of the format/technology named ePIC.

## How to recognise it

PIC2 files start with ASCII signature "`PIC2`". The next byte might always be `0x01`, the type of the first segment.

The string "`JPGE`" appears somewhere near the beginning of the file, with byte `0x05` appearing 5 bytes before it. In known files, it's observed to be at offset 22, but more than likely it's allowed to be somewhere else.

TrID's definition, made from 37 files, looks for `50 49 43 32 01 08 00 00 00 64 00 01 00` at the start.

## Versions and variants

No versions are recorded.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Accusoft PICTools / ImagXpress (commercial SDK) | needs a closed or Windows-only part: vendor SDK that descends from Pegasus Imaging |
| Accusoft PICTools SDK (commercial) | needs a closed or Windows-only part: the SDK guide names the PIC2 file format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Konica PC PictureShow v4 ([pcps4.exe, archived](https://web.archive.org/web/20040213073356/http://www.konica.com:80/downloads/files/pcps4.exe)) reportedly supports the format
- PICPress probably supports it <https://discmaster.textfiles.com/browse/29931/ibm3150-3159/ibm3157.tar/ibm3157/LXTPP383.ZIP>
- Possible decompression code: [elsdec.c from FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/elsdec.c)

(More research needed, to figure out what can decode PIC2.)

## Documentation

### More links

- <https://preservation.tylerthorsted.com/2024/07/05/epic/>

## Samples

- <https://discmaster.textfiles.com/browse/32402/Guide%20to%20Birds%20of%20North%20America%20-%20Version%203%20%5BCornell%20Lab%20of%20Ornithology%5D%20(2001)/Guide_to_Birds_of_North_America_v3_2001.iso/media/photos>
- <https://discmaster.textfiles.com/browse/784/Hooters_Calendar_Girl_Screen_Saver.iso/setup.exe/%25IMAGES2%25> (mildly NSFW)

## Original software

- PICPress, and Konica PC PictureShow 4; Windows; not stated; the format owner's own
- Where: no copy found by title on archive.org
- Best starting point available: only a viewer or converter
- Remark: the wiki says PICPress "probably supports it"

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Not related to [Yanagisawa PIC2](../p/pic2.md).

See also the [PIC](https://fileformats.archiveteam.org/wiki/PIC) disambiguation page.

### Format details

Like PIC, a portion of a PIC2 file resembles [JPEG](../j/jpeg.md) data. But PIC2 does not resemble [BMP](../b/bmp.md) format.

While PIC uses the same fundamental compressed data format as standard JPEG, that's apparently not the case for PIC2.

Except for the first 4 and last 4 bytes, a PIC2 file seems to consist of a sequence of tagged segments. A segment consists of 1 byte for the segment type, then 4 bytes for the data size, then the data. Type 0 marks the end of the sequence.

Technical note: PIC2 apparently uses nonstandard JPEG segment type 0xb9 for its "SOF" segment.

## Open questions and notes

- PNGCrushCS's Pic2 entry reads raw RGB behind a "PIC2" header and gives no source for it, so it is not credited
- Other work: PNGCrushCS open issue #572 (Pegasus PIC (PIC/PIC2 JPEG variants))
- Accusoft's programmer's guide names a header file, PIC2FILE.H, and describes a list of tagged packets that looks like the segments above: one byte of type, four bytes of length, then the data.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pegasus_PIC2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pegasus_PIC2), CC0
- <https://help.accusoft.com/PICTools/ProgrammersReference/Overview.html>
- <https://help.accusoft.com/PICTools/PICToolsAIMToolsProgrammersGuide.pdf>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pegasus PIC2 bitmap)
