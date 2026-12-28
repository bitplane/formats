---
id: bootsplash-graphics
name: "Bootsplash graphics (Linux)"
also_known_as: ["Bootsplash"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Linux"]
developers: ["Stefan Reinauer"]
first_released: "~2002"
date_basis: "estimate, with a sourced limit of <=2005"
registry_ids:
  just_solve: "Bootsplash graphics (Linux)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bootsplash"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Bootsplash graphics (Linux)

The term "Bootsplash" is used generically, but in this article, Bootsplash graphics refers to a particular raster graphics file format apparently associated with an old Linux package and kernel patch named "Bootsplash".

The software allows custom graphics to be displayed while the computer is booting. It seems to have been discontinued around 2006.

[This article needs more research.]

## How to recognise it

The file starts with the letters `BOOTSPL1`, `BOOTSPL2` or `BOOTSPL3`.

## Versions and variants

The digit in the signature gives three versions. What changed was not found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| tomsViewer (run by dexvert, win7) | another old program |

### From the ArchiveTeam wiki

- <https://gitweb.mageia.org/software/bootsplash/> → (e.g.) bootsplash-3_1_11_1mdk.tar.bz2 → .../splash/splash.c does something with the format.

## Documentation

- [bootsplash.org](https://web.archive.org/web/2005/http://www.bootsplash.org/), archived copy; the layout is not on its first page
- [Copy of the wiki of bootsplash.org](https://archive.org/details/wiki-bootsplashorg) (2012), packed. It was not opened for this page.

## Samples

- [dexvert samples: bootsplash](https://sembiance.com/fileFormatSamples/image/bootsplash/)
- [bootsplash](https://discmaster.textfiles.com/view/42736/PHP-Journal.iso/boot/i386/loader/14001050.spl/14001050/bootsplash) on DiscMaster, from the ArchiveTeam wiki; not checked

## Original software

- SUSE Linux 9.3 live DVD (2005); Linux; boot code; the format owner's own
- The SUSE Linux 9.3 live DVD is on archive.org
- Can export BMP through TomsViewer, by dexvert's script

## Related formats

- [JPEG](../j/jpeg.md) and [MNG](../m/mng.md): the project's page says that its pictures use the first and its animations the second

## Technical specification

Not written yet.

## Open questions and notes

- the kernel patch that read this file was not found

## Sources

- Date: [bootsplash.org](https://web.archive.org/web/2005/http://www.bootsplash.org/) (the archived page is from December 2005)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Bootsplash_graphics_(Linux)), CC0
- [dexvert: `src/format/image/bootsplash.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bootsplash.js)
- <https://archive.org/details/SL9.3LiveDVDI3861>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [bootsplash.org](https://web.archive.org/web/2005/http://www.bootsplash.org/), archived copy
