---
id: daz-studio-binary-files
name: "DAZ Studio binary files (DAZ, DSO, DSD, DSV)"
also_known_as: ["DAZ Studio Scene", "DAZ Studio Object", "DAZ Studio Deltas", "DAZ Studio Vertex Map"]
kinds: ["3D model or scene"]
extensions: ["daz", "dso", "dsd", "dsv"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DAZ 3D"]
first_released: "<=2007"
date_basis: "sourced limit: a review of version 1.4.16"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date", "specification", "reverse engineering"]
---

# DAZ Studio binary files (DAZ, DSO, DSD, DSV)

These are the native files of DAZ Studio before the text format [DSON](../d/daz-dson-dsf-duf.md): the scene, and next to it the parts it needs. DAZ 3D describes them as binary files made of blocks, written by storing the program's own objects one after another, and marks all four as out of use. The layout is not published.

## How to recognise it

Not known. No source that names the first bytes was found.

## Versions and variants

| Ending | Name by the maker | What it holds |
|---|---|---|
| `.daz` | Daz Studio Scene | a scene |
| `.dso` | Daz Studio Object | a mesh |
| `.dsd` | Daz Studio Deltas | by its name differences, probably a morph |
| `.dsv` | Daz Studio Vertex Map | by its name something kept for each vertex; the maker gives only the name |

## What opens it

| Program | What it does |
|---|---|
| DAZ Studio | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's [list of file endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start) with a line on each ending
- The [introduction to the DSON specification](http://docs.daz3d.com/doku.php/public/dson_spec/start) says why the old scene format was given up: it could only sensibly be read by DAZ Studio itself, because it follows that program's inner structures so closely

## Samples

None recorded yet.

## Original software

DAZ Studio is offered by its maker, DAZ 3D.

## Related formats

- [DAZ Studio DSON (DSF, DUF)](../d/daz-dson-dsf-duf.md), which took their place

## Technical specification

Not published, and no description by others was found. The maker only says: binary, built of blocks, each block one of the program's objects.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found readers for the newer DSON files, none for these.
- Whether present versions of DAZ Studio still open all four kinds was not checked.

## Sources

- [list of file endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start)
- [introduction to the DSON specification](http://docs.daz3d.com/doku.php/public/dson_spec/start)
- Date: [ATPM, January 2007](https://archive.org/details/ATPMezineVolume13), a review of DAZ Studio 1.4.16. It is a limit for the program
