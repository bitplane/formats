---
id: jeff-s-image-format
name: "Jeff's Image Format"
also_known_as: []
kinds: ["raster"]
extensions: ["jif"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced"
registry_ids:
  just_solve: "Jeff's Image Format"
  pronom: ["fmt/994"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Jeff's Image Format

Jeff's Image Format (JIF) is a raster image file format that was designed to be a patent-free alternative to [GIF](../g/gif.md). It is nearly identical to GIF, except that it uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression instead of [LZW](https://fileformats.archiveteam.org/wiki/LZW).

## How to recognise it

Files begin with an ASCII signature of "`JIF99a`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Jeffs Image Format | not given | [fmt/994](https://pronom.nationalarchives.gov.uk/fmt/994) |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- Notes: archived site of 2001

### More links

- [2001 archive of Jeff's Image Format web site](http://web.archive.org/web/20010603113404/<http://jeff.cafe.net/jif/)>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- a GIF using zlib in place of LZW, for which the author published a site with the format
- no open reader was found in the surveyed tools' lists.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Jeff's_Image_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jeff%27s_Image_Format), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 228
- <http://web.archive.org/web/20010603113404/http://jeff.cafe.net/jif/>
