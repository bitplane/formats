---
id: instant-graphics-and-sound
name: "Instant Graphics and Sound"
also_known_as: []
kinds: ["vector"]
extensions: ["ig", "igs"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "Instant Graphics and Sound"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["instantGraphicsAndSound"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Instant Graphics and Sound

Instant Graphics and Sound, also known as IGS or IG, is a plain-text graphics language created by Larry Mears in 1988 for the Atari ST computer to transmit vector graphics, sound effects, music, and animation from bulletin board systems. It also enabled mouse interactions. 

IGS bears many similarities to the later [RIPscrip](../r/ripscrip.md) protocol on the PC. Mears began releasing new versions of the IGS software in 2022, after a 30-year hiatus.

## How to recognise it

These are text files. IGS commands within the files always begin with "`G#`".

Names other tools give it: `Instant Graphics and Sound`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Instant Graphics (Atari ST, 1988 to 2025 releases) and IGX viewer | original program: runs on an ST or an emulator |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [IGS v2.20 and IGDEV 1.3](https://breakintochat.com/files/graphics/igs/IG220D13.ZIP) (2024-06)

## Documentation

- Notes: full command documentation v1.01 to v2.21, and the v2.17 source code, linked from the page

### More links

- [Break Into Chat wiki page on IGS](https://breakintochat.com/wiki/Instant_Graphics_and_Sound_(IGS))
- [In-depth history series on IGS](https://breakintochat.com/blog/category/instant-graphics-and-sound/?order=asc)

## Samples

- [13 sample .IG files from Discmaster](http://discmaster.textfiles.com/search?download=true&q=IG&qfields=ext&family=text&itemid=5622&itemid=10761&itemid=11874&itemid=5625&itemid=5624&itemid=15782&itemid=21220&itemid=17025&itemid=11869&dedup=dedup&sortBy=ts)
- [24 sample .IGS files from Discmaster](http://discmaster.textfiles.com/search?download=true&q=IGS&qfields=ext&family=text&itemid=5622&itemid=10761&itemid=11874&itemid=5625&itemid=5624&itemid=15782&itemid=21220&itemid=17025&itemid=11869&dedup=dedup&sortBy=ts)
- [dexvert samples: instantGraphicsAndSound](https://sembiance.com/fileFormatSamples/image/instantGraphicsAndSound/)
- 12 in dexvert's set; the IGNITE art pack (2025) has more

## Original software

- IGS 2.20 and IGDEV 1.3; Atari ST; full program; the format owner's own
- Where: no copy found by title on archive.org
- Best starting point available: only a viewer or converter
- Remark: the files are plain text commands, so test files can be typed by hand

## Related formats

- [RIPscrip](../r/ripscrip.md)
- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Examples

The following code would draw a line with the start point (206,35) and end point (225,44):

`
G#L>206,35,225,44:
`

### Format info

- [IG specs v1.00](https://breakintochat.com/files/graphics/igs/textfiles/IG.DOC) (1988)
- [IGS specs v2.10](https://breakintochat.com/files/graphics/igs/textfiles/IG210.TXT) (1989-10)
- [IGS specs v2.11](https://breakintochat.com/files/graphics/igs/textfiles/IG211.TXT) (1989-10)
- [IGS specs v2.12](https://breakintochat.com/files/graphics/igs/textfiles/IG212.TXT) (1989-11)
- [IGS specs v2.14](http://discmaster.textfiles.com/view/15782/PD%20Konzentrat.zip/PD%20Konzentrat.iso/Vision/Vi_400/VI_389.ZIP/V_389/IG214/IG214.TXT) (1990-05)
- [IGS specs v2.15](http://discmaster.textfiles.com/view/15782/PD%20Konzentrat.zip/PD%20Konzentrat.iso/Vision/Vi_500/VI_403.ZIP/V_403/IG/IG215.TXT) (1990-09)
- [IGS specs v2.16](http://discmaster.textfiles.com/view/17025/Suzy%20B%20Software%20CD-ROM%202%20(1994).iso/modems/mod_a2l/ig216/ig216.zip/MODEMS/MOD_A2L/IG216/IG216.TXT) (1991-10)
- [IGS specs v2.17](https://breakintochat.com/files/graphics/igs/textfiles/IG217.TXT) (1992-01, final contemporary release)
- [IGS specs v2.18](https://breakintochat.com/files/graphics/igs/textfiles/IG218.TXT) (2022-12)
- [IGS specs v2.19](https://breakintochat.com/files/graphics/igs/textfiles/IG219.TXT) (2023-06)
- [IGS specs v2.20](https://breakintochat.com/files/graphics/igs/textfiles/IG220.TXT) (2024-06)

## Open questions and notes

- JoshDraw (web) writes IGS but does not read it
- the program's own source is published
- the work is writing an emulator for a drawing language
- Other work: PNGCrushCS open issue #1016 (Instant Graphics and Sound (IG/IGS))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Instant_Graphics_and_Sound>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Instant_Graphics_and_Sound), CC0
- <https://breakintochat.com/wiki/Instant_Graphics_and_Sound_(IGS)>
- [dexvert: `src/format/image/instantGraphicsAndSound.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/instantGraphicsAndSound.js)
- <https://16colo.rs/pack/ignite01/> data/p3/obtain/hits.json
- <https://breakintochat.com/atari/igs.js/>
