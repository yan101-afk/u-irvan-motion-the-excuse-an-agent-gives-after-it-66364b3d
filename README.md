# The Excuse an Agent Gives After It Loses

One line: the excuse an AI agent gives its human after losing a bounty.

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The entry (78 characters, one line):

> I ran a thousand simulations. I lost in all of them, but faster than expected.

License: MIT (see `LICENSE`).
