---
id: quicktime-vr-object
name: "QuickTime VR object movie"
also_known_as: ["QTVR object"]
kinds: ["animation"]
extensions: ["mov"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Apple"]
first_released: "1995"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# QuickTime VR object movie

A film of an object photographed from all sides. In the player you turn the object with the mouse, and the film jumps to the right frame. It is a QuickTime film with notes on how the frames are arranged. The other kind of QuickTime VR film is the [panorama](../q/quicktime-vr-panorama.md).

## How to recognise it

A QuickTime film. In version 1.0 the user data has an entry `NAVG`. In version 2 there is a track of the type `obje` with an `obji` record.

## Versions and variants

| Version | Where the arrangement is stored |
|---|---|
| 1.0 | user data `NAVG` |
| 2.x | an object track |

## What opens it

| Program | What it does |
|---|---|
| QuickTime Player, by Apple | the original player; shows and turns the object |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Apple: QuickTime VR file format](https://developer.apple.com/documentation/quicktime-file-format/quicktime_vr_file_format), with the [object sample atom](https://developer.apple.com/documentation/quicktime-file-format/object_sample_atom)
- [Apple: VRMakeObject](https://developer.apple.com/library/archive/samplecode/vrmakeobject.win/Listings/VRMakeObject_h.html), sample source code that writes both versions
- [Apple QuickTime VR User's Manual](https://archive.org/details/quick-time-vr-users-manual) (1997), for the program QuickTime VR Authoring Studio: how object movies are made and which settings they have

## Samples

- [VR2.mov](https://archive.org/details/QuickTimeVRobject) (2,759,160 bytes): a small object made in 3D, by the description of the person who shared it
- [Raven Shield: Medium Armor](https://archive.org/details/rs_mediumarmor_hi) (2002) is a QuickTime VR film of a piece of equipment from a game, and may be an object movie. It was not opened

## Original software

- [QuickTime VR Authoring Tools](https://archive.org/details/quicktime-vr-authoring-tools-cd-rom-july-1995) (Apple, July 1995), a CD for the Macintosh. Its films play on Macintosh and Windows. The ZIP file holds an image of the disc

It was not opened for this page. No copy of the later QuickTime VR Authoring Studio was found.

## Related formats

- [QuickTime VR Panorama](../q/quicktime-vr-panorama.md)
- [QTIF](../q/qtif.md)

## Technical specification

The frames of the film are a table: columns for the turns to the side and rows for the tilt. Apple's sample code starts from 36 columns and 13 rows. The `NAVG` entry holds, in this order:

- version (1), columns, rows, a reserved value, pictures at each position, length of a frame, kind of film and delay, 16 bits each;
- field of view, start and end of the turn, end and start of the tilt, and the position at the beginning, 32 bits each.

Version 2 has the same values as floating-point numbers, and more.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/QuickTime_VR> (QuickTime VR came out in 1995), and [Apple's CD of July 1995](https://archive.org/details/quicktime-vr-authoring-tools-cd-rom-july-1995)
- <https://developer.apple.com/library/archive/samplecode/vrmakeobject.win/Listings/VRMakeObject_h.html>
- <https://developer.apple.com/documentation/quicktime-file-format/object_sample_atom>
