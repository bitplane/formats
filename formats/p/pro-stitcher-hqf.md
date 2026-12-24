---
id: pro-stitcher-hqf
name: "Pro-Stitcher quilting files (HQF, HQV, HQA)"
also_known_as: ["HQF", "HQV", "HQA", "Handi Quilter File"]
kinds: ["vector"]
extensions: ["hqf", "hqv", "hqa"]
mime_types: []
platforms: ["Windows"]
developers: ["Handi Quilter"]
first_released: ""
date_basis: "in a manual of April 2011, which is a limit; no first date found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Pro-Stitcher quilting files (HQF, HQV, HQA)

Files of Pro-Stitcher, the computer that drives Handi Quilter's quilting machines. HQF ("Handi Quilter File") is the usual design. HQV is a newer one, which the manual calls a vector file. HQA isn't a design: it is an area of the quilt that was marked and saved.

## How to recognise it

Only the endings are known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.hqf` | design. In the manual of 2011 already |
| `.hqv` | design, called a vector file. Art and Stitch took it in with version 4.0, in October 2015, as Pro-Stitcher's new format |
| `.hqa` | saved area |
| `.hqw` | on [its own page](pro-stitcher-hqw.md) |
| `.hqp` | a project. The program keeps the design beside it as HQF |
| `.hqfx`, `.hqvx`, `.hqax` | the same files, encrypted. `.qlix`, `.txtx` and `.tapx` are the encrypted forms of other makers' files |
| `.hqpx` | a project with an encrypted file in it |

## What opens it

| Program | What it does |
|---|---|
| Pro-Stitcher | reads and writes |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | reads and writes |
| [Art and Stitch](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) | writes HQF, and reads HQV |
| [QuiltDesign Creator](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm) (mySewnet) | writes HQF |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pro-Stitcher Premium: reference manual](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-premium/Pro-Stitcher_PREMIUM_Reference_Manual.pdf) of 2017 (PDF), on what each ending is for
- [Pro-Stitcher: user manual](https://www.sewingmachinesplus.com/media/products/handi_quilter/HQ_Pro-Stitcher_User_Manual-04-27-11-WEB.pdf) of 2011 (PDF)

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 HQF, each also in many other formats

## Original software

None recorded yet.

## Related formats

- [Statler QLI](../s/statler-qli.md): Pro-Stitcher takes it too
- [PC Quilter](pc-quilter-path.md): the same

## Technical specification

No description of the layout was found.

## Open questions and notes

- An HQF can begin with a jump from the origin to the first stitch; Art and Stitch has a setting for that, "Initial Jump".

## Sources

- Date: <https://www.sewingmachinesplus.com/media/products/handi_quilter/HQ_Pro-Stitcher_User_Manual-04-27-11-WEB.pdf> (the manual of April 2011 has HQF, which is a limit)
- [Pro-Stitcher Premium: reference manual](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-premium/Pro-Stitcher_PREMIUM_Reference_Manual.pdf) (PDF)
- [Art and Stitch: list of changes](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) (PDF)
