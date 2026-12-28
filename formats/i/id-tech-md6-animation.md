---
id: id-tech-md6-animation
name: "id Tech MD6 animation (bmd6anim)"
also_known_as: ["bmd6anim", "md6anim"]
kinds: ["animation"]
extensions: ["bmd6anim", "md6anim"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=2014"
date_basis: "sourced limit: The Evil Within, a game with these files, came out in October 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "MIME type"]
---

# id Tech MD6 animation (bmd6anim)

Movement of a skeleton for models of the id Tech engine. It is known from The Evil Within and its sequel and from Doom of 2016; a forum thread names it for RAGE. The animation goes with a [`.bmd6model`](../r/rage-bmodel.md).

## How to recognise it

No first bytes recorded. Go by the ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EvilWithin_1, EvilWithin_2 | tools by the forum member daemon1: take a `.bmd6model` and a `.bmd6anim` of The Evil Within 1 or 2. Only the animations of film scenes work |

## Documentation

- [Evil Within 1/2 animations](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Evil%20Within%2012%20animations_21854.md), a saved forum thread of 2020, where the tools were given out. The link to them there no longer answers
- [SnapMap Plus, authoring](https://github.com/doom-snapmap/snapmap-plus/blob/7c7852cf06cc1f0fdb644ab5b6b5231f52d75d78/docs/authoring.md): the folder `animations` of Doom with its `.bmd6anim` files

## Samples

A [saved forum thread](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/RAGE%20.bmd6model%20%26%20.bmd6anim_17749.md) of 2018 links two files, `sentrybot.bmd6model` and `idle.bmd6anim`. The links are shortened in the saved copy.

## Original software

None recorded yet.

## Related formats

- [RAGE model](../r/rage-bmodel.md)

## Technical specification

Not published, and no open reader was found.

## Open questions and notes

- In Doom, other files of the game name the animation with the ending `.md6anim`. The file that is loaded ends in `.bmd6anim`.
- The Evil Within uses animations of another kind, made with Morpheme, during play.

## Sources

- [The Evil Within](https://en.wikipedia.org/wiki/The_Evil_Within), Wikipedia: date and engine
- [Evil Within 1/2 animations](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Evil%20Within%2012%20animations_21854.md)
- [SnapMap Plus, authoring](https://github.com/doom-snapmap/snapmap-plus/blob/7c7852cf06cc1f0fdb644ab5b6b5231f52d75d78/docs/authoring.md)
