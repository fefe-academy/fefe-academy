---
title: "Work at an Angle: When a Force Only Partly Helps"
level: 3
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You pull a suitcase by its handle, and part of your effort lifts it instead of moving it. Find out which part of a force does work, and when it does none at all."
---
A waiter carries a heavy tray across a restaurant, ten tables and back. His arm burns. A physicist at table six tells him that he has done no work at all on the tray. It's a good way to get cold soup. But in the language of physics it's true, and if you see why, you'll understand what work really is.

## What counts as work?

A force does work when the body moves **along** the force, at least partly. If the force and the displacement point the same way, $W = F\,d$. If there's an angle $\theta$ between them, only the part of the force that points along the motion counts:

$$
W = F\,d\,\cos\theta
$$

One **joule** is the work of one newton along one meter.

The part $F\cos\theta$ is the one that helps. The other part, $F\sin\theta$, only lifts or presses.

![A suitcase pulled by a strap at 40 degrees above the floor. The pull is split into a long horizontal part along the motion, which does the work, and a vertical part, which does none.](/figures/workangle.svg)

**Example 1.** You pull a suitcase with 50 N along 200 m of airport. The handle makes 40° with the floor.

$$
W = 50 \times 200 \times \cos 40° = 7{,}660 \text{ J}
$$

If you could pull parallel to the floor, the same work would take only 38 N.

## What does the angle decide?

| Angle | $\cos\theta$ | Work | Example |
| --- | --- | --- | --- |
| 0° | 1 | $+F\,d$ | pushing a cart from behind |
| between 0° and 90° | positive | positive | the suitcase |
| 90° | 0 | **zero** | the waiter's tray |
| between 90° and 180° | negative | negative | a dog that pulls you back and to the side |
| 180° | −1 | $-F\,d$ | friction, brakes |

**Positive work** gives the body energy. **Negative work** takes energy from it. **No work** leaves its energy as it is.

So that's the waiter. He pushes the tray up, and it moves sideways. The angle is 90°, the tray doesn't get any higher or faster, and its energy is the same at the end. His muscles do use energy. Their fibers tighten and loosen thousands of times and turn it into heat. But none of it goes into the tray. A table could hold it all day without getting tired.

Here are some other forces that never do work:

- the **normal force** on a level floor,
- the **gravity** on anything that moves horizontally,
- the **centripetal force** of anything that goes around in a circle. That's why the Moon has needed no fuel for four billion years.

## How do you add up the work of several forces?

Find the work of each one, with its sign, and add them. The total is the **net work**.

**Example 2.** A 20 kg box is pulled along 5.0 m of floor with 100 N at 30° above the floor. The friction is 50 N.

1. The pull: $100 \times 5.0 \times \cos 30° = 433$ J.
2. Friction: $50 \times 5.0 \times \cos 180° = -250$ J.
3. Weight and normal force: 0, since both are at 90°.
4. Net work: $433 - 250 = 183$ J.

And what becomes of those 183 J? They turn into kinetic energy. That's the **work–energy theorem**:

$$
W_{net} = \Delta K = \tfrac{1}{2}\,m\,v_2^2 - \tfrac{1}{2}\,m\,v_1^2
$$

If the box started from rest, $183 = \frac{1}{2} \times 20 \times v^2$, and $v = 4.3$ m/s. We didn't need the acceleration or the time.

## Does gravity do work on a slope?

**Example 3.** A 60 kg skier goes down a slope 100 m long that's inclined by 20°. What work does gravity do?

The angle between the weight, straight down, and the direction of the slope is $90° - 20° = 70°$.

$$
W = 588 \times 100 \times \cos 70° = 20{,}100 \text{ J}
$$

There's an easier way. Look at the height: $h = 100\,\sin 20° = 34.2$ m. Then $m\,g\,h = 588 \times 34.2 = 20{,}100$ J. It's the same! Gravity only cares about how far **down** you go. A steep slope, a gentle one or a ladder: for the same height, the same work. On the way up, it's negative.

## How do you get the angle right?

The angle is the one between the two **arrows**, drawn from the same point. It's not always the one in the drawing. If a problem gives you the angle with the vertical, or the slope of a ramp, draw both arrows and look.

And check the sign with common sense. Does the force help the motion or hinder it?

## Your turn

**When does a force do no work although the body moves?** When it's at right angles to the motion.

**What does negative work mean?** The force takes energy away from the body, as friction or brakes do.

**You pull a sled with the rope at 60°. What fraction of your force does work?** Half of it, since $\cos 60° = 0.5$.

**Why doesn't the Moon need energy to keep going around?** Gravity is at right angles to its path, so it does no work, and the speed stays the same.

**What does the net work on a body tell you?** How much its kinetic energy changes.

## What to take away

Work is the force times the distance times the cosine of the angle between them. At 90° it's zero, and beyond 90° it's negative. Add the work of all the forces and you get the change of kinetic energy. The work of gravity depends only on the height.
