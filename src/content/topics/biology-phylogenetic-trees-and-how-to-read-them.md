---
title: "Phylogenetic Trees and How to Read Them"
level: 4
subject: biology
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A mushroom is more closely related to you than to a tree, and a crocodile to a hen than to a lizard. Learn to read family trees properly and to build one from a table."
---
In 1990, a dentist in Florida was accused of something terrible. He had AIDS, and several of his patients were infected with HIV, although they had no other risk. Was it from him? Researchers took the virus from the dentist, from the patients and from other infected people in the area and compared the letters of their genes. HIV changes fast, so viruses from the same source are still similar after a few years. They drew a family tree. The viruses of five patients sat on one branch with the dentist's. Those from two others, who'd had other risks, sat somewhere else. A drawing with lines had answered a question that no witness could.

## How to read a tree

![A tree with five tips: lizard, crocodile, hen, mouse, human, its root on the left. A node is marked as the common ancestor of crocodile and hen. A bracket marks a clade.](/figures/tree-reading.svg)

- The **tips** are living species (or viruses, or genes).
- Each **node** is a common ancestor.
- The **root** is the oldest one.
- A **clade** (monophyletic group) is an ancestor with *all* of its descendants: you can cut it off with one snip of the scissors.

**The most important rule:** what counts is how far back you have to go to the common ancestor. Who's next to whom at the edge means nothing. You can turn every node like a mobile hanging from the ceiling, and the tree stays the same.

**Example 1. Crocodile, hen, lizard.** The lines of the crocodile and the hen meet at a node about 250 million years ago. Both of them meet the lizard at about 280. So a crocodile's more closely related to a hen, even if it looks more like a lizard. "Reptiles" without birds isn't a clade. So it's **paraphyletic**: somebody was left out.

| Group | What it means | Example |
| --- | --- | --- |
| monophyletic | ancestor and all descendants | mammals, birds |
| paraphyletic | some descendants missing | "reptiles," "fish" |
| polyphyletic | put together from different branches | "warm-blooded animals" |

## Building a tree from features

You need features that are **shared and new** (derived). Old ones don't help: that a dog and a cat have a backbone says nothing, because a frog has one too. You compare with an **outgroup**, a relative that certainly branched off earlier.

**Example 2. Feature table.** 1 = there, 0 = not.

| | Jaws | Four legs | Egg with amnion | Fur |
| --- | --- | --- | --- | --- |
| lamprey (outgroup) | 0 | 0 | 0 | 0 |
| shark | 1 | 0 | 0 | 0 |
| frog | 1 | 1 | 0 | 0 |
| lizard | 1 | 1 | 1 | 0 |
| mouse | 1 | 1 | 1 | 1 |

The number of 1s in the columns: 4, 3, 2, 1. So the features came in that order, and you draw a staircase: first the lamprey branches off, then the shark, then the frog, then the lizard.

![A staircase tree with lamprey, shark, frog, lizard and mouse. On the trunk, four marks: jaws, four legs, amnion, fur.](/figures/cladogram-steps.svg)

**Parsimony:** if several trees are possible, choose the one with the fewest changes. If fur had to appear twice and disappear once, it'd be a strange tree.

## Building a tree from DNA

Here you count differences.

**Example 3. Worked out.** Differences per 1,000 letters:

| | Human | Chimp | Gorilla | Orangutan |
| --- | --- | --- | --- | --- |
| human | – | 12 | 16 | 31 |
| chimp | | – | 16 | 31 |
| gorilla | | | – | 31 |

1. Smallest number: human and chimp (12). Join them. Each branch gets half: 6.
2. Distance from this pair to the gorilla: $(16+16)/2 = 16$. Node at 8.
3. From these three to the orangutan: 31. Node at 15.5.

**Molecular clock.** If mutations add up evenly, distance becomes time. A fossil sets the clock: the orangutan's line separated 14 million years ago.

$$
t_{\text{human–chimp}} = 14\cdot\frac{12}{31} = 5.4 \text{ million years}
$$

Fossils say 6 to 7. So the clock doesn't run perfectly evenly, but it's in the right range.

## Typical mistakes

- **"Higher" and "lower."** All the tips are living today, so they've all been evolving for the same length of time. A moss isn't a failed oak tree.
- **Reading along the tips.** Fish, frog, lizard, human isn't a ladder. Nobody at the edge is the ancestor of anybody else there.
- **Being fooled by looks.** Dolphin and shark look alike. That's convergence.
- **Genes that jump.** Bacteria pass genes to their neighbors. So at the bottom, the tree looks more like a net.

## Your turn

**What does a node stand for?** A common ancestor of all the branches that come from it.

**How do you find out who's more closely related?** By looking at how recent their common ancestor is. The order at the edge doesn't matter.

**What's a clade?** An ancestor with all of its descendants.

**Why don't old shared features help?** They were already there in the ancestor of all of them, so they don't show who belongs more closely together.

**What's the molecular clock?** The idea that mutations add up at a steady rate, so that differences in DNA can be turned into time.

## What to take away

On a tree, kinship means a recent shared node, groups must be cut off in one snip, and the best tree needs the fewest changes.
