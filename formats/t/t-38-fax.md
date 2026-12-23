---
id: t-38-fax
name: "T.38 fax stream"
also_known_as: ["image/t38"]
kinds: ["fax or scanned page"]
extensions: ["t38"]
mime_types: ["image/t38"]
platforms: []
developers: ["ITU-T"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples"]
---

# T.38 fax stream

Fax pages on their way through the internet in real time. T.38 is an ITU-T rule for passing a fax call between two ordinary fax machines over a network. It is a stream and not a normal picture file, but it has the image type `image/t38`.

## How to recognise it

Not known. The registration lists the extension `.T38` and gives no fixed beginning.

## Versions and variants

The first text is from June 1998. The one of April 2002 joined it with its amendments.

## What opens it

No open reader was found.

## Documentation

- [RFC 3362](https://www.rfc-editor.org/rfc/rfc3362.txt): the image type
- [ITU-T T.38](https://www.itu.int/rec/T-REC-T.38)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the coding of fax pages

## Technical specification

The rules are for "Group 3" fax machines, over TCP or UDP. The type name is meant for setting up a call and not for e-mail. The layout of the packets was not read.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.rfc-editor.org/rfc/rfc3362.txt> (the original Recommendation is of 06/98)
- <https://en.wikipedia.org/wiki/T.38>
