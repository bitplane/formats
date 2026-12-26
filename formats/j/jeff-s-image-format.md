---
id: jeff-s-image-format
name: "Jeff's Image Format"
also_known_as: ["JIF"]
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
status: researched
needs: ["developer", "original software"]
---

# Jeff's Image Format

Jeff's Image Format (JIF) is a raster image file format that was designed to be a patent-free alternative to [GIF](../g/gif.md). It is nearly identical to GIF, except that it uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression instead of [LZW](https://fileformats.archiveteam.org/wiki/LZW).

The author's page, archived in 2001, proposed it as a small change that programs with GIF support could easily make, because the LZW compression in GIF was patented by Unisys. A GIF can be converted to JIF and back without loss.

## How to recognise it

Files begin with an ASCII signature of "`JIF99a`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| JIF99a | by 2001 | The only version found; based on GIF, with animation | [author's page](http://web.archive.org/web/20010603113404/http://jeff.cafe.net/jif/), [fmt/994](https://pronom.nationalarchives.gov.uk/fmt/994) |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jeff's Image Format](http://web.archive.org/web/20010603113404/http://jeff.cafe.net/jif/), the author's page, archived June 2001: states every difference from GIF

## Samples

- [Eight pictures](http://aimstec.com/docs/samples/JIF/) in version JIF99a. The first bytes of two, `grafeq.jif` and `ice1d.jif`, were looked at

## Original software

None recorded yet.

## Related formats

- [GIF](../g/gif.md): the same file structure, except for the compression
- [PNG](../p/png.md): uses the same zlib compression

## Technical specification

The same as [GIF](../g/gif.md), except:

- The signature is `JIF99a`. On the Macintosh the file type is `JIFf`.
- Where GIF has the "LZW code size" byte, JIF has the number of bits per pixel.
- The picture data is one zlib stream (deflate, window up to 32 KB, no preset dictionary), cut into GIF's usual data blocks.

## Open questions and notes

- No open reader was found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Jeff's_Image_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jeff%27s_Image_Format), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 228
- <http://web.archive.org/web/20010603113404/http://jeff.cafe.net/jif/>
- [Eight pictures](http://aimstec.com/docs/samples/JIF/)
