---
id: cfast-disney-animation-studio
name: "CFAST Disney Animation Studio"
also_known_as: ["CFT"]
kinds: ["animation"]
extensions: ["cft"]
mime_types: []
platforms: ["Amiga", "DOS"]
developers: ["Walt Disney Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "CFAST Disney Animation Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["reverse engineering"]
---

# CFAST Disney Animation Studio

CFAST is an animated raster graphics format associated with the Disney Animation Studio application for Amiga computers.

## How to recognise it

The file starts with `GUCF`, `LOCK` or `STDY`. `LOCK` marks a film that should not be changed, and `STDY` one of Disney's samples.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CFAST, `.cft` | 1991 | The kind described below | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CFAST) |
| [`.sec`](../d/disney-animation-studio-secure-animation.md) | not found | A different format of the same program | as above |

## What opens it

No open reader for the full picture was found.

### From the ArchiveTeam wiki

- [Disney Animation Studio](https://fileformats.archiveteam.org/wiki/Disney_Animation_Studio)
- [DASFLICK.ARJ](http://cd.textfiles.com/silvercollection/disc2/GRAPHVEW/DASFLICK.ARJ) → FLICK.EXE - Player for MS-DOS

## Documentation

- Notes: .cft structure on the wiki page

### More links

- [Disney Animation Studio on YouTube](https://www.youtube.com/watch?v=qSeYivHZpB8)

## Samples

- [DASFLICK.ARJ](http://cd.textfiles.com/silvercollection/disc2/GRAPHVEW/DASFLICK.ARJ)
- [dexvert samples: disneyCFAST](https://sembiance.com/fileFormatSamples/video/disneyCFAST/)
- [DASFLICK.ZIP](https://www.pcorner.com/list/ANIM/DASFLICK.ZIP/INFO/) - Another copy (the site did not answer; not checked)

## Original software

- [The Animation Studio for the Amiga](https://archive.org/details/dtas-amiga) (1991) at the Internet Archive, with its user guide
- [The Animation Studio for DOS](https://archive.org/details/STUDIO_dos) at the Internet Archive
- [The Animation Studio for DOS, another copy](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990) at the Internet Archive
- [Disney Animation Studio](https://winworldpc.com/product/disney-animation-studio) at WinWorld

Both editions have `.cft` files. The two that were opened for this page are from the DOS edition. The programs were not run.

## Related formats

- [Disney Animation Studio secure animation](../d/disney-animation-studio-secure-animation.md): films of the same program that can only be shown
- [ANIM](../i/iff-anim.md): another film format for the Amiga

## Technical specification

What the ArchiveTeam wiki says:

### Format Specification

There appears to be TWO different formats. One with .cft extension and one with .sec

.cft format:

```
Numbers are stored in big-endian format.

4 bytes - signature 'GUCF', 'LOCK' or 'STDY'
          'LOCK' means the file was meant to be saved as final/non editable.
          'STDY' means the file is one of the Animation Studio Sample files (copyright Disney)

If the signature is 'LOCK' or 'STDY' then a copyright/description message follows
2 bytes string length
n bytes string

Then follows the bitmap header
4 bytes - image width
4 bytes - image height
4 bytes - Amiga screen width (320=lores, 640=hires)
4 bytes - Amiga screen height (200=NTSC, 256=PAL, 400=NTSC interlaced, 512=PAL interlaced)
1 byte - number of bitplanes (1..5) (numColors = 2^bitplanes)

Then follows palette information for the first two colors (if there are more colors, they are specified later in the file)
3 bytes - rgb for color index 0
3 bytes - rgb for color index 1

Then follows an extra block of data of varying length
1 byte - extralen
n bytes (unknown contents)

Then follows the number of frames
4 bytes - numFrames

Frames are compressed individually (frames are NOT delta compressed from the previous frame)
for every frame
   for every bitplane
      4 bytes - compressed size of bitplane
      n bytes - compressed bitplane data (Run length encoding)
   end of every bitplane

   1 byte - numColors in frame
   3*numColors bytes

   1 byte - number of color cycling ranges
   for every range
	1 byte - low color index (0..31)
	1 byte - high color index (0..31)
	6 bytes - unknown
	4 bytes - color cycle Rate
        32 bytes - color cycle color indices ? Seems to always be numbered 0,1,2,3,4...31 (regardless of # bitplanes)
	           I don't know why these are needed, when we have low/high.
   end of every range
end of every frame

At the end of the file, there may also be exposure sheet information ... (TODO)

RLE compression:

Bitplanes are compressed with run length encoding. Each column of words (two bytes) are compressed separately.

2 bytes - code
if code < 0 then the next word is replicated -code+1 times
else code+1 words are copied literally

```

### Exposure sheet

The wiki leaves this part open. It was worked out from two files of the DOS edition, `ARC.CFT` and `SACK-BW.CFT`, and both can be read to the end with it. After the last picture comes the text `XPOS`. Here the numbers have the low byte first, unlike in the rest of the file:

| Size | Meaning |
|---|---|
| 4 | 12 in both files. Not known |
| 2 | number of lines |

Then for each line:

| Size | Meaning |
|---|---|
| 2 | number of the picture to show, counted from 1 |
| 1 | length of the text |
| | a text with commands for the sound, such as `!sfx "squeaks.ins"`. Most are empty |
| 1 | 0. The last line doesn't have it |

The program can also save the sheet in a file of its own, `.xpo`, which starts with `XPOS` as well by [TrID's list](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xpo-das.trid.xml).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Animation_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CFAST_Disney_Animation_Studio), CC0
- <https://archive.org/details/dtas-amiga>
- [The Animation Studio for DOS](https://archive.org/details/STUDIO_dos), for the two files
- [The Animation Studio for DOS, another copy](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990)
- [TrID: exposure sheet](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xpo-das.trid.xml)
