---
title: "The Main Forms of Landscape Modeling"
level: 5
subject: geology
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Landscape evolution models are the attempt to explain the shape of a landscape from the processes acting on it, and there have been three that everybody knows."
---
Landscape modeling is the attempt to explain why a landscape has the shape it has, given the processes acting on it and the time available. And the history of the subject is a history of three models, each of which got something right and each of which got something badly wrong.

And the models are the cycle of erosion, the slope replacement model and the process-based models that replaced them.

## The cycle of erosion

And the **cycle of erosion** was proposed by William Morris Davis in the 1890s, and it is the first real attempt.

And the idea is that a region passes through a **youthful stage**, where the rivers are cutting down faster than the land is being uplifted, and the drainage is dendritic and the valleys are V-shaped and the relief is at a maximum. And then a **mature stage**, where the valleys widen and the divides are rounded and the relief decreases, and the drainage is integrated.

And Davis tied the cycle to the concept of **gradation**, the tendency of rivers to develop profiles of equilibrium, and he called the process **downwearing**.

And the model's problem is that it assumes a stable sea level and a stable base level, and it assumes the landscape is a closed system evolving toward an endpoint. And in a world with changing climate, changing sea level and continuing tectonic uplift, there is no endpoint. And Davis himself eventually accepted that uplift and eustasy have to be woven in.

## The slope replacement model

And the **slope replacement model** was proposed by E. H. L. Schwartz, and it treats the landscape as a set of convex-up slopes that retreat parallel to themselves as they are lowered.

And the mechanism is **parallel retreat**: as a slope is lowered, it does not flatten out but maintains its angle, and it retreats back into the hill at a constant rate, and eventually the hill becomes a rounded dome and then vanishes.

And the model's contribution is the recognition that **slope angle is inherited from the rock**, and that different rock types produce different slope angles, which is why lithology controls the shape of the landscape so directly. And the great example is the **Appalachian Ridge and Valley province**, where the ridge-and-valley pattern is the differential erosion of folded alternating sandstone and shale.

And its problem is that it ignores the transport of material and the role of the streams in doing the work, and it treats the slope as the only unit of erosion.

## The process-based models

And the modern approach is the **process-based model**, of which the classic is the **stream power law** of Stanley Schumm, and its companion the **transport capacity** model.

And Schumm's stream power law says that the rate of erosion in a drainage basin is proportional to the drainage area raised to a power and to the gradient raised to a power:

$$
E = K A^m S^n
$$

And $E$ is the erosion rate, $A$ is the drainage area, $S$ is the gradient, and $K$, $m$ and $n$ are empirical constants.

And the important consequence is that erosion is strongly area-dependent. And the values of $m$ and $n$ in most studies are around 0.4 to 0.5, and so doubling the drainage area increases the erosive work by a factor of about $2^{0.45} \approx 1.37$, and doubling the gradient does about the same.

And that is the empirical explanation of why big rivers do so much more work than small ones, and why headward erosion propagates into a landscape at a predictable rate.

## Worked calculation: the stream power law

And here is the calculation that makes the model quantitative.

### Worked calculation

And take a basin with a drainage area of 100 square kilometers, a mean gradient of 0.01, and an erosion rate of 50 millimeters per thousand years.

And the model is $E = K A^m S^n$, and with $m = n = 0.45$, and $A$ in square kilometers and $S$ dimensionless.

And the constant $K$ works out from this one basin: $K = E / (A^m S^n) = 50 / (100^{0.45} \times 0.01^{0.45})$.

And $100^{0.45} = 10^{0.9} = 7.94$, and $0.01^{0.45} = 10^{-0.9} = 0.126$, so the denominator is $7.94 \times 0.126 = 1.00$.

And so $K \approx 50$ in these units, which is a convenient result and shows why this form of the model is useful: it normalizes to a coefficient near 1 for typical values.

And now double the gradient and double the area.

And $A = 200$ and $S = 0.02$. And $200^{0.45} = 10^{0.45 \times 2.301} = 10^{1.035} = 10.85$, and $0.02^{0.45} = 10^{0.45 \times (-1.699)} = 10^{-0.765} = 0.172$.

And so $E = 50 \times 10.85 \times 0.172 = 93.3$ millimeters per thousand years.

And so doubling both the drainage area and the gradient nearly doubles the erosion rate, and that is the point of the model, because it says that erosion is a **nonlinear** function of the two things that control it, and therefore small changes in uplift or climate produce disproportionately large changes in the rate of landscape change.

### Worked calculation: the timescale of the response

And the second calculation is about how quickly a landscape can respond, and it uses the concept of the **response time**.

And a basin with a steep gradient responds fast, because the transport is quick, and a basin with a gentle gradient responds slowly.

And take the ratio of the transport time to the relief. And a useful estimate of the transport time in a channel of length $L$ at velocity $v$ is $L/v$, and the relief is $h$.

And take a hillslope 500 meters long with a velocity of 0.01 meters per second, and a relief of 100 meters.

And the transport time is $500/0.01 = 50,000$ seconds, which is about 14 hours, and the response time is of the order of the transport time, because that is how long it takes the signal of a change in erosion to travel across the system.

And a steep mountain basin has a transport time of hours, and so it responds to a tectonic or climatic change within years. And a lowland river basin has a transport time of months to years, and so it responds over years to decades.

## Your turn

**Name the three stages of Davis's cycle of erosion?** Youthful, mature and old, with relief rising, then narrowing the divides, then declining toward a peneplain.

**What does the slope replacement model add that the cycle of erosion lacks?** The idea that slope angle is inherited from the rock, so lithology directly controls the shape of the landscape.

**In the stream power law $E = K A^m S^n$, what does the exponent $m$ around 0.45 mean?** That erosion scales as the square root of the drainage area, so doubling the area increases erosion by only about 37 percent, and a basin is much more efficient than the sum of its parts.

**A basin has $A = 50$, $S = 0.02$, and $E = 20$ in the model units. What is $K$?** $50^{0.45} = 5.89$, and $0.02^{0.45} = 0.172$, so $K = 20/(5.89 \times 0.172) = 19.7$.

**Why does a mountain basin respond to a change in uplift rate faster than a lowland basin?** Because its transport time is hours rather than months, and the response time of a basin is set by the time it takes the signal to travel across it.

## What to take away

And three models have dominated landscape modeling, and each is best at something. And Davis's cycle of erosion gave the subject its staging, from youthful through mature to old, but it assumes a stable base level and has no endpoint. And the slope replacement model added the crucial insight that slope angle is inherited from the rock, which is why lithology controls landform so directly. And the process-based models, built on Schumm's stream power law $E = K A^m S^n$, made the subject quantitative, and the exponents near 0.45 show that erosion scales as the square root of area and gradient, so the response is nonlinear. And the response time of a basin is set by its transport time, which is why mountain basins adjust in years and lowland basins in decades.
