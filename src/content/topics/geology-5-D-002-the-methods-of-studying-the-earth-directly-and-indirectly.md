---
title: "The Methods of Studying the Earth, Directly and Indirectly"
level: 5
subject: geology
unit: "D"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Some things you can touch and some you can only infer, and the geologist's skill is knowing which is which before the drilling starts."
---
How do geologists study what they cannot see? They take samples wherever
they can reach, by hand, by trench or by drill. Everywhere else they
measure signals at the surface, such as echoes, gravity and magnetism,
and work out what lies below. The first are called direct methods, and
the second are indirect ones.

A **direct** method takes a sample of the material and measures it. An
**indirect** method infers the material from a physical signal that it
produces.

## What are the direct methods?

There are four main ones.

**Observation and measurement** at the surface are the cheapest, and
they give the most information for the effort.

**Sampling** comes next. A sample has to represent the rock it came
from, its origin has to be recorded, and there has to be enough of it
for the tests.

**Drilling** reaches rock that is not exposed anywhere, and it can bring
up a continuous core. The deepest hole ever made, the Kola Superdeep
Borehole in Russia, reached 12,262 meters, a little under 0.2 percent of
the way to the center of the Earth. At about 7 kilometers, where seismic
surveys had predicted basalt, it found granite full of cracks and water.
Near the bottom the temperature was about 180 degrees Celsius.

**Trenching** opens a strip of ground a few meters deep, so that the
layers can be seen in place. It is used to look for ore near the surface
and to find the marks that old earthquakes left along a fault.

## What are the indirect methods?

They measure a signal at the surface and work out what kind of rock
could have produced it.

**Seismic surveys** send waves into the ground and time their return.
The waves travel at different speeds in different rocks, and they bend
or bounce back where one rock meets another.

**Gravity surveys** measure tiny differences in the pull of gravity,
which depend on the density of the rock below. After corrections for
latitude, for height and for the rock under the station, what is left is
called the **Bouguer anomaly**. Deep down, a body of salt is lighter
than the packed sediment around it, so it shows up as a low, and salt
domes often trap oil and gas. In 1924 a gravity survey found the Nash
salt dome in Texas, one of the first finds made with geophysics.

**Magnetic surveys** pick up rocks that contain magnetic minerals, above
all magnetite. They are used to map igneous intrusions and the ore
bodies that go with them.

**Electrical and electromagnetic surveys** measure how easily a current
passes through the ground. Salty water and clay carry it well and dry
rock does not, so these surveys are used to look for groundwater. Some
versions are flown from a helicopter.

**Remote sensing** covers the most ground of all. Satellites and
aircraft record the light, heat and radar waves that come off the
surface, which show rock types, faults and slow movements of the land.

## How do you choose between the methods?

It is a balance between cost, detail and disturbance, and no single
method wins on all three.

**Direct** methods give the most certain answers, because you measure
the rock itself. They are expensive, they disturb the ground, and they
cannot reach the deep interior. Nature helps a little there. Volcanoes
carry up pieces of the mantle, and a few diamonds hold tiny grains of
minerals from between 410 and 660 kilometers down.

**Indirect** methods cover large areas at low cost and leave the ground
as it was. Their weakness is that they are **non-unique**, which means
that different arrangements of rock can give the same signal.

In most indirect methods the detail fades with depth. A seismic survey
can show layers less than a meter thick near the surface, but only
layers tens of meters thick a few kilometers down. A drill core keeps
its detail at any depth, but it shows only one narrow column of rock.

## How do you find the depth to bedrock with seismic waves?

Time the first waves to arrive at different distances, and use the
travel-time equation for two layers.

### How does the calculation work for two layers?

Take a layer of weathered material 30 meters thick, in which seismic
waves travel at 600 meters per second, over bedrock in which they travel
at 3,000 meters per second.

A detector called a geophone stands 200 meters from the source.

Two waves race to the geophone. The direct wave stays in the top layer
and arrives after $\frac{200}{600} = 0.333$ seconds. The refracted wave
goes down to the bedrock, runs along its top at the higher speed and
sends energy back up on the way. Its **travel time** is

$$
t = \frac{x}{v_2} + \frac{2z\sqrt{v_2^2 - v_1^2}}{v_1 v_2}
$$

