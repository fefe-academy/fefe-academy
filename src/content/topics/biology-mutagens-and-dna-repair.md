---
title: "Mutagens and DNA Repair"
level: 5
subject: biology
unit: "K"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A can of spoiled meat that had received enough radiation to kill a thousand people led to the toughest bacterium we know. See what damages DNA and how the cell fixes it, thousands of times a day."
---
In 1956, Arthur Anderson in Oregon wanted to preserve canned meat with radiation. He gave the cans a dose that, as everybody knew, no living thing would survive: thousands of times what kills a human. Then he stored them. Some of them spoiled anyway. He opened one, and there was something pink in it, alive and in good spirits. It's now called *Deinococcus radiodurans*, the "terrible berry that endures radiation." Its DNA had been shattered into hundreds of pieces. A few hours later, it had put them back together, in the right order. There's no place on Earth with radiation like that, so why can it do it? Probably because *drying out* breaks DNA in just the same way. It learned to survive droughts, and the rest came free of charge.

## Damage isn't a mutation yet

This is the most important distinction in the whole topic:

- **Damage** is something *chemically wrong* with DNA: a broken strand, a missing base, two that are stuck together. The cell can notice it.
- A **mutation** is a *correct* base pair in the wrong place. Nobody can notice it anymore.

Damage becomes a mutation when it's copied before it's been repaired. So the cell is in a race against its own next division. That's why it has checkpoints: if there's too much damage, it waits.

![A flow diagram: normal DNA, then damage by an agent. One arrow leads to repair and back to normal, the other through copying to a permanent mutation. A third leads to the cell's death.](/figures/damage-race.svg)

## What wears DNA out

| What | Damage | How many per cell and day |
| --- | --- | --- |
| warmth and water | bases fall off | about 10,000 |
| water | C turns into U | about 100 to 500 |
| oxygen from our own breathing | altered bases | about 10,000 |
| copying errors | wrong pairs | a few |
| an hour of summer sun (skin) | stuck T's | up to 100,000 |

You see: most of it comes from *living*, not from any poison. But agents from outside add to it:

- **Ultraviolet** joins neighboring pyrimidines into a **dimer**. The double helix gets a bump.
- **X and γ rays** knock electrons out of water. The fragments that form (radicals) attack DNA. What's worst is a break in *both* strands.
- **Chemicals.** Some look like a base and pair wrongly. Some hang a group onto it. Flat ones push themselves between the base pairs and cause shifts of the frame.

**Why does DNA contain T and not U?** Here's the answer. C loses its amino group now and then and becomes U. If U were a normal letter, nobody could tell which ones are wrong. As DNA uses T, each U is suspicious and gets cut out.

**Example 1. Tobacco.** In the lung cells of somebody who smokes a pack a day, about 150 new mutations pile up per year. After 30 years: 4,500 in each cell.

## The workshop

![Four panels with the types of repair: a single wrong base is exchanged, a bump is cut out as a strip of 30 letters, a mismatch behind the fork is corrected on the new strand, and a double break is filled using the sister chromatid.](/figures/repair-shop.svg)

| Repair | What for | How |
| --- | --- | --- |
| **proofreading** | error while copying | the polymerase goes back and takes it out |
| **mismatch** | slipped through | cut the *new* strand, redo it |
| **base excision** | a single damaged base (U, oxidized G) | take out the base, then one letter new |
| **nucleotide excision** | bumps: UV, tobacco | cut out about 30 letters, fill them in |
| **recombination** | both strands broken | copy from the sister chromatid: exact |
| **end joining** | both broken, no sister | glue the ends: quick, some letters lost |

The principle behind most of it is beautifully simple: DNA has *two* strands. If one's broken, the other still knows what should be there.

**Example 2. How exact in the end?**

The polymerase picks the wrong one in $10^{-5}$. Proofreading lets 1 in 100 through, and mismatch repair 1 in 1,000: $10^{-10}$. In a cell with $6.4\cdot10^9$ pairs: less than one error per division.

It's as if you typed out the complete works of Shakespeare 2,000 times and made one typo.

## When the workshop is closed

- **Xeroderma pigmentosum:** no nucleotide excision. Each sunbeam leaves something behind.
- **Lynch syndrome:** mismatch repair is broken. Very high risk of colon cancer, often before 50.
- **BRCA1, BRCA2:** repair by recombination doesn't work well. Breast and ovarian cancer.

**A weakness can be used.** A tumor with broken BRCA depends on its remaining repair enzymes. The drugs called PARP inhibitors block one of them. Healthy cells have a detour, the tumor doesn't. This is called *synthetic lethality*: each fault by itself is bearable, both together aren't.

**Is a small dose dangerous?** With radiation, it's assumed that the risk rises in proportion to the dose, without a safe threshold. It's hard to prove at very low doses, as chance and natural background cover it up. The background is about 2 to 3 mSv a year, a flight across the Atlantic 0.05, a CT scan of the abdomen about 8.

**Example 3. In perspective.** At 5% risk of fatal cancer per sievert, a CT scan adds $0.008\cdot0.05 = 0.04\%$, to a risk of about 25% that everybody has. If the doctor has a good reason for it, it's worth it.

**The test with bacteria.** In the 1970s, Bruce Ames came up with a cheap test. He took bacteria that can't make the amino acid histidine because of a mutation, and put them on a plate without it. Only those survive in which the gene mutates *back*. If you add a substance and many more colonies grow, it's a mutagen. He adds liver extract, too, because some substances only become dangerous after the liver has worked on them.

## Your turn

**What's the difference between damage and a mutation?** Damage is a chemical fault that the cell can recognize. A mutation is a correct pair with the wrong letter, and can't be noticed anymore.

**What does ultraviolet light do to DNA?** It joins two neighboring pyrimidines, usually thymines, into a dimer.

**Why does it help that DNA has two strands?** If one is damaged, the other serves as a template for the repair.

**Why does DNA use thymine instead of uracil?** Cytosine sometimes turns into uracil. As uracil doesn't belong in DNA, it's recognized and removed.

**How does the Ames test work?** You count how many bacteria that need histidine mutate back to making their own, with and without the substance.

## What to take away

Your DNA breaks thousands of times a day and is mended thousands of times a day. Only what's copied before it's mended stays.
