---
title: "Designing With Controls: The Positive and the Negative"
level: 3
subject: biology
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A good experiment is built so that it could have failed, and the two kinds of control are the two ways of making sure it really tested what you meant it to test."
---
What is the art of designing an experiment? An experiment that cannot fail teaches you nothing, and the whole art of designing one is arranging for the possibility of failure and then being able to interpret the failure.

The word control covers two different jobs, and confusing them is one of the most common ways a bad experiment gets mistaken for a good one.

## What purpose does a control serve?

A control is a piece of the experiment you deliberately hold in a known state, so that when you compare it with the part you changed, the difference tells you something.

The comparison is the whole point, and without a comparison you have an observation and not a result.

There is a second job that is less often named, and that is ruling out the things you did not think about, and that is where the two kinds of control come in.

## What is a negative control?

A negative control is a run in which you expect to see nothing happen, and it is the control for the background.

The classic example is a solvent control, where you add the same volume of solvent without the substance being tested, and if the solvent alone produces the effect, you have found a confound rather than a result.

A vehicle control does the same job in a pill experiment, where the "nothing" is a pill of flour, and a blank control does it in a measurement of an instrument, where the blank contains everything except the analyte.

The negative control also catches contamination, and it catches the effect of the procedure itself, since if your treatment requires you to inject a cell, and the injection alone changes the behavior, the sham control reveals that.

## What is a positive control?

A positive control is a run in which you expect the effect to appear, and it is the control for the setup.

Its purpose is to prove that the experiment could have worked, and it distinguishes a genuine negative result from a failed experiment, and those two look identical if you only have the treatment arm.

The example that makes this obvious is a drug assay, where you include a known active drug and if your new compound shows nothing while the known drug shows the expected effect, you learn that your assay is broken rather than that your compound is useless.

In a teaching laboratory, a positive control for a photosynthetic pigment experiment is a known pigment that is certain to work, and for a temperature effect it is a treatment at a temperature known to be optimal.

## What are randomization, replication and blinding?

Controls answer the question of what to compare against, and three other design features answer the question of whether the comparison is trustworthy.

Randomization means deciding in advance, by coin toss or by a random number generator, which of the identical samples get which treatment, so that a systematic difference between the samples, a batch that happened to sit near a heater, does not get confused with the treatment itself.

Replication means repeating the measurement on separate samples, so that you can tell the spread from the signal.

Blinding means that whoever takes the measurement does not know which treatment each sample got, which removes the most subtle bias of all, because an observer who expects a result measures differently.

Ronald Fisher set out the principles of this kind of design in his books The Arrangement of Field Experiments in 1926 and The Design of Experiments in 1935, and the key insight he had was that the design of the experiment, the assignment of treatments to units, is itself a decision that should be made with care and in advance.

Charles Peirce had argued a century earlier that randomization is the basis of inference in the sciences, and he had designed the first systematic randomization experiment in the nineteenth century.

### How do you calculate results in a fertilizer experiment?

Suppose you are testing whether a fertilizer increases the growth of a plant, and you have 30 identical seedlings, and you split them into three groups of 10, and the group A gets fertilizer, the group B gets plain water, and the group C gets fertilizer plus a known growth-promoting compound.

The mean height after four weeks comes out at 12.1 cm for group A, 9.4 cm for group B, and 13.0 cm for group C.

The negative control is group B, because you expect no fertilizer effect there, and the effect of the fertilizer is

$$
12.1 - 9.4 = 2.7 \text{ cm}
$$

Relative to the control that is $2.7/9.4 \times 100 = 28.7\%$, so 28.7% more growth.

The positive control is group C, because you expect the known compound to work, and it does, giving 13.0 cm, which is more than the fertilizer alone, so the setup is working and the fertilizer result is credible.

Now suppose instead that group C had come out at 9.6 cm, essentially the same as the water control. The positive control failed, and the setup is broken, and the 2.7 cm difference in group A means nothing at all, because a system that cannot detect a known active compound cannot be trusted to detect an unknown one.

That is the point of the positive control, and it is the difference between "I found no effect" and "I found no effect and I know my method would have found one."

## Your turn

**What is the difference between a negative control and a positive control?** A negative control is set up to show no effect, and it tests the background and the procedure for confounding factors, while a positive control is set up to show the expected effect, and it proves that the experiment could have detected it.

**Why does a failed positive control invalidate a negative result?** Because a positive control failing means the method is not sensitive enough to detect a known effect, so a null result from the treatment arm could be a real absence of effect or simply a broken experiment, and the two cannot be told apart without the control.

**What does randomization protect against?** It protects against a systematic difference between the samples that is not the treatment, such as one group of samples being placed in a slightly warmer spot, and it does that by making the assignment of treatments to samples independent of anything about the samples.

**A test gives a positive result of 5.0 units and a negative control gives 4.8 units. What is the apparent effect, and is it trustworthy?** The apparent effect is 0.2 units, but it is only 4% of the baseline reading, and if the measurement precision is around 0.5 units then the result is indistinguishable from noise, so a larger negative control effect than this would make the treatment claim unusable.

**Why is blinding described as the subtlest of the three design features?** Because the bias it removes is not a mistake in the arithmetic but a change in how the instrument is read or applied, and it happens without the observer intending it, which means it cannot be corrected for after the fact.

## What to take away

A negative control is the run in which you expect nothing, and it rules out the background, the solvent, the procedure and the contamination, and it is the control for the experiment.

A positive control is the run in which you expect the effect, and it proves that the setup was capable of showing the effect, and it is the control for the experimenter.

Randomization, replication and blinding complete the design, and the four together are what make a comparison mean something rather than merely look like data.
