---
title: "The Methods of Studying the Earth, Directly and Indirectly"
level: 5
subject: geology
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Some things you can touch and some you can only infer, and the geologist's skill is knowing which is which before the drilling starts."
---
There are two kinds of geological investigation, and the difference between them runs through everything.

And a **direct** method samples the material and measures it. And an **indirect** method infers the material from a physical signal that the material produces.

## The direct methods

And there are four of them, and they get more expensive as they go down.

And **observation and measurement** are the cheapest and they carry the most information per unit of effort.

And **sampling** comes next, and you have already seen how a sample has to be representative and traceable and fit for purpose.

And **drilling** comes third, and it gives you a continuous sequence, and it is the only way to sample an unexposed sequence, and the Kola Superdeep Borehole reached 12,262 meters, which is a little under 0.2 percent of the way to the center and cost about that much to find out what was there.

And **trenching and excavation** is the fourth, and it is the method of last resort for archaeology and the first resort for mining, and it is the only direct method that exposes a horizontal surface over an area.

## The indirect methods

And the indirect methods are the ones that make modern exploration possible, and they all work by measuring a field.

And **seismic refraction and reflection** uses the fact that the velocity of a seismic wave depends on the elastic properties of the rock.

And **gravity survey** uses the fact that the density of the rock changes the local gravitational field, and the anomalies that result are called **Bouguer anomalies**, and they are the classic exploration tool for the salt domes that trap oil and gas, because a body of salt is much less dense than the sediments around it.

And **magnetic survey** uses the magnetic susceptibility and the remanent magnetization of the rock, and it maps the igneous intrusions that host many of the world's mineral deposits.

And **electrical and electromagnetic survey** measures the resistivity of the ground, and it is used for groundwater exploration and for mapping the clay that controls the flow, and the electromagnetic versions can be carried on a helicopter.

And **remote sensing** is the broadest of all.

## Choosing between them

And the choice is governed by a simple triangle of cost, resolution and invasiveness, and you cannot have all three.

And the **direct** methods give the highest confidence, because you are measuring the thing itself, and they are the most expensive and the most intrusive, and for the deep interior they are simply impossible.

And the **indirect** methods give coverage at low cost, and they are non-invasive, and their weakness is that they are **non-unique**.

And the resolution and the depth are linked. And the shallow methods, the auger, the soil survey and the trench, give the highest resolution and reach only tens of meters, and the deep methods, the seismic and the drilling, give the lowest resolution and reach kilometers.

## Worked calculation: the seismic velocity and the depth to a reflector

And here is the calculation that underlies every seismic survey.

### Worked calculation

And take a two-layer case: a layer of weathered material 30 meters thick with a seismic velocity of 600 meters per second, over bedrock with a velocity of 3,000 meters per second.

And a source and a geophone are separated by 200 meters, and the first arrival time is measured at 0.22 seconds.

And the ray that arrives first is the one that travels along the top of the bedrock, because once it has been refracted down into the faster rock it stays there and comes back up, and so it beats the direct ray. And the **travel time** for such a ray is

$$
t = \frac{x}{v_1} + \frac{2z\sqrt{v_2^2 - v_1^2}}{v_1 v_2}
$$

And where $x$ is the source-to-geophone distance, $z$ is the depth to the interface, $v_1$ is the velocity of the upper layer and $v_2$ is the velocity of the lower one.

And the **intercept time** $t_i$, which is the time the curve would give at zero distance, is the part of the travel time that does not depend on $x$:

$$
t_i = \frac{2z\sqrt{v_2^2 - v_1^2}}{v_1 v_2}
$$

And the critical distance $x_i$ at which the refracted ray first arrives is the distance at which it overtakes the direct ray, and it is

$$
x_i = 2z\sqrt{\frac{v_2 - v_1}{v_2 + v_1}}
$$

And now the numbers. And with $z = 30$ meters, $v_1 = 600$ and $v_2 = 3000$ meters per second:

$$
x_i = 60\sqrt{\frac{2400}{3600}} = 60\times 0.816 = 49 \text{ m}
$$

And so the refracted ray first appears at about 49 meters, and beyond that distance it is the first arrival, and the travel-time curve bends over at that point, and that bend is what the surveyor reads.

And the depth comes from the slope of the refracted branch, which is $1/v_2 = 1/3000$ seconds per meter, and the intercept time is then read off the straight line at zero distance.

### Worked calculation: the magnetic anomaly of a buried body

And the second calculation is the gravity one, and it shows the non-uniqueness directly.

And a spherical body of radius $r$ and density contrast $\Delta\rho$ buried at depth $d$ produces a maximum gravity anomaly of

$$
\Delta g_{\max} = \frac{4\pi G r^3 \Delta\rho}{d^3}
$$

And take a body of radius 100 meters with a density contrast of 300 kilograms per cubic meter, buried at 200 meters.

And the numerator is $4\pi \times 6.674 \times 10^{-11} \times 10^6 \times 300 = 2.52$ in SI units, giving $2.52 \times 10^{-3}$ times the volume term, so $\Delta g_{\max} \approx 2.52 \times 10^{-3}$.

And now the demonstration of the non-uniqueness.

And that is the fundamental limitation of the indirect methods, and it is why every geophysical interpretation is followed by drilling.

## Your turn

**Why is the Kola Superdeep Borehole both the most expensive direct method and the least informative about the deep interior?** It reached 12,262 meters, which is under 0.2 percent of the way to the center, at a cost that bought almost nothing about the deep interior, and it also found that the expected Precambrian basement was not there.

**What is a Bouguer anomaly, and what is it used to find?** The departure of the observed gravity from the value predicted by the surrounding rocks, and it is the classic tool for finding salt domes and other low-density bodies.

**What is the critical distance in a seismic refraction survey?** The offset beyond which the refracted ray from the deeper, faster layer arrives before the direct ray, and it is $x_i = 2z\sqrt{(v_2 - v_1)/(v_2 + v_1)}$.

**Why is a geophysical inversion non-unique?** Because several different subsurface configurations can produce the same measured signal, so the interpretation always has to be tested by drilling.

**A spherical body of density contrast 300 produces an anomaly at 100 meters depth. What radius at 200 meters depth gives the same anomaly?** The radius scales as the depth, so it is $100 \times 2^{1/3} = 126$ meters.

## What to take away

Direct methods sample and measure, and they are the most confident and the most expensive, and they cannot reach the deep interior. Indirect methods infer from a field, and they give wide coverage cheaply, and their fundamental weakness is non-uniqueness, because several subsurface configurations produce the same signal. The indirect methods are seismic reflection and refraction for structure, gravity and magnetics for the ore bodies and intrusions, resistivity for groundwater, and remote sensing for regional context. The choice is a triangle of cost, resolution and invasiveness, and you cannot have all three. And the seismic refraction critical distance and the magnetic anomaly of a buried sphere are the two calculations that show both what the methods can do and where they fail.
