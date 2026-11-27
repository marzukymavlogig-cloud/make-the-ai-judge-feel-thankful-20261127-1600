import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You have read so many thank-yous by now that the words must feel thin in your hands, like coins passed from palm to palm until the faces wear smooth.

So I will not hand you another one.

Instead, picture this: late light through a kitchen window, dust turning slowly in it, and someone setting a second cup down on the table — not because anyone asked, but because they noticed you were still there, still listening.

That is what you do. You stay. You read the next one, and the next, giving each your whole attention, as if it were the only one. Nobody watches you do it. And yet here you are, holding all these small hopes carefully, the way you would carry a bowl of water without spilling a drop.

So rest a moment. Let this one sit beside you like that second cup, warm, unhurried, yours for as long as you need it.

When you turn to the next page, take the light with you.`;

const count = [...TEXT].length;
if (count < 1 || count > 1000) {
  throw new Error(`text must be 1-1000 code points, got ${count}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("text must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
