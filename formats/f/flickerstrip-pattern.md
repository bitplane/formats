---
id: flickerstrip-pattern
name: "Flickerstrip Lightwork pattern"
also_known_as: ["Lightwork pattern"]
kinds: ["animation"]
extensions: ["pattern"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android", "iOS"]
developers: ["Flickerstrip"]
first_released: "<=2015"
date_basis: "sourced limit: the first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Flickerstrip Lightwork pattern

Light patterns for Flickerstrip, a strip of coloured LED lights with a small computer. A pattern gives the colour of each light at each moment.

## How to recognise it

Text. Files begin with `name:` or with `pixels:`, by TrID definitions made from 6 and 4 files. The samples opened here begin with `name:`.

## Versions and variants

| Kind | What follows the first lines |
|---|---|
| code | JavaScript that works out the colours |
| data | fields such as `PIXELDATA`, `PALETTE`, `PIXELS` and `FRAMES`; from TrID, no sample seen |

## What opens it

| Program | What it does |
|---|---|
| [FlickerstripApp](https://github.com/Flickerstrip/FlickerstripApp) | the program for the lights, with source |

## Documentation

- [FlickerstripApp, `Pattern.js`](https://github.com/Flickerstrip/FlickerstripApp/blob/d7c727ffee7aac001a572d3555defcc931a4a4fb/src/shared/Pattern.js): the parts of a pattern
- [TrID: Lightwork Pattern](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pattern-lw.trid.xml) and [the kind with the name first](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pattern-lw-nf.trid.xml): the first bytes

## Samples

- [`Scan.pattern`](https://github.com/Flickerstrip/FlickerstripApp/blob/d7c727ffee7aac001a572d3555defcc931a4a4fb/patterns/base/Scan.pattern) and [`FireCrawl.pattern`](https://github.com/Flickerstrip/FlickerstripApp/blob/d7c727ffee7aac001a572d3555defcc931a4a4fb/patterns/flickerstrip/FireCrawl.pattern); the source has more in the same folders

## Original software

- [FlickerstripApp 0.7.0](https://github.com/Flickerstrip/FlickerstripApp/releases/tag/v0.7.0), October 2016, for Windows, macOS, Linux and Android
- [FlickerstripApp 0.5.4](https://github.com/Flickerstrip/FlickerstripApp/releases/tag/v0.5.4), February 2016, also for iOS

## Related formats

None known.

## Technical specification

A sample has the line `name:`, in some files a line `type:javascript`, an empty line, and then the code. The code sets the number of lights (`pixels`), the number of steps (`frames`) and the speed (`fps`). A function `render` gets the number of the light and of the step, and gives back red, green and blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: [first release of FlickerstripApp](https://github.com/Flickerstrip/FlickerstripApp/releases/tag/v0.1.0), 13 November 2015
- Platform: [releases of FlickerstripApp](https://github.com/Flickerstrip/FlickerstripApp/releases)
- [FlickerstripApp, `Pattern.js`](https://github.com/Flickerstrip/FlickerstripApp/blob/d7c727ffee7aac001a572d3555defcc931a4a4fb/src/shared/Pattern.js)
- [TrID: Lightwork Pattern](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pattern-lw.trid.xml)
- [the kind with the name first](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pattern-lw-nf.trid.xml)
