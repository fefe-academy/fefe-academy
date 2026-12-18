---
title: "The Variables and the Controls"
level: 2
subject: biology
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "What you change, what you measure, what you hold still. The design of an experiment is where most results are won or lost."
---
And a good experiment is a machine for removing explanations. And every part of the design is there to rule something out, and the parts are the variables, the controls, the repeats and the blinding.

And this lesson is about that machinery.

## The three variables

And every experiment has exactly three kinds of variable, and sorting them out is most of the design.

And the **independent variable** is the one you change on purpose, and it is the thing your hypothesis is about, and it is also called the manipulated variable or the explanatory variable.

And the **dependent variable** is the one you measure, and it is the one that should respond, and it is also called the response variable or the outcome.

And the **controlled variables** are everything else, and they are held constant so that they cannot offer an alternative explanation for what you saw. And the rule that catches people out. And **if you change it, measure it, and if you measure it, either control it or account for it**. And any variable that differs between your groups and that could plausibly affect the outcome is a **confound**, and a confound is an explanation you failed to eliminate. And a worked example. And say you want to know whether fertilizer increases plant growth.

| Type | Variable | Why |
| --- | --- | --- |
| Independent | The fertilizer applied | The thing being tested |
| Dependent | Mean height after four weeks | The measurable outcome |
| Controlled | Species and age of the plants | Different species grow differently |
| Controlled | Soil type and volume | Nutrients and root room differ |
| Controlled | Watering amount and schedule | Growth depends on water |
| Controlled | Light level and temperature | Both drive photosynthesis |
| Controlled | Pot size | Constrains root growth |
| Controlled | How height is measured | A different ruler gives different numbers |

And every row in the controlled column is there for a reason, and if you cannot say what a variable is doing there, it does not belong there.

## The control group

And the **control group** receives no treatment, and it gives you the baseline, and without it you have no way of knowing whether your result means anything at all. And there are two kinds, and they do different jobs.

And a **negative control** is the group that gets the procedure without the active ingredient, and it tells you whether the result comes from the ingredient or from the procedure itself. And if you are testing a new sunscreen, the negative control gets a cream with no filter in it, and if people still burn, the effect was the cream or the sunbathing, not the filter.

And a **positive control** is a group given something already known to work, and it tells you whether the experiment could have detected the effect at all. And if the positive control shows nothing, then something is wrong with the setup, and you learn that before you waste a month collecting data. And the placebo. And a **placebo** is an inactive substance that looks like the treatment, and it works partly because of what the person expects, and the reason for a placebo group is to measure that expectation effect and subtract it out.

## Replication, randomization, blinding

And three more decisions separate a convincing experiment from a weak one.

And **replication** means running each condition on several separate subjects, and you need more than one because living things vary, and one plant per condition tells you about one plant.

And **randomization** means assigning subjects to groups by chance rather than by choice, and it matters because if you put the biggest plants in the light group, you have built your result into the design before you started.

And **blinding** means the person taking the measurements does not know which group each subject is in, and it works because expectation changes what you measure, and if you know which plant got the fertilizer, you will measure that plant more carefully than the other one, and the difference will show up in the data as a treatment effect that is not one. And a **double-blind** design blinds both the person setting the experiment up and the person measuring it, and it is the standard in drug trials, where the person handing out the pills and the person analyzing the results both do not know which is which.

### Worked calculation: how many subjects you need

And the sample size follows from how big an effect you hope to detect, and this is where design meets statistics.

And the rule of thumb for the number of subjects per group is:

$$
n = \left(\frac{2s}{d}\right)^2
$$

And where $s$ is the standard deviation of the measurement and $d$ is the smallest difference worth detecting. And a worked case. And suppose previous work gives $s = 3$ centimeters, and you want to detect a difference of 2 centimeters:

$$
n = \left(\frac{2 \times 3}{2}\right)^2 = 3^2 = 9
$$

And so 9 plants per group, 18 in total, and that is a manageable classroom experiment.

And now the important part. And if you only care about a 1 centimeter difference:

$$
n = \left(\frac{2 \times 3}{1}\right)^2 = 6^2 = 36
$$

And so a 1 centimeter effect needs 36 plants per group, four times as many, and a half centimeter effect needs 144 per group. And the lesson. And **halving the effect you hope to detect quadruples the work**. And that is why a study that finds nothing may simply have been too small, and it is the reason the same experiment done twice with different sample sizes can give different answers, and it is why a null result needs to be reported with the effect size it could have detected.

## Order and timing

And two more things catch people out.

And **randomize the order** as well as the assignment, and if you measure all the light plants first and then all the dark ones, then any drift in the room over the session gets mixed in with the treatment. And **record everything**, including the things that went wrong, and a lab notebook that records the tube that cracked is more useful than one that does not, and a protocol written down before you start beats a good memory afterwards.

## Your turn

**You are testing whether a new fertilizer increases plant growth. Name one independent variable, one dependent variable and three controlled variables.** Independent: the fertilizer. Dependent: mean plant height after four weeks. Controlled: the plant species and age, the soil volume, and the watering schedule.

**Why does the order in which you run the trials matter?** Because if every trial of one treatment comes first and every trial of the other comes afterwards, then anything that drifts over the session, like the light or the temperature, is tangled up with the treatment, and the two can no longer be told apart. And randomizing the order is what breaks that link.

**What is a confound, and why is it an alternative explanation for your result?** Any variable that differs between the groups and could affect the outcome, and it is an alternative explanation for the result that you failed to eliminate.

**Why is measuring the same plant twice not the same as repeating the experiment on a different plant?** Because the first measures the instrument and the second measures the plant, and it is the second that tells you whether the result will hold for the other plants.

**A study wants to detect a difference of 1 cm with a standard deviation of 2 cm. How many subjects per group?** $n = (2 \times 2 / 1)^2 = 16$ per group.

## What to take away

An experiment is a machine for eliminating alternative explanations, and it is built from three kinds of variable, the one you change, the one you measure, and everything you hold still. And the controls come in three forms, a baseline group, a negative control and a positive control, and the positive control is the one people forget. And replication, randomization and blinding are what make the result worth believing, and the sample size you need depends on the size of the effect you hope to detect.
