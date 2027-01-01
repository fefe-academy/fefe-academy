---
title: "Linear Dependence and Bases"
level: 5
subject: maths
unit: "H"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When does a new vector really add something new? Learn to detect dependence, build bases and find the coordinates of a vector in any of them."
---
A robot arm has three motors. Each one moves the hand along a fixed direction. If the three directions lie in one plane, the hand will never leave that plane, no matter how strong the motors are. The third motor is useless. Knowing whether a direction is really new, or only a mixture of those you already have, is what **linear dependence** is about.

## What is a linear combination?

Take vectors $\vec{u}$ and $\vec{v}$. Any vector of the form $a\vec{u} + b\vec{v}$, with $a$ and $b$ numbers, is a **linear combination** of them. It is where you arrive with $a$ steps of the first and $b$ of the second.

Is $\vec{w} = (1, 8, -1)$ a combination of $\vec{u} = (1, 2, 1)$ and $\vec{v} = (1, -1, 2)$? You need $a + b = 1$, $2a - b = 8$ and $a + 2b = -1$. The first two give $a = 3$ and $b = -2$. The third: $3 - 4 = -1$. It holds, so $\vec{w} = 3\vec{u} - 2\vec{v}$.

If the third equation had failed, $\vec{w}$ would point out of the plane formed by the other two.

## When are vectors dependent?

Vectors are **linearly dependent** if one of them is a combination of the others. Otherwise they are **independent**. In space it looks like this:

| Vectors | Dependent when | How to check |
| --- | --- | --- |
| two | they are parallel | proportional components |
| three | they lie in one plane (coplanar) | determinant equal to zero |
| four or more | always | nothing to check |

In general, the number of independent vectors in a set is the **rank** of the matrix whose rows are their components.

### Why does the determinant decide?

A combination $a\vec{u} + b\vec{v} + c\vec{w} = \vec{0}$ is a homogeneous system for $a$, $b$ and $c$. If the determinant isn't zero, the only solution is $a = b = c = 0$, and no vector can be obtained from the others. If it is zero, there are other solutions, and with one of them you can isolate a vector.

### Can you find the relation itself?

Take $\vec{u} = (1, 0, 2)$, $\vec{v} = (3, 1, 1)$ and $\vec{w} = (1, 1, -3)$. The determinant is $(-3 + 0 + 6) - (2 + 0 + 1) = 0$. They are dependent. Look for $\vec{w} = a\vec{u} + b\vec{v}$: the second components give $b = 1$, and the first, $a + 3 = 1$, so $a = -2$. The third confirms it: $-4 + 1 = -3$. So $\vec{w} = -2\vec{u} + \vec{v}$.

## What is a basis?

A **basis** of space is a set of three independent vectors. It is important because any other vector can be written with them **in only one way**:

$$
\vec{x} = a\vec{u} + b\vec{v} + c\vec{w}
$$

The numbers $(a, b, c)$ are the **coordinates** of $\vec{x}$ in that basis. The usual basis is $\{\hat{\imath}, \hat{\jmath}, \hat{k}\}$, three perpendicular vectors of length 1. In it, the coordinates are just the components.

**Example.** Check that $\vec{u} = (1, 1, 0)$, $\vec{v} = (0, 1, 1)$, $\vec{w} = (1, 0, 1)$ form a basis, and find the coordinates of $\vec{x} = (2, 3, 5)$ in it.

The determinant is $1 + 1 = 2 \neq 0$, so they do. For the coordinates, solve

$$
\begin{cases} a + c = 2 \\ a + b = 3 \\ b + c = 5 \end{cases}
$$

Add the three: $2(a + b + c) = 10$, so $a + b + c = 5$. Then $b = 3$, $c = 2$ and $a = 0$. The vector is $3\vec{v} + 2\vec{w}$, and it doesn't need $\vec{u}$ at all.

The same vector has different coordinates in different bases. The arrow hasn't moved. You have only changed the way of measuring it.

### Why use another basis?

Because it can fit the problem. On a ramp it is easier to work with one vector along the slope and another perpendicular to it than with a horizontal and a vertical one. A crystal has its own natural directions, and they aren't always perpendicular.

## How do you use it with points?

Three points $A$, $B$, $C$ are on one line if $\vec{AB}$ and $\vec{AC}$ are parallel. Four points are in one plane if $\vec{AB}$, $\vec{AC}$ and $\vec{AD}$ are dependent.

For which $k$ are $A(1, 0, 1)$, $B(2, 1, 1)$, $C(1, 2, 0)$ and $D(3, k, 2)$ coplanar? $\vec{AB} = (1, 1, 0)$, $\vec{AC} = (0, 2, -1)$ and $\vec{AD} = (2, k, 1)$:

$$
\begin{vmatrix} 1 & 1 & 0 \\ 0 & 2 & -1 \\ 2 & k & 1 \end{vmatrix} = (2 - 2 + 0) - (0 - k + 0) = k
$$

They are coplanar only if $k = 0$. A stool with four legs wobbles when the ends of its legs don't satisfy this condition. With three legs it never wobbles, because three points always share a plane.

## Your turn

**When are two vectors in space linearly dependent?** When their components are proportional, so that they point along the same direction or in opposite ones.

**Can four vectors in space be independent?** They can't. Three independent ones already generate the whole space, so a fourth is always a combination of them.

**What does it mean geometrically that $\det(\vec{u}, \vec{v}, \vec{w}) = 0$?** The three vectors lie in one plane, and one of them can be obtained from the other two.

**What are the coordinates of a vector in a basis?** The numbers by which you must multiply the vectors of the basis so that their sum gives that vector. There is only one choice.

**How do you check whether four points are in the same plane?** Take the three vectors from one of the points to the others. The points are coplanar if the determinant of those vectors is zero.

## What to take away

A vector is dependent on others if you can build it from them. In space, two vectors are dependent when they are parallel and three when they are coplanar, which happens when their determinant is zero. Three independent vectors form a basis, and each vector has unique coordinates in it, found by solving a system. With points, use the vectors that start at one of them.
