---
id: toybox-icon
name: "ToyBox icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn", "tbi"]
mime_types: []
platforms: ["DOS"]
developers: ["Virtual Magic Software"]
first_released: "~1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ToyBox icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["toyBoxIcon"]
opened_by: "open tool"
status: researched
needs: []
---

# ToyBox icon

ToyBox icon is an icon format associated with ToyBox (including ToyBox II), a graphical menu system for DOS developed by Virtual Magic Software.

ToyBox was succeeded by Magic Desk -- see [Magic Desk icon](../m/magic-desk-icon.md). Unfortunately, while the ToyBox and Magic Desk icon formats are often indistinguishable, they use different color palettes, and must be interpreted differently.

## How to recognise it

Known files start with `0x1f 0x1f`, and are 515 bytes in size.

The byte at offset 2 is observed to be either `0x00` or `0xff`.

Note that this does not necessarily distinguish the format from [Magic Desk icon](../m/magic-desk-icon.md).

Names other tools give it: `deark: mdesk_icn (ToyBox icon)`.

## Versions and variants

None recorded. ToyBox and ToyBox II use the same icons.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: 32 by 32 in 16 colours; must be told it is a ToyBox icon, or it uses Magic Desk's colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ToyBox v1.1](http://cd.textfiles.com/640swstudio/MENU/TOYBOX11.ZIP)
- [ToyBox II v2.02](http://cd.textfiles.com/somuch/smsharew2/UTIL2/TOY202.ZIP)

## Documentation

The layout comes from deark.

## Samples

- Some examples are incuded in the ToyBox distribution files.
- [toyb_ico.zip](http://cd.textfiles.com/pier/pier01/046a/toyb_ico.zip)
- [toyicn01.zip](http://cd.textfiles.com/pier/pier01/046a/toyicn01.zip) (the 515-byte files)
- [dexvert samples: toyBoxIcon](https://sembiance.com/fileFormatSamples/image/toyBoxIcon/)

## Original software

- [ToyBox 1.1](http://cd.textfiles.com/640swstudio/MENU/TOYBOX11.ZIP) for DOS
- [ToyBox II 2.02](http://cd.textfiles.com/somuch/smsharew2/UTIL2/TOY202.ZIP) for DOS

## Related formats

- [Magic Desk icon](../m/magic-desk-icon.md): the same layout with other colours

## Technical specification

After three bytes come 32x32 pixels with four bits each, 512 bytes in all. The 16 colours are fixed and not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ToyBox_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ToyBox_icon), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
