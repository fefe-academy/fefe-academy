---
title: "Uniform Motion: Two Vehicles, One Meeting Point"
level: 3
subject: physics
unit: "A"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two trains, two runners, a police car and a thief. One equation for each and a single idea: at the meeting point, both are in the same place at the same time."
---
A train leaves Boston for New York and another leaves New York for Boston. Where do they cross? This problem has a reputation for being hard, and it isn't. You write where each train is at any moment, and then you ask when the two answers are equal. The physics is one line. The rest is choosing where to put the zero.

## What is the equation of uniform motion?

In **uniform motion** the velocity is constant and the path is straight. The position is

$$
x = x_0 + v \cdot t
$$

Here $x_0$ is the position at $t = 0$, and $v$ has a **sign**. It is positive if the object moves in the direction in which $x$ grows, and negative if it moves the other way. That sign is half of the problem.

If an object starts at a later time $t_0$, the time it has been moving is $t - t_0$, so $x = x_0 + v(t - t_0)$.

## How do you solve a meeting problem?

1. **Draw** the line, choose an origin and a positive direction. Use the **same** for both.
2. **Write** the equation of each object, with its own $x_0$, its sign and its starting time.
3. **Set** $x_1 = x_2$ and find $t$.
4. **Substitute** in one equation to find the place, and check with the other.

Before you start, put everything in the same units. You can work in km and hours or in m and seconds, but never mix them.

**Example 1. Toward each other.** Two towns, A and B, are 300 km apart. A car leaves A at 80 km/h and at the same moment another leaves B at 70 km/h, toward each other. When and where do they meet?

Put the origin at A, positive toward B.

$$
x_1 = 80t \qquad x_2 = 300 - 70t
$$

$$
80t = 300 - 70t \quad \Rightarrow \quad 150t = 300 \quad \Rightarrow \quad t = 2 \text{ h}
$$

The place is $x = 80 \times 2 = 160$ km from A. Check: $300 - 70 \times 2 = 160$ km.

### Is there a shortcut?

The distance between them shrinks at $80 + 70 = 150$ km every hour. So $\frac{300}{150} = 2$ h. When they approach each other, the speeds are added. When one chases the other, they are subtracted. This is called the **relative speed**.

![A position-time graph with two straight lines. One starts at zero and rises, the other starts at 300 and falls. They cross at 2 hours and 160 kilometers.](/figures/meeting.svg)

**Example 2. A chase.** A cyclist passes a point at 18 km/h. Ten minutes later, a motorcycle passes it in the same direction at 48 km/h. When does the motorcycle catch up?

Let $t$ begin when the cyclist passes, in hours. Ten minutes are $\frac{1}{6}$ h.

$$
x_1 = 18t \qquad x_2 = 48\left(t - \frac{1}{6}\right)
$$

$$
18t = 48t - 8 \quad \Rightarrow \quad t = \frac{8}{30} = 0.267 \text{ h} = 16 \text{ min}
$$

The place: $18 \times 0.267 = 4.8$ km. The motorcycle needed only 6 minutes. With the shortcut, in 10 minutes the cyclist had gained 3 km, and $\frac{3}{48 - 18} = 0.1$ h.

## What does the graph tell you?

In a position-time graph, uniform motion is a straight line whose **slope** is the velocity. A steeper line means a faster object, and a line that goes down means that it moves backward. The meeting is the point where the two lines **cross**: the same time and the same place.

Two parallel lines never cross. They are two objects with the same velocity, and the distance between them never changes.

The graph helps before you calculate, too. A rough sketch tells you whether to expect the meeting near A or near B. If your result falls outside, look for a sign.

## What if the object has a length?

**Example 3.** A train 180 m long crosses a bridge of 420 m at 72 km/h. How long does it take, from the moment the engine enters until the last car leaves?

The engine has to travel the bridge **plus** the length of the train: 600 m. $72$ km/h is 20 m/s, so $t = \frac{600}{20} = 30$ s.

**Example 4. An echo.** You shout in front of a cliff and hear the echo 1.5 s later. How far is it? The sound goes and returns at 340 m/s: $2d = 340 \times 1.5$, so $d = 255$ m. Forgetting that the path is double is a classic mistake.

## What about the average speed?

You go to a city 120 km away at 60 km/h and return at 120 km/h. Your average speed isn't 90 km/h. You need 2 h to go and 1 h to return, so it is $\frac{240}{3} = 80$ km/h. The average speed is always the total distance divided by the total time. You spend more time at the slow speed, and it weighs more.

## Your turn

**What is equal for both objects when they meet?** The position and the instant. That is why you set the two position equations equal.

**Two cars approach each other at 60 and 90 km/h. How fast does the distance between them shrink?** At 150 km/h, because each of them covers part of the gap.

**When do you write a negative velocity?** When the object moves toward smaller values of $x$, the opposite of the direction you chose as positive.

**What does the crossing of two lines mean in a position-time graph?** At that moment both objects are in the same place, so it gives the time and the position of the meeting.

**A train of length $L$ crosses a tunnel of length $D$. What distance does the engine travel until the whole train is out?** $D + L$, since the last car leaves the tunnel when the engine is already a train's length beyond it.

## What to take away

Choose one origin and one positive direction for everybody. Write a position equation for each object, with its starting point, its sign and its starting time, and set them equal. The time you find gives the place, and the other equation checks it. Speeds are added when the objects approach and subtracted when one chases the other. Keep the units the same throughout.
