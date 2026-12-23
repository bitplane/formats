---
id: age-of-empires-graphics-file
name: "Age of Empires Graphics File"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["slp"]
mime_types: []
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Age of Empires Graphics File"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["slpImage"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Age of Empires Graphics File

Age of Empires Graphics Files are a way of storing graphics for the PC game Age of Empires. They are usually found archived inside of another file like a [Data Resource File](https://fileformats.archiveteam.org/wiki/Data_Resource_File). They can store multiple frames for animation, and simple chroma keying so that graphics can be drawn with different colors to represent different teams within the game.

__TOC__

## How to recognise it

Names other tools give it: `SLP Image`, `Age of Empires Graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| openage | decodes the picture: hand-written reader and format notes for versions 2.0N, 3.0, 4.0X, 4.1X and 4.2P |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: https://github.com/SFTtech/openage/blob/master/doc/media/slp-files.md

### More links

- [A command line tool for extracting slp files](http://artho.com/age/files/slpcnvt.html)
- [SLP Studio](http://aoe.heavengames.com/dl-php/showfile.php?fileid=1714)
- [How to use SLP Studio](http://aoe.heavengames.com/siegeworkshop/graphicslpediting/)

## Samples

- [dexvert samples: slpImage](https://sembiance.com/fileFormatSamples/image/slpImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The following information was retrieved from: <https://web.archive.org/web/20130411064914/http://www.digitization.org/wiki/index.php/SLP>

The first item in an SLP file is the header, of the following format:

```
struct file_header {
  char  version[4];
  long  num_frames;
  char  comment[24];
}
```

- `version`: Given as a string, usually `"2.0N"`.
- `num_frames`: Total number of frames in the SLP.
- `comment`: The string `"ArtDesk 1.00 SLP Writer"`.

Following is frame information, one of the following structures for each frame (see `num_frames` above):

```
struct frame_info {
  unsigned long	cmd_table_offset;
  unsigned long	outline_table_offset;
  unsigned long	palette_offset;
  unsigned long	properties;
  long	width;
  long	height;
  long	hotspot_x;
  long	hotspot_y;
}
```

- `properties`: This value is suspected to change which palette the SLP uses, but the possible options seem to be the same so this has never been confirmed.
- `hotspot_x` and `hotspot_y`: These points set the hotspot of a frame, which is the "center" of the unit. A unit's coordinates in a scenario specify the location of this pixel.

#### Per-frame data

The following data are repeated as a whole for each frame.

The first data are edge structures, one for each row. To conserve disk space, commands (see below) are only included for the necessary area, and these edges specify the blank space surrounding a unit. Rows that do not have any data in them (i.e completely transparent) will have left and right values of `0x8000`. There are no "End of Row" command bytes for these rows.

```
struct rowedge {
  short left, right;
}
```

Following are an array of longs, specifying the offset for the commands (see below) for each row. These are not actually necessary as the commands can be read sequentially, but can be used for checking purposes.

After the array is the command data itself. Each command is a single-byte integer followed by command-specific data. To make the data very compact, the command byte sometimes also contains the command-specific data. For example, the Color List command (0x00) only uses the least-significant bits to specify the command type and the rest of the byte is the number of palette indices to follow.

The following are the known commands:

| Value | Command name | Pixel count | Description |
|---|---|---|---|
| `0x00` | Color list | `>>2` | An array of palette indices. This is about as bitmap as it gets in SLPs. |
| `0x01` | Skip | `>>2 or next` | The specified number of pixels are transparent. |
| `0x02` | Big color list | `>>4 * 256 and next` | An array of palette indexes. Supports a greater number of pixels than the above color list. |
| `0x03` | Big skip | `>>4 * 256 and next` | The specified number of pixels are transparent. Supports a greater number of pixels than the above skip. |
| `0x06` | Player color list | `>>4 or next` | An array of player color indexes. The actual palette index is given by adding ([player number] * 16) + 16 to these values. |
| `0x07` | Fill | `>>4 or next` | Fills the specified number of pixels with the following palette index. |
| `0x0A` | Player color fill | `>>4 or next` | Same as above, but using the player color formula (see Player color list). |
| `0x0B` | Shadow transparent | `>>4 or next` | Specifies the shadow for a unit, but most SLPs do not use this. |
| `0x0E` | Shadow player | `next` | Unknown. |
| `0x0F` | End of row | `0` | Specifies the end of commands for this row. |
| `0x4E` | Outline | `1` | When normally drawing a unit, this single pixel acts normally. When the unit is behind something, this pixel is replaced with the player color. |
| `0x5E` | Outline span | `next` | Same function as above, but supports multiple pixels. |

Possible pixel count values:

| `Next byte` | Stored in the next byte. |
|---|---|
| `>>2` | Command byte right-shifted 2 bits. |
| `>>4 or next` | Either the command byte right-shifted 4 bits or in the next byte if the former is 0. |
| `>>2 or next` | Either the command byte right-shifted 2 bits or in the next byte if the former is 0. |
| `>>2 * 256 and next` | The command byte right-shifted 2 bits and then added to the next byte's value. |
| `>>4 * 256 and next` | The command byte right-shifted 4 bits and then added to the next byte's value. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Age_of_Empires_Graphics_File>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Age_of_Empires_Graphics_File), CC0
- [dexvert: `src/format/image/slpImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/slpImage.js)
- `sources/p3/slp/slp.pyx` (survey file; public link needed) (github.com/SFTtech/openage)
- `sources/p3/misc/openage_slp.md` (survey file; public link needed)
