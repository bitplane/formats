---
id: telepaint-splash-graphics
name: "TelePaint/Splash graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["ss", "st"]
mime_types: []
platforms: ["DOS"]
developers: ["LCS/Telegraphics"]
first_released: "<=1988"
date_basis: "sourced"
registry_ids:
  just_solve: "TelePaint/Splash graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["telepaint"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# TelePaint/Splash graphics

TelePaint is a paint program for DOS, developed by LCS/Telegraphics. A variant of it named Splash (or Splash!) was released by Spinnaker.

Only Splash and TelePaint 3.0 formats have been evaluated for this article. Earlier versions of TelePaint exist, and evidently use different formats.

The main "canvas" raster graphics format is .SS. There is also an .ST "stamp" format, which looks to be similar, but not identical.

## How to recognise it

SS and ST files start with ASCII "`P2`" (as do various other TelePaint formats), and apparently have "`PM`" at offset 4.

Names other tools give it: `Telepaint canvas/stamp bitmap`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.ss` | a whole picture |
| `.st` | a stamp |

TelePaint 3.0 and Splash use these. Earlier versions of TelePaint seem to have used other formats.

Fonts for TelePaint (`.fnt`) also start with `P2`, and have `FN` at offset 4, according to [TrID](https://mark0.net/soft-trid-deflist-f.html).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| telepaintConvert (run by dexvert, dos) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [TelePaint 3.0 (at vetusware.com)](https://vetusware.com/download/TelePaint%203.0/?id=6656)
  - Includes TPCONVRT.EXE, which can convert to [PCX](../p/pcx.md), or convert from TelePaint 2.0.
- [Splash! (at winworldpc.com)](https://winworldpc.com/product/spinnaker-splash/1988) (1988, no version number)
- [Splash! (at vetusware.com)](https://vetusware.com/download/Splash%21/?id=11822)
- [splash.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/splash.zip) - Includes SHOWSS, a viewer copied from Splash

## Documentation

### More links

- [Telepaint 3.0 - Daniel's Legacy Computer Collections](https://www.danielsays.com/ssg-dos-tpt30.html)
- [Splash! - Daniel's Legacy Computer Collections](https://www.danielsays.com/ssg-dos-splash.html)
- [LCS/Telegraphics History](https://www.pointing.com/History.html)

## Samples

- [splash.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/splash.zip) - .SS files copied from Splash
- [dexvert samples: telepaint](https://sembiance.com/fileFormatSamples/image/telepaint/)

## Original software

- [TelePaint 3.0](https://archive.org/details/telepaint30) (1989) for DOS, on archive.org

It comes with TPCONVRT.EXE, which turns the files into [PCX](../p/pcx.md).

## Related formats

- [PCX](../p/pcx.md): TelePaint's converter writes it

## Technical specification

What the ArchiveTeam wiki says:

### Disambiguation

Not related to the video game Telepaint<http://telepaint.com/> by Acid Nerve.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TelePaint/Splash_graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TelePaint/Splash_graphics), CC0
- [dexvert: `src/format/image/telepaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/telepaint.js)
- [dexvert: `dos/TPCONVRT.EXE`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/TPCONVRT.EXE)
- <https://archive.org/details/telepaint30>
