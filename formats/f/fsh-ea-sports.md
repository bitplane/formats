---
id: fsh-ea-sports
name: "FSH (EA Sports)"
also_known_as: []
kinds: ["texture"]
extensions: ["fsh"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FSH (EA Sports)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# FSH (EA Sports)

FSH is a graphics format used by the NBA Live series of video games, and maybe other video games from EA Sports.

FSH files may appear on their own, or be contained inside .[VIV](https://fileformats.archiveteam.org/wiki/VIV) files.

It appears that there are multiple incompatible versions of FSH. We've had little success getting viewers that claim to support FSH to actually do so.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| EA Graphics Manager (Python, open source) | decodes the picture: opens, previews and exports FSH images |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FshEd](http://forums.nba-live.com/downloads.php?cat=3)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (unconfirmed)
- [IrfanView](http://www.irfanview.com/) (with plugin; read/write; unconfirmed)

## Documentation

### More links

- [FSH Files](http://wiki.nba-live.com/index.php?n=Patching.FSH), from the NBA Live Series Center Wiki
- [VIV Files](http://wiki.nba-live.com/index.php?n=Patching.VIV), from the NBA Live Series Center Wiki
- [Brien Smith / EA Graphics Editor / FshEd](http://wiki.nba-live.com/index.php?n=People.BrienSmith), from the NBA Live Series Center Wiki
- [NBA Live (video game series)](https://en.wikipedia.org/wiki/NBA_Live_%28video_game_series%29)
- [EA Sports](https://en.wikipedia.org/wiki/EA_Sports)

## Samples

- <http://www.nba-live.com/jaosming/> → *.fsh
- [dexvert samples: fshArchive](https://sembiance.com/fileFormatSamples/archive/fshArchive/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the wiki warns there are several incompatible kinds of FSH and that viewers often fail

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FSH_(EA_Sports)), CC0
- <https://github.com/bartlomiejduda/EA-Graphics-Manager>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Fsh`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fsh)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 128
