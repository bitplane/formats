---
id: pro-video-character-generator
name: "Pro Video font, character and job files"
also_known_as: ["Pro Video font"]
kinds: ["font", "vector"]
extensions: ["job"]
mime_types: []
platforms: ["Amiga"]
developers: ["Shereff Systems"]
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
needs: ["date", "documentation", "samples", "specification", "original software"]
---

# Pro Video font, character and job files

Files of Pro Video, a family of Amiga programs by Shereff Systems that put titles on video.

## How to recognise it

By the first bytes, from TrID.

## Versions and variants

| Kind | First bytes | Files TrID used |
|---|---|---|
| font | `PRVDFONT` at 0 and `HEAD` at 12 | 70 |
| overlayed character, made of lines | `00` at 1, `JDK ` at 8, ` OVERLAYED CHAR FILE` at 18, then two zero bytes and `CHAR/` | 60 |
| job, `.job` | `PVCGHEADFONT` at 0 | 2 |

## What opens it

| Program | What it does |
|---|---|
| Pro Video by Shereff Systems (Amiga) | the program itself; no copy found |

## Documentation

- TrID: [`font-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/font-pv.trid.xml), [`char-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/char-pv.trid.xml), [`job-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/j/job-pv.trid.xml): the first bytes
- [.info magazine](https://archive.org/details/info-magazine-collection): issue 28 (September 1989) lists Pro Video Gold; issue 31 (July 1990) reports on the new Pro Video Post

## Samples

None recorded yet.

## Original software

Pro Video itself was not found. The items of the Internet Archive were searched by title and maker.

A later program of the same maker:

- [Deputy CG](https://archive.org/details/deputy-cg) (1993, PC), four disk images and a manual. Whether it reads the files of Pro Video is not known. It was not opened for this page.

## Related formats

None known.

## Technical specification

No description was found. Job files also hold the words `DEFAULT`, `GRPS` and `PALT`.

## Open questions and notes

- It is not known which of the programs makes which kind of file.

## Sources

- Date: no source
- [`font-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/font-pv.trid.xml)
- [`char-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/char-pv.trid.xml)
- [`job-pv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/j/job-pv.trid.xml)
- [.info magazine](https://archive.org/details/info-magazine-collection)
