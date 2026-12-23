---
id: sun-icon
name: "Sun icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico", "icon", "pr", "cursor"]
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Sun icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sunIcon"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Sun icon

Sun icon is a raster image format, used for icons on some Sun operating systems.

Images are usually bi-level. 8-bit grayscale or palette color images are possible, but may not be portable (no palette is stored in the file).

## How to recognise it

Files usually begin with ASCII text "`/* Format_version=1`". Sometimes there's an SCCS comment before that, e.g. "`/*      @(#)black.cursor 85/08/19 1.1 SMI       */`

Names other tools give it: `Sun Icon/Cursor :icon:`, `Sun Icon/Cursor bitmap`, `Sun icon image data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm sunicontopnm | decodes the picture |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) (sunicontopnm with version 10.53 and newer; icontopbm with older versions)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Sun Icon File Format Summary](http://www.fileformat.info/format/sunicon/egff.htm)

## Samples

- <http://www.fileformat.info/format/sunicon/sample/index.htm>
- <https://github.com/bitplane/sunos-icon-test-data>
- [dexvert samples: sunIcon](https://sembiance.com/fileFormatSamples/image/sunIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Sun icon files are entirely ASCII text. They have a header delimited by "`/*`" and "`*/`", followed by a comma-separated list of hexadecimal numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_icon), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/sunIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sunIcon.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 431
