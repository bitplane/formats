---
id: webp-2
name: "WebP 2"
also_known_as: ["WP2"]
kinds: ["raster"]
extensions: ["wp2"]
mime_types: []
platforms: []
developers: ["Google"]
first_released: "~2020"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "WebP 2"
  pronom: []
  wikidata: ["Q103815271"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# WebP 2

An experiment by Google to find out how much better [WebP](../w/webp.md) could pack pictures. Google says it will not be released as an image format.

## How to recognise it

Files start with signature bytes `f4 ff 6f`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libwebp2 | Google's own library, with `cwp2` to write files, `dwp2` to read them and `vwp2` to show them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libwebp2: README](https://chromium.googlesource.com/codecs/libwebp2/+/HEAD/README.md)

### More links

- <https://chromium.googlesource.com/codecs/libwebp2/>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [WebP](../w/webp.md): the format it grew out of
- [AVIF](../a/avif.md): Google compares it with WebP 2

## Technical specification

No description of the layout was found. Google lists what is new compared with WebP: 10 bits per colour, better packing with and without loss, very small previews, animation and pictures that can be shown while they load.

## Open questions and notes

- The README speaks of November 2020, so the experiment began by then.
- The library can change at any time, so files from different versions may not fit together.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WebP_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WebP_2), CC0
- <https://chromium.googlesource.com/codecs/libwebp2/+/HEAD/README.md>
