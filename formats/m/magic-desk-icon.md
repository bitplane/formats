---
id: magic-desk-icon
name: "Magic Desk icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn", "tbi"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Magic Desk icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["magicDeskIcon"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Magic Desk icon

Magic Desk icon is an icon format associated with Magic Desk, a graphical menu system for DOS developed by Virtual Magic Software.

Magic Desk is spelled "MagicDesk" in some third-party descriptions.

Magic Desk is the successor of ToyBox -- see [ToyBox icon](../t/toybox-icon.md). Unfortunately, while the ToyBox and Magic Desk icon formats are often indistinguishable, they use different color palettes, and must be interpreted differently.

## How to recognise it

Known files start with `0x1f 0x1f`, and are 515 bytes in size.

The byte at offset 2 is observed to be either `0x03` or `0xff`.

Note that this does not necessarily distinguish the format from [ToyBox icon](../t/toybox-icon.md).

Names other tools give it: `ToyBox / MagicDesk Icon`, `deark: mdesk_icn (Magic Desk icon)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: 32 x 32, 16 colours; ToyBox and Magic Desk palettes differ and the file does not say which |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Magic Desk v3.01](http://cd.textfiles.com/somuch/smsharew4/UTILS/MDESK301.ZIP) (1993)
- [Magic Desk v3.22](http://cd.textfiles.com/cream/cream08/cream08-02/windows/mdesk322.zip) (1995)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/qsamania2/> MENU-*/*.ICN
- [deskicns.zip](http://cd.textfiles.com/currentsw199407/menuing/deskicns.zip)
- Some samples are included with the software, but installation is needed.
- [dexvert samples: magicDeskIcon](https://sembiance.com/fileFormatSamples/image/magicDeskIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Magic_Desk_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Magic_Desk_icon), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
