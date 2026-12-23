---
id: mif-maxpaint
name: "MIF (MAXpaint)"
also_known_as: []
kinds: ["raster"]
extensions: ["mif"]
mime_types: []
platforms: []
developers: []
first_released: "<=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "MIF (MAXpaint)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# MIF (MAXpaint)

MIF is an obscure raster graphics format associated with MAXpaint, a graphics program for DOS developed by Larry L. Athey and BBS Utiliteez.

## How to recognise it

It seems likely that the intermediate PCX file always begins with bytes `0a 05 01 08`, and that the same compression settings are always used. If so, a MIF file always begins with bytes (hex) `00 06 14 14 08 80`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [VIEW.EXE v2.10](http://cd.textfiles.com/thebbsorg/max_files/view_210.rar) - Image viewer for DOS
- [MAXpaint v2.10](http://cd.textfiles.com/thebbsorg/max_files/mxp_v210.rar)

## Documentation

- Notes: PCX compressed with PKWARE Implode

### More links

- [Developer's website (1999 archive)](https://web.archive.org/web/19990424123621/<http://www.maxgfx.com/index.htm)>

## Samples

None recorded yet.

## Original software

- MAXpaint 2.10; DOS; shareware
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

A MIF file is evidently a [PKWARE DCL Implode](https://fileformats.archiveteam.org/wiki/PKWARE_DCL_Implode)-compressed [PCX](../p/pcx.md) file.

## Open questions and notes

- a published layout exists (PCX packed with PKWARE Implode), so this is a reader to write and not a puzzle
- Other work: PNGCrushCS open issue #841 (MIF (MAXpaint))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)), CC0
- <http://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)> data/p3/obtain/hits.json