where $x$ is the distance from the source to the geophone, $z$ is the
depth to the bedrock, $v_1$ is the speed in the upper layer and $v_2$ is
the speed in the bedrock.

The second part does not depend on $x$. It is called the **intercept
time**, and here it is

$$
t_i = \frac{2 \times 30 \times \sqrt{3000^2 - 600^2}}{600 \times 3000} = 0.098 \text{ s}
$$

The refracted wave therefore arrives after
$\frac{200}{3000} + 0.098 = 0.165$ seconds, well before the direct one.
Close to the source the direct wave wins, because the refracted one has
to go down and up again. The two arrive together at the **crossover
distance**,

$$
x_c = 2z\sqrt{\frac{v_2 + v_1}{v_2 - v_1}}
$$

For these two layers it is

$$
x_c = 60\sqrt{\frac{3600}{2400}} = 60 \times 1.225 = 73 \text{ m}
$$

Beyond about 73 meters the refracted wave is the first to arrive, and
the plot of arrival time against distance bends there. That bend is what
the surveyor looks for.

In a real survey you work backward. The slope of the second part of the
plot is $1/v_2$, so it gives the speed in the bedrock. Its intercept
time then gives the depth,
$z = \frac{t_i v_1 v_2}{2\sqrt{v_2^2 - v_1^2}}$, which for 0.098 seconds
comes back to 30 meters.

### How large is the gravity signal of a buried body?

A gravity survey shows what non-unique means.

A buried sphere of radius $r$, with its center at depth $d$ and a
density that differs from the rock around it by $\Delta\rho$, changes
gravity right above it by

$$
\Delta g_{\max} = \frac{4\pi G r^3 \Delta\rho}{3d^2}
$$

Take a sphere with a radius of 100 meters that is 300 kilograms per
cubic meter denser than the rock around it, with its center 200 meters
down.

$\Delta g_{\max} = \frac{4\pi \times 6.674 \times 10^{-11} \times 100^3 \times 300}{3 \times 200^2} = 2.1 \times 10^{-6}$
meters per second squared. That is about two ten-millionths of the
normal pull of gravity, and a field instrument can still measure it.

Now take a larger sphere at the same depth, with a radius of 126 meters
and half the density difference. Its volume is twice as large, so the
extra mass is the same, and so is the signal.

Gravity alone cannot tell the two apart. Other surveys and the geology
at the surface narrow down the choice, and the most promising targets
are then drilled.

## Your turn

**What did the Kola Superdeep Borehole find at about 7 kilometers, where
seismic surveys had predicted basalt?** It found granite full of cracks
and water. The signal that had been read as basalt came from a change in
the granite itself.

**What is a Bouguer anomaly, and what can it reveal?** It is what is
left of a gravity measurement after corrections for latitude, height and
the rock under the station. It reveals bodies that are lighter or denser
than their surroundings, such as salt domes.

**What is the crossover distance in a seismic refraction survey?** It is
the distance at which the wave that ran along the bedrock catches up
with the direct wave. Beyond it, the refracted wave arrives first.

**Why can several different bodies underground explain the same gravity
measurement?** Because the signal depends on the extra mass and its
depth, so a small, dense body and a larger, less dense one can give the
same reading.

**A sphere with a radius of 100 meters lies 200 meters down. What radius
would give the same gravity signal at 400 meters, with the same
density?** The signal falls with the square of the depth, so the volume
must be 4 times larger and the radius $4^{1/3} = 1.59$ times larger,
which is 159 meters.

## What to take away

Direct methods take samples and give the most certain answers, but they
cost a lot and cannot reach the deep interior. Indirect methods measure
a signal at the surface and cover large areas cheaply, but different
arrangements of rock can give the same signal. Seismic surveys show
layers, gravity and magnetic surveys find bodies that are denser or more
magnetic than their surroundings, electrical surveys look for
groundwater, and remote sensing covers whole regions. In the two-layer
example the refracted wave overtakes the direct one at 73 meters, and
its intercept time gives the depth to the bedrock. In the gravity
example a small, dense sphere and a larger, lighter one look exactly
alike, which is why the best targets are drilled.
