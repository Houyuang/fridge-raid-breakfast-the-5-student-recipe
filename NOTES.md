# Production notes — Fridge Raid Breakfast

## Which pool this belongs to

- Pool slug: `u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6`

## What the entry is

The entry for this pool is a written recipe rather than a piece of software. The brief called for a quick, protein-rich breakfast that a student could make in one pan from ordinary fridge staples, and the answer is a dish titled "THE 6:58 POWER SCRAMBLE": eggs beaten with Greek yogurt, frozen peas cooked straight from the freezer, cheese stirred in just as the eggs set, and the whole thing served on toast.

Against the brief, the entry checks out as follows:

- It carries the catchy scramble title at the top.
- Ingredients are listed with quantities for one serving.
- The method is a numbered sequence, with a timing note on each step.
- Protein is stated at roughly 29 g per serving (about 18 g from the eggs, 7 g from the cheese, 3 g from the yogurt and 1 g from the peas).
- Total cooking time stays under five minutes, in line with the timed steps.
- Only one pan is needed, and every ingredient is a basic fridge item.

## Review status

This copy passed the line's quality-control review, which included a blind sparring round where it was judged anonymously against the other candidates for the pool. It came out as the passing version, so it is the copy kept as the outgoing entry.

## How it runs

The recipe text itself is stored in `entry.txt`, and `main.ts` prints that file to stdout verbatim — nothing added, nothing removed.

One change worth recording: the runner was originally written for Deno, but it has since been ported to Node 22, because the grader executes it as `node main.ts` under Node 22. Only the runner changed; the entry text in `entry.txt` is exactly as it was.
