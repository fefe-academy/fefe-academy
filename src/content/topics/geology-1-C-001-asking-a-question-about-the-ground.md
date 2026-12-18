---
title: "Asking a Question About the Ground"
level: 1
subject: geology
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A good geological question can be answered by something you can see, measure or dig up. Turning a vague wonder into that kind of question is the real skill."
---
Geology is a science, and a science is a way of turning curiosity into something you can check. And the very first step of that is the hardest, because the question has to be shaped so that the ground itself can answer it.

And this is worth saying plainly: most geological errors are not made because someone measured badly. And they are made because nobody agreed what was being measured.

## What makes a question answerable

And a question about the ground becomes answerable when four things are true of it.

And it names **what** is being studied, and it does so in a way that a stranger could find the same thing. And "that rock" is not a description, and "the boulder 300 meters north of the bridge at low water on the 2nd of March" is.

And it names **where**, because geology is local in a way that physics is not. And the same question has a different answer in Scotland and in Arizona, and the answer is not a matter of opinion.

And it names **which property**. And a question about "the rock" has no answer until you say whether you mean its density, its age, its strength, its color or the fossils in it.

And it names **how you would know**. And this is the one people skip, and it is the one that separates science from guessing.

## From a vague question to a testable one

And take a question that everybody asks at some point: *why is there a hill here?*

And that question cannot be answered as it stands, because it does not say which hill and it does not say what kind of answer would count. And so you turn it into a question with a shape.

And you could ask: *is this hill made of the same rock as the valley floor, and if not, what is the boundary between them like?* And now there is an observation that would settle it: go and look at the exposures, and see whether the rock changes at any level.

And you could ask: *has the stream that runs through this valley cut its own valley, or is the valley older than the stream?* And that has an answer too: look for gravel on the hilltops. And if the gravel is there, the valley was already there when the gravel was laid down, and the stream has been filling it in ever since.

And you could ask: *is the hill a volcano, a fold in the rock, or a block of ground pushed up by a fault?* And each of those has an observation that would tell them apart: a cone with a crater, a stack of folded layers seen in a quarry, or a straight fault scarp crossing the landscape.

## Prediction, not just observation

And this is where the scientific method earns its keep, and the key word is **prediction**.

And a prediction is a statement about what you would see if your idea is right, made before you look. And the discipline of making it first is what stops you from seeing what you expected to see.

And suppose you think the hill is a volcano because it is conical. And you predict that you will find volcanic rock at the summit and that the layers around it will be tilted outward, because lava flows do that. And then you climb up and find flat-lying limestone, and your idea was wrong, and you have learned something.

And a hypothesis that cannot be shown to be wrong is not a scientific hypothesis at all, and it is worth saying that the great value of a wrong hypothesis is that it was still testable.

## The sample is the thing that usually goes wrong

And once you have a question, the next decision is what to look at, and this is where most bad geology happens.

And you cannot look at every boulder in a mountain, and so you look at some of them, and the question becomes whether the ones you looked at stand for the ones you did not.

And a sample that is picked to be interesting is worthless for most purposes. And a sample taken only from the easy-to-reach outcrops, which is almost all of them, is biased toward the rocks that stick out of the ground, and the soft ones are missing.

And this is not a flaw in geology, it is the ordinary condition of working, and the whole discipline of sampling exists to manage it.

## Worked calculation: how many samples do you need?

And here is the arithmetic that sits underneath good fieldwork. And the idea is simple: if the spread of your measurements is $\sigma$, and you want your estimate of the mean to be good to within $E$, then the number of samples you need is

$$
n = \left(\frac{z\sigma}{E}\right)^2
$$

And $z$ is the number of standard deviations that corresponds to your confidence level, and for 95 percent confidence $z = 1.96$.

### Worked calculation

And suppose you are measuring the average grain diameter of a sandstone, and the standard deviation of the individual grains is $\sigma = 4.0$ millimeters, and you want the mean to be within $E = 1.0$ millimeter.

And then $n = (1.96 \times 4.0 / 1.0)^2 = (7.84)^2 = 61.5$, so you count 62 grains.

And now compare that with a different question: if you want the mean only to within 2.0 millimeters, then $n = (1.96 \times 4.0/2.0)^2 = (3.92)^2 = 15.4$, so 16 grains.

And notice that halving the error you demand cuts the work to a quarter. And that is the general lesson: demanding more precision is expensive, and you should decide how much precision the question actually needs.

## Your turn

**Why is "why is this hill here?" not yet a scientific question?** Because it does not identify the hill, does not say which property or process is being asked about, and does not say what observation would settle it.

**What does it mean for a hypothesis to be falsifiable?** That there is some possible observation which, if it turned out otherwise, would count against the hypothesis, and a hypothesis with no such observation cannot be tested.

**Why is a sample of the interesting specimens a poor one?** Because it is chosen by the property being studied, so the result tells you about the chosen specimens rather than about the population.

**With $\sigma = 5.0$ millimeters and $E = 2.5$ millimeters, how many samples do you need at 95 percent confidence?** $(1.96 \times 5.0/2.5)^2 = (3.92)^2 = 15.4$, so 16 samples.

**You find stream gravel on top of a hill. What does that tell you?** That the hill was already there when the gravel was deposited, so the valley is older than the stream that runs through it.

## What to take away

A geological question becomes answerable when it names what is being studied, where it is, which property matters, and what observation would settle it. The prediction comes before the observation, and a hypothesis that cannot be shown wrong is not testable. Most bad field results come from sampling, not from measuring, and the sample size needed for a given precision is $n = (z\sigma/E)^2$, so asking for twice the precision costs four times the work.
