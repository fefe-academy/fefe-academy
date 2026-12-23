---
title: "Designing an Experiment That Proves Something"
level: 1
subject: biology
unit: "F"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A good experiment is a machine for eliminating explanations other than yours. Here is how to build one, and the mistakes that ruin it."
---
What is the difference between an experiment and a demonstration? A
demonstration shows you that something happens. An experiment goes
further and shows which one of the possible causes made it happen.

The difference between the two is in the controls.

## What do you change, measure, and keep the same?

Every experiment has three kinds of variable, and getting them straight is most of the work.

The **independent variable** is the one you deliberately change, and it
is the thing you are testing. It is also called the explanatory variable
or the manipulated variable.

The **dependent variable** is the one you measure, and it should change
as a consequence of the independent variable. It is also called the
response variable or the outcome.

The **controlled variables** are everything else, and these are the ones that are held constant so that they cannot be an alternative explanation for your result.

Here is the rule that trips people up. **Change one variable, measure the
outcome, and keep everything else the same**. If something cannot be
kept the same, record it. Any other variable that differs between your
two groups and could plausibly affect the outcome is a **confound**, and
a confound is an alternative explanation you failed to eliminate.

An experiment on plant growth might have these variables.

| Type | Example |
| --- | --- |
| Independent | Light level, high or low |
| Dependent | Mean height after four weeks |
| Controlled | Species and age of the plants, soil type and volume, watering amount, temperature, pot size, how the height was measured |

Every entry in the controlled row is there because it could change the
height of a plant on its own.

## What is a control group?

The **control group** is the group that does not get the treatment. It
gives you a baseline to compare against, and without it you have no way
of knowing whether your result means anything.

There are two kinds of control and they do different jobs.

A **negative control** is expected to show no effect, and an untreated
group is the simplest one. A stricter one goes through the same
procedure with the active ingredient left out. If you are testing a
fertilizer dissolved in water, it gets the same amount of plain water.
If you are testing a sunscreen, it gets the same cream without the
active filter. In a medical trial, a pill with no drug in it does this
job and is called a placebo.

A **positive control** is a group given something known to work, and it tells you whether the experiment could have detected the effect at all. If the positive control shows nothing, then something is wrong with the setup, and you learn that before you waste a month of data.

Many experiments leave the positive control out, and then a result of
"no effect" is hard to trust.

## What are replication, randomization, and blinding?

Three more design decisions separate a good experiment from a bad one.

**Replication** means repeating each condition on several separate subjects. You need more than one because living things vary, and a single plant tells you more about that plant than about the treatment.

**Randomization** means deciding which subject goes into which group by chance rather than by choice, and it matters because if you put the biggest plants in the light group, you have built your result into the design.

**Blinding** means that the person taking the measurements does not know
which group each subject is in. It matters because expectation changes
what you measure. If you know which plant got the fertilizer, you may
read the ruler a little generously for that plant, and the difference
will show up in your data as a treatment effect.

In a trial with people, a **double-blind** design means that neither the
volunteers nor the researchers who treat and assess them know who got
what. Plants do not have expectations, so in a plant experiment the
measuring is the step to blind.

### How do you calculate the effect size to detect?

Suppose you are testing a fertilizer, and you expect it to increase mean
height by **2 centimeters**. In earlier measurements of the same kind of
plant, the standard deviation of the heights was **3 centimeters**.

A rule of thumb for the number of plants per group is:

$$
n = \left(\frac{4s}{d}\right)^2
$$

Here $s$ is the standard deviation and $d$ is the smallest difference
worth detecting. This number gives you about an 80 percent chance of
spotting a real difference of that size. With $s = 3$ and $d = 2$:

$$
n = \left(\frac{4 \times 3}{2}\right)^2 = 6^2 = 36
$$

That is about 36 plants per group, 72 in total, which is a lot of pots
but still manageable.

Now look at what happens if you want to detect a difference of only 1
centimeter:

$$
n = \left(\frac{4 \times 3}{1}\right)^2 = 12^2 = 144
$$

A 1 centimeter effect needs 144 plants per group, four times as many,
and a half centimeter effect needs 576 per group.

The rule to remember is that **halving the effect you hope to detect
quadruples the work**. A study that finds nothing may simply have been
too small, and the same experiment done with different sample sizes can
give different answers.

## What makes an experiment a fair test?

There are a few more rules that make the difference between a fair test and an unfair one.

The groups must be treated identically in every way except the independent variable, and that includes the timing, the equipment and the person doing the work.

The measurement must be the same for every subject, and a measuring protocol written down before you start beats a good memory afterward.

The measurements should be **blind** and, where possible, made by more than one person, because two people measuring the same thing often disagree.

You should **randomize the order** as well as the assignment. If you measure all the light plants first and then all the dark ones, any drift through the day gets mixed in with the treatment.

You must **record everything**, including the things that went wrong. A lab notebook that records the tube that cracked is more useful than one that does not.

## How should you report the result honestly?

A result is a number **with its uncertainty attached**, so a mean always
comes with a spread.

You must be honest about what the experiment can and cannot support.
Three errors are common. One is claiming a cause from a comparison that
did not control something. Another is generalizing from 12 plants in one
room to all plants everywhere. The third is stopping the experiment as
soon as the numbers look good.

The honest sentence sounds like this. "Mean height was 14.2 centimeters
without fertilizer and 16.8 centimeters with it, and the difference is
larger than the variation within the groups." It does not say that
fertilizer always works, because 12 plants in one room cannot tell you
that.

## Your turn

**You are testing whether a new fertilizer increases plant growth. Which
variables are independent, dependent and controlled?** The independent
variable is whether a plant gets the fertilizer. The dependent variable
is the mean height after four weeks. The controlled variables include
the plant species, the soil volume and the watering schedule.

**Why should the plants without fertilizer get the same amount of plain
water?** Because the fertilizer is dissolved in water, and the extra
water alone could make plants grow. Matching the water leaves the
fertilizer as the only difference.

**What is a confound, and what does it do to your conclusion?** Any variable that differs between the groups and could affect the outcome, and it is an alternative explanation for your result that you failed to eliminate.

**Heights in the control group are 14, 16, 15, 13, 17. What is the mean?** $75 / 5 = 15.0$ centimeters.

**Why should the person measuring plant height not know which plant was fertilized?** Because knowing changes how carefully and accurately they measure, and that bias would show up in the results as if it were a treatment effect.

## What to take away

An experiment is designed to eliminate alternative explanations, and that is what the controls are for. The three kinds of variable are the one you change, the one you measure and everything you hold still, and any uncontrolled difference between groups is a confound. Replication, randomization and blinding are what make the result worth believing, and the sample size you need depends on the size of the effect you hope to detect.
