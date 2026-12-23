---
id: magic-desk-icon
name: "Magic Desk icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn", "tbi"]
mime_types: []
platforms: ["DOS"]
developers: ["Virtual Magic Software"]
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Magic Desk icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["magicDeskIcon"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Magic Desk icon

Icons for Magic Desk, a graphical menu program for DOS by Virtual Magic Software. Magic Desk followed ToyBox, whose [icons](../t/toybox-icon.md) look the same inside but use other colours. It is hard to tell the two apart.

## How to recognise it

Begins with `1F 1F`, and is 515 bytes long. The third byte has been seen as `03` or `FF`. The same is true of some ToyBox icons; deark takes `00` there to mean ToyBox.

Names other tools give it: `ToyBox / MagicDesk Icon`, `deark: mdesk_icn (Magic Desk icon)`.

## Versions and variants

Only one layout is known. The program versions that were found are Magic Desk 3.01 (1993) and 3.22 (1995), both listed on the ArchiveTeam wiki.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://entropymine.com/deark/) | decodes the picture. An option chooses the Magic Desk or the ToyBox colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. deark's source is the only description.

## Samples

- <http://cd.textfiles.com/qsamania2/> MENU-*/*.ICN
- [deskicns.zip](http://cd.textfiles.com/currentsw199407/menuing/deskicns.zip)
- Some samples are included with the software, but installation is needed.
- [dexvert samples: magicDeskIcon](https://sembiance.com/fileFormatSamples/image/magicDeskIcon/)

## Original software

- [Magic Desk 3.01](http://cd.textfiles.com/somuch/smsharew4/UTILS/MDESK301.ZIP) (1993)
- [Magic Desk 3.22](http://cd.textfiles.com/cream/cream08/cream08-02/windows/mdesk322.zip) (1995)

Both come with icons, but have to be installed first. Whether they can make new icons was not checked.

## Related formats

- [ToyBox icon](../t/toybox-icon.md): the same layout with other colours

## Technical specification

From deark's source. After three bytes come 32×32 pixels in 16 colours, four bits each, stored column by column. The colours are fixed and are not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Magic_Desk_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Magic_Desk_icon), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
