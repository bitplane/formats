---
id: propresenter-presentation
name: "ProPresenter presentation"
also_known_as: ["PRO4", "PRO5", "PRO6", "PRO7"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["pro4", "pro5", "pro6", "pro", "pro6x", "probundle", "proplaylist", "protheme"]
mime_types: []
platforms: ["macOS", "Windows"]
developers: ["Renewed Vision"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ProPresenter presentation

Slides of ProPresenter, a program that shows song texts, pictures and films at church services and events.

## How to recognise it

Versions 4 to 6 are XML with the root element `RVPresentationDocument`. In version 6 `versionNumber` is 600. Files of version 7 are Protocol Buffers without a fixed start. The bundles and playlists of version 7 are ZIP archives.

## Versions and variants

| Version | Layout |
|---|---|
| 4 and 5 | XML in which most data are attributes |
| 6 | XML with other names for the parts |
| 7 | Protocol Buffers |
| `.pro6x` | the bundle of version 6, a presentation with its media |
| `.probundle` | the bundle of version 7: a ZIP archive with one `.pro` file and the pictures, films and sounds it uses |
| `.proplaylist` | a playlist of version 7: a ZIP64 archive with the list in a file `data`, the `.pro` files and their media |

## What opens it

| Program | What it does |
|---|---|
| ProPresenter | makes and opens the files |
| FreeShow | reads versions 4 to 7 |
| ProPresenter-Parser | reads versions 4 to 6 and writes 5 and 6; pictures and shapes are not read |
| propresenter7-php-lib | PHP, reads and writes presentations, bundles and playlists of version 7 |
| propresenter-bundle | Node.js, reads, checks and changes `.pro`, `.probundle` and `.protheme` (themes) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source of ProPresenter-Parser: [elements of version 6](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v6/xml.model.ts), [reader](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v6/parser.ts), [elements of version 5](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v5/xml.model.ts)
- [FreeShow's converter](https://github.com/ChurchApps/FreeShow/blob/9107f605f925970dae4e52cb71cf4c1b4ffb4765/src/frontend/converters/propresenter.ts), for versions 4 to 7
- [Messages of version 7](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/README.md), worked out by a user: [presentation](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/presentation.proto), [cue](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/cue.proto), [slide](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/slide.proto), [graphics](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/graphicsData.proto)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html), with versions 4 to 6
- Notes of propresenter7-php-lib on version 7: [bundle](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_bundle_spec.md), [playlist](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_playlist_spec.md), [song](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_song_spec.md)
- [propresenter-bundle](https://github.com/capitalchurchtech/propresenter-bundle/tree/ccc6aa3961fc93f4d0cff66a93d54f44695701ed), for Node.js

## Samples

None recorded yet.

## Original software

- [ProPresenter](https://renewedvision.com/propresenter/), Renewed Vision

## Related formats

None known.

## Technical specification

### Version 6

From the source of ProPresenter-Parser. The root has `width` and `height` in pixels, `backgroundColor`, the song's title and rights, and `array` elements. The attribute `rvXMLIvarName` tells what an array holds.

| Level | Element |
|---|---|
| array `groups` | `RVSlideGrouping` with `name`, `color`, `uuid` |
| array `slides` | `RVDisplaySlide` with `backgroundColor`, `drawingBackgroundColor`, `enabled`, `label`, `notes`, `UUID` |
| array `displayElements` | the objects of the slide |
| array `cues` | media and actions |
| array `arrangements` | `RVSongArrangement`: the order of the groups, as a list of their `uuid` |

| Object | Contents |
|---|---|
| `RVTextElement` | `NSString` elements in Base64: `PlainText`, `RTFData`, `WinFlowData`, `WinFontData` |
| `RVImageElement` | `source` (address of the file), `scaleSize`, `imageOffset`, `format` |
| `RVShapeElement` | rectangle |
| `RVBezierPathElement` | `RVPoint` elements with `point`, `behindControlPoint`, `frontControlPoint`; `shouldClose`, `isCircle`, `isRectangle` |
| `RVHTMLShapeElement` | web page: `urlString` |

All objects have:

- `RVRect3D`: a text such as `{20 20 0 1880 1040}` for x, y, z, width and height
- `opacity`, `rotation`, `bezelRadius`, `fillColor`, and `drawingFill`, `drawingStroke`, `drawingShadow` as switches
- `shadow`: a text such as `10|0 0 0 1|{1.4, -1.4}` for radius, colour and offset
- `dictionary`: colour and width of the outline

Colours are four numbers from 0 to 1: red, green, blue, opacity. Pictures are not in the file.

### Versions 4 and 5

Objects as in version 6, with other names. In version 4 the slides are in `slides`, straight below the root. In version 5 the arrays are `groups`, `slides`, `displayElements`, `cues` and `arrangements` elements. The place is an element `_-RVRect3D-_position` with `x`, `y`, `z`, `width`, `height`. The text is the attribute `RTFData`, in Base64.

### Version 7

From the message files worked out by a user. The file is one `Presentation` message.

| Message | Fields |
|---|---|
| Presentation | 3 name, 8 background, 11 arrangements, 12 groups of cues, 13 cues |
| Cue | 1 number, 2 name, 10 actions |
| Action | 23 slide, with the slide of a presentation in its field 2 |
| PresentationSlide | 1 slide, 2 notes, 5 transition |
| Slide | 1 elements, 5 background colour, 6 size |
| Slide element | 1 graphics element, 2 and 3 builds |
| Graphics element | 1 number, 2 name, 3 bounds, 4 rotation, 5 opacity, 8 path, 9 fill, 10 outline, 11 shadow, 12 soft edge, 13 text, 15 mirrored, 16 hidden |
| Rect | 1 origin (1 x, 2 y), 2 size (1 width, 2 height) |
| Path | 1 closed, 2 points (1 point, 2 and 3 control points, 4 curved), 3 shape |
| Fill | 1 colour, 2 gradient, 3 media, 4 switched on |
| Text | 5 the text as RTF, 6 vertical alignment |
| Colour | 1 red, 2 green, 3 blue, 4 opacity |

Places and sizes are 64-bit floating point numbers. Colours are 32-bit.

### Bundles and playlists of version 7

From the notes of propresenter7-php-lib.

| | `.probundle` | `.proplaylist` |
|---|---|---|
| Archive | ZIP; the notes call the program's own files deflated in one place, and ZIP64 without compression in another | ZIP64 without compression |
| At the top | one `.pro` file | `data`, a `Playlist` message, and the `.pro` files, each once |
| Media | named with the full path on the computer they came from, with the leading `/` | the same without the leading `/` |

In the archives that ProPresenter writes, the place given for the end record is 98 bytes off, so some ZIP readers refuse them. The PHP library names media in a bundle by the file name alone, and the presentation then points to them with the root `ROOT_CURRENT_RESOURCE`, number 12.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [elements of version 6](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v6/xml.model.ts)
- [reader](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v6/parser.ts)
- [elements of version 5](https://github.com/ChrisMBarr/ProPresenter-Parser/blob/647db4a62e86d32175e55e573666e92d2ef027cd/src/v5/xml.model.ts)
- [FreeShow's converter](https://github.com/ChurchApps/FreeShow/blob/9107f605f925970dae4e52cb71cf4c1b4ffb4765/src/frontend/converters/propresenter.ts)
- [Messages of version 7](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/README.md)
- [presentation](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/presentation.proto)
- [cue](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/cue.proto)
- [slide](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/slide.proto)
- [graphics](https://github.com/greyshirtguy/ProPresenter7-Proto/blob/0307b58e5458f9111bc6a664c30451e1cb7157fc/proto/graphicsData.proto)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)
- [Notes on the bundle](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_bundle_spec.md)
- [Notes on the playlist](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_playlist_spec.md)
- [Notes on the song file](https://github.com/bussnet/propresenter7-php-lib/blob/b2380c9b519cf86f5e96cbf1ce5d0985776e0b8b/doc/formats/pp_song_spec.md)
- [propresenter-bundle](https://github.com/capitalchurchtech/propresenter-bundle/tree/ccc6aa3961fc93f4d0cff66a93d54f44695701ed)
