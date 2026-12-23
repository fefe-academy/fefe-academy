---
title: "Variables and Controls"
level: 2
subject: biology
unit: "E"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "What you change, what you measure, what you hold still. The design of an experiment is where most results are won or lost."
---
What makes a good experiment convincing? Every part of the design is
there to rule out some other explanation. The parts are the variables,
the controls, the repeats and the blinding.

This lesson takes them one at a time.

## What are the three variables in an experiment?

Every experiment has three kinds of variable, and sorting them out is
most of the design.

The **independent variable** is the one you change on purpose, and it is
the thing your hypothesis is about. It is also called the manipulated
variable or the explanatory variable.

The **dependent variable** is the one you measure, and it is the one
that should respond. It is also called the response variable or the
outcome.

The **controlled variables** are everything else, and they are held
constant so that they cannot offer an alternative explanation for what
you saw. The rule is to **change one variable, measure the outcome, and
keep everything else the same**, and to record anything you cannot keep
the same. Any other variable that differs between your groups and could
plausibly affect the outcome is a **confound**, and a confound is an
explanation you failed to eliminate.

Say you want to know whether fertilizer increases plant growth. The
variables might be these.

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

Each controlled variable is on the list because it could change the
height of a plant on its own.

## What does a control group do?

The **control group** does not get the treatment, and it gives you the
baseline. Without it you have no way of knowing whether your result
means anything at all. Controls come in two kinds, and they do different
jobs.

A **negative control** goes through the same procedure without the
active ingredient, and it is expected to show no effect. If you are
testing a new sunscreen, the negative control gets the same cream with
no filter in it, and those people should burn as usual. The effect of
the filter is the difference between them and the group with the real
sunscreen.

A **positive control** is a group given something already known to work,
and it tells you whether the experiment could have detected the effect
at all. If the positive control shows nothing, then something is wrong
with the setup, and you learn that before you waste a month collecting
data.

A **placebo** is an inactive substance that looks like the treatment.
People often feel better because they expect to, and a placebo group
measures that expectation so that it can be separated from the effect of
the drug itself.

## What are replication, randomization and blinding?

Three more decisions separate a convincing experiment from a weak one.

**Replication** means running each condition on several separate subjects. You need more than one because living things vary, and one plant per condition tells you about one plant.

**Randomization** means assigning subjects to groups by chance rather than by choice, and it matters because if you put the biggest plants in the light group, you have built your result into the design before you started.

**Blinding** means that the person taking the measurements does not know
which group each subject is in. It matters because expectation changes
what you measure. If you know which plant got the fertilizer, you may
read the ruler a little generously for that plant, and the difference
will show up in the data as a treatment effect. In a **double-blind**
trial, neither the people taking part nor the researchers who treat and
assess them know who got what. It is the standard in drug trials.

### How do you calculate how many subjects you need?

The sample size follows from how big an effect you hope to detect, and this is where design meets statistics.

A common rule of thumb for the number of subjects per group is:

$$
n = \left(\frac{4s}{d}\right)^2
$$

Here $s$ is the standard deviation of the measurement and $d$ is the
smallest difference worth detecting. This many subjects give you about
an 80 percent chance of spotting a real difference of that size. Suppose
earlier work gives $s = 3$ centimeters, and you want to detect a
difference of 2 centimeters:

$$
n = \left(\frac{4 \times 3}{2}\right)^2 = 6^2 = 36
$$

That is 36 plants per group and 72 in total, which is a lot of pots but
still manageable.

Now suppose you want to detect a difference of only 1 centimeter:

$$
n = \left(\frac{4 \times 3}{1}\right)^2 = 12^2 = 144
$$

A 1 centimeter effect needs 144 plants per group, four times as many,
and a half centimeter effect needs 576 per group. **Halving the effect
you hope to detect quadruples the work**. A study that finds nothing may
simply have been too small, and that is why a null result should be
reported together with the size of the effect it could have detected.

## Why do order and timing matter in an experiment?

Two more things trip people up.

**Randomize the order** as well as the assignment. If you measure all
the light plants first and then all the dark ones, any drift in the room
over the session gets mixed in with the treatment. **Record
everything**, including the things that went wrong. A lab notebook that
mentions the tube that cracked is more useful than one that does not,
and a protocol written down before you start beats a good memory
afterward.

## Your turn

**You are testing whether a new fertilizer increases plant growth. Which
variable do you change, which do you measure, and which do you hold
constant?** You change the fertilizer and measure the mean plant height
after four weeks. You hold constant the species and age of the plants,
the soil volume and the watering schedule.

**Why does the order in which you run the trials matter?** Because if
every trial of one treatment comes first and every trial of the other
comes afterward, then anything that drifts over the session, like the
light or the temperature, is tangled up with the treatment, and the two
can no longer be told apart. Randomizing the order is what breaks that
link.

**What is a confound, and why is it an alternative explanation for your
result?** A confound is any other variable that differs between the
groups and could affect the outcome. It could have produced the result
on its own, so the treatment is no longer the only explanation.

**Why is measuring the same plant twice not the same as repeating the
experiment on a different plant?** Measuring one plant twice shows how
steady your measuring is. Measuring a different plant shows how much
plants differ, and that tells you whether the result will hold for
others.

**A study wants to detect a difference of 1 cm with a standard deviation
of 2 cm. How many subjects per group does it need by the rule of
thumb?** $n = (4 \times 2 / 1)^2 = 64$ per group.

## What to take away

An experiment is built to eliminate alternative explanations, and it
uses three kinds of variable: the one you change, the one you measure,
and everything you hold still. A negative control shows what happens
without the treatment, and a positive control shows that the setup could
detect an effect. The positive control is the one people forget.
Replication, randomization and blinding make the result worth believing,
and the sample size you need depends on the size of the effect you hope
to detect.
