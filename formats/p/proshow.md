---
id: proshow
name: "ProShow show"
also_known_as: ["PSH", "PPR"]
kinds: ["document, catalogue or container", "animation"]
extensions: ["psh", "ppr"]
mime_types: []
platforms: ["Windows"]
developers: ["Photodex"]
first_released: "<=2004"
date_basis: "sourced limit: a package of ProShow Gold"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# ProShow show

Slide shows made with ProShow by Photodex. A show has pictures, films and music, with movements and with ways of passing from one picture to the next. The file says what is shown and how.

## How to recognise it

The first line is a text:

- a show (`.psh`) starts with `Photodex(R) ProShow(TM) ` and has the words `Show File Version` in it
- a workspace (`.ppr`) starts with `Photodex(R) ProShow(TM) Workspace File Version=`

## Versions and variants

The first line gives the version of the file. Which versions exist isn't known.

## What opens it

| Program | What it does |
|---|---|
| ProShow (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/psh.trid.xml) of the show, made from 33 files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/ppr.trid.xml) of the workspace, made from 4 files

## Samples

None recorded yet.

## Original software

- [ProShow Gold](https://archive.org/details/tucows_293514_ProShow_Gold) (2004) for Windows. The package was not unpacked for this page.
- [Maker's page on ProShow Gold](https://web.archive.org/web/20041231035151/http://www.photodex.com:80/products/proshowgold/) of December 2004, in the Wayback Machine

## Related formats

None known.

## Technical specification

Both files are texts at least at the start, with values in the form `name=value`. These names are in all 33 shows (small and capital letters aren't told apart): `outputImageSizeX`, `outputImageSizeY`, `outputQuality`, `videoSizeX`, `videoSizeY`, `videoBitrate`, `videoFramerate`, `displaySizeX`, `displaySizeY`, `loopRestart`, `allowPlay`, `allowQuit`, `allowCopy`, `ctaLabel` and `filename`. The words `shows` and `menu` are in a workspace, so it probably holds a list of shows and the menu of a disc.

## Open questions and notes

- Find a show and write down its names and values

## Sources

- The date: [ProShow Gold](https://archive.org/details/tucows_293514_ProShow_Gold)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/psh.trid.xml)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/ppr.trid.xml)
