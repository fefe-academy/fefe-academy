---
title: "Reading a Family Tree"
level: 3
subject: biology
unit: "C"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Circles, squares and lines. In a drawing of three generations is the answer to whether a disease is dominant, recessive or linked to the X. Learn to see it."
---
A doctor doesn't ask couples to have a thousand children in order to count them, as Mendel did with peas. They have to make do with what there is: a grandmother, two uncles, a cousin. They draw it on a sheet of paper, and look at it for a while. A father who has it and a daughter who doesn't. Two healthy parents with a sick child. Each of those little scenes is a clue, and two or three are enough to close the case.

## How is it drawn?

- **Square**: man. **Circle**: woman.
- **Filled in**: has the trait. **Empty**: doesn't.
- A **horizontal line** between two: a couple. A **vertical** one: their children, in order of birth from left to right.
- Roman numerals for generations, and Arabic for people: II-3.
- Half filled or with a dot: carrier, if it's known.

![A family tree of three generations with squares and circles. The grandparents are healthy, two of their four children are affected, and one of the grandchildren too.](/figures/pedigree.svg)

## The questions, in order

**1. Is it dominant or recessive?** Look for one of these two families. A single one decides it.

- **Two healthy parents with an affected child**: the allele was hidden. **Recessive.**
- **Two affected parents with a healthy child**: the healthy allele was hidden. **Dominant.**

If there's neither, look at whether it **skips** generations. A dominant one doesn't: every affected person has an affected parent.

**2. Is it on X or on another chromosome?** Suppose it's on X, and look for someone who makes it impossible.

*Recessive on X?*

- **An affected woman with a healthy father**: impossible, since he gave her his X. It isn't on X: **autosomal**.
- **An affected mother with a healthy son**: impossible.

*Dominant on X?*

- **An affected father with a healthy daughter**: impossible.
- **A healthy mother with an affected son**: impossible.

*On Y?* All the sons of an affected man, and no women.

If **nobody** makes it impossible, you can't rule out X. Say what's more **likely**. If nearly all those affected are men, and they inherit it through their healthy mothers, it's X.

**3. Write the genotypes.** The recessive ones first. Then go up to the parents and down to the children.

**4. Answer** what they ask.

| | Skips generations? | Men and women | Father → son |
| --- | --- | --- | --- |
| autosomal dominant | no | equal | yes |
| autosomal recessive | yes | equal | yes |
| recessive on X | yes | **mostly men** | **never** |
| dominant on X | no | more women | **never** |

## Cases

**Case 1.** I-1 (man) and I-2 (woman), healthy. Children: II-1 healthy girl, II-2 **affected girl**, II-3 healthy boy.

Healthy × healthy → affected: recessive. An affected girl with a healthy father: not on X. **Autosomal recessive.** Parents $Aa$. II-2 $aa$. II-1 and II-3: $AA$ or $Aa$, with probability $\frac{2}{3}$ of being $Aa$.

*II-3 has a child with someone affected. What are the chances that it's affected?* $\frac{2}{3} \times \frac{1}{2} = \frac{1}{3}$.

**Case 2.** I-1 affected, I-2 healthy. II-1 affected girl, II-2 healthy girl, II-3 affected boy. II-3 with a healthy woman: III-1 healthy boy, III-2 affected girl.

It doesn't skip. Can it be dominant on X? I-1 is an affected father with a healthy daughter, II-2: impossible. And II-3 got it from his **father**. **Autosomal dominant** fits: $Aa \times aa$. Could it be recessive? If all the healthy ones who marry in were carriers, yes. It's possible but unlikely, unless it's very common. A good answer mentions it.

**Case 3.** I-1 healthy, I-2 healthy. II-1 healthy girl, II-2 affected boy, II-3 affected boy, II-4 healthy boy. II-1 with a healthy man: III-1 affected boy, III-2 healthy girl.

Recessive. Only boys, and it reaches III-1 through a healthy mother. No one contradicts X. **Recessive on X**, most likely. I-2 and II-1 are carriers. *III-2 is a carrier with probability $\frac{1}{2}$.*

How sure? If it were autosomal, II-1's husband would have to be a carrier by chance. In a rare disease, that counts a lot against it.

**Problem 4. A calculation with a tree.** In case 1, II-1 (healthy) has a child with a man who has no cases in his family. 1 in 50 people is a carrier. $\frac{2}{3} \times \frac{1}{50} \times \frac{1}{4} = \frac{1}{300}$.

### Cousins

If two cousins have children, a rare allele of their common grandparents can meet itself. In any couple the risk of a serious problem is about 3%, and between first cousins about 5 or 6%. It's not an enormous leap, but in families that repeat it for generations it adds up. Look for a **double line** in the tree.

## Your turn

**How do you know that a trait is recessive?** Two parents who don't have it have a child who does.

**How do you know that a trait is dominant?** Two parents who have it have a child who doesn't.

**Which clue rules out a recessive gene on the X?** An affected daughter whose father is healthy, or an affected mother with a healthy son.

**What shows that a gene isn't on the X, whether it is dominant or recessive?** That an affected son got the trait from his father, who only gave him the Y.

**What is the probability that a healthy child of two carriers is a carrier too?** Two thirds, since we already know that they aren't among those affected.

## What to take away

Look first for two equal parents with a different child: what appears is recessive. Then try the X: an affected daughter of a healthy father, or an affected mother with a healthy son, rules it out if it's recessive, and an affected father with a healthy daughter if it's dominant. If nobody rules it out, say what's most likely. Write the recessive genotypes, fill in the rest, and use $\frac{2}{3}$ for healthy siblings.
