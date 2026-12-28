---
id: easyworship-schedule
name: "EasyWorship schedule (EWS, EWSX)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ews", "ewsx"]
mime_types: []
platforms: ["Windows"]
developers: ["EasyWorship"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# EasyWorship schedule (EWS, EWSX)

The order of a church service for the projection program EasyWorship: songs, Bible texts, pictures and videos.

## How to recognise it

An `.ews` file starts with `EasyWorship Schedule File Version` and the version, padded with spaces.

## Versions and variants

- `.ews` with the version `1.6`, `3` or `5`; they differ in where the first fields of the header stand
- `.ewsx`: EasyWorship 7; a ZIP file with an SQLite database `main.db` and a folder `media`

## What opens it

| Program | What it does |
|---|---|
| [ChurchPresenter](https://github.com/ChurchPresenter/ChurchPresenter/tree/1229206da7f3e78e9e78306ed4f104ec6cdba038) (Kotlin, source on GitHub) | takes the songs from `.ews`; steps over the rest |

## Documentation

- [EasyWorshipSchedule.kt](https://github.com/ChurchPresenter/ChurchPresenter/blob/1229206da7f3e78e9e78306ed4f104ec6cdba038/converter/src/main/kotlin/org/churchpresenter/converter/song/EasyWorshipSchedule.kt): the reader; it names Gerrit Meinders' description, published with lithium-ews, as its source
- [easyworship-schedule](https://github.com/euiko/church-skills/blob/b344984550aacb35588c8c374464608eeec675c4/skills/easyworship-schedule/SKILL.md): notes on making `.ewsx` files for EasyWorship 7

## Samples

None recorded yet.

## Original software

- [EasyWorship 2009 trial](http://digitalhotcakes.com/EasyWorship/free_trial.html) for 30 days, on the site of a reseller

## Related formats

- [ProPresenter presentation](../p/propresenter-presentation.md): the same kind of file for another program

## Technical specification

An `.ews` file is little-endian. The number of entries (32 bits) stands at offset 40, 48 or 56 for the versions 1.6, 3 and 5. The length of one entry (16 bits) follows it, and the entries start 6 bytes after the start of that number.

| Offset in the entry | Meaning |
|---|---|
| 0 | title, 50 characters |
| 307 | author, 50 characters |
| 358 | copyright, 100 characters |
| 800 | place of the content in the file |
| 820 | kind of content; 1 is a song |
| 1410 | number of the song, 10 characters |

The text of a song is RTF, packed with deflate and followed by its checksum and its unpacked length.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [EasyWorshipSchedule.kt](https://github.com/ChurchPresenter/ChurchPresenter/blob/1229206da7f3e78e9e78306ed4f104ec6cdba038/converter/src/main/kotlin/org/churchpresenter/converter/song/EasyWorshipSchedule.kt)
- [easyworship-schedule](https://github.com/euiko/church-skills/blob/b344984550aacb35588c8c374464608eeec675c4/skills/easyworship-schedule/SKILL.md)
