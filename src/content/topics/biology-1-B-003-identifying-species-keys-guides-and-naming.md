---
title: "Identifying Species: Keys, Guides and Naming"
level: 1
subject: biology
unit: "B"
order: 3
status: "available"
video: null
duration: null
cover: "Giving a living thing a universal name and working out what it is are two different jobs. Here is how the naming works and how a biologist actually identifies an unknown."
---
And there is a moment in every field trip when someone points at a plant and asks what it is. And the honest answer takes twenty minutes, a book, and a lot of squinting at the leaves.

And it is worth understanding why, because the difficulty is not incompetence. And it is because the naming system and the identifying system solve two different problems, and neither one alone tells you what is in front of you.

## Two names, one species

And **binomial nomenclature** is the formal system for naming, and it was formalized by Linnaeus in the 1753 first edition of *Species Plantarum*.

And every species gets a two-part name, and the first part is the **genus** and the second part is the **specific epithet**, and the two together are the species name. And *Homo sapiens* is the genus *Homo* and the species *sapiens*.

And there are strict rules about how it is written. And the genus is capitalized and the specific epithet is not, and both are italicized in print, so it is *Homo sapiens* and never *homo Sapiens*.

And the reason for the Latin is practical, and it is why the system works. And a common name is a local word, and it changes with the place and the language and the century, and the same common name can point to different species in different countries.

And the English names for *Tussilago farfara* include coltsfoot, coughwort, fairy horseshoe, and foal's foot. And meanwhile the plant called coltsfoot in some regions is a completely different species. And the Latin name does not have that problem, because it is the same in every language and it is regulated by international codes, the International Code of Zoological Nomenclature and the International Code of Nomenclature for algae, fungi, and plants.

And behind every species name sits a **type specimen**, a single physical example kept in a museum collection, and that specimen, not the description, is the legal definition of the name.

## The ranks above species

And a species sits inside a hierarchy, and the hierarchy tells you how close it is to everything else. And the full sequence, from broadest to narrowest, is **domain**, **kingdom**, **phylum** (called a division in botany), **class**, **order**, **family**, **genus**, and **species**.

And you can remember it with a sentence that has stuck in classrooms for a century. And "**Domain Kingdom Phylum Class Order Family Genus Species**", and "**Dear King Philip Came Over For Good Soup**".

And the pattern in the endings is a real help. And phylum names often end in -phyta for plants or -ata for animals, class names in -opsida, and order names ending in -ales, and family names ending in -aceae for plants and -idae for animals.

And you work out where an organism sits by noticing features that change slowly as you go down the list. And the phylum is about the overall body plan, the class is about a major structural trait, and the family is a group of genera that resemble each other.

And a quick example. And the red fox is *Vulpes vulpes*, and its genus *Vulpes* contains foxes, and its family Canidae contains dogs, wolves and jackals, and its order Carnivora contains cats and bears and weasels, and its class Mammalia contains everything with hair and milk.

## Dichotomous keys

And a **dichotomous key** is the working tool for identifying an unknown, and it is a decision tree in which every step offers two alternatives.

And a real key looks like this, for a simplified set of leaves:

- 1. Leaves with a smooth margin ... go to 2
- 1. Leaves with a toothed or lobed margin ... go to 6
- 2. Leaves with a smooth margin and a single spine at the tip ... holly
- 2. Leaves with a smooth margin and no spine ... go to 3
- 3. Leaves opposite, like a pair down the stem ... box elder
- 3. Leaves alternate, one per node ... go to 4

And the reader starts at the top, follows the couplet that fits, and keeps going until the answer appears. And the arrows are the whole design, because they let the key be used in both directions, and you can work backwards from an unknown species to its group.

And the skill is in choosing the right couplet. And a good key uses features that are easy to see, present in every specimen, and unchanging with the season, and a bad key asks about color, which fades, or height, which depends on where the plant grew.

### Worked calculation: how many species can a key handle?

And a key is a series of binary choices, and if it has $n$ pairs of alternatives then it has $2^n$ possible endpoints, so it can identify at most that many species.

And so for a group of 40 species you need:

$$
2^n \geq 40 \quad \Rightarrow \quad n \geq \log_2 40 \approx 5.3
$$

And so six pairs of choices are needed, which is a very short key. And for a group of 500 species:

$$
n \geq \log_2 500 \approx 9.0
$$

And so nine pairs, which is a manageable key. And for the 1,000 species of British mosses, or the 10,000 species of British beetles, the keys run to many pages, and they are used by specialists and not by beginners.

And there is a second calculation worth doing, and it is about chance. And if you are working through a key with nine pairs and you have no idea at all, then each pair is a coin toss, and the probability of landing on the right species by pure luck is:

$$
\frac{1}{2^9} = \frac{1}{512} \approx 0.002
$$

And that is a good argument for using the key properly rather than guessing.

## Field guides and what comes next

And a **field guide** works differently from a key. And instead of asking yes-or-no questions, it presents pages of pictures side by side and lets you match by eye, and it works far better for beginners.

And the modern replacement is the phone app, and it works by a clever trick. And you take a photograph, and a neural network compares it against a library of labeled images and ranks the possibilities, and it is useful and it is also wrong with a confident smooth voice surprisingly often, so it is a starting point and not an authority.

And behind all of these tools sit the collections. And the great museums hold tens of millions of specimens, and each one carries its data and its coordinates and its date, and those collections are the raw material of almost every distribution map ever drawn.

## Your turn

**A: why are species names written in Latin when the organisms are not?** Because a Latin name is the same in every language and is regulated by international code, while common names vary by region and language and can point to different species.

**A: what is the type specimen?** The single preserved physical example of a species that serves as the formal reference point for its name.

**A: a key has seven pairs of choices. How many species can it distinguish?** $2^7 = 128$.

**A: you need a key for 200 species. How many pairs of choices does it need at minimum?** Since $2^7 = 128$ and $2^8 = 256$, you need eight pairs.

**A: why is a key built on leaf shape better than one built on flower color?** Leaf shape is usually visible for most of the year and does not fade, while flowers are seasonal and colors change.

**A: how do you know a *Homo sapiens* and a *Homo neanderthalensis* are in the same genus?** Because they share the genus name *Homo*, which is the first part of the binomial.

## What to take away

Every species has a two-part Latin name, a genus and a specific epithet, with the genus capitalized and both italicized, and the system works because the name is the same in every language. And the full hierarchy runs from domain down to species, and the endings of the names are a useful clue to the rank. And identification in the field is done with dichotomous keys and field guides, and a key with $n$ pairs of choices can handle $2^n$ species.
