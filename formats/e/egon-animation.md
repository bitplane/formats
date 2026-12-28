---
id: egon-animation
name: "Egon animation"
also_known_as: []
kinds: ["animation"]
extensions: ["egon"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Ulric Eriksson"]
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
needs: ["date", "samples", "specification"]
---

# Egon animation

An animation or presentation made with Egon Animator, the animation program of the free office package Siag Office for Unix. Objects such as lines, rectangles and pictures are put on a stage and told where to be at what time.

## How to recognise it

The files are text. Those of the newer form start with `# Creator: Egon Animator `, according to the TrID definition, which was made from nine files. Words such as `.egon`, `.geometry`, `.duration`, `.object`, `.tick` and `.delta` appear in all of them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Siag Office](http://siag.nu/) | the package with Egon Animator, free with source |

## Documentation

- [Egon Animator](http://siag.nu/egon/): what the program does and the new format in version 3.0
- [Egon Animator: file formats](http://siag.nu/egon/fileformats.html): the older form and what else the program reads and writes
- [Wikipedia: Siag Office](https://en.wikipedia.org/wiki/Siag_Office): the package, its author and its versions
- [TrID: Egon animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/egon.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Two forms are known:

- Before version 3.0 an animation was saved as a script in the language Scheme, which makes the animation again when it is loaded.
- Version 3.0 brought a new structured text form, much like the one of the other programs of Siag Office.

## Open questions and notes

- Still to find out: the full list of commands in the file

Siag Office first came out on 17 January 1997. No source says whether Egon Animator was part of it from the start.

The program was not opened for this page.

## Sources

- Date: no source
- [Egon Animator](http://siag.nu/egon/)
- [Egon Animator: file formats](http://siag.nu/egon/fileformats.html)
- [Wikipedia: Siag Office](https://en.wikipedia.org/wiki/Siag_Office)
- [TrID: Egon animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/egon.trid.xml)
