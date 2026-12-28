---
id: swivel-3d-model
name: "Swivel 3D model"
also_known_as: ["Swivel 3D Professional", "SMDL"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Young Harvill", "VPL Research", "Paracomp", "Macromedia"]
first_released: "1988"
date_basis: "sourced: advertisement that introduces the program, MacWEEK of 25 October 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["software that opens it"]
---

# Swivel 3D model

Models from Swivel 3D and Swivel 3D Professional, a 3D modelling program for the Macintosh. A model is a tree of parts that are linked to each other, such as a hand to an arm. Each part has a shape given by outlines, and can be allowed to turn or slide only so far.

## How to recognise it

The type is `SMDL` and the creator `SWVL`. The data fork is empty. The resource fork has resources of type `SWIV`, one for each part, and each begins with `SWVL`.

## Versions and variants

| Program | When | What is known |
|---|---|---|
| Swivel 3D | October 1988 | $395. Saves pictures as PICT or paint files |
| Swivel 3D Professional | August 1990 | $695. More light sources, textures for reflections, also writes DXF and RenderMan files |

All samples have 132 as version number in their parts. Models with a resource `MATS` probably come from Swivel 3D Professional, those with `MATR` from an older version.

## What opens it

Swivel 3D. No open reader was found.

## Documentation

- [Brochure of Swivel 3D](https://archive.org/download/Macintosh_Garden_Manuals_2021_S-T/swivel_3d.pdf) by Paracomp: what the program does, and what it saves. It says nothing about the model files

## Samples

- Bike, armchair, two figures, laptop, television on a stand and a wooden figure, in `Software/Macromedia/Swivel 3D Pro/Sample Models` of [Macworld Ultimate Mac CD-ROM, 1994](https://discmaster.textfiles.com/browse/23852/) on DiscMaster
- A walking figure under `Software/Macromedia/Life Forms/Sample Swivel 3D Files` on the same disc

## Original software

- A demo of Swivel Pro 2.0.4 is beside the samples

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the 7 samples. The program was not run. All 260 parts with a plain shape were read to the last byte, and all seven models were drawn and look right.

High byte first. "Fixed" is a signed 32-bit number divided by 65536.

| Resource | Contents |
|---|---|
| `SWIV` | a part. The number of the resource is the number of the part. 1 is outside the model, 2 is the `World`, and all others hang from it |
| `MATR` or `MATS` | probably materials |
| `LUXO` | probably lights |
| `SENV` | probably settings of the view |
| `SPal` | two palettes |

### Part

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `SWVL` |
| 4 | 2 | 132 |
| 6 | 2 | number of the part |
| 10 | 22 | name, filled with spaces |
| 32 | 2 | depth in the tree, 0 for part 1 |
| 34 | 2 | probably the place of the colour in the palette |
| 36 | 6 | red, green, blue, as u16 |
| 692 | 12 | place in the world, x, y, z, fixed |
| 704 | 12 | place in the space of the part above it, x, y, z, fixed |
| 716 | 12 | pivot in the part's own space, x, y, z, fixed |
| 752 | 24 | box of the shape, fixed: largest and smallest z, then y, then x |
| 800 | 24 | sine and cosine of three angles that turn the part in the world, fixed |
| 824 | 24 | three more pairs, probably the same relative to the part above |
| 848 | | name of the material, with a length byte |
| 890 | 4 | size in the world, fixed |
| 894 | 4 | size relative to the part above, fixed |
| 898 | 8 | numbers of the part above, first part below, previous and next part beside it, u16. `FF80` is none |
| 914 | 12 | smallest and largest turn round three axes, in tenths of a degree, i16 |
| 926 | 24 | smallest and largest shift along three axes, fixed |
| 1006 | 2 | kind of shape: `0080` outlines, `0082` and `0100` a picture in QuickDraw format |
| 1008 | | the shape |

Other bytes weren't worked out.

### Shape

| Size | Contents |
|---|---|
| 2 | 0 |
| 2 | n, bytes in each of the four outlines |
| n | first outline, as pairs of i16: distance along the part, height |
| 4 | unknown |
| n, 4 | second outline, and 4 unknown bytes |
| n, 4 | third outline, and 4 unknown bytes |
| n | fourth outline |
| 4 | m, bytes in the cross-section |
| m | cross-section, as pairs of i16 u and v |

512 stands for 1. The cross-section is moved along the part and stretched to fit the outlines. For a distance d and a point u, v:

- x = -d/512
- y = v/512 times the height in the first outline at d, or in the second if v is below zero
- z = u/512 times the height in the third outline at d, or in the fourth if u is below zero

The heights of the second and fourth outlines are negative, so take them without their sign. The four outlines don't always have their points at the same distances. The box at 752 agrees with this in 240 of 253 parts. The rest weren't looked into.

### Placing a part

A point p of the shape goes to

`place + size * R * (p - pivot)`

with place at 692, size at 890, and R made from the pairs (s0, c0), (s1, c1), (s2, c2) at 800:

R = turn round y by (s0, c0), times turn round z by (-s1, c1), times turn round x by (-s2, c2)

Turns are for column vectors, with z = x × y. The place of a part comes from the part above it in the same way, from its place at 704 without a pivot. In all 263 linked parts of the samples this gives the place at 692 with an error below 0.0001. The y axis points down in all samples.

## Open questions and notes

- `MATR`, `MATS`, `LUXO`, `SENV`, and how the pictures of kinds `0082` and `0100` lie on a part
- Which axis each limit belongs to. Most are 180 or 360 degrees either way; in the two figures some parts are held to -30 to 30, -45 to 80 and -45 to 45
- `tumble.cmd` beside the walking figure is a text file of commands that turn named parts from frame to frame

## Sources

- [MacWEEK, 25 October 1988](https://archive.org/details/mac-week-v-2-n-43): advertisement by Paracomp, and a mention on page 25
- [MacWEEK, 21 August 1990](https://archive.org/details/mac-week-v-4-n-29): Swivel 3D Professional
- [Brochure of Swivel 3D](https://archive.org/download/Macintosh_Garden_Manuals_2021_S-T/swivel_3d.pdf): the makers
- Layout: worked out for this page from the samples on DiscMaster, December 2026
