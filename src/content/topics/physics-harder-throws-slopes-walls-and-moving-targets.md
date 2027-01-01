---
title: "Harder Throws: Slopes, Walls and Moving Targets"
level: 4
subject: physics
unit: "A"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The flight is always the same parabola. What makes a throw problem hard is where it ends: at a wall, on a slope or in the hands of someone who is running."
---
The left field wall at Fenway Park in Boston is 11.3 meters high and stands only 94.5 meters from home plate. Players call it the Green Monster. A ball that would be caught easily in any other stadium sails over it, and a low hard shot that would be a home run anywhere else bangs against it and drops back onto the grass. Whether a hit counts as a triumph depends on one question: how high is the ball when it gets to the wall?

## One recipe for all of them

In every throw, two motions run side by side, with the same clock:

$$
x = v_0\cos\alpha\;t \qquad\qquad y = y_0 + v_0\sin\alpha\;t - \tfrac{1}{2}gt^2
$$

The problems differ only in the **condition at the end**. So do this each time:

1. Draw it, choose the origin and write the two equations with the numbers in.
2. Write the end condition as an equation: $x = 94.5$ for a wall, $y = 0$ for the floor, $y = x\tan\beta$ for a slope, $x_1 = x_2$ for a moving target.
3. Put one into the other and solve for what's missing.
4. Check if the solution makes sense, because the square root always gives you two.

If the time isn't asked for, get rid of it from the start. From the first equation $t = \frac{x}{v_0\cos\alpha}$, and then

$$
y = y_0 + x\tan\alpha - \frac{g\,x^2}{2v_0^2\cos^2\alpha}
$$

## Does it clear the wall?

**Example 1.** A ball leaves the bat 1.0 m above the ground at 36 m/s and 35°. Does it clear the 11.3 m at a distance of 94.5 m?

$$
y = 1.0 + 94.5\tan 35° - \frac{9.8 \times 94.5^2}{2 \times 36^2\cos^2 35°} = 1.0 + 66.2 - 50.3 = 16.9 \text{ m}
$$

It does, with five and a half meters to spare. At 33 m/s it would only be 7.3 m high there, and it would hit the wall.

What's the smallest speed that will do at this angle? Solve for $v_0$ with $y = 11.3$: $50.3$ becomes $1.0 + 66.2 - 11.3 = 55.9$, so $v_0 = 36\sqrt{\frac{50.3}{55.9}} = 34.2$ m/s.

![Two paths of a ball from home plate toward a tall wall. The faster one passes well above it, and the slower one strikes it a few meters below the top.](/figures/wall-throw.svg)

## Throwing onto a slope

A ski jumper doesn't land on flat ground. The hill falls away below them at an angle $\beta$. The landing point is on the line $y = -x\tan\beta$.

**Example 2.** A jumper leaves the ramp horizontally at 25 m/s, and the hill drops at 35°. How far down the hill do they land?

$$
-x\tan 35° = -\frac{gx^2}{2v_0^2} \quad\Rightarrow\quad x = \frac{2v_0^2\tan 35°}{g} = \frac{2 \times 625 \times 0.700}{9.8} = 89.3 \text{ m}
$$

Measured along the hill, that's $\frac{89.3}{\cos 35°} = 109$ m. One factor $x$ canceled out on the way. That was the other solution, $x = 0$, where they started.

![A ski jumper leaves a ramp horizontally above a falling hill. The parabola meets the straight slope, and the horizontal distance and the distance along the hill are marked.](/figures/slope-throw.svg)

It pays to look at how hard they land. The speed at the end may be large, but the slope runs nearly the same way, so only the small part perpendicular to the snow has to be absorbed by the knees.

## Hitting something that moves

Now two bodies share the clock. Write the position of each one and ask for the same place at the same time.

**Example 3.** A quarterback throws at 20 m/s and 40°. A teammate is 15 m ahead at that instant and already running away at full speed. How fast must they run to catch the ball at the height at which it was thrown?

1. Flight time: $t = \frac{2v_0\sin\alpha}{g} = \frac{2 \times 20 \times 0.643}{9.8} = 2.62$ s.
2. Range: $x = 20\cos 40° \times 2.62 = 40.2$ m.
3. The runner has to cover $40.2 - 15 = 25.2$ m in 2.62 s: 9.6 m/s.

That's a speed for the Olympics. A good quarterback knows this and waits for less time or throws lower.

## Two bodies in the air

There's a famous case. A monkey hangs from a branch, and a ranger aims a dart straight at it. At the instant of the shot, the monkey lets go. Does the dart miss?

It hits, whatever its speed. Without gravity, the dart would go in a straight line to the branch. Gravity pulls it below that line by $\frac{1}{2}gt^2$, and in the same time the monkey falls by the same $\frac{1}{2}gt^2$. Seen from the falling monkey, the dart comes straight at it. It only has to arrive before the monkey reaches the ground.

## Your turn

**What's the same in all throw problems, and what changes?** The two equations of motion are always the same. Only the end condition changes.

**A target stands on a slope that rises at an angle $\beta$. What's the end condition?** $y = x\tan\beta$.

**You solve for the landing distance and get two answers, one of them zero. What's the zero?** The starting point, which is also on the ground or on the slope.

**Why doesn't the speed of the dart matter in the problem with the monkey?** Both fall by the same amount in the same time, so the aim stays right. The speed only decides where they meet.

**You only know that the ball passed over a wall. Is that enough to say where it lands?** No. Many paths pass over the same wall. You need another piece of data, such as the speed or the angle.

## What to take away

Write the two equations of the throw with a common clock, and then write the end as an equation: a wall is a value of $x$, the floor a value of $y$, a slope a line, and a moving target a second position. If nobody asks for the time, use the equation of the path. Of the two solutions, keep the one that makes sense in the drawing.
