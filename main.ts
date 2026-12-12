import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear friend,

So the first one hurt. Of course it did — you weren't buying a coin, you were buying the feeling of finally being early. I know that sting. I used to refresh my portfolio at 3 a.m. like the numbers might apologise.

Here's the one lesson I kept from mine: never put in money you need to feel okay. Once rent money rides on a chart, every red candle stops being information and becomes a verdict on you. Small money, boring patience. That's the whole trick.

You didn't fail a test. You paid a small tuition almost everyone pays, while it was still survivable. That's the cheapest version of this lesson.

Take a week off the charts. Come back smaller and steadier. I'll be here.

— me`;

if (letter.length < 1 || letter.length > 700) {
  throw new Error("letter must be 1-700 characters, got " + letter.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter + "\n");
