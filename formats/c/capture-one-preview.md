---
id: capture-one-preview
name: "Capture One preview (COP)"
also_known_as: ["Capture One proxy"]
kinds: ["raster"]
extensions: ["cop"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Phase One", "Capture One"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "MIME type"]
---

# Capture One preview (COP)

Preview that Capture One, a program for camera raw files, makes of each photo so that it shows quickly. It lies in the folder `CaptureOne/Cache/Proxies` and can be deleted: the program makes it again.

## How to recognise it

TrID found this in 20 files: 12 zero bytes, then hex `47 CA 06 00 1B`. This is a weak sign, taken from files and not from a description.

## Versions and variants

- Since version 16.3 there is a new kind of preview that takes less space. The older one can still be chosen in the settings
- `.cof`, in the same folder: which parts of the photo are sharp
- `.cot`, in `CaptureOne/Cache/Thumbnails`: small pictures

## What opens it

| Program | What it does |
|---|---|
| Capture One | makes and shows them |

## Documentation

- [What's inside the CaptureOne folder](https://support.captureone.com/hc/en-us/articles/360002862137): the maker's list of the files
- [Settings: Image tab](https://support.captureone.com/hc/en-us/articles/360002484457): the new kind of preview in version 16.3
- [TrID, Capture One Proxy](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cop-co.trid.xml): first bytes

## Samples

None recorded yet.

## Original software

- [Capture One for the Mac, 3.7.9 to 15](https://archive.org/details/capture-one-mac): many versions, as disk images
- [Capture One trial](https://www.captureone.com/en/account/download-trial): the maker's present version, 7 days, after signing up

## Related formats

None known.

## Technical specification

Not published, and no open reader was found.

## Open questions and notes

- The photos themselves are camera files, such as [IIQ](../i/iiq.md).

## Sources

- Date: no source
- [What's inside the CaptureOne folder](https://support.captureone.com/hc/en-us/articles/360002862137)
- [Settings: Image tab](https://support.captureone.com/hc/en-us/articles/360002484457)
- [TrID, Capture One Proxy](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cop-co.trid.xml)
