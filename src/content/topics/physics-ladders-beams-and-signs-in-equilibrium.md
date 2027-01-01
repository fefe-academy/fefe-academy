---
title: "Ladders, Beams and Signs in Equilibrium"
level: 4
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Something doesn't move when neither the forces nor the torques win. Choose the right point, and one equation gives you the answer to problems with three unknowns."
---
You lean a ladder against a wall and begin to climb. At the third rung everything is solid. Near the top, the foot slides and you fall. The ladder, the wall and the floor are the same as before. What has changed is where your weight acts. A good builder knows it by experience. You will know it by calculating, before you climb.

## When is a rigid object in equilibrium?

When it neither moves nor turns:

$$
\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum\tau_O = 0
$$

Three equations, so you can find three unknowns.

### About which point do you take the torques?

**Any** point works, because the object doesn't turn about any of them. So choose the most comfortable, the one through which the largest number of **unknown** forces pass. Their torque is zero, and they disappear from the equation. That choice is the whole art of statics.

The weight of a uniform bar acts at its **center**.

## The beam with two supports

**Problem 1.** A beam of 4 m and 30 kg rests on supports at its ends, A and B. A person of 70 kg stands 1 m from A. What force does each support make?

Torques about A, positive counterclockwise:

$$
F_B \times 4 - 294 \times 2 - 686 \times 1 = 0 \quad \Rightarrow \quad F_B = 318.5 \text{ N}
$$

Vertical: $F_A = 294 + 686 - 318.5 = 661.5$ N. The support closer to the person bears more. As a check, take torques about B: $661.5 \times 4 = 686 \times 3 + 294 \times 2$, and both sides are 2,646.

## The sign and the cable

**Problem 2.** A bar of 2 m and 8 kg is attached to the wall with a hinge. A sign of 20 kg hangs from its end. A cable goes from the end of the bar to the wall, making 35° with the bar. Find the tension and the force of the hinge.

![A horizontal bar fixed to a wall with a hinge. A sign hangs from its end and a cable goes up from there to the wall at 35 degrees. All the forces are drawn.](/figures/sign.svg)

The hinge has two unknown components, $H_x$ and $H_y$. Take torques about the **hinge** and both disappear:

$$
T\sin 35° \times 2 - 78.4 \times 1 - 196 \times 2 = 0 \quad \Rightarrow \quad T = \frac{470.4}{1.147} = 410 \text{ N}
$$

Horizontal: $H_x = T\cos 35° = 336$ N, away from the wall. Vertical: $H_y = 78.4 + 196 - 410\sin 35° = 39.2$ N, upward. It is exactly half of the weight of the bar, which is no coincidence. Take torques about the other end and you will see why.

The cable bears more than the total weight of 274 N. If it were flatter, it would bear even more.

## The ladder

**Problem 3.** A ladder of 5 m and 12 kg leans against a smooth wall and makes 60° with the floor. A person of 75 kg climbs. $\mu_s$ with the floor is 0.4. How far up can they go?

**Forces.** On the floor: normal $F_N$ and friction $f$, toward the wall. On the wall, which is smooth: only a horizontal force $F_w$. The weights, 117.6 N at the center and 735 N at a distance $x$ along the ladder.

- Vertical: $F_N = 852.6$ N.
- Horizontal: $F_w = f$. At the limit, $f = 0.4 \times 852.6 = 341$ N.
- Torques about the **foot**: $F_w \times 5\sin 60° = 117.6 \times 2.5\cos 60° + 735x\cos 60°$.

$$
341 \times 4.33 = 147 + 367.5x \quad \Rightarrow \quad x = \frac{1{,}477 - 147}{367.5} = 3.62 \text{ m}
$$

At 3.62 m it slides. At the third rung nothing happens. To climb to the top, you need a steeper ladder. The rule of safety manuals is to put the foot at a quarter of the height, which makes about 75°.

### Why does it matter that the wall is smooth?

Because then the wall can't help to hold the weight. With friction on both sides there are four unknowns and only three equations. You could only solve it in the limiting case. If a problem says "smooth", it is giving you a gift.

## When does something tip over?

**Problem 4.** A crate 0.8 m wide and 1.6 m high, of 50 kg, stands on a floor with $\mu_s = 0.6$. You push horizontally at the top. Does it slide or tip?

It would slide with $0.6 \times 490 = 294$ N. It tips when the torque of the push about the far bottom edge exceeds that of the weight: $F \times 1.6 = 490 \times 0.4$, so $F = 122.5$ N. It **tips** first. If you push at a height $h$, it slides before tipping if $h < \frac{0.4}{0.6} = 0.67$ m. That is why you push a wardrobe from low down.

## Your turn

**What conditions must a rigid body satisfy to be in equilibrium?** The sum of the forces is zero, and the sum of the torques about any point is also zero.

**How do you choose the point about which you calculate the torques?** Choose one through which several unknown forces pass, because their torques are zero and they leave the equation.

**Where do you draw the weight of a uniform beam?** At its middle point, since its mass is evenly shared.

**Why does a ladder become more dangerous as you climb?** The torque of your weight about the foot grows. The wall pushes harder, and the floor needs more friction, until it isn't enough.

**How should you push a tall wardrobe so that it doesn't fall over?** From a low point, so that the torque of your push about the far edge is small.

## What to take away

Draw all the forces on the object, with the weight at its center. Write the two equations of forces and one of torques, about the point where most unknowns meet. A smooth surface only pushes perpendicularly, and a hinge gives two components. In a limit case, put friction at its maximum. To know whether something slides or tips over, calculate both forces and see which is smaller.
