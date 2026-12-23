---
id: imagic-film-picture
name: "Imagic Film/Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["ic1", "ic2", "ic3"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Imagic Film/Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagic"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Imagic Film/Picture

An Imagic picture is a raster graphic in a format used by the Atari ST series in conjunction with animation. It can be compressed or not, and low, medium, or high-res. The file extension .ic1 is used for low-res, .ic2 for medium, and .ic3 for high. Compressed image data may also be "delta compressed", where it is stored as a set of differences from a reference image (in a separate file named within the headers of the current one). This is commonly used for animation frames.

## How to recognise it

Files start with the [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) string `IMDC`. The following word is 0, 1, or 2 for low, medium, and high-res respectively.

Names other tools give it: `Imagic picture/animation bitmap`.

## Versions and variants

| Extension | Size | Byte at offset 5 | Source |
|---|---|---|---|
| `.ic1` | low | 0 | AtariForumWiki |
| `.ic2` | medium | 1 | AtariForumWiki |
| `.ic3` | high | 2 | AtariForumWiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed files that stand alone; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: Imagic](https://temlib.org/AtariForumWiki/index.php/Imagic_Film/Picture_file_format): the full layout

## Samples

- [dexvert samples: imagic](https://sembiance.com/fileFormatSamples/image/imagic/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From the AtariForumWiki: big-endian. `IMDC`, the resolution, 16 colours, a date and time, the name of another picture, the length, and a byte that is 1 if the data is packed. The packing uses a special byte before runs. A picture can also take parts from the other picture that it names.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Imagic_Film/Picture), CC0
- [recoil: `recoil.fu` line 13125](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13125)
- [AtariForumWiki: Imagic](https://temlib.org/AtariForumWiki/index.php/Imagic_Film/Picture_file_format)
