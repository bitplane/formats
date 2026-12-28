---
id: highlander-fmv
name: "FMV film (Highlander: The Last of the MacLeods)"
also_known_as: []
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Lore Design Limited"]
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
needs: ["date", "extension", "samples"]
---

# FMV film (Highlander: The Last of the MacLeods)

Films with a fixed palette of 256 colours, 320 × 240 pixels and sound, from a version of the game Highlander: The Last of the MacLeods that never came out. Each frame is packed on its own.

## How to recognise it

The file starts with the letters `FMV*`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/hl_fmv.rs`

## Samples

None recorded yet.

## Original software

- [Highlander: The Last of the MacLeods, unfinished version for the PC](https://archive.org/details/highlander-last-of-the-macleods-pc), DOS, by Lore Design; the item says 1995
- [the prototype in another copy](https://archive.org/details/highlander_202406), DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. The file starts with `FMV*` and a number that is usually 0. Then come chunks: 4 letters, size of the data, data.

| Letters | Data |
|---|---|
| `AUD1` | sound: 8 bits without sign, one channel, 22,050 Hz |
| `VID3` | picture: size of the packed data, then the packed data. What is left of the chunk is filler |
| `END*` | end of the film |

**Unpacking.** The packed data goes through the same step twice, the result of the first time being the input of the second:

1. Set a table of 32,768 bytes to 0, and the last two bytes P (the older one) and Q (the newer one) to 0.
2. Read a byte with 8 flags, lowest bit first.
3. For each flag, the place in the table is (P × 128) exclusive or Q. Flag 0: read a byte, put it out and write it to this place. Flag 1: put out the byte that stands at this place.
4. After each byte, P becomes Q and Q the new byte.
5. Go on with step 2 until the input is used up. If it ends within a group of 8, the flags with 1 that come before the next flag 0 are still carried out, so there can be a few bytes too many at the end.

**Picture.** It is made of squares of 4 × 4 pixels, row by row from the top left. For each there is a byte from 0 to 8 and then the colours it needs. In this table a is the first colour that follows, b the second and so on:

| Byte | Colours | Row 1 | Row 2 | Row 3 | Row 4 |
|---|---|---|---|---|---|
| 0 | 1 | a a a a | a a a a | a a a a | a a a a |
| 1 | 2 | a b a b | b a b a | a b a b | b a b a |
| 2 | 2 | a b a b | b b b b | a b a b | b b b b |
| 3 | 2 | a b a b | a a a a | a b a b | a a a a |
| 4 | 2 | a a a a | a b a b | a a a a | a b a b |
| 5 | 2 | b b b b | a b a b | b b b b | a b a b |
| 6 | 5 | a b a c | b d b e | a b a c | c e c e |
| 7 | 8 | a b c d | b a d c | e f g h | f e h g |
| 8 | 16 | plain | plain | plain | plain |

12.5 frames are shown in a second.

**Palette.** It isn't in the file but in the program. Red, green and blue from 0 to 3F, colours 0 to 255, 16 in a line:

```
000000 000020 002000 002020 200000 200020 202000 303030 303730 3C3229 010101 020202 030303 040404 050505 070707
080808 0A0A0A 151515 131313 101010 0E0E0E 202020 000020 002000 002020 200000 200020 202000 00000C 000019 000026
000033 000C00 000C0C 000C19 000C26 000C33 000C3F 001900 00190C 001919 001926 001933 00193F 002600 00260C 002619
002626 002633 00263F 003300 00330C 003319 003326 003333 00333F 003F19 003F26 003F33 0C0000 0C000C 0C0019 0C0026
0C0033 0C003F 0C0C00 0C0C0C 0C0C19 0C0C26 0C0C33 0C0C3F 0C1900 0C190C 0C1919 0C1926 0C1933 0C193F 0C2600 0C260C
0C2619 0C2626 0C2633 0C263F 0C3300 0C330C 0C3319 0C3326 0C3333 0C333F 0C3F0C 0C3F19 0C3F26 0C3F33 0C3F3F 190000
19000C 190019 190026 190033 19003F 190C00 190C0C 190C19 190C26 190C33 190C3F 191900 19190C 191919 191926 191933
192600 19260C 192619 192626 192633 19263F 193300 19330C 193326 193333 19333F 193F00 193F0C 193F26 193F33 33003F
3F0033 262600 260C26 260026 260033 260000 260C0C 260019 260C33 26003F 261900 26190C 260C19 261926 261933 260C3F
26260C 262619 262626 262633 26263F 263300 26330C 193319 263326 263333 26333F 263F00 263F0C 263319 263F26 263F33
263F3F 330000 26000C 330019 330026 330033 260C00 330C0C 330C19 330C26 330C33 330C3F 331900 33190C 261919 331926
331933 26193F 332600 33260C 332619 332626 332633 33263F 333300 33330C 333319 333326 333333 33333F 333F00 333F0C
263F19 333F26 333F33 333F3F 33000C 3F0019 3F0026 330C00 3F0C0C 3F0C19 3F0C26 3F0C33 3F0C3F 3F1900 3F190C 331919
3F1926 3F1933 33193F 3F2600 3F260C 3F2619 3F2626 3F2633 3F263F 3F3300 3F330C 3F3319 3F3326 3F3333 3F333F 3F3F0C
333F19 3F3F26 3F3F33 19193F 193F19 193F3F 3F1919 3F193F 3F3F19 303030 171717 1D1D1D 212121 252525 323232 2C2C2C
353535 373737 383838 3A3A3A 3C3C3C 3E3E3E 3C3E3F 292828 202020 00003F 003F00 003F3F 3F0000 3F003F 3F3F00 3F3F3F
```

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
