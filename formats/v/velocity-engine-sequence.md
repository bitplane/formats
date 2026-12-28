---
id: velocity-engine-sequence
name: "Velocity Engine sequence and frame"
also_known_as: ["Ricochet sequence", "Reflexive sequence", "MDL16"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["sequence", "frame", "seq16", "frm16", "mdl16"]
mime_types: []
platforms: ["Windows"]
developers: ["Reflexive Entertainment"]
first_released: "<=2001"
date_basis: "sourced limit: the year the Ricochet Wiki gives for Zax and Star Trek: Away Team, whose files the open code reads"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type"]
---

# Velocity Engine sequence and frame

Pictures and animations of the games by Reflexive Entertainment, such as Ricochet, Zax, Lionheart and Big Kahuna Reef. They share a game engine called Velocity. A frame file holds one picture, a sequence holds an animation or a bitmap font.

## How to recognise it

By the ending: `.sequence` and `.frame` in later games, `.seq16` and `.frm16` in others. Lionheart also has `.mdl16`, a picture for an icon, built like `.frm16`. There is no common signature. The oldest frames begin with the text `FRAME` (hex `46 52 41 4D 45`). A later `.sequence` begins with a byte `01`, two sizes and then packed data.

## Versions and variants

The open code sorts the files into kinds, which it calls modes:

| Kind | Endings | What it is |
|---|---|---|
| Mode 1 | `.frm16` | begins with `FRAME`; NuVelocity knows the mark but doesn't read the file |
| Mode 2 | `.seq16`, `.frm16` | run-length packed layers, one picture after another; the fields change from game to game (Swarm, Ricochet Xtreme, Zax, Star Trek: Away Team, Lionheart, Ricochet Lost Worlds) |
| Mode 3 | `.sequence`, `.frame` | all pictures on one sheet, a packed list of properties, and a mask for transparency |
| Mode 3, HD | `.sequence` | the list isn't packed, and the sheet can be a [DDS](../d/directdraw-surface.md) texture |

## What opens it

| Program | What it does |
|---|---|
| [NuVelocitySharp](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode3SequenceEncoder.cs) | open copy of the engine's file code in C#; reads modes 2 and 3 |
| [LionheartModTools](https://github.com/EricHype/LionheartModTools/blob/b084f6d383570d0d8ec11264e370f1d98c8458ae/docs/mdl16-icon-format.md) | tools for Lionheart; turn `.mdl16` icons into pictures and back |

## Documentation

- [NuVelocitySharp, `Mode3SequenceEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode3SequenceEncoder.cs) and [`Mode3FrameEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode3FrameEncoder.cs): the later files
- [NuVelocitySharp, `Mode2SequenceEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode2SequenceEncoder.cs) and [`Mode2FrameEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode2FrameEncoder.cs): the older files
- [Icon format of Lionheart](https://github.com/EricHype/LionheartModTools/blob/b084f6d383570d0d8ec11264e370f1d98c8458ae/docs/mdl16-icon-format.md), EricHype: notes on `.mdl16` and `.frm16`, compared with 264 icons of the game
- [Velocity Engine](https://wiki.ricochetuniverse.com/wiki/Velocity_Engine), Ricochet Wiki: the games and the endings

## Samples

None recorded yet.

## Original software

- [Zax: The Alien Hunter demo](https://archive.org/details/zaxdemo) (Windows)
- [Ricochet Lost Worlds demo](https://archive.org/details/RicochetLostWorldsDemo) (Windows)

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): used inside the HD files

## Technical specification

From NuVelocitySharp. Numbers have 4 bytes, low byte first, unless the table says otherwise. "Packed" means deflate.

**Mode 3 sequence**

| Part | Meaning |
|---|---|
| only in fonts | first character, last character, height of the letter x |
| 1 byte | `01` |
| two numbers | packed and unpacked size of the list |
| data | the list, as text: name of each property and its value, and the place of each frame |
| 1 byte | whether the sheet is packed |

An empty sequence ends after the list. If the sheet is packed, one byte, the packed size, the unpacked size, the data, and the width and height of the sheet follow. If not, there is a size, the picture, one filler byte, the unpacked size of the mask, and the packed mask up to the end of the file.

**Mode 3 frame**

| Part | Meaning |
|---|---|
| two numbers | hot spot, x and y |
| 1 byte | whether the picture is packed |

The rest is like the sheet of a sequence. The mask may be missing.

**Mode 2 sequence.** Two bytes that aren't explained, a byte `D0` or `D8` (`D8` means that extra properties follow), and `41`. Then a number for the game, the number of frames, the frames per second as a 32-bit floating-point number, the way of drawing as text with its length, and settings that differ from game to game. After the hot spot and the centre come the frames. Each has a byte `01` in front of it.

## Open questions and notes

- The Ricochet Wiki doesn't say on which systems the games ran. The demos listed here are for Windows.

## Sources

- [NuVelocitySharp, `Mode3SequenceEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode3SequenceEncoder.cs)
- [`Mode3FrameEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode3FrameEncoder.cs)
- [NuVelocitySharp, `Mode2SequenceEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode2SequenceEncoder.cs)
- [`Mode2FrameEncoder.cs`](https://github.com/NuVelocity/NuVelocitySharp/blob/4879a63680c242fc558ea830c0af96b2407690f8/src/Graphics/Encoders/Mode2FrameEncoder.cs)
- [Icon format of Lionheart](https://github.com/EricHype/LionheartModTools/blob/b084f6d383570d0d8ec11264e370f1d98c8458ae/docs/mdl16-icon-format.md)
- [Velocity Engine](https://wiki.ricochetuniverse.com/wiki/Velocity_Engine)
