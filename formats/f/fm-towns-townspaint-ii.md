---
id: fm-towns-townspaint-ii
name: "FM Towns TownsPaint II"
also_known_as: []
kinds: ["raster"]
extensions: ["pii"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "<=1994"
date_basis: "sourced limit: a disc with samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["townsPaintII"]
opened_by: "original software"
status: researched
needs: ["date", "documentation", "specification", "reverse engineering"]
---

# FM Towns TownsPaint II

The picture format of TownsPaint II, a paint program for the FM Towns, a Japanese computer by Fujitsu.

## How to recognise it

Extension `.pii`. Files begin with `PII TownsPaintII` and a version, such as `V1.1L10` or `V2.1L10`.

## Versions and variants

Versions 1 and 2 are known by their signatures (TrID).

## What opens it

| Program | What it does |
|---|---|
| TownsPaint II (FM Towns, closed) | the program itself. The text with the samples below says to look at them with it |

No open reader was found.

## Documentation

None found yet.

## Samples

- [dexvert samples: townsPaintII](https://sembiance.com/fileFormatSamples/image/townsPaintII/)
- [FM Towns Free Software Collection 9](https://archive.org/details/fm-towns-free-software-collection-9) (1994) at the Internet Archive has two pictures, `ROTEN.PII` and `YOKAZE.PII`, in the folder `GRAPHICS/SONOTA/PI`, with a short text by the person who drew them

## Original software

- [Towns Paint II V1.1 L10](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20II%20V1.1%20L10%20%28Japan%29.7z) (17.4 MB), a 7z archive with an image of the CD, in a [set of FM Towns discs](https://archive.org/details/noaen-redump-fujitsu-fm-towns) at the Internet Archive. Its version is the one that the older kind of file names in its first bytes

## Related formats

- [TownsPAINT picture](../t/townspaint-picture.md): the older program

## Technical specification

Not written yet.

## Open questions and notes

- The maker is that of TownsPAINT, the first version
- sizes from 54 to 411 KB
- no reader found in deark, RECOIL, abydos, wuimg, XnView or PNGCrushCS's lists

## Sources

- Date: [FM Towns Free Software Collection 9](https://archive.org/details/fm-towns-free-software-collection-9), whose samples are of 16 November 1994
- [Set of FM Towns discs](https://archive.org/details/noaen-redump-fujitsu-fm-towns): list of its files
- [dexvert: `src/format/unsupported.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/unsupported.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (TownsPaint II (v1))
- Maker: [FM Towns Super Book](https://archive.org/details/FMTOWNSSUPERBOOK1992), 1992, in Japanese, which counts TownsPAINT among Fujitsu's own software
