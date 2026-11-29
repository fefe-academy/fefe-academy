---
title: "Designing an Experiment That Proves Something"
level: 1
subject: biology
unit: "F"
order: 2
status: "available"
video: null
duration: null
cover: "A good experiment is a machine for eliminating explanations other than yours. Here is how to build one, and the mistakes that ruin it."
---
And an experiment is not a demonstration. And a demonstration shows you that something happens, and an experiment shows you that this specific thing, and not something else, is what is going on.

And the difference between the two is entirely in the controls.

## Variables: what you change, what you measure, what you keep the same

And every experiment has three kinds of variable, and getting them straight is most of the work.

And the **independent variable** is the one you deliberately change, and it is also called the explanatory variable or the manipulated variable, and it is the thing you are testing.

And the **dependent variable** is the one you measure, and it is also called the response variable or the outcome, and it should change as a consequence of the independent variable.

And the **controlled variables** are everything else, and these are the ones that are held constant so that they cannot be an alternative explanation for your result.

And here is the rule that catches people. And **if you change it, you must measure it, and if you measure it, you must control it or account for it**. And any variable that differs between your two groups and that could plausibly affect the outcome is a **confound**, and a confound is an alternative explanation you failed to eliminate.

And so a classroom experiment on plant growth might have these variables.

| Type | Example |
| --- | --- |
| Independent | Light level, high or low |
| Dependent | Mean height after four weeks |
| Controlled | Species and age of the plants, soil type and volume, watering amount, temperature, pot size, how the height was measured |

And every entry in the controlled row is there for a reason, and if you cannot say what a variable is doing there, it does not belong there.

## The control group

And the **control group** is the group that receives no treatment, and it gives you a baseline to compare against, and without it you have no way of knowing whether your result means anything.

And there are two kinds of control and they do different jobs.

And a **negative control** is a group that gets the treatment minus the active ingredient, and it tells you whether the result is caused by the ingredient or by something else in the procedure. And if you are testing whether a fertilizer works, the negative control gets the same soil and the same watering with plain water, and if you are testing a new sunscreen, the negative control gets a cream with no active filter.

And a **positive control** is a group given something known to work, and it tells you whether the experiment could have detected the effect at all. And if the positive control shows nothing, then something is wrong with the setup, and you learn that before you waste a month of data.

And this is the part people leave out, and it is the part that makes an experiment trustworthy.

## Repeats, randomizing and blinding

And three more design decisions separate a good experiment from a bad one.

And **replication** means repeating each condition on several separate subjects, and you need more than one because living things vary, and one plant per condition tells you about one plant, and not about the treatment.

And **randomization** means deciding which subject goes into which group by chance rather than by choice, and it matters because if you put the biggest plants in the light group, you have built your result into the design.

And **blinding** means that the person taking the measurements does not know which group each subject is in, and it works because expectation changes what you measure. And if you know which plant got the fertilizer, you will measure that plant very carefully, and you will measure the other one carelessly, and the difference will show up in your data as a treatment effect that is not one.

And a **double-blind** design blinds both the person setting up the experiment and the person measuring it.

### Worked calculation: the size of the effect you need to detect

And here is where the design and the statistics meet, and it is worth doing once to see why sample sizes are so often frustratingly large.

And suppose you are testing a fertilizer, and you expect it to increase mean height by **2 centimeters**, and you have measured heights in a previous class and found the standard deviation is **3 centimeters**.

And the rule of thumb for the number of plants per group is:

$$
n = \left(\frac{2 \times s}{d}\right)^2
$$

And where $s$ is the standard deviation and $d$ is the smallest difference worth detecting. And with $s = 3$ and $d = 2$:

$$
n = \left(\frac{2 \times 3}{2}\right)^2 = 3^2 = 9
$$

And so about 9 plants per group, and 18 plants in total, and that is a manageable experiment.

And now look at what happens if the effect is smaller, and if you only care about a 1 centimeter difference:

$$
n = \left(\frac{2 \times 3}{1}\right)^2 = 6^2 = 36
$$

And so a 1 centimeter effect needs 36 plants per group, four times as many, and a half centimeter effect needs 144 per group.

And the lesson is that **halving the effect you hope to detect quadruples the work**. And this is why a study that finds nothing may have simply been too small, and it is the reason that the same experiment done twice with different sample sizes can give different answers.

## What counts as a fair test

And there are a few more rules that make the difference between a fair test and an unfair one.

And the groups must be treated identically in every way except the independent variable, and that includes the timing, the equipment and the person doing the work.

And the measurement must be the same for every subject, and a measuring protocol written down before you start beats a good memory afterward.

And the measurements should be **blind** and, where possible, made by more than one person, because two people measuring the same thing often disagree.

And you should **randomize the order** as well as the assignment, and if you measure all the light plants first and then all the dark ones, then time-of-day drift gets mixed in with the treatment.

And you must **record everything**, including the things that went wrong, and a lab notebook that records the tube that cracked is more useful than one that does not.

## The result and the honesty

And then there is the moment of reporting, and this is where the design pays off or does not.

And the result is not just the number, it is the number **with its uncertainty attached**, and a mean without a spread is not a result.

And you must be honest about what the experiment can and cannot support, and the classic errors are claiming causation from a comparison that did not control something, and generalizing from 12 plants in one classroom to all plants everywhere, and stopping when the numbers look good.

And the honest sentence sounds like this. And "Adding fertilizer increased mean height in this class of plants from 14.2 to 16.8 centimeters, and the difference is larger than the variation within the groups." And it does not say that fertilizer always works, because 12 plants in one room cannot tell you that.

## Your turn

**A: you are testing whether a new fertilizer increases plant growth. Name one independent variable, one dependent variable and two controlled variables.** Independent: the fertilizer. Dependent: mean plant height after four weeks. Controlled: the plant species, the soil volume, and the watering schedule.

**A: why do you need a negative control as well as a control group?** The negative control tells you whether any effect comes from the active ingredient rather than from the procedure, and without it you cannot rule out the procedure as the cause.

**A: what is a confound?** Any variable that differs between the groups and could affect the outcome, and it is an alternative explanation for your result that you failed to eliminate.

**A: heights in the control group are 14, 16, 15, 13, 17. What is the mean?** $75 / 5 = 15.0$ centimeters.

**A: a study wants to detect a difference of 1 cm with a standard deviation of 2 cm. Using the rule of thumb, how many subjects per group?** $n = (2 \times 2 / 1)^2 = 16$ per group.

**A: why should the person measuring plant height not know which plant was fertilized?** Because knowing changes how carefully and accurately they measure, and that bias would show up in the results as if it were a treatment effect.

## What to take away

An experiment is designed to eliminate alternative explanations, and that is what the controls are for. And the three kinds of variable are the one you change, the one you measure and everything you hold still, and any uncontrolled difference between groups is a confound. And replication, randomization and blinding are what make the result worth believing, and the sample size you need depends on the size of the effect you hope to detect.
