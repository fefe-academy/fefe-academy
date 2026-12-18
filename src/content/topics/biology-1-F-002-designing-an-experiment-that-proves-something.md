---
title: "Designing an Experiment That Proves Something"
level: 1
subject: biology
unit: "F"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A good experiment is a machine for eliminating explanations other than yours. Here is how to build one, and the mistakes that ruin it."
---
What is the difference between an experiment and a demonstration? An experiment is not a demonstration: a demonstration shows you that something happens, and an experiment shows you that this specific thing, and not something else, is what is going on.

The difference between the two is entirely in the controls.

## What do you change, measure, and keep the same?

Every experiment has three kinds of variable, and getting them straight is most of the work.

The **independent variable** is the one you deliberately change, and it is also called the explanatory variable or the manipulated variable, and it is the thing you are testing.

The **dependent variable** is the one you measure, and it is also called the response variable or the outcome, and it should change as a consequence of the independent variable.

The **controlled variables** are everything else, and these are the ones that are held constant so that they cannot be an alternative explanation for your result.

Here is the rule that catches people. **If you change it, you must measure it, and if you measure it, you must control it or account for it**. Any variable that differs between your two groups and that could plausibly affect the outcome is a **confound**, and a confound is an alternative explanation you failed to eliminate.

A classroom experiment on plant growth might have these variables.

| Type | Example |
| --- | --- |
| Independent | Light level, high or low |
| Dependent | Mean height after four weeks |
| Controlled | Species and age of the plants, soil type and volume, watering amount, temperature, pot size, how the height was measured |

Every entry in the controlled row is there for a reason, and if you cannot say what a variable is doing there, it does not belong there.

## What is a control group?

The **control group** is the group that receives no treatment, and it gives you a baseline to compare against, and without it you have no way of knowing whether your result means anything.

There are two kinds of control and they do different jobs.

A **negative control** is a group that gets the treatment minus the active ingredient, and it tells you whether the result is caused by the ingredient or by something else in the procedure. If you are testing whether a fertilizer works, the negative control gets the same soil and the same watering with plain water, and if you are testing a new sunscreen, the negative control gets a cream with no active filter.

A **positive control** is a group given something known to work, and it tells you whether the experiment could have detected the effect at all. If the positive control shows nothing, then something is wrong with the setup, and you learn that before you waste a month of data.

This is the part people leave out, and it is the part that makes an experiment trustworthy.

## What are replication, randomization, and blinding?

Three more design decisions separate a good experiment from a bad one.

**Replication** means repeating each condition on several separate subjects, and you need more than one because living things vary, and one plant per condition tells you about one plant, and not about the treatment.

**Randomization** means deciding which subject goes into which group by chance rather than by choice, and it matters because if you put the biggest plants in the light group, you have built your result into the design.

**Blinding** means that the person taking the measurements does not know which group each subject is in, and it works because expectation changes what you measure. If you know which plant got the fertilizer, you will measure that plant very carefully, and you will measure the other one carelessly, and the difference will show up in your data as a treatment effect that is not one.

A **double-blind** design blinds both the person setting up the experiment and the person measuring it.

### How do you calculate the effect size to detect?

Here is where the design and the statistics meet, and it is worth doing once to see why sample sizes are so often frustratingly large.

Suppose you are testing a fertilizer, and you expect it to increase mean height by **2 centimeters**, and you have measured heights in a previous class and found the standard deviation is **3 centimeters**.

The rule of thumb for the number of plants per group is:

$$
n = \left(\frac{2 \times s}{d}\right)^2
$$

Where $s$ is the standard deviation and $d$ is the smallest difference worth detecting. With $s = 3$ and $d = 2$:

$$
n = \left(\frac{2 \times 3}{2}\right)^2 = 3^2 = 9
$$

About 9 plants per group, and 18 plants in total, and that is a manageable experiment.

Now look at what happens if the effect is smaller, and if you only care about a 1 centimeter difference:

$$
n = \left(\frac{2 \times 3}{1}\right)^2 = 6^2 = 36
$$

A 1 centimeter effect needs 36 plants per group, four times as many, and a half centimeter effect needs 144 per group.

The lesson is that **halving the effect you hope to detect quadruples the work**. This is why a study that finds nothing may have simply been too small, and it is the reason that the same experiment done twice with different sample sizes can give different answers.

## What makes an experiment a fair test?

There are a few more rules that make the difference between a fair test and an unfair one.

The groups must be treated identically in every way except the independent variable, and that includes the timing, the equipment and the person doing the work.

The measurement must be the same for every subject, and a measuring protocol written down before you start beats a good memory afterward.

The measurements should be **blind** and, where possible, made by more than one person, because two people measuring the same thing often disagree.

You should **randomize the order** as well as the assignment, and if you measure all the light plants first and then all the dark ones, then time-of-day drift gets mixed in with the treatment.

You must **record everything**, including the things that went wrong, and a lab notebook that records the tube that cracked is more useful than one that does not.

## How should you report the result honestly?

Then there is the moment of reporting, and this is where the design pays off or does not.

The result is not just the number, it is the number **with its uncertainty attached**, and a mean without a spread is not a result.

You must be honest about what the experiment can and cannot support, and the classic errors are claiming causation from a comparison that did not control something, and generalizing from 12 plants in one classroom to all plants everywhere, and stopping when the numbers look good.

The honest sentence sounds like this. "Adding fertilizer increased mean height in this class of plants from 14.2 to 16.8 centimeters, and the difference is larger than the variation within the groups." It does not say that fertilizer always works, because 12 plants in one room cannot tell you that.

## Your turn

**You are testing whether a new fertilizer increases plant growth. Name one independent variable, one dependent variable and two controlled variables.** Independent: the fertilizer. Dependent: mean plant height after four weeks. Controlled: the plant species, the soil volume, and the watering schedule.

**Why do you need a negative control as well as a control group?** The negative control tells you whether any effect comes from the active ingredient rather than from the procedure, and without it you cannot rule out the procedure as the cause.

**What is a confound, and what does it do to your conclusion?** Any variable that differs between the groups and could affect the outcome, and it is an alternative explanation for your result that you failed to eliminate.

**Heights in the control group are 14, 16, 15, 13, 17. What is the mean?** $75 / 5 = 15.0$ centimeters.

**Why should the person measuring plant height not know which plant was fertilized?** Because knowing changes how carefully and accurately they measure, and that bias would show up in the results as if it were a treatment effect.

## What to take away

An experiment is designed to eliminate alternative explanations, and that is what the controls are for. The three kinds of variable are the one you change, the one you measure and everything you hold still, and any uncontrolled difference between groups is a confound. Replication, randomization and blinding are what make the result worth believing, and the sample size you need depends on the size of the effect you hope to detect.
