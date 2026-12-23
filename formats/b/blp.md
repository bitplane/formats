---
id: blp
name: "BLP"
also_known_as: []
kinds: ["texture"]
extensions: ["blp"]
mime_types: []
platforms: []
developers: []
first_released: "2002"
date_basis: "sourced"
registry_ids:
  just_solve: "BLP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["blizzardPicture"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# BLP

BLP is a texture format associated with Blizzard Entertainment, and video games such as World of Warcraft.

## How to recognise it

A BLP file begins with ASCII "`BLP2`".

Names other tools give it: `Blizzard Picture`, `BLP :blp:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| uniconvertor | separate converter |
| blpngConverter (run by dexvert, wine) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [BLPNG Converter](https://www.wowinterface.com/downloads/info22128-BLPNGConverter.html)

## Documentation

### More links

- [WoW Wiki: BLP file](http://wowwiki.wikia.com/wiki/BLP_file)
- [Wowpedia: BLP files](https://wow.gamepedia.com/BLP_files)
- [WoWDev wiki: BLP](https://wowdev.wiki/BLP)

## Samples

- [dexvert samples: blizzardPicture](https://sembiance.com/fileFormatSamples/image/blizzardPicture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warcraft_III:_Reign_of_Chaos>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BLP), CC0
- [dexvert: `src/format/image/blizzardPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/blizzardPicture.js)
