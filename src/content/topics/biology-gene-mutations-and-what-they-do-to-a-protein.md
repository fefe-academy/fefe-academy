---
title: "Gene Mutations and What They Do to a Protein"
level: 5
subject: biology
unit: "K"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A fingerprint on a sheet of wet paper showed in 1956 that one wrong amino acid in 146 can make a person ill. Solve problems with substitutions, shifted frames and early stops."
---
Vernon Ingram was no doctor. He'd been given some hemoglobin from people with sickle cell disease, and for comparison, some from healthy ones. Nobody could read a protein of that size in 1956. So he had an idea. He cut both with an enzyme that always cuts in the same places, which gave about 30 pieces. He put them on wet paper, let them wander with electric current in one direction and with a solvent in the other, and sprayed them with a dye. Thirty purple spots on each sheet: a fingerprint. He laid one on top of the other. Twenty-nine spots matched. One had moved a bit. He cut it out and looked at what was inside. One single amino acid was different: valine instead of glutamate. For the first time, somebody had seen what a mutation actually *does*.

## Toolbox 1: what can one letter do?

![Two sheets with about 30 spots each, in the same pattern. On the second, one spot is circled because it lies in a different place, with an arrow showing glutamate replaced by valine.](/figures/fingerprint-spots.svg)

Take CAG (glutamine) and change one letter:

| New codon | Amino acid | Kind |
| --- | --- | --- |
| CAA | Gln | **silent** |
| CAC | His | **missense** |
| CGG | Arg | missense |
| UAG | stop | **nonsense** |

**Conservative or not?** What matters is how much the new one differs from the old. Leucine for isoleucine hardly matters. Glutamate (−) for valine (greasy) on the surface does.

**Example 1. How many possibilities?** Each codon has 9 neighbors that differ in one letter. So the 61 codons for amino acids have 549. Of them, 134 are silent, 392 missense and 23 nonsense. So nearly one in four does nothing: the code cushions errors, mainly in the third letter.

**The order of work, for every problem:**
1. Write the mRNA and split it into threes from AUG.
2. Mark the change. Is it one letter for another, or are there more or fewer?
3. Translate the new one until the first stop.
4. Ask: how long, and what's different from where on?
5. Then think about the protein: active site, core, surface?

## Toolbox 2: shifted frames

![A row of letter tiles in groups of three. One tile is taken out, all the groups to the right change, and a stop sign shows up early.](/figures/frame-slip.svg)

**Example 2. Lose one.** AUG GCA UUA GAC CGU UAA, Met-Ala-Leu-Asp-Arg. If the G in GCA is lost: AUG CAU UAG. Met-His, stop.

**Example 3. When does a stop come by chance?** Three of the 64 codons. In a shifted frame, on average after $64/3 = 21$ codons. So a shift usually doesn't give a long wrong protein but a short one.

**Two shifts can heal.** A letter lost, and another one added a bit farther on: only the part in between is wrong. Francis Crick and Sydney Brenner used that in 1961. One missing, bad. Two missing, bad. *Three* missing: it works again. So the words have three letters. They'd proved it without knowing a single word.

## Toolbox 3: from protein to patient

| Disease | Change | Consequence |
| --- | --- | --- |
| sickle cell | Glu → Val at 6 | sticky spot on the surface: long fibers |
| cystic fibrosis | 3 letters lost, Phe 508 missing | it folds badly and never gets to the membrane |
| Duchenne | frame shifted | no dystrophin |
| Becker (milder) | multiple of 3 lost | shorter, still works a bit |
| Huntington's | CAG repeated > 39 times | sticky clumps |

Duchenne and Becker are in the same gene. Sometimes the piece that's missing in Becker is even *larger*. What counts isn't how much is missing but whether the frame survives.

**Example 4. Exons as train cars.** In the dystrophin gene, exon 50 has 109 letters and exon 51 has 233. Without exon 50, the frame shifts: $109/3$ isn't a whole number. Without both: $342 = 3\cdot114$. It fits again! There's a drug that makes the cell skip exon 51. You'd lose 114 amino acids out of 3,685, and get a shorter protein that works to some extent.

**Loss or gain?** Most mutations break something. Then one good copy is often enough, so they're recessive. Some give the protein a new, harmful habit, or make it jam a partner. In those cases, half is already too much: they're dominant.

**Example 5. Jamming.** Collagen has three chains. If half of them are faulty and a single bad one ruins the rope, only $(1/2)^3 = 1/8$ of the ropes are good. That's worse than having just one gene that works, which would give 1/2.

## Your turn

**What are silent, missense and nonsense mutations?** Silent: same amino acid. Missense: another one. Nonsense: a stop.

**Why is a loss of three letters often milder than a loss of one?** The reading frame stays as it is, and only one amino acid is missing.

**What did Ingram show?** That a mutation changes a single amino acid in a protein: valine instead of glutamate in hemoglobin.

**Why are about a quarter of all substitutions silent?** Most amino acids have several codons, which usually differ in the third letter.

**Why are some mutations dominant?** The altered protein does harm itself or spoils the complexes it's part of, even if the other copy is normal.

## What to take away

Split into threes, mark the change, translate to the first stop. Then ask whether the frame, the core or the active site is hit.
