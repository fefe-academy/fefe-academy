---
title: "CRISPR and Gene Therapy"
level: 5
subject: biology
unit: "L"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Victoria Gray had been in pain since she was three months old. In 2019, doctors changed a single switch in her blood cells. See how the gene scissors work and what they can't do yet."
---
Victoria Gray, from Mississippi, has sickle cell disease. She had her first attack of pain as a baby of three months. She couldn't finish her studies and couldn't walk for months, and she spent some birthdays in the hospital. In July 2019, in Nashville, she was the first person in the United States to have cells edited with CRISPR for an inherited disease. The doctors didn't repair her broken gene. They did something cleverer. Before birth, we all have a different hemoglobin, and hers was perfectly fine. It's only switched off a few months later. They destroyed the *off switch*. Since then, half of her hemoglobin has been that of an unborn child. She hasn't had an attack. Today she works, has four children, and travels around telling people about it. In December 2023, the treatment was approved.

## Scissors with an address

Bacteria have an archive of viruses that once attacked them. They make short pieces of RNA from it, and these lead a protein, **Cas9**, to the same sequence if it ever shows up again. Snip. In 2012, Jennifer Doudna and Emmanuelle Charpentier showed that the address can be exchanged as you like. In 2020, they got the Nobel Prize in Chemistry.

![The Cas9 protein around a piece of DNA, with a guide RNA paired with 20 letters of one strand, the short PAM sequence next to them, and the two cuts marked.](/figures/cas-scissors.svg)

Two parts are enough:
- **guide RNA**: 20 letters that pair with the target.
- **Cas9**: cuts both strands, but only if the word NGG, called *PAM*, comes right after the target.

Before, you had to build a new protein for each gene, and that took months. Now you order a piece of RNA.

**Example 1. Is 20 letters enough?** A word of 20 letters turns up by chance every $4^{20} = 1.1\cdot10^{12}$ letters. In our $6.4\cdot10^9$, never, practically speaking. But Cas9 sometimes tolerates two or three wrong letters, and so there are *off-target cuts*.

## And after the cut?

CRISPR only cuts. The *cell* does the rest, in one of two ways:

![A double break with two arrows. Left: ends glued back together with a few letters missing, gene broken. Right: a template with matching ends is used and a new sequence is written in.](/figures/after-cut.svg)

| | End joining | With a template |
| --- | --- | --- |
| what you add | nothing | DNA with the desired text |
| result | a few letters lost: gene **broken** | gene **corrected** |
| how often it works | often | rarely, only in dividing cells |
| good for | switching off | repairing |

Victoria's treatment used the first way. Breaking a switch is much easier than repairing a gene.

**Example 2. Frame.** With end joining, the number of letters lost is random. In 2 out of 3 cases, it isn't a multiple of 3: frame shifted. Both copies of a gene are destroyed in $(2/3)^2 = 44\%$ of cells (if both are cut).

**Better tools.** *Base editors* change one letter without cutting: C to T or A to G. *Prime editors* rewrite short stretches. In 2025, a baby in Philadelphia with a rare liver disease was given a base editor made just for him, within six months.

## Gene therapy: three questions

**1. In the body or outside?**

![Two routes of gene therapy. Ex vivo: stem cells are taken out, changed in the laboratory and given back. In vivo: a virus or lipid particle with the gene is injected and finds its way to the liver or the eye.](/figures/two-routes.svg)

- *Ex vivo*: take cells out, change them, check them, give them back. Blood.
- *In vivo*: into the blood or straight into the organ. Liver, eye, muscle.

**2. Who takes it there?**

| Vehicle | Room for | For and against |
| --- | --- | --- |
| **AAV**, a harmless virus | 4,700 letters | doesn't build itself in; the body recognizes it the second time |
| **lentivirus** | 8,000 | builds itself in: lasts, but may hit a gene |
| **lipid particles** with mRNA | much | gone after days; mostly end up in the liver |

**Example 3. Does it fit?** Factor IX (hemophilia B): 461 amino acids, 1,386 letters. ✓ Dystrophin: 3,685 amino acids, 11,058. ✗ That's why only a mini version is given.

**3. Body cells or germ line?** In body cells, the change dies with the patient. In an embryo, it'd be passed on to all descendants, who can't be asked. In 2018, a researcher in China announced twins whose embryos he'd edited. The whole profession was appalled: it wasn't necessary, the work was sloppy, and the parents had been badly informed. He went to prison. In most countries, it's forbidden.

## What's gone wrong, and what's gone right

- **1999:** Jesse Gelsinger, 18, died of a violent immune reaction to the virus used as a vehicle. Everything stopped for years.
- **2002:** Children without an immune system were cured. But in a few of them, the virus had settled next to a growth gene: leukemia. Today, safer vehicles are used.
- **Since 2012:** approvals for blindness, hemophilia, muscular atrophy, sickle cell.
- **CAR-T:** a patient's own T cells get a gene with which they recognize their tumor. Emily Whitehead, 6 years old, was the first child, in 2012. She's now in college.

**The price.** Victoria's treatment costs 2.2 million dollars, and chemotherapy has to destroy the old bone marrow first. Most people with sickle cell disease live in Africa. A cure that only reaches the rich is only half a cure.

**Example 4. A comparison.** Treating sickle cell for a lifetime costs about 1.7 million dollars in the United States. For a single patient, the therapy nearly pays for itself. For 100,000 at once, it'd be 220 billion.

## Your turn

**What are the two parts of the CRISPR tool?** A guide RNA that recognizes the target, and the protein Cas9 that cuts both strands there.

**What can happen after the cut?** The cell glues the ends and loses letters, which usually breaks the gene. Or it uses a template and writes in the new text.

**Why is it easier to switch a gene off than to repair it?** Gluing happens often and by itself. Repair with a template is rare and only happens in dividing cells.

**What's the difference between ex vivo and in vivo?** Ex vivo: cells are changed outside the body and returned. In vivo: the tool is sent into the body.

**Why is changing the germ line treated differently?** All descendants would inherit it, and they can't agree to it.

## What to take away

An address made of RNA and a pair of scissors. What's hard isn't the cutting: it's getting there, and deciding when you should.
