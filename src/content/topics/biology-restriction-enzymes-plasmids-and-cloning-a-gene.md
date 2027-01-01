---
title: "Restriction Enzymes, Plasmids and Cloning a Gene"
level: 5
subject: biology
unit: "L"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two scientists met over sandwiches in Hawaii, one with scissors and the other with an envelope, and founded an industry. Work out cuts, maps and colonies like a genetic engineer."
---
In November 1972, there was a conference in Honolulu. In the evening, Herbert Boyer and Stanley Cohen went for a walk along Waikiki Beach with a few others, and they ended up in a deli with corned beef sandwiches. Boyer had an enzyme that cuts DNA in one precise place and leaves sticky ends. Cohen had plasmids, tiny rings of DNA that bacteria hand around among themselves, and he knew how to get them into a cell. While they ate, they understood that it fit together: cut, stick in, hand over, and let the bacteria do the copying. Some notes went on a napkin. In the spring, it worked. Three years later, a young investor talked Boyer into a beer, and they founded a company. It brought human insulin from bacteria to the market in 1982.

## The tools

![Five steps: a plasmid and a piece of DNA cut with the same enzyme, joined by ligase, put into a bacterium, the bacteria on a dish with an antibiotic, and a colony that carries the gene.](/figures/cloning-steps.svg)

| Tool | Job | Comes from |
| --- | --- | --- |
| **restriction enzyme** | scissors: cuts at one particular word | bacteria, against viruses |
| **ligase** | glue | every cell |
| **vector** | carrier: plasmid, virus | bacteria |
| **reverse transcriptase** | makes DNA from mRNA (cDNA) | retroviruses |
| **host** | copying machine | *E. coli*, yeast |

**Scissors.** *Eco*RI looks for GAATTC. On the other strand, read backward, it says GAATTC as well: a **palindrome**. It cuts between G and A, and leaves four unpaired letters:

$$
\text{5′-G} \qquad \text{AATTC-3′}
$$

$$
\text{3′-CTTAA} \qquad \text{G-5′}
$$

Whatever's been cut with it has the same ends. So a human gene fits into a plasmid like a piece of the same jigsaw puzzle. Others, such as *Sma*I, cut straight through: *blunt* ends.

**Why don't bacteria cut themselves?** They put a methyl group on their own copies of the word. Viruses that come in don't have it.

## Problem type 1: how often does it cut?

**Example 1.** 6 letters: every 4,096. 8 letters: 65,536. 4 letters: 256. In the 4.6 million of *E. coli*, *Eco*RI should cut about 1,100 times. In a plasmid of 4,361: about once.

**Example 2. Is it a palindrome?** AAGCTT: the other strand, backward: AAGCTT ✓. GACTC: GAGTC ✗. Rule: letter 1 pairs with the last one, 2 with the second to last, and so on.

## Problem type 2: the map

Rings and lines behave differently. One cut in a ring: *one* piece. One in a line: *two*.

| | 1 cut | 2 | 3 |
| --- | --- | --- | --- |
| **ring** | 1 piece | 2 | 3 |
| **line** | 2 | 3 | 4 |

![A round plasmid of 5,000 pairs with sites for two enzymes, and next to it a gel with the fragments from each and from both together.](/figures/ring-map.svg)

**Example 3. A ring of 5.0 kb.** With A: 5.0. With B: 3.5 and 1.5. With both: 3.5, 0.9 and 0.6. So A cuts the piece of 1.5 in two, 0.6 from one end.

**How to go about it:**
1. Do the pieces add up to the same total everywhere? If not, two of the same size are hidden in one band.
2. Ring or line?
3. Which piece disappears in the double digest, and which ones add up to it?
4. Draw, and then test your map by cutting it in your head.

## Problem type 3: who's got it?

Few bacteria take in a plasmid. And of the plasmids, many have closed up again without the gene. So you need two sieves. The classic trick uses a plasmid with a gene for survival on a dish with an antibiotic, and with *lacZ* as the place where you cut. Intact *lacZ* turns a dye blue.

| Bacterium | On the dish | Color |
| --- | --- | --- |
| no plasmid | dies | |
| plasmid without insert | lives | **blue** |
| plasmid **with** insert | lives | **white** |

**Example 4. Counting.** $10^8$ bacteria. 1 in 10,000 takes in a plasmid: 10,000 colonies. 15% are white: 1,500.

## What if it's a human gene?

It has introns, and bacteria don't know what to do with them. So you don't take the gene from the chromosome but from the *message*. Reverse transcriptase turns the mature mRNA into **cDNA**, without introns. And it needs a promoter in front of it that the bacterium understands.

**Example 5. Insulin gene.** 1,431 pairs in the chromosome, 2 introns with 966. The cDNA has 465, and 333 of it code. In *E. coli*, the introns would be translated as nonsense.

**Libraries.** If you don't know where a gene is, you cut everything up and put each piece into a different bacterium. How many do you need?

**Example 6.** Human DNA, $3.2\cdot10^9$, pieces of 20,000: $f = 6.25\cdot10^{-6}$. For 99%: 737,000 clones.

**And is it safe?** People asked themselves that right at the start. In 1975, 140 scientists met at Asilomar in California and agreed on rules for their own work *before* anything had happened: weakened bacteria that can't live outside the laboratory, and protection levels according to the risk. It's an example that's still held up today when something new comes along.

## Your turn

**What does a restriction enzyme do?** It recognizes a short, usually palindromic sequence and cuts both strands of the DNA there.

**Why do you cut the gene and the plasmid with the same enzyme?** Then they have the same sticky ends, which pair with each other.

**What do you need ligase for?** It joins the backbones once the ends have paired.

**Why is cDNA used for human genes in bacteria?** It has no introns, and bacteria can't remove introns.

**How do you find the bacteria that have taken in the gene?** With an antibiotic that only those with a plasmid survive, and with a color that tells whether the gene is in it.

## What to take away

Cut with one pair of scissors, join with ligase, hand it over, and let the bacteria copy. Then look for the white colonies.
