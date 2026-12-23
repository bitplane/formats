---
id: xnview-frame
name: "XnView Frame"
also_known_as: []
kinds: ["animation"]
extensions: ["xnf"]
mime_types: []
platforms: []
developers: []
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "XnView Frame"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# XnView Frame

XnView Frame (.xnf) is a file that contains a reference to an external video file, and a frame in that file. In most or all cases, it contains a snapshot image of that frame. It is associated with the [XnView](https://fileformats.archiveteam.org/wiki/XnView) graphics software (at least XnView MP).

An XNF file can be created by playing a video file in XnView MP, pausing it, right-clicking on it, and selecting "Extract current frame" from the menu.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any JPEG reader | decodes the picture: "a standard JFIF/JPEG file" |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- XnView MP: Refer to [XnView](https://fileformats.archiveteam.org/wiki/XnView).

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

An XNF file is a standard [JFIF](../j/jfif.md)/[JPEG](../j/jpeg.md) file containing a still image of the relevant frame. It also has embedded [XMP](https://fileformats.archiveteam.org/wiki/XMP)+[RDF](https://fileformats.archiveteam.org/wiki/RDF) metadata containing the video file's name, and a frame number. The metadata includes an attribute similar to the following:
 xmlns:xnvmp="<http://ns.xnview.com/xnf/1.0/">

There might be other XNF formats. The original proposal<https://newsgroup.xnview.com/viewtopic.php?t=29541> was different.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XnView_Frame), CC0
