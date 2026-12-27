---
id: photoshop-thumbnail-cache
name: "Photoshop Thumbnail Cache"
also_known_as: []
kinds: ["raster"]
extensions: ["md0", "tb0", "bc", "bct"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "~2002"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "Photoshop Thumbnail Cache"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Photoshop Thumbnail Cache

Photoshop Thumbnail Cache refers to a family of thumbnail cache files created by utilities related to [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop), including Photoshop's File Browser, and Adobe Bridge.

Known filenames:
 AdobeP8M.md0
 AdobeP8T.tb0
 AdobeP8P.tb0
 Adobe Bridge Cache.bc
 Adobe Bridge Cache.bct

## How to recognise it

Some or all "AdobeP8M.md0" files begin with ASCII "`atem`".

Some or all "AdobeP8T.tb0" and "Adobe Bridge Cache.bc" files begin with "`hcac`".

Some or all "AdobeP8P.tb0" and "Adobe Bridge Cache.bct" files begin with "`lnbt`".

TrID adds that Bridge's `.bct` files continue with `02`, zeros and `ffmt` after `lnbt`.

## Versions and variants

| Names | Program |
|---|---|
| start with `AdobeP8` | Photoshop's File Browser. The 8 fits Photoshop CS of October 2003, the eighth version. That is a guess |
| start with `Adobe Bridge Cache` | Adobe Bridge, which took the place of the File Browser in Photoshop CS2, April 2005 |

## What opens it

| Program | What it does |
|---|---|
| Photoshop's File Browser, Adobe Bridge | make and use these files |

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Digit 71, disc 1](https://archive.org/details/digit-uk-071-disc-1-2004), UK, 2004: trial version of Photoshop CS as `Demos/AdobePhotoshopCS.zip` (159 MB)
- [One Click 27](https://archive.org/details/onck-027-01), 2005: trial version of Photoshop CS2 as `Photoshop CS2/Photoshop CS2.exe` (301 MB)

Both programs were for Windows and the Mac.

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1078](https://github.com/Hawkynt/PNGCrushCS/issues/1078)

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_Photoshop>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Photoshop_Thumbnail_Cache), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Photoshop Thumbnail Cache; Adobe Bridge cache)
- [Wikipedia: Adobe Photoshop](https://en.wikipedia.org/wiki/Adobe_Photoshop) and [Adobe Bridge](https://en.wikipedia.org/wiki/Adobe_Bridge): versions and dates
