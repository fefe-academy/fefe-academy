---
title: "Using the Genetic Code"
level: 3
subject: biology
unit: "B"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Sixty-four words and one table. Learn to read a gene, to write it backward and to say what will happen if one letter changes."
---
In 1961, two researchers put into a test tube everything a cell needs to make proteins, and then an artificial RNA with a single letter repeated: UUUUUUUU. Out came a chain of a single amino acid, phenylalanine. They had read the first word of the language of life: **UUU**. Five years later the whole dictionary was complete. It fits on half a page, and today you are going to use it.

## The table

Look for the first letter on the left, the second at the top and choose the third.

| | U | C | A | G |
| --- | --- | --- | --- | --- |
| **U** | UUU, UUC **Phe**; UUA, UUG **Leu** | UCU, UCC, UCA, UCG **Ser** | UAU, UAC **Tyr**; UAA, UAG **stop** | UGU, UGC **Cys**; UGA **stop**; UGG **Trp** |
| **C** | CUU, CUC, CUA, CUG **Leu** | CCU, CCC, CCA, CCG **Pro** | CAU, CAC **His**; CAA, CAG **Gln** | CGU, CGC, CGA, CGG **Arg** |
| **A** | AUU, AUC, AUA **Ile**; AUG **Met** (start) | ACU, ACC, ACA, ACG **Thr** | AAU, AAC **Asn**; AAA, AAG **Lys** | AGU, AGC **Ser**; AGA, AGG **Arg** |
| **G** | GUU, GUC, GUA, GUG **Val** | GCU, GCC, GCA, GCG **Ala** | GAU, GAC **Asp**; GAA, GAG **Glu** | GGU, GGC, GGA, GGG **Gly** |

**Always read the messenger**, never the DNA directly. If you're given the DNA, transcribe it first.

![The genetic code as a wheel. You read from the center outward: first base, second, third, and at the rim the amino acid.](/figures/code-wheel.svg)

## How do you go from DNA to protein?

**Problem 1.** Template: 3′-TAC AAG CCT TGA ATC-5′.

mRNA: 5′-AUG UUC GGA ACU UAG-3′. Protein: **Met-Phe-Gly-Thr**. The stop doesn't add anything.

The marks 3′ and 5′ tell you the direction. The template is read from 3′ to 5′ and the messenger grows from 5′ to 3′. If you're given the **coding** strand, 5′-ATG TTC…, just change T to U.

**Problem 2. Where does it start?** mRNA: 5′-GCAUGCCAGAUUAAC-3′. Don't cut in threes from the beginning. Look for the first **AUG**: GC **AUG** CCA GAU **UAA** C. Met-Pro-Asp. The place where it begins fixes the **reading frame** for all the rest.

## And from protein to DNA?

There isn't a single answer, because several codons mean the same. The code is **degenerate**, or redundant. In exchange, it's never **ambiguous**: each codon means one thing only.

**Problem 3.** How many different mRNAs can give Met-Leu-Trp-Lys-stop? Codons: 1, 6, 1, 2, 3. $1 \times 6 \times 1 \times 2 \times 3 = 36$.

**How long is it?** $n$ amino acids need $n$ codons and one of stop: $3(n + 1)$ bases.

**Problem 4.** The coding part of a gene has 1,203 base pairs. $\frac{1{,}203}{3} - 1 = 400$ amino acids. At 110 g/mol each on average, 44,000 g/mol.

## What if a letter changes?

A **point mutation**. Start from this messenger: AUG UAU GAA GGU UAA, Met-Tyr-Glu-Gly.

| Change | Becomes | Result | Name |
| --- | --- | --- | --- |
| UAU → UAC | Tyr | the same | **silent** |
| GAA → GUA | Val | one amino acid | **missense** |
| UAU → UAA | stop | cut short | **nonsense** |
| a U lost after AUG | AUG AUG AAG GUU AA | Met-Met-Lys-Val… | **frameshift** |

The last one is the worst. Everything after it is read wrong. It's like taking a letter from THE CAT ATE THE RAT: THC ATA TET HER AT. If **three** are lost, one amino acid is missing and the rest is fine.

The third letter of the codon is the one that matters least. Most silent mutations are there.

**Problem 5. One letter that changed history.** The sixth amino acid of the hemoglobin chain is glutamic acid, GAG. In some people it's **GUG**, valine. One base out of 441. The hemoglobin sticks together into rods, and the red blood cells take the shape of a sickle, clog the vessels and break. It's **sickle cell anemia**. In 2023 the first treatment that corrects it by editing genes, CRISPR, was approved.

**Problem 6. Could it be?** *Could a single change turn Phe into Lys?* Phe: UUU, UUC. Lys: AAA, AAG. They differ in at least two. No. *And Leu into Pro?* CUU → CCU: yes.

### Is it really the same for everyone?

Almost. In your mitochondria UGA isn't a stop, but tryptophan. Those little differences are the exception. That a mushroom, an elm and you share a dictionary with 64 arbitrary words is the best proof that we all come from the same ancestor.

## Your turn

**In what order do you look up a codon in the table?** The first base at the left, the second at the top and the third inside the box.

**Where do you start reading a messenger RNA?** At the first AUG, which gives methionine and fixes the groups of three from there on.

**What does it mean that the code is redundant?** That most amino acids have more than one codon.

**Why is losing one base usually worse than changing it?** All the groups of three after it move by one, so every amino acid from there on may be wrong.

**What is a silent mutation?** A change of base that gives another codon for the same amino acid, so the protein doesn't change.

## What to take away

Transcribe the template, find AUG and read in threes until UAA, UAG or UGA. $n$ amino acids need $3(n + 1)$ bases. Going backward, multiply the number of codons of each amino acid. If a base changes, the result may be silent, change one amino acid or cut the protein short. If one is lost or added, everything after it is read wrong. The code is redundant but never ambiguous, and almost universal.
