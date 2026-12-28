---
id: gamebryo-kfm
name: "Gamebryo keyframe manager (KFM)"
also_known_as: ["KFM"]
kinds: ["animation"]
extensions: ["kfm"]
mime_types: []
platforms: ["Windows"]
developers: ["Numerical Design Limited", "Emergent Game Technologies"]
first_released: "<=2005"
date_basis: "sourced limit: Civilization IV, which NifTools names for the format, came out on 25 October 2005, [Steam](https://store.steampowered.com/app/3900/)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Gamebryo keyframe manager (KFM)

A small file that ties a character of a Gamebryo game to its animations. It names the model, the animation files, and how to pass from one animation to the next. The model is a [NIF (NetImmerse and Gamebryo)](../n/nif.md) file and the animations have the ending `.kf`.

## How to recognise it

The first line is `;Gamebryo KFM File Version` with a number such as 2.0.0.0b.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PyFFI | a Python library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NifTools: description of the format in XML](https://github.com/niftools/kfmxml/blob/91eff92daf197f0c5376740ed4b000d064138ec2/kfm.xml)
- [NifTools, PyFFI: the reader](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/kfm/__init__.py)

PyFFI builds its reader from this XML file, so the two aren't independent.

## Samples

None recorded yet.

## Original software

- [Gamebryo Tech Demos](https://archive.org/details/EGTGB3DMO): by Emergent Game Technologies, for Windows, `GbEmergeExtractSetup.exe` (279,718,912 bytes)
- [Civilization IV](https://archive.org/details/sid-meiers-civilization-iv-europe-australia-enfrdeesit): 2005, European disc image
- [Civilization IV on Steam](https://store.steampowered.com/app/3900/): sold for Windows
- [Oblivion on Steam](https://store.steampowered.com/app/22330/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [NIF (NetImmerse and Gamebryo)](../n/nif.md): the models and animations that the file names

## Technical specification

Numbers are little-endian and have 32 bits. A text is its length and the characters.

The first line ends with a line feed. The known versions are 1.0, 1.2.4b, 2.0.0.0b, 2.1.0.0b, 2.2.0.0b and 2.2.0.1b.

1. from version 2.0 on, a byte whose meaning isn't known
2. the name of the NIF file
3. a name that NifTools calls "master"
4. two whole numbers and two floats whose meaning isn't known
5. the number of animations
6. the animations
7. a number whose meaning isn't known

Version 1.0 has nothing after the first line.

An **animation** is:

1. the number of the event that starts it
2. up to version 1.2.4b, a name
3. the name of the KF file
4. the number of the animation inside that file
5. the number of transitions, and the transitions

A **transition** has the number of the animation it goes to and a type. Unless the type is 5, there follow its length in seconds, a list of steps in between, each with a number and a text, and a count of pairs of time marks.

## Open questions and notes

NifTools lists files from Civilization IV, Oblivion, The Guild 2, Loki, Megami Tensei: Imagine and Dragonica, among others.

Version 2.2.0.1b has more names and floats at the end of each animation. What they mean isn't known.

## Sources

- [NifTools: description of the format in XML](https://github.com/niftools/kfmxml/blob/91eff92daf197f0c5376740ed4b000d064138ec2/kfm.xml)
- [NifTools, PyFFI: the reader](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/kfm/__init__.py)
- [Civilization IV on Steam](https://store.steampowered.com/app/3900/)
