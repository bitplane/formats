---
id: animbrush
name: "AnimBrush"
also_known_as: ["ANIM brush", "ANBR"]
kinds: ["animation"]
extensions: ["anmb", "anbr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Electronic Arts"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "AnimBrush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# AnimBrush

AnimBrush is an animated bitmap file format used on Amiga computers. It is a variant or subformat of [ANIM](https://fileformats.archiveteam.org/wiki/ANIM) format. It is associated with the AnimBrush feature of Deluxe Paint III and IV.

The format was also commonly used by the ToolManager application (at least ToolManager v2.x).

## How to recognise it

An IFF file: `FORM` at 0 and `ANIM` at 8, as for all ANIM files. TrID also looks for the first picture (`ILBM`) at 20. What sets a brush apart is the `ANHD` chunk of its second picture, which gives a distance of 1 between frames.

## Versions and variants

One version is known, from Deluxe Paint III. Deluxe Paint IV also uses it.

## What opens it

| Program | What it does |
|---|---|
| deark (anim module) | decodes the picture: "extract the individual frames"; "supports most common formats" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

See [ANIM](https://fileformats.archiveteam.org/wiki/ANIM).

## Documentation

- [AmigaOS documentation: ANIM.brush](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations#ANIM.brush), the text by Dan Silva, the author of Deluxe Paint

### More links

- [AmigaOS Documentation Wiki: ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations#ANIM.brush), "ANIM.brush" section
- [Deluxe Paint IV Manual](https://archive.org/details/DeluxePaintIVManualENG/page/n149/mode/2up), p. 144 ("Animated Brushes")

## Samples

- [AnimBrushes.lha](http://aminet.net/package/pix/icon/AnimBrushes)
- [RynoDocks.lha](http://aminet.net/package/pix/icon/RynoDocks)
- [WORMS1st.lha](http://aminet.net/package/pix/anim/WORMS1st)
- [ToolManager 2.1 (Anims, Brushes + Icons)](http://aminet.net/package/util/wb/ToolManager2_1gfx) → Graphics.lha → *.anmb

## Original software

None recorded yet.

## Related formats

- [IFF ILBM](../i/ilbm.md): the form of the first frame
- ANIM: the animation format this is a special case of

## Technical specification

From Dan Silva's text. The file is a `FORM ANIM` that holds one ILBM picture and then further `ILBM` parts with only two chunks: `ANHD`, the animation header, and `DLTA`, the changes. The changes are packed as in ANIM type 5, column by column. Unlike normal animations, each frame is built from the one just before it, and the changes are combined with exclusive or, so the animation can also run backwards. A small `DPAN` chunk in the first picture gives the number of frames.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/AnimBrush>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AnimBrush), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 36
- [AmigaOS documentation: ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations)
