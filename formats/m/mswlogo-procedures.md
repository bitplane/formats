---
id: mswlogo-procedures
name: "MSWLogo procedures"
also_known_as: ["Windows LOGO Drawing Code", "MSWLogo saved design", "FMSLogo procedures"]
kinds: ["vector"]
extensions: ["lgo", "lg"]
mime_types: []
platforms: ["Windows"]
developers: ["George Mills", "David Costanzo"]
first_released: "<=1992"
date_basis: "sourced limit: MSWLogo 1.2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MSWLogo procedures

Program text of MSWLogo and FMSLogo, two versions of the Logo language for Windows. In Logo a drawing is a list of steps for a turtle that moves over the screen with a pen, so the program is the picture. The files hold no pixels and no finished lines.

## How to recognise it

Plain text. A definition starts with `to` and the name of the procedure and ends with a line `end`. There are no fixed first bytes.

By TrID's list, `.lgo` and `.lg` are also the endings of a bitmap by Image-In that starts with `IMAGE-IN LOGO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FMSLogo (Windows, open source) | runs and saves the programs; the follower of MSWLogo |
| MSWLogo (Windows, free) | the older program |

## Documentation

- [SAVE](https://fmslogo.sourceforge.io/manual/command-save.html) in FMSLogo's manual: the command writes the definitions of all procedures, variables and property lists that aren't buried, and the example is a file `myprograms.lgo`
- [FORWARD](https://fmslogo.sourceforge.io/manual/command-forward.html) and [RIGHT](https://fmslogo.sourceforge.io/manual/command-right.html), two of the turtle's commands
- [History of FMSLogo](https://fmslogo.sourceforge.io/history): George Mills brought UCBLogo to Windows as MSWLogo, and David Costanzo went on with it as FMSLogo
- [Logo Programming](https://en.wikibooks.org/wiki/Logo_Programming) at Wikibooks
- [MSWLogo at Softronix](https://www.softronix.com/logo.html), its home
- [Dexvert's list of formats that it doesn't convert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md), with the entry "Windows LOGO Drawing Code"

## Samples

None recorded yet.

## Original software

- [MSWLogo 1.2](https://archive.org/details/MSWLOG12_ZIP) (1992) and [MSWLogo 3.5](https://archive.org/details/MSWEXT35_ZIP) (1993) at archive.org
- [FMSLogo 7.7.0](https://archive.org/details/fmslogo-7.7.0) at archive.org

None of them was opened for this page.

## Related formats

- [LogoWriter page](../l/logowriter-page.md): another Logo, which saves pages with a picture

## Technical specification

The file is the source text of the language, one instruction after another. The turtle's commands make the drawing: `REPEAT 4 [FORWARD 100 RIGHT 90]`, an example in FMSLogo's manual, draws a square with sides of 100 steps.

## Open questions and notes

None recorded yet.

## Sources

- Date: [MSWLogo 1.2](https://archive.org/details/MSWLOG12_ZIP), 1992
- [SAVE](https://fmslogo.sourceforge.io/manual/command-save.html)
- [FORWARD](https://fmslogo.sourceforge.io/manual/command-forward.html)
- [RIGHT](https://fmslogo.sourceforge.io/manual/command-right.html)
- [History of FMSLogo](https://fmslogo.sourceforge.io/history)
- [Logo Programming](https://en.wikibooks.org/wiki/Logo_Programming)
- [MSWLogo at Softronix](https://www.softronix.com/logo.html)
- [Dexvert's list of formats that it doesn't convert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
