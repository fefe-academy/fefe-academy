---
title: "Inhibitors and Allosteric Control"
level: 5
subject: biology
unit: "C"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A vet in Australia gets a cat drunk to save its life. Find out how molecules block enzymes, how you can tell the ways apart from a graph, and how a cell hits its own brakes."
---
In 2017, a stray black cat was brought to an animal hospital in Brisbane. It could hardly stand and was shaking. It had licked up brake fluid, which tastes sweet and contains ethylene glycol. That itself does little harm. But the liver turns it into oxalic acid, and its crystals destroy the kidneys. What did the vets do? They put the cat on a vodka drip. It was drunk for a day and a half, was terribly hungover, and lived. They named it Tipsy. Alcohol isn't an antidote that destroys the poison. It only keeps the enzyme busy.

## Who's sitting in my chair?

The enzyme in the liver has one seat for alcohols. Ethanol fits better than the poison, so it takes the seat first. In the meantime, the kidneys wash out the ethylene glycol unchanged.

![Three enzymes: in the first, a red inhibitor sits in the active site in the substrate's place; in the second, it sits elsewhere and bends the site; in the third, it's fixed in the active site with a chain.](/figures/three-inhibitors.svg)

**1. Competitive.** The inhibitor looks like the substrate and sits in its place. If there's enough substrate, it wins. $V_{\max}$ stays, K_m seems larger.

**2. Noncompetitive.** It sits down somewhere else and changes the shape. Substrate can't push it out. $V_{\max}$ falls, K_m stays.

**3. Irreversible.** It binds for good. That enzyme's dead. The cell has to build a new one.

| | V_max | K_m | More substrate helps? |
| --- | --- | --- | --- |
| competitive | same | larger | yes |
| noncompetitive | smaller | same | no |
| irreversible | smaller | same | no |

![Two graphs of rate against substrate. Left: the competitive curve rises more slowly but reaches the same Vmax. Right: the noncompetitive curve levels off at half the height.](/figures/inhibitor-graphs.svg)

**Example 1. Tipsy.** Ethylene glycol: 20 mM, $K_m = 30$ mM. Without ethanol, $v/V_{\max} = 20/50 = 40\%$. With ethanol at 20 mM ($K_i = 1.0$ mM): $K_m' = 30\cdot21 = 630$ mM, and $v/V_{\max} = 20/650 = 3.1\%$. The poison's conversion is thirteen times slower. That gives the kidneys a whole day.

Today, they usually use fomepizole. It binds 8,000 times more firmly than ethanol does. And nobody gets a headache.

## Medicine is mostly inhibition

| Drug | Enzyme | Kind |
| --- | --- | --- |
| aspirin | makes prostaglandins (pain) | irreversible |
| penicillin | builds the bacterial wall | irreversible |
| ibuprofen | like aspirin | competitive |
| statins | makes cholesterol | competitive |
| HIV drugs | protease, reverse transcriptase | both |

Poisons, too. Nerve gas and some insecticides block the enzyme that clears away acetylcholine, so the muscles cramp and never let go. Cyanide sits in the respiratory chain.

**Example 2. One aspirin, one week.** Platelets have no nucleus. So they can't build a new enzyme. They live for 10 days, and each day, a tenth of them is replaced. 5 days after a tablet, half of them work again. That's why you have to stop it a week before an operation, and why a single small tablet a day is enough for a heart patient.

## Allosteric enzymes: with a dimmer

Some enzymes consist of several subunits. Besides the seat for the substrate, they've got a second one for a signal (**allosteric** = "other place"). When a signal sits down, they all change their shape together: from *tense* (T) to *relaxed* (R), or back.

Their curve isn't a simple bend. It's an **S**: if one has caught a substrate, it's easier for the others.

![Three S-shaped curves: in the middle without a signal, shifted to the left with an activator, and to the right with an inhibitor. A dashed line at one concentration shows how the rate jumps.](/figures/allosteric-s.svg)

**Example 3. Like a switch.** From 10% to 90% of $V_{\max}$: with $n = 1$, it takes 81 times as much substrate. With $n = 4$, only $81^{1/4} = 3.0$ times. A small change is enough to turn it on or off.

## The brake at the end of the line

A cell makes isoleucine in five steps from threonine. If there's enough of it, isoleucine sits down on the *first* enzyme and stops it. That's **feedback inhibition**. Why the first one? If it stopped the last, half-finished stuff would pile up.

![Five enzymes in a row turning A into F. A red arrow leads from the product F back to the first enzyme with a stop sign.](/figures/feedback-line.svg)

The most important example is in your sugar breakdown: **phosphofructokinase** is braked by ATP and sped up by AMP. If the battery's full, there's no need to burn any sugar. Nobody has to give orders. The product itself says: enough.

## Your turn

**How does a competitive inhibitor work?** It resembles the substrate and takes its place in the active site.

**How can you tell competitive from noncompetitive inhibition?** With plenty of substrate, a competitive inhibitor loses and V_max is reached. With a noncompetitive one, V_max stays lower.

**Why does alcohol help against ethylene glycol?** It occupies the enzyme that would turn the glycol into a poison, until the kidneys have washed it out.

**What is an allosteric enzyme?** One with a second binding site, where a signal changes its shape and with it its activity.

**What is feedback inhibition?** The end product of a chain of reactions slows down the first enzyme of that chain.

## What to take away

Block the seat, bend the chair or nail it shut: most drugs, most poisons and the cell's own brakes come down to one of these three.
