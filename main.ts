// letter-after-crypto-mistake
// Writes a short, warm letter to a friend after their first crypto mistake
// to /output/entry.txt (and prints it to stdout).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 700 characters,
// not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const letter = `Hey —

I heard what happened. I am sorry. That sick feeling? I have had it too. It does not mean you are stupid. It means you tried something new.

Here is the one thing I wish someone had told me: never put in money you cannot afford to lose. Not because you will always lose it, but because when you do lose some, you still need to sleep, eat, and think straight. If a loss would wreck your month, the bet was too big.

You did not lose your judgment. You paid tuition for it. Take a breath, write down what happened and one thing you will do differently, then give yourself a week before your next move. Keep going — slower, smaller, wiser. I am here, and I am proud you told me.

— Your friend`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, letter, "utf8");
console.log(letter);
