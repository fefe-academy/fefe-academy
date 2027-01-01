---
title: "Genetic Engineering: Cutting and Pasting DNA"
level: 3
subject: biology
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Scissors from bacteria, glue from a virus, and a human gene in a microbe. See how insulin is brewed like beer, and how CRISPR finds one spot in three billion."
---
Until 1982, people with diabetes lived off the pancreases of pigs and cattle. One patient needed the glands of about 50 pigs a year. Trucks brought them from the slaughterhouses, frozen, by the ton. And some patients became allergic to it. Then a steel tank was switched on in which bacteria were swimming. They'd been given one human gene, and they made human insulin out of sugar water, day and night. They had no idea what it was for.

## The idea

All living things use the **same genetic code**. So a bacterium can read a human gene and build the human protein. **Genetic engineering** means changing DNA on purpose: taking genes out, putting them in, switching them off.

If an organism has a gene from another species, it's called **transgenic**. The broader term is **GMO**, genetically modified organism.

## The toolbox

| Tool | What it does | Where it comes from |
| --- | --- | --- |
| **restriction enzymes** | scissors: cut at one particular sequence | bacteria, as a defense against viruses |
| **ligase** | glue | every cell has it |
| **vector** (plasmid, virus) | a taxi that carries the gene into the cell | bacteria, viruses |
| **PCR** | a copier | with an enzyme from a hot spring |

**Example 1. Sticky ends.** The enzyme EcoRI looks for GAATTC and cuts after the G:

```
5'---G|AATTC---3'         ---G        AATTC---
3'---CTTAA|G---5'    →    ---CTTAA        G---
```

The single-stranded ends stick to any other piece cut with the same enzyme. Notice that GAATTC reads the same on both strands, from 5' to 3'. It's a palindrome.

**How often does it cut?** The probability of a certain sequence of 6 letters is $\left(\frac14\right)^6 = \frac{1}{4096}$. So on average, once every 4,096 letters. In E. coli with 4.6 million, that's about 1,120 cuts.

## Insulin from bacteria, step by step

![A ring of plasmid DNA is cut open, a human gene is pasted in, the ring goes into a bacterium, and the bacteria multiply in a steel tank and make insulin.](/figures/insulin-factory.svg)

1. **Cut out** the human insulin gene (or have it built by a machine).
2. Open a **plasmid**, a small ring of bacterial DNA, with the same scissors.
3. **Paste** the gene in with ligase.
4. Put the plasmid into bacteria. Only a few take it up. To find them, the plasmid also carries a gene against an antibiotic: whoever survives has it.
5. Let them **multiply** in a tank and **purify** the insulin.

**Example 2.** One bacterium divides every 30 minutes. After 12 hours, that's $2^{24} = 16.8$ million.

Growth hormone, clotting factors for people with hemophilia, and vaccines against hepatitis B and HPV are made in the same way. Before that, growth hormone was taken from the dead, and some children caught a fatal brain disease from it.

## CRISPR: a search function

Since 2012, there's been a tool that made all of this simpler. It comes from bacteria, too. They keep short pieces of virus DNA as wanted posters. When the virus returns, a protein called **Cas9** compares them, and if it matches, it cuts.

Jennifer Doudna and Emmanuelle Charpentier turned it into a tool. You write a **guide RNA** with 20 letters, and Cas9 finds exactly this spot and cuts there. The cell repairs the cut. In doing so, the gene can be switched off, or a new piece can be put in. In 2020, they received the Nobel Prize.

**Example 3. Are 20 letters enough?** There are $4^{20} = 1.1\cdot 10^{12}$ different sequences with 20 letters. The human genome has $3.2\cdot 10^9$. So a given sequence turns up by chance with a probability of about $\frac{6.4\cdot 10^9}{1.1\cdot 10^{12}} = 0.6\%$ (both strands). It's nearly always unique. But similar spots may get cut by mistake: **off-target** effects.

At the end of 2023, the first CRISPR treatment was approved. It's for sickle cell disease. Stem cells are taken from the patient's bone marrow, changed in the lab and put back. Most of those treated have had no more attacks of pain.

## Gene therapy

The aim is to repair the patient's own cells. A harmless virus brings along a working gene.

- **Somatic:** only body cells are changed. It isn't passed on. This is allowed and already helps with some forms of blindness, of muscle weakness in babies and of immune deficiency.
- **Germline:** egg, sperm or embryo. All the descendants would have it. It's banned in most countries. In 2018, a Chinese researcher did it with twins anyway, and he went to prison.

## DNA fingerprints

Between the genes, there are places where a short piece is repeated again and again, for example GATA, GATA, GATA. How often is different in everybody. About 20 of these places are measured.

**Example 4.** At one place, 1 in 10 people has your pattern. At 13 independent places, it's $\left(\frac{1}{10}\right)^{13}$: one in ten trillion. There are 8 billion people. So it's you (or your identical twin).

This solves crimes and, just as important, frees innocent people: in the US, more than 375 have been released from prison because of DNA tests, and some of them had been on death row.

## Your turn

**Why can a bacterium make a human protein?** All living things use the same genetic code.

**What does a restriction enzyme do?** It cuts DNA at a particular sequence.

**What's a plasmid used for?** As a vector that carries a gene into a bacterium.

**How does CRISPR-Cas9 find the right place?** With a guide RNA of about 20 letters that matches the target.

**What's the difference between somatic and germline gene therapy?** Somatic therapy changes only body cells of the patient. Germline changes would be passed on to all descendants.

## What to take away

Genetic engineering works since all life shares one genetic code. Restriction enzymes cut, ligase joins, and plasmids or viruses carry genes into cells. In this way, bacteria make human insulin. CRISPR-Cas9 uses a guide RNA to cut at a chosen place. Gene therapy repairs body cells, while changes to embryos are banned in most countries. DNA patterns can identify people.
