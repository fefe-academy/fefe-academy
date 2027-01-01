---
title: "Genetic Code Problems"
level: 5
subject: biology
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "DNA to RNA, RNA to protein, and back again, with gels, mutations and counting. A whole lesson of problems worked out step by step."
---
Marshall Nirenberg was 34, and nobody knew who he was. In August 1961 he spoke in Moscow, in an almost empty room. He told them that he'd put an RNA with a single letter, UUU…, in a tube, and what came out was a protein with a single amino acid, phenylalanine. Francis Crick heard about it and made him repeat it, this time in front of everybody. The first word of life's dictionary had just been read. Five years later they had all 64.

## The rules, all together

1. DNA has two strands in opposite directions: 5′→3′ and 3′→5′.
2. The **template** is read from 3′ to 5′. The mRNA grows from 5′ to 3′.
3. The mRNA is like the **coding** strand, with U for T.
4. You start at the first **AUG** and read by threes until **UAA, UAG or UGA**.
5. The tRNA's anticodon pairs in the opposite direction.

## Kind 1. Bases

**Problem 1.** A double-stranded DNA has 22% A. And the others? T 22, G 28, C 28.

**Problem 2.** One strand has A 30%, T 20, G 35, C 15. (a) The other: T 30, A 20, C 35, G 15. (b) The whole molecule: A and T 25, G and C 25. (c) The mRNA, if this is the template: U 30, A 20, C 35, G 15.

**Problem 3. Is it double?** A virus has A 25%, T 33, G 24, C 18. A isn't T: **single-stranded DNA**. If there's U: RNA.

**Problem 4. Counting bonds.** 1,000 base pairs with 40% G + C: $600 \times 2 + 400 \times 3 = 2{,}400$ hydrogen bonds. The more GC, the hotter you have to make it to open it.

## Kind 2. From DNA to protein

**Problem 5.** Template: 3′-GCTACAAACCGTTGACTATTCG-5′.

*mRNA:* 5′-CGAUGUUUGGCAACUGAUAAGC-3′. *First AUG:* CG **AUG UUU GGC AAC UGA** UAAGC. *Protein:* Met-Phe-Gly-Asn, stop.

**Problem 6. No one tells you which is the template.** 5′-TTACCATTCGCCGCAT-3′ and its partner 3′-AATGGTAAGCGGCGTA-5′. There's no ATG in the first one, read from the left. In the second, from its 5′ end (on the right): ATG CGG CGA ATG GTA A. So the second is the coding strand, and the protein Met-Arg-Arg-Met-Val… **Always try both, each in its own direction.**

## Kind 3. How long?

$$
\text{coding bases} = 3(n + 1)
$$

**Problem 7.** Insulin is made as a chain of 110 amino acids. The mRNA has 465 bases, and the gene 1,431 pairs. Coding: 333. Untranslated: 132. Introns: 966. The gene measures $1{,}431 \times 0.34 = 487$ nm.

**Problem 8.** A bacterial ribosome joins 17 amino acids a second. A protein of 340: 20 s. The polymerase goes at 50 bases a second: $\frac{1{,}023}{50} = 20$ s. They travel at the same speed, one behind the other. It's no coincidence.

## Kind 4. Cracking the code

**Problem 9.** An RNA is made at random with 3 parts of A and 1 of C. What proportion of each codon?

$P(\text{AAA}) = \left(\frac{3}{4}\right)^3 = 42.2\%$. With two A and one C, each 14.1% (AAC, ACA, CAA). One A and two C, 4.7%. CCC, 1.6%. Lysine turns up 42%, so AAA is lysine. Asparagine and glutamine 14% each. Threonine 19%: $14.1 + 4.7$, so it has two codons (ACA, ACC). That was how it was done.

**Problem 10.** With 4 bases and words of 3: 64. If life elsewhere had 6 bases and 30 amino acids, words of how many? $6^2 = 36$: two would do, though with little to spare for mistakes.

## Kind 5. Does DNA copy itself in halves?

**Meselson and Stahl**, 1958. Bacteria raised with heavy nitrogen, $\mathrm{^{15}N}$, are moved to light nitrogen, $\mathrm{^{14}N}$. After one generation, a single band, halfway. After two, half in between and half light. It's the **semiconservative** model: each new molecule keeps one old strand.

![Three centrifuge tubes: generation 0 with a low band, 1 with one in the middle, and 2 with one in the middle and another above.](/figures/meselson.svg)

$$
\text{fraction in between} = \frac{2}{2^n}
$$

**Problem 11.** After 5 generations: $\frac{2}{32} = 6.25\%$.

## Your turn

**What sequence does the mRNA have compared with the coding strand of DNA?** The same, with uracil in place of thymine, since both are complementary to the template strand.

**How do you tell from the bases whether a nucleic acid has one strand or two?** If A equals T (or U) and G equals C, it's probably double. If they're different it has a single strand.

**Why is the gene of a eukaryotic protein longer than three times its amino acids?** It has introns, which are cut out, and ends that aren't translated.

**What result showed that DNA replicates semiconservatively?** After one generation in light nitrogen there was a single band of intermediate density, neither heavy nor light.

**What do you do if nobody tells you which strand is the template?** Look for ATG in each strand in the direction 5′ to 3′, and see which gives a reading without early stops.

## What to take away

To solve these problems write the direction of each strand first. In double DNA, A = T and G = C. The mRNA copies the coding strand with U. Start at AUG and go by threes to a stop. A protein of $n$ amino acids needs $3(n+1)$ bases, apart from ends and introns. With RNA made at random, the proportions of codons and amino acids reveal the code. After $n$ copies, $\frac{2}{2^n}$ of the DNA keeps an old strand.
