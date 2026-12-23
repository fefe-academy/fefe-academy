---
title: "Identifying Species: Keys, Guides and Naming"
level: 1
subject: biology
unit: "B"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Giving a living thing a universal name and working out what it is are two different jobs. Here is how the naming works and how a biologist actually identifies an unknown."
---
How do you identify a species? There is a moment on every nature walk
when someone points at a plant and asks what it is, and the honest
answer takes twenty minutes, a book, and a lot of squinting at the
leaves.

The difficulty has a simple cause. The naming system and the identifying
system solve two different problems, and neither one alone tells you
what is in front of you.

## Why does one species have two names?

**Binomial nomenclature** is the formal system for naming, and it was formalized by Linnaeus in the 1753 first edition of *Species Plantarum*.

Every species gets a two-part name. The first part is the **genus**, the
second part is the **specific epithet**, and the two together are the species name. In *Homo sapiens* the genus is *Homo* and the
specific epithet is *sapiens*.

There are strict rules about how it is written. The genus is capitalized and the specific epithet is not, and both are italicized in print, so it is *Homo sapiens* and never *homo Sapiens*.

The reason for the Latin is practical, and it is why the system works. A common name is a local word. It changes with the place, the language and the century, and the same common name can point to different species in different countries.

The English names for *Tussilago farfara* include coltsfoot, coughwort, fairy horseshoe, and foal's foot. Meanwhile the plant called coltsfoot in some regions is a completely different species. The Latin name does not have that problem, because it is the same in every language and it is regulated by international codes, the International Code of Zoological Nomenclature and the International Code of Nomenclature for algae, fungi, and plants.

Behind every species name sits a **type specimen**, a single physical
example kept in a museum collection, and that specimen fixes which
species the name belongs to.

## What are the ranks above species?

A species sits inside a hierarchy, and the hierarchy tells you how close it is to everything else. The full sequence, from broadest to narrowest, is **domain**, **kingdom**, **phylum** (called a division in botany), **class**, **order**, **family**, **genus**, and **species**.

There is an old memory sentence for the order. "**Dear King Philip Came
Over For Good Soup**" gives you the first letters of **domain, kingdom,
phylum, class, order, family, genus and species**.

The pattern in the endings is a real help. Phylum names often end in -phyta for plants or -ata for animals, plant class names in -opsida, plant order names in -ales, and family names in -aceae for plants and -idae for animals.

You work out where an organism sits by noticing features that change slowly as you go down the list. The phylum is about the overall body plan, the class is about a major structural trait, and the family is a group of genera that resemble each other.

The red fox makes a quick example. It is *Vulpes vulpes*. Its genus *Vulpes*
contains the true foxes, its family Canidae adds dogs, wolves and
jackals, its order Carnivora adds cats, bears and weasels, and its class
Mammalia contains everything with hair and milk.

## How do dichotomous keys identify an unknown?

A **dichotomous key** is the working tool for identifying an unknown, and it is a decision tree in which every step offers two alternatives.

A real key looks like this small one, which separates six common kinds
of tree by their leaves:

| Step | What the leaves look like | What to do |
|---|---|---|
| 1a | shaped like needles | go to 2 |
| 1b | flat and broad | go to 3 |
| 2a | needles growing in bundles of two to five | it is a pine |
| 2b | needles growing singly | it is a spruce |
| 3a | made of several separate leaflets | go to 4 |
| 3b | in one piece | go to 5 |
| 4a | leaflets all spreading from one point | it is a horse chestnut |
| 4b | leaflets in two rows along a stalk | it is an ash |
| 5a | in opposite pairs, with pointed lobes | it is a maple |
| 5b | one at a time, with rounded lobes | it is a white oak |

The reader starts at the top, picks the statement that fits, and follows
the number until a name appears. Every numbered pair is called a
**couplet**.

The skill is in choosing the right couplet. A good key uses features that are easy to see, present in every specimen, and unchanging with the season. A bad key asks about color, which fades, or height, which depends on where the plant grew.

### How many species can one key handle?

Each couplet splits one group into two. A key that starts with
everything in a single group and has $n$ couplets therefore ends with
$n + 1$ groups, which is why the five couplets above separate six trees.
A key to 40 species needs 39 couplets.

You never have to read them all. In the best arranged key every choice
cuts the remaining species in half, so for 40 species the number of
choices $n$ on the way to one name is:

$$
2^n \geq 40 \quad \Rightarrow \quad n \geq \log_2 40 \approx 5.3
$$

Six choices are enough. For a group of 500 species:

$$
n \geq \log_2 500 \approx 9.0
$$

Nine choices, in a key that has 499 couplets. For the more than 1,000
species of British mosses and liverworts, or the roughly 4,000 species
of British beetles, the keys run to many pages, and they are used mostly
by specialists.

There is a second calculation worth doing, and it is about chance. If
you guess at every one of those nine choices, each one is a coin toss,
and the probability of landing on the right species by pure luck is:

$$
\frac{1}{2^9} = \frac{1}{512} \approx 0.002
$$

That is a good argument for using the key properly rather than guessing.

## How do field guides work, and what comes next?

A **field guide** works differently from a key. Instead of asking yes-or-no questions, it presents pages of pictures side by side and lets you match by eye, and it works far better for beginners.

The modern replacement is the phone app. You take a photograph, and a
neural network compares it with a library of labeled images and ranks
the possibilities. It is useful, but it can also be confidently wrong,
so treat its answer as a starting point.

Behind all of these tools sit the collections. The great museums hold tens of millions of specimens, and each one is labeled with where and when it was collected. Those collections are the raw material of almost every distribution map ever drawn.

## Your turn

**Why are species names written in Latin when the organisms are not?** Because a Latin name is the same in every language and is regulated by international code, while common names vary by region and language and can point to different species.

**What is the type specimen?** The single preserved physical example of a species that serves as the formal reference point for its name.

**In a well balanced key you reach any species after seven choices. How
many species can it separate at most?** $2^7 = 128$, because each choice
can at best cut the possibilities in half.

**Why is a key built on leaf shape better than one built on flower color?** Leaf shape is usually visible for most of the year and does not fade, while flowers are seasonal and colors change.

**How do you know a *Homo sapiens* and a *Homo neanderthalensis* are in the same genus?** Because they share the genus name *Homo*, which is the first part of the binomial.

## What to take away

Every species has a two-part Latin name, a genus and a specific epithet,
with the genus capitalized and both italicized, and the system works
because the name is the same in every language. The full hierarchy runs
from domain down to species, and the endings of the names are a useful
clue to the rank. Identification in the field is done with dichotomous
keys and field guides, and in a well balanced key $n$ choices in a row
are enough to pick one species out of $2^n$.
