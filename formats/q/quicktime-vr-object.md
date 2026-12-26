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
opened_by: "closed program only"
status: researched
needs: ["samples"]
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

## Samples

None found yet.

## Original software

None found yet.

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

- Date: <https://en.wikipedia.org/wiki/QuickTime_VR> (QuickTime VR came out in 1995)
- <https://developer.apple.com/library/archive/samplecode/vrmakeobject.win/Listings/VRMakeObject_h.html>
- <https://developer.apple.com/documentation/quicktime-file-format/object_sample_atom>
