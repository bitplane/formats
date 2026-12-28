---
id: mikumikudance-pmd
name: "PMD model (MikuMikuDance)"
also_known_as: ["Polygon Model Data"]
kinds: ["3D model or scene"]
extensions: ["pmd"]
mime_types: []
platforms: ["Windows"]
developers: ["Yu Higuchi"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the first program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PMD model (MikuMikuDance)

The first model format of MikuMikuDance, a free Japanese program for making dances with 3D figures (2008). A file has a mesh with bones, chains of bones that follow a target, facial expressions, and bodies and joints for hair and clothes that move by themselves.

## How to recognise it

The file starts with the letters `Pmd`, then the floating point number 1.0 (00 00 80 3F).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [assimp](https://github.com/assimp/assimp) | has a full parser for the format, below its reader for the later format PMX |
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_MikuMikuDance_pmd.py) | reads the mesh and the materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [assimp, `MMDPmdParser.h`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MMD/MMDPmdParser.h): every part of the file
- [Noesis plugin `fmt_MikuMikuDance_pmd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_MikuMikuDance_pmd.py): a second reader that agrees as far as it goes

## Samples

- [Models by Nakao](https://archive.org/details/nakao-models): `Nakao models.zip` has many `.pmd` files

## Original software

- [MikuMikuDance 1.30, English](https://archive.org/details/mikumikudance-e130) (March 2008, Windows)
- [MikuMikuDance 2.02](https://archive.org/details/mikumikudance-v202) (August 2008)
- [MikuMikuDance 7.39, English](https://web.archive.org/web/20121224074401/http://www.geocities.jp:80/higuchuu4/index_e.htm): the maker's page of 2012, with links to four versions
- [MikuMikuDance 9.32, English](https://archive.org/details/mikumikudance-9.32-64-bit-version-backup) (64-bit)
- [MikuMikuDance 9.32](https://learnmmd.com/downloads/): LearnMMD, with 32-bit and 64-bit versions

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Whole numbers of bones and points count from 0. Texts have a fixed size and end at the first 0. They are in the Japanese code Shift JIS.

| Part | Size | Meaning |
|---|---|---|
| header | 3, 4, 20, 256 | `Pmd`, version 1.0, name, remark |
| points | 4, 38 each | see below |
| indexes | 4, 2 each | three for a triangle |
| materials | 4, 70 each | see below |
| bones | 2, 39 each | name (20), parent (2), bone at the tail (2), kind (1), bone of its target (2), place (12) |
| chains | 2, then each | target bone (2), bone at the end (2), length n (1), number of rounds (2), largest angle (4), n bone numbers (2 each) |
| expressions | 2, then each | name (20), number of points n (4), kind (1), then n times point number (4) and x, y, z (12) |
| shown expressions | 1, 2 each | numbers of expressions |
| groups of bones | 1, 50 each | names |
| bones in groups | 4, 3 each | bone (2) and group (1) |

The first size is that of the count in front of the list.

**Point:** place (12), normal (12), place on the texture (8), two bone numbers (2 each), weight of the first bone (1 byte), and a byte that is 1 if the point gets no outline.

**Material:** colour with opacity (16), power of the highlight (4), colour of the highlight (12), ambient colour (12), number of the cartoon texture (1), outline (1), number of indexes (4), file name (20). The materials take the indexes one after another. The file name can hold two names with a `*` between them: the texture and a picture for reflections.

**Kinds of bone:** 0 turns, 1 turns and moves, 2 target of a chain, 3 unknown, 4 moved by a chain, 5 moved by another turn, 6 end of a chain, 7 not shown, 8 twists, 9 turns along.

**Kinds of expression:** 0 base, 1 eyebrows, 2 eyes, 3 mouth, 4 other.

Then follow parts that older files don't have:

1. English names: a byte; if it isn't 0, the name of the model (20) and the remark (256), then a name for each bone (20), for each expression except the base one (20) and for each group (50)
2. ten names of cartoon textures, 100 bytes each
3. bodies: count (4), then 83 bytes each: name (20), bone (2), group (1), mask of groups (2), shape (1: 0 ball, 1 box, 2 capsule), size, place and turn (12 each), mass, damping of moves, damping of turns, bounce, friction (4 each), kind (1: 0 follows the bone, 1 moves freely, 2 both)
4. joints: count (4), then 124 bytes each: name (20), two body numbers (4 each), place and turn (12 each), lower and upper limit of moves, lower and upper limit of turns, stiffness of moves, stiffness of turns (12 each)

## Open questions and notes

- In an expression of the kind base the point numbers belong to the mesh. That the other kinds count within the base one isn't said in the two readers.
- The year is that of the first release of the program.

## Sources

- Date: <https://en.wikipedia.org/wiki/MikuMikuDance>
- [assimp, `MMDPmdParser.h`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MMD/MMDPmdParser.h)
- [Noesis plugin `fmt_MikuMikuDance_pmd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_MikuMikuDance_pmd.py)
