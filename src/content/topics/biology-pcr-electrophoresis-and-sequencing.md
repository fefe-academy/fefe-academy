---
title: "PCR, Electrophoresis and Sequencing"
level: 5
subject: biology
unit: "L"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 1986, a genetic fingerprint was used in a murder case for the first time, and the first thing it did was to clear an innocent man. Learn to multiply, sort and read DNA."
---
Alec Jeffreys knew the time to the minute: Monday, September 10, 1984, five past nine in the morning. He pulled an X-ray film out of the developing bath in Leicester, England, and saw a muddle of stripes. Then it dawned on him: each person had their own pattern, and the children had half from each parent. A genetic fingerprint. Two years later, the police called. Two girls had been murdered in the villages nearby. A 17-year-old had confessed to one of the crimes. Jeffreys compared. It was the *same* man in both cases, but not the one in prison. The boy was set free. Then 5,000 men in the area were asked for a blood sample. The culprit sent a colleague in his place. The colleague talked about it in a pub, and that was that.

## Copying: PCR

Three temperatures, over and over, in a little machine:

![Three panels for 95, 55 and 72 degrees: strands separate, primers attach, and the polymerase extends; below, the number of copies after rounds 1 to 4.](/figures/pcr-rounds.svg)

1. **95 °C:** the strands separate.
2. **50 to 65 °C:** the two *primers* attach, one at each side of the stretch you want.
3. **72 °C:** a polymerase from bacteria in hot springs fills in the rest. It survives the 95.

**Example 1.** From *one* molecule, 30 rounds: $2^{30} = 1.07\cdot10^9$. With $e = 0.9$: $1.9^{30} = 2.3\cdot10^8$. In under two hours.

**How long does a primer have to be?** It should match only *once* in the whole genome. $4^n > 3.2\cdot10^9$: $n = 16$. So 18 to 25 letters are used.

**How much was there at the start?** In real-time PCR, a dye glows while it's running. The round at which a certain brightness is reached is $C_t$. Each round *earlier* means twice as much at the start.

**Example 2.** Sample A: $C_t = 22$, B: 27. A had $2^5 = 32$ times as much.

## Sorting: the gel

DNA is negative, because of the phosphates. In an electric field, it moves to the **plus** pole. The gel is like a thicket: small pieces slip through, large ones get stuck.

![A gel seen from above with wells at the minus end, a ladder in the first lane with sizes, and three samples. Next to it, a graph of the logarithm of the size against the distance, a straight line.](/figures/gel-run.svg)

**Example 3. Reading a size.** Ladder: 1,000 pairs at 30 mm, 100 at 60 mm. A band at 45 mm: halfway on the log scale: $10^{2.5} = 316$ pairs. Not 550!

## Fingerprints today

In our DNA, there are places where a short word repeats, such as GATA. You have, for example, 7 copies from your mother and 11 from your father. Everybody is different, and none of it says anything about your health. Around 20 such places (*STRs*) are copied by PCR and measured.

**Example 4. How rare is a match?** With genotype frequencies of about 1 in 15 at each of 20 places: $15^{20} = 3\cdot10^{23}$. There are $8\cdot10^9$ people. It's practically impossible for two people, other than identical twins, to match.

![A gel with lanes for a mother, a child and two possible fathers at three STR sites. Each of the child's bands is found in the mother or in father 2.](/figures/str-gel.svg)

**Solving a paternity problem.** Cross out all the bands that the child has from its mother. What's left *must* come from the father. If a man lacks even two or three of them, he's out. If he has them all, calculate how likely that would be by chance.

**What it can't do:** it doesn't say *when* the DNA got there or *how*. And with 30 rounds of copying, a flake of skin from the person in the laboratory is enough to cause confusion. Between 1993 and 2009, the German police hunted a "phantom" who'd left her DNA at 40 crime scenes. It came from a worker who'd packed the cotton swabs.

## Reading: sequencing

**Sanger, 1977.** You let a polymerase copy, and mix in a few letters that lack the 3′–OH. Wherever one of those goes in, the chain ends. That gives pieces of every length, each with a color for its last letter. Sorted by size, you read the colors from the shortest to the longest.

**Example 5.** Pieces: 21 T, 22 A, 23 C, 24 C, 25 G (after a primer of 20). New strand: 5′-TACCG-3′. Template: 3′-ATGGC-5′.

**Today.** Millions of short pieces at a time on a glass slide, and a computer puts them together. Or a single strand is pulled through a pore in a membrane, and the current gives away the letters.

**Example 6.** 640 million pieces of 150 letters on a human genome: 30 times. The first genome took 13 years and 2.7 billion dollars. Today it takes a day and a few hundred dollars.

## Your turn

**What are the three steps of a PCR round?** Separating the strands at 95 °C, attaching the primers at about 55, and extending at 72.

**Why does DNA move to the positive pole?** Its phosphate groups are negatively charged.

**Which pieces travel farthest in a gel?** The shortest ones, as they slip through the pores more easily.

**What's compared in a genetic fingerprint?** The number of repeats at about 20 places in the DNA (STRs).

**How does the Sanger method end the chains?** With nucleotides that lack the 3′–OH group, so nothing can be added.

## What to take away

Multiply with heat and primers, sort with current and gel, read with colors. And remember that DNA says who, not when or why.
