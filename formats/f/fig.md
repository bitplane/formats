---
id: fig
name: "Fig"
also_known_as: []
kinds: ["vector"]
extensions: ["fig"]
mime_types: []
platforms: ["Unix/X11"]
developers: []
first_released: "~1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Fig"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fig"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Fig

Fig is a file format for figures supported by the Xfig drawing package ([X Window System](https://fileformats.archiveteam.org/wiki/X_Window_System)), and the Transfig suite, which transforms .fig files into other formats suitable for printing or embedding in other objects (such as [LaTeX](https://fileformats.archiveteam.org/wiki/LaTeX) documents.) Although primarily a vector graphics format it supports embedded raster images and embedded [Encapsulated PostScript](../e/encapsulated-postscript.md).

## How to recognise it

Files begin with ASCII characters "`#FIG`". (May not apply to very old versions.)

Names other tools give it: `FIG image text`, `FIG vector drawing`, `image/x-xfig`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| fig2dev | decodes the picture: the format's own tool set, open source; versions 1.3 to 3.2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- Xfig: [Xfig web site](http://xfig.org/) → [Download](http://xfig.org/art17.html)

## Documentation

- The Xfig source distribution includes specifications for several versions of Fig format, in the "doc" directory.

### More links

- [Xfig](https://en.wikipedia.org/wiki/Xfig)
- [Home site for the Xfig package](http://xfig.org/)

## Samples

- The Xfig source distribution includes many Fig files, in the "Libraries" directory.
- [dexvert samples: fig](https://sembiance.com/fileFormatSamples/image/fig/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Xfig>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fig), CC0
- `sources/p3/misc/fig2dev.html` (survey file; public link needed)
