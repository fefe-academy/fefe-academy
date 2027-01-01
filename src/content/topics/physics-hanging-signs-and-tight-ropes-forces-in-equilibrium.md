---
title: "Hanging Signs and Tight Ropes: Forces in Equilibrium"
level: 3
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A traffic light, a picture on the wall and a tightrope walker are all at rest, and yet strong forces pull on them. Find each of those forces with two short equations."
---
Hang a wet towel in the middle of a clothesline. However hard you tighten the line, it always sags a little. You pull harder, and it still sags. You could pull until the posts come out of the ground, and you'd never get it perfectly straight. There's a reason, and it's the same one that decides how thick the cables of a bridge must be.

## When is a body in equilibrium?

When the resultant of all the forces on it is zero. Then it stays at rest (or moves at constant velocity). Since forces are vectors, this gives one equation for each direction:

$$
\sum F_x = 0 \qquad \sum F_y = 0
$$

In words: what pulls to the right equals what pulls to the left, and what pulls up equals what pulls down.

## What is the method?

1. **Choose the body**, or the knot where the ropes meet.
2. **Draw every force.** A rope always pulls **along itself**, away from the body.
3. **Choose axes**, usually horizontal and vertical, and split the slanted forces into components.
4. **Write the two equations.**
5. **Solve** them and check whether the result makes sense.

Remember the components. If a force $T$ makes an angle $\theta$ **with the horizontal**, then $T_x = T\cos\theta$ and $T_y = T\sin\theta$.

## How does it work with two equal ropes?

**Example 1.** A traffic light of 15 kg hangs in the middle of a cable. Each half makes an angle of 10° with the horizontal. What is the tension?

Weight: $F_g = 15 \times 9.8 = 147$ N.

- Horizontal: $T_1\cos 10° = T_2\cos 10°$, so both tensions are equal. You could have guessed it from the symmetry.
- Vertical: $2\,T\sin 10° = 147$.

$$
T = \frac{147}{2\sin 10°} = 423 \text{ N}
$$

The light weighs 147 N, and each half of the cable pulls with almost three times as much! How can that be? Nearly all of the pull goes sideways, where the two halves fight each other. Only the small vertical part carries the weight.

![A traffic light hanging from the middle of a cable. The two tensions point up along the cable at 10 degrees from the horizontal and the weight points down. The vertical components of the tensions are drawn as short arrows, the horizontal ones as long arrows.](/figures/hangingsign.svg)

Look what happens when the cable gets flatter:

| Angle | Tension |
| --- | --- |
| 90° | 74 N |
| 30° | 147 N |
| 10° | 423 N |
| 5° | 843 N |
| 1° | 4,210 N |
| 0° | impossible |

With 0° there's no vertical part at all, and nothing could hold the weight. So no loaded rope is ever perfectly straight. That's the secret of the towel. And you can use it: to pull a car out of the mud, tie a tight rope between the car and a tree and push the **middle** of it sideways. A small push gives an enormous tension.

## What if the ropes are different?

**Example 2.** A 10 kg sign hangs from a knot. One rope goes up to the ceiling at 60° with the horizontal. The other goes straight sideways to a wall. Find both tensions.

Weight: 98 N. Call the slanted one $T_1$ and the horizontal one $T_2$.

- Vertical: only $T_1$ has an upward part. $T_1\sin 60° = 98$, so $T_1 = 113$ N.
- Horizontal: $T_2 = T_1\cos 60° = 57$ N.

Start with the equation that has only **one** unknown. It saves a lot of work.

**Example 3.** Two ropes hold a 40 kg box. One makes 30° with the horizontal and the other 60°, on opposite sides. 

- Horizontal: $T_1\cos 30° = T_2\cos 60°$, so $T_2 = \frac{0.866}{0.5}\,T_1 = 1.73\,T_1$.
- Vertical: $T_1\sin 30° + T_2\sin 60° = 392$. Put in $T_2$: $0.5\,T_1 + 1.5\,T_1 = 392$.
- $T_1 = 196$ N and $T_2 = 339$ N.

The steeper rope carries more. It makes sense, since it points more in the direction in which the help is needed.

## Can you check it with a drawing?

Yes. If three forces cancel, you can put them tip to tail, and they close into a **triangle**. Draw the weight to scale, then lines parallel to the ropes from its two ends. Where they cross, you can read off the tensions with a ruler. Engineers designed bridges that way for a century, long before there were calculators.

## Where else does it appear?

A ladder against a wall, a tooth with braces, a broken leg in traction at the hospital, the cables of a suspension bridge. In each of them nothing moves, and that's the whole point. Somebody has made sure that the sum is zero.

## Your turn

**What condition must the forces on a body at rest fulfill?** Their resultant is zero: the components cancel in the horizontal and in the vertical direction.

**In which direction does a rope pull?** Along itself, away from the body. It can never push.

**Why can't a loaded clothesline be perfectly straight?** Because a horizontal tension has no upward part, so nothing would balance the weight.

**Two ropes hold a picture. What happens to the tension when they become flatter?** It grows, and near the horizontal it grows enormously.

**Which equation should you solve first?** The one that has only one unknown.

## What to take away

In equilibrium the forces cancel: $\sum F_x = 0$ and $\sum F_y = 0$. Draw the body or the knot, split the slanted forces into components, and begin with the equation that has one unknown. The flatter a loaded rope is, the greater its tension.
