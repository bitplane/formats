---
id: xnview-frame
name: "XnView Frame"
also_known_as: []
kinds: ["animation"]
extensions: ["xnf"]
mime_types: []
platforms: []
developers: ["XnView"]
first_released: ">=2014"
date_basis: "sourced limit: first proposed in March 2014"
registry_ids:
  just_solve: "XnView Frame"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# XnView Frame

XnView Frame (.xnf) is a file that contains a reference to an external video file, and a frame in that file. In most or all cases, it contains a snapshot image of that frame. It is associated with the [XnView](https://fileformats.archiveteam.org/wiki/XnView) graphics software (at least XnView MP).

An XNF file can be created by playing a video file in XnView MP, pausing it, right-clicking on it, and selecting "Extract current frame" from the menu.

## How to recognise it

A JPEG file with the extension `.xnf`. The text inside has the address `http://ns.xnview.com/xnf/1.0/`.

## Versions and variants

The proposal of March 2014 had a format of its own, which starts with `XNF`. The files that XnView MP writes are JPEG files.

## What opens it

| Program | What it does |
|---|---|
| any JPEG reader | shows the still picture |
| XnView MP | reads and writes |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [Proposal on the XnView forum](https://newsgroup.xnview.com/viewtopic.php?t=29541) (2014); the final format is different

## Samples

None recorded yet.

## Original software

- [XnView MP](https://www.xnview.com/en/xnviewmp/), free for private use

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

An XNF file is a standard [JFIF](../j/jfif.md)/[JPEG](../j/jpeg.md) file containing a still image of the relevant frame. It also has embedded [XMP](https://fileformats.archiveteam.org/wiki/XMP)+[RDF](https://fileformats.archiveteam.org/wiki/RDF) metadata containing the video file's name, and a frame number. The metadata includes an attribute similar to the following:
 xmlns:xnvmp="<http://ns.xnview.com/xnf/1.0/"> (dead link, no archived copy found)

There might be other XNF formats. The original proposal<https://newsgroup.xnview.com/viewtopic.php?t=29541> was different.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://newsgroup.xnview.com/viewtopic.php?t=29541>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XnView_Frame), CC0
- <https://newsgroup.xnview.com/viewtopic.php?t=29541>
