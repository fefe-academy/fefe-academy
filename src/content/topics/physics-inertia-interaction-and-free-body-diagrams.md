---
title: "Inertia, Interaction and Free-Body Diagrams"
level: 3
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Before any calculation with forces comes a drawing. Learn Newton's three laws as tools and the method for drawing every force on a body, with none missing and none invented."
---
A magician pulls the tablecloth away in one jerk, and the plates stay where they were. People clap, as if he'd broken a law of nature. He has obeyed one. The plates had no reason to move, and nobody gave them one for long enough. If you understand why, you've understood the first of three laws that describe everything from a tablecloth to a rocket.

## What does the first law say?

**If the resultant force on a body is zero, its velocity doesn't change.** If it was at rest, it stays at rest. If it was moving, it goes on in a straight line at the same speed.

The second half is the one that took two thousand years. Everything around us stops sooner or later, so people thought that motion needs a force to keep it going. It doesn't. What needs a force is a **change** of motion. Things stop because friction stops them. In space, where there's none, the Voyager probes have been coasting for decades with their engines off.

This stubbornness of matter is called **inertia**, and mass measures it. It's the reason you wear a seat belt. When the car stops, you don't.

## And the second?

If the resultant isn't zero, the body accelerates in the direction of the resultant:

$$
\vec{F}_{net} = m\,\vec{a}
$$

It's the **resultant** that counts, not each force by itself. That's why you need a complete drawing of the forces before you write anything.

## What is special about the third law?

**If A pushes B, then B pushes A with a force of the same size in the opposite direction.** Forces always come in pairs. You can't touch without being touched.

Two things about these pairs confuse almost everybody:

1. They act on **different** bodies, so they never cancel each other.
2. They're the same **kind** of force. If one is gravity, so is the other.

A book lies on a table. Its weight pulls it down, and the table pushes it up with the same force. Are they a third-law pair? **No.** Both act on the book. The partner of the book's weight, which is the pull of the Earth on the book, is the pull of the book on the **Earth**. The partner of the table's push on the book is the book's push on the table.

If the Earth pulls an apple with 1 N, the apple pulls the Earth with 1 N as well. Why does only the apple fall? Because the Earth's mass is $10^{25}$ times as large, and with the same force its acceleration is $10^{25}$ times as small.

![A book on a table. Two arrows on the book: its weight down and the push of the table up. Their partners are drawn separately: the pull of the book on the Earth, and the push of the book on the table.](/figures/thirdlaw.svg)

## How do you draw a free-body diagram?

It's a drawing of **one** body with all the forces that **others** exert on it. Follow these steps every time.

1. **Choose the body** and draw it alone, as a box or a dot. Leave everything else out.
2. **Gravity first.** Draw the weight $F_g = m\,g$, straight down.
3. **Walk around it.** What touches it? Each thing that touches gives a force. A surface gives a normal force $F_N$, at right angles to it, and maybe friction, along it. A rope gives a tension $T$, and it can only pull. A spring, a hand and a liquid push or pull too.
4. **Stop there.** If you can't say *who* exerts a force, it doesn't exist.

That last rule gets rid of the two most popular ghosts: "the force of the motion" and "the centrifugal force". A ball in the air, after it has left your hand, feels only its weight and a bit of air. Your hand isn't there anymore.

**Example 1.** A boy pulls a 20 kg sled over flat snow with a horizontal rope, $T = 50$ N. The friction is 30 N. Draw the forces and find the acceleration.

- Down: $F_g = 20 \times 9.8 = 196$ N. Up: $F_N$.
- Forward: $T = 50$ N. Backward: $f = 30$ N.

Vertically it doesn't accelerate, so $F_N = 196$ N. Horizontally, $50 - 30 = 20 \times a$, and $a = 1.0\ \text{m/s}^2$.

**Example 2.** A 70 kg person stands on a scale in an elevator that accelerates upward at $1.5\ \text{m/s}^2$. What does it show? Two forces: the weight, 686 N down, and the push of the scale, $F_N$ up.

$$
F_N - 686 = 70 \times 1.5 \quad\Rightarrow\quad F_N = 791 \text{ N}
$$

The scale shows its own push, and not your weight. It thinks that you have a mass of 81 kg. If the cable broke, $a$ would be $-9.8$, $F_N$ would be zero, and you'd float.

## Why does the tablecloth trick work?

Draw the plate. Weight, normal force and, while the cloth slides under it, a little friction forward. That friction is the only horizontal force, and it's small. If the pull takes only a tenth of a second, the plate hardly picks up any speed. Pull slowly, and the friction has all the time in the world. Then the plates go with the cloth, and so does the soup.

## Your turn

**What does a body do when the resultant force on it is zero?** It keeps its velocity. It stays at rest or goes on in a straight line at constant speed.

**Why don't the two forces of a third-law pair cancel?** Because they act on different bodies.

**Is the normal force the partner of the weight in the third law?** No. Both act on the same body. The partner of the weight is the pull of the body on the Earth.

**What forces act on a ball flying through the air?** Its weight and the air resistance. No force of the throw is left.

**In which direction does a surface push with its normal force?** At right angles to itself, away from the surface.

## What to take away

With no resultant force, the velocity stays the same. With one, the body accelerates: $F_{net} = m\,a$. Every force has a partner that is equal and opposite and acts on the other body. In a free-body diagram, draw one body, its weight and one force for each thing that touches it, and nothing else.
