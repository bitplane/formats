---
id: ktoon-tupi-project
name: "KToon and Tupi project"
also_known_as: ["KTN", "TUP", "TupiTube project"]
kinds: ["animation", "vector"]
extensions: ["ktn", "tup"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["Gustav Gonzalez", "Mae Floresta"]
first_released: "<=2007"
date_basis: "sourced limit: the KToon 0.8.1 package"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["MIME type"]
---

# KToon and Tupi project

Project of KToon, an open program for drawing cartoons, and of its later form Tupi, now called TupiTube. It is a ZIP archive with XML files: one for the project, one for the library of pictures and sounds, and one for each scene.

## How to recognise it

A ZIP file (`PK`). The names inside tell the two kinds apart:

| Program | Project | Library | First scene |
|---|---|---|---|
| KToon, `.ktn` | `project.ktput` | `library.ktlut` | `scene0.ktsut` |
| Tupi, `.tup` | `project.tpp` | `library.tpl` | `scene0.tps` |

## Versions and variants

KToon was begun in 2002 and uses `.ktn`. Tupi split off from it in 2010. It uses `.tup` and other names inside.

## What opens it

| Program | What it does |
|---|---|
| KToon | original program for `.ktn` |
| Tupi, TupiTube Desk | original program for `.tup` |

## Documentation

- [`tupproject.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tupproject.cpp), [`tupscene.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tupscene.cpp) and [`tuplibrary.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tuplibrary.cpp): what Tupi writes
- [`tuppackagehandler.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/libtupi/tuppackagehandler.cpp): packs the files into the ZIP
- [TrID: KTN](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/ktn.trid.xml): the names inside, from 4 files

## Samples

- [`example.tup`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/components/help/help/examples/example.tup), from Tupi's help

## Original software

- [KToon in Debian](https://snapshot.debian.org/package/ktoon/): old packages with source; [version 0.8.1](https://snapshot.debian.org/package/ktoon/0.8.1-6/) is of 2007
- [KToon in Ubuntu](https://launchpad.net/ubuntu/+source/ktoon)
- [TupiTube Desk](https://sourceforge.net/projects/tupi2d/files/), and [its source](https://github.com/utopianlabco/tupitube.desk/tree/c8ea20e3cf087782ec090297973adf636906516f)

## Related formats

None known.

## Technical specification

From Tupi's source.

`project.tpp` has the root `Tupi` with `version` 1. Inside is `project` with a `name`, and its part `meta`:

| Element | Contents |
|---|---|
| `author` | who made it |
| `bgcolor` | background colour |
| `description` | free text |
| `dimension` | width and height |
| `fps` | frames per second |

Each `.tps` file has the root `scene` with a `name`. It holds a storyboard, a background, the layers and the sound layers. `library.tpl` has the root `library`.

The XML inside KToon's own files wasn't looked at.

## Open questions and notes

None recorded yet.

## Sources

- [Wikipedia: TupiTube](https://en.wikipedia.org/wiki/TupiTube)
- [`tupproject.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tupproject.cpp)
- [`tupscene.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tupscene.cpp)
- [`tuplibrary.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/store/tuplibrary.cpp)
- [`tuppackagehandler.cpp`](https://github.com/hpsaturn/tupi/blob/1c898991a9d2bf12cc67169d94551ba17aacff7b/src/libtupi/tuppackagehandler.cpp)
- [TrID: KTN](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/ktn.trid.xml)
