---
title: "Designing With Controls: The Positive and the Negative"
level: 3
subject: biology
unit: "D"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A good experiment is built so that it could have failed, and the two kinds of control are the two ways of making sure it really tested what you meant it to test."
---
What makes an experiment well designed? An experiment that cannot fail
teaches you nothing. A good one could have gone against the idea being
tested, and it is built so that you can tell a real answer from a broken
method.

The word control covers two different jobs, and mixing them up is one of
the most common ways a bad experiment gets mistaken for a good one.

## What purpose does a control serve?

A control is a piece of the experiment you deliberately hold in a known state, so that when you compare it with the part you changed, the difference tells you something.

The comparison is the whole point. Without it you have an observation
and not a result.

A control also helps to rule out the things you didn't think about, and
that is where the two kinds of control come in.

## What is a negative control?

A negative control is a run in which you expect to see nothing happen.
It shows you the background: whatever the setup produces on its own.

The classic example is a vehicle control, also called a solvent control,
where you add the same volume of solvent without the substance being
tested. If the solvent alone produces the effect, the substance can't
take the credit.

A placebo does the same job in the trial of a drug: a pill that looks
and tastes the same but holds no active ingredient. A blank does it for
a measuring instrument: a sample that contains everything except the
substance being measured.

The negative control also catches contamination, and it catches the
effect of the procedure itself. If your treatment means injecting a
cell, and the injection alone changes how the cell behaves, a sham
injection with no treatment in it reveals that.

## What is a positive control?

A positive control is a run in which you expect the effect to appear. It
checks the setup.

Its purpose is to show that the experiment could have detected the
effect. That is how you tell a genuine negative result from a failed
experiment, because the two look identical if all you have is the
treated group.

A drug test makes this clear. You include a drug that is known to work.
If the known drug shows its usual effect and your new compound shows
nothing, the test is working and the compound really did nothing at that
dose. If the known drug shows nothing either, the test is broken and
tells you nothing about the compound.

In an experiment that looks for starch in leaves, the positive control
is a drop of iodine on plain starch, which should turn blue-black. In
one that tests an enzyme at different temperatures, it is a tube kept at
the temperature known to suit the enzyme best.

## What are randomization, replication and blinding?

Controls answer the question of what to compare against, and three other design features answer the question of whether the comparison is trustworthy.

Randomization means letting chance decide which samples get which
treatment, by a coin toss or a random number generator. That way a
hidden difference between the samples, such as a batch that happened to
sit near a heater, doesn't line up with the treatment and get mistaken
for it.

Replication means repeating the measurement on separate samples, so that you can tell the spread from the signal.

Blinding means that whoever takes the measurement does not know which treatment each sample got, which removes the most subtle bias of all, because an observer who expects a result measures differently.

Ronald Fisher set out the principles of this kind of design in a 1926
article, *The Arrangement of Field Experiments*, and in his 1935 book, *The
Design of Experiments*. His key insight was that the assignment of
treatments to samples is itself a decision, to be made with care before
the experiment starts.

Randomization itself is older. In the winter of 1883 to 1884, about
forty years before Fisher's article, Charles Peirce and Joseph Jastrow
ran a carefully randomized experiment on how well people judge small
differences in weight.

### How do you calculate results in a fertilizer experiment?

Suppose you are testing whether a fertilizer increases the growth of a
plant. You split 30 seedlings of the same age at random into three
groups of 10. Group A gets the fertilizer, group B gets plain water, and
group C gets water with a compound that is already known to make this
plant grow taller.

The mean height after four weeks comes out at 12.1 cm for group A, 9.4 cm for group B, and 13.0 cm for group C.

The negative control is group B, because you expect no fertilizer effect there, and the effect of the fertilizer is

$$
12.1 - 9.4 = 2.7 \text{ cm}
$$

Relative to the control that is $2.7/9.4 \times 100 = 28.7\%$, so the
fertilized plants are 28.7% taller.

The positive control is group C. The known compound should make the
plants taller than water alone does, and it did, by 3.6 cm, so the setup
can detect an effect on growth.

Now suppose instead that neither treatment had seemed to do anything:
9.5 cm for group A and 9.6 cm for group C, against 9.4 cm for plain
water. The positive control has failed. Something is wrong with the
setup, perhaps too little light or too short a time, so the flat result
for group A doesn't show that the fertilizer is useless.

That is the point of the positive control. It is the difference between
"I found no effect" and "I found no effect, and I know my method would
have found one."

## Your turn

**What is the difference between a negative control and a positive
control?** A negative control is set up to show no effect, and it
reveals the background and anything the procedure does on its own. A
positive control is set up to show the expected effect, and it shows
that the experiment could have detected it.

**Why does a failed positive control invalidate a negative result?** A
failed positive control means that the method couldn't detect even a
known effect. The lack of an effect in the treated group could then be
real, or it could come from the broken setup, and there is no way to
tell which.

**What does randomization protect against?** It protects against a
systematic difference between the samples other than the treatment, such
as one group sitting in a slightly warmer spot. Letting chance assign
the treatments makes the assignment independent of anything about the
samples.

**A treated sample reads 5.0 units and the negative control reads 4.8
units. What is the apparent effect, and is it trustworthy?** The
apparent effect is 0.2 units, about 4% of the control reading. The
control reads almost as high as the treated sample, so a difference this
small can't be trusted without repeat measurements whose spread is well
below 0.2 units.

**Why is the bias that blinding removes so hard to spot?** An observer
who expects a certain result reads the instrument a little differently,
without meaning to and without noticing. Nothing in the numbers shows
that it happened, so it can't be corrected afterward.

## What to take away

A negative control is the run in which you expect nothing. It shows what
the background, the solvent, the procedure and any contamination do on
their own.

A positive control is the run in which you expect the effect. It shows
that the setup was able to detect it.

Randomization, replication and blinding complete the design. Together
with the controls, they make the comparison one you can trust.
