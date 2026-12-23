---
id: bootsplash-graphics
name: "Bootsplash graphics (Linux)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~2002"
date_basis: "estimate, with a sourced limit of <=2006"
registry_ids:
  just_solve: "Bootsplash graphics (Linux)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bootsplash"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Bootsplash graphics (Linux)

The term "Bootsplash" is used generically, but in this article, Bootsplash graphics refers to a particular raster graphics file format apparently associated with an old Linux package and kernel patch named "Bootsplash".

The software allows custom graphics to be displayed while the computer is booting. It seems to have been discontinued around 2006.

[This article needs more research.]

## How to recognise it

Files start with ASCII "`BOOTSPL1`", "`BOOTSPL2`", or  "`BOOTSPL3`".

Names other tools give it: `Bootsplash image`, `Bootsplash graphics bitmap`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://gitweb.mageia.org/software/bootsplash/> → (e.g.) bootsplash-3_1_11_1mdk.tar.bz2 → .../splash/splash.c does something with the format.

## Documentation

- Notes: the 2017 kernel patches describe their own file format; not the older bootsplash.org one

### More links

- [www.bootsplash.org - Wayback Machine archives](https://web.archive.org/web/20060000000000*/<http://www.bootsplash.org/)>

## Samples

- <https://discmaster.textfiles.com/view/42736/PHP-Journal.iso/boot/i386/loader/14001050.spl/14001050/bootsplash>
- [dexvert samples: bootsplash](https://sembiance.com/fileFormatSamples/image/bootsplash/)

## Original software

- SUSE Linux 9.3 live DVD (2005); Linux; boot code; the format owner's own
- Where: the SUSE Linux 9.3 live DVD is on archive.org
- Exports: BMP through TomsViewer, by dexvert's script
- Best starting point available: only a viewer or converter

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the kernel patch that read this file was not found in this pass

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Bootsplash_graphics_(Linux)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Bootsplash_graphics_(Linux)), CC0
- [dexvert: `src/format/image/bootsplash.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bootsplash.js)
- <https://github.com/parov0z/bootsplash-theme-manjaro-glitch/blob/master/bootsplash.rst>
- <https://archive.org/details/SL9.3LiveDVDI3861>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
