---
id: quicktime-vr-panorama
name: "QuickTime VR panorama"
also_known_as: ["QTVR"]
kinds: ["document, catalogue or container"]
extensions: ["mov"]
mime_types: []
platforms: []
developers: ["Apple"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["qtvrPano"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# QuickTime VR panorama

A view in all directions that the viewer can turn around in, made of photos joined together. It was a part of Apple's QuickTime from 1995, and is stored as a QuickTime film.

## How to recognise it

A QuickTime file (`.mov`) with a special track. According to dexvert's converter, the track's type is `STpn` in version 1 and `qtvr` in version 2.

Names other tools give it: `qtvrPano`.

## Versions and variants

| Version | Track type | Source |
|---|---|---|
| 1 | `STpn` | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/qtvr2pano/qtvr2pano.py) |
| 2 | `qtvr`, with a `pano` track | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/qtvr2pano/qtvr2pano.py) |

Both come from a converter whose own file says that it was written by AI. No other source was found.

## What opens it

| Program | What it does |
|---|---|
| [FreePV](https://freepv.sourceforge.net/) (last release 2009) | shows panoramas, but not files with several places |
| qtvr2pano (Python) | turns panoramas into flat pictures. Its own file says that it was written by AI |
| [qtvr2erect](https://metacpan.org/pod/qtvr2erect) (Perl) | turns panoramas into flat pictures. The site does not allow automatic visits, so the link was not checked. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Apple that is still online.

- [Wikipedia: QuickTime VR](https://en.wikipedia.org/wiki/QuickTime_VR)

## Samples

- [dexvert samples: qtvrPano](https://sembiance.com/fileFormatSamples/image/qtvrPano/)

## Original software

None recorded yet.

## Related formats

- [QTIF](../q/qtif.md): one still picture from QuickTime
- [QuickTime VR object movie](../q/quicktime-vr-object.md): the other kind of QuickTime VR film

## Technical specification

The panorama is one long picture. It is cut into tiles, and the tiles are the pictures of a film track, packed with a method such as Cinepak. A file can have several places ("nodes") with links between them. There are also object films, in which a thing is turned instead of the viewer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/QuickTime_VR>
- <https://freepv.sourceforge.net/>
- [dexvert: `bin/qtvr2pano/qtvr2pano.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/qtvr2pano/qtvr2pano.py)
- <https://metacpan.org/pod/qtvr2erect>
