---
id: qxengine-asset
name: "QXEngine texture, model and animation (QXT, QXM, QXA)"
also_known_as: ["QXT", "QXM", "QXA"]
kinds: ["texture", "3D model or scene", "animation"]
extensions: ["qxt", "qxm", "qxa"]
mime_types: []
platforms: ["BREW", "Zeebo"]
developers: ["Qualcomm"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# QXEngine texture, model and animation (QXT, QXM, QXA)

Files of QXEngine, a 3D engine by Qualcomm for BREW phones and the Zeebo game console. `.qxt` is a texture, `.qxm` a model and `.qxa` an animation.

## How to recognise it

An animation begins with `QX`, two zero bytes and `QXA`, and has `PTRD` at offset 36, by a TrID definition made from 18 files. The first bytes of the other two were not found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Nothing found | games read the files with a library of the engine |

## Documentation

- [zeebx-emu, formats and security](https://github.com/ZeebxTeam/zeebx-emu/blob/43a12d83aa3e93153924c4a0baad7c0815823587/docs/03-formats-and-security.md): says what the three endings are
- [TrID definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/q/qxa-brew.trid.xml)

## Samples

None found for certain. [`Zeebo Files.zip`](https://archive.org/details/Zeebo) at archive.org has `brew/qx_animsample.rar` (65,300 bytes), an animation example by its name. The games in the same item may hold more.

## Original software

- QXEngine came with the software development kit of the Zeebo, as `QXBinaryDistribInstaller.msi` in version 1.2.4 (named in the document of zeebx-emu). No copy was looked for.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes of the animation are known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [zeebx-emu, formats and security](https://github.com/ZeebxTeam/zeebx-emu/blob/43a12d83aa3e93153924c4a0baad7c0815823587/docs/03-formats-and-security.md)
- [TrID definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/q/qxa-brew.trid.xml)
