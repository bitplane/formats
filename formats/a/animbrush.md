---
id: animbrush
name: "AnimBrush"
also_known_as: []
kinds: ["animation"]
extensions: ["anmb"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "AnimBrush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# AnimBrush

AnimBrush is an animated bitmap file format used on Amiga computers. It is a variant or subformat of [ANIM](https://fileformats.archiveteam.org/wiki/ANIM) format. It is associated with the AnimBrush feature of Deluxe Paint III and IV.

The format was also commonly used by the ToolManager application (at least ToolManager v2.x).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (anim module) | decodes the picture: "extract the individual frames"; "supports most common formats" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

See [ANIM](https://fileformats.archiveteam.org/wiki/ANIM).

## Documentation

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

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

An AnimBrush file is an ANIM-5 [ANIM](https://fileformats.archiveteam.org/wiki/ANIM) file, but with characteristics that are otherwise rarely, if ever, seen:
- ANIM-5 XOR mode
- Non-interleaved (interleave=1)
- Initial frame is uncompressed (instead of [PackBits](https://fileformats.archiveteam.org/wiki/PackBits))
- Transparency

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/AnimBrush>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AnimBrush), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 36
