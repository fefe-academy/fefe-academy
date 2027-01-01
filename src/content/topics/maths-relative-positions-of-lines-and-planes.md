---
title: "Relative Positions of Lines and Planes"
level: 5
subject: maths
unit: "I"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Do they cross, run parallel or pass each other in space without touching? Compare directions and ranks, and discuss the cases with a parameter."
---
Two planes fly over the same city. Seen from the ground, their trails cross. Did they almost crash? Not necessarily. One may be 2,000 meters above the other. In space, two lines can avoid being parallel and still never meet. This third possibility doesn't exist on paper, and it is the source of most of the surprises in this lesson.

## How can two lines be placed?

Take a point and a direction of each: $P$, $\vec{u}$ for $r$ and $Q$, $\vec{v}$ for $s$. Ask two questions.

**Are the directions parallel?**

- **Yes.** Then see whether $Q$ is on $r$. If it is, they are the **same line**. If not, they are **parallel**.
- **No.** Calculate the determinant of $\vec{u}$, $\vec{v}$ and $\vec{PQ}$. If it is zero, the lines share a plane, so they **cross** at a point. If it isn't, they are **skew**: they never meet and aren't parallel.

**Example 1.** $r: (1, 2, 0) + \lambda(1, 1, 2)$ and $s: (2, 0, 3) + \mu(1, -1, 1)$.

The directions aren't proportional. $\vec{PQ} = (1, -2, 3)$:

$$
\begin{vmatrix} 1 & -2 & 3 \\ 1 & 1 & 2 \\ 1 & -1 & 1 \end{vmatrix} = (1 - 4 - 3) - (3 - 2 - 2) = -6 + 1 = -5
$$

It isn't zero, so the lines are skew.

### Where do they cross?

Give each line its **own** parameter and set the coordinates equal. You get three equations with two unknowns. Solve two of them and check the third. Using the same letter for both parameters is a serious mistake, because it asks whether two travelers arrive at the same place **at the same time**. Two paths can cross even if the travelers don't meet.

## How can a line and a plane be placed?

Compare the direction $\vec{d}$ of the line with the normal $\vec{n}$ of the plane.

| $\vec{d}\cdot\vec{n}$ | Is a point of $r$ in $\pi$? | Position |
| --- | --- | --- |
| $\neq 0$ | | they meet at one point |
| $0$ | no | parallel |
| $0$ | yes | the line lies in the plane |

If $\vec{d}$ is **parallel** to $\vec{n}$, the line is perpendicular to the plane. It is easy to confuse the two situations, so make a drawing. The normal sticks out of the plane.

**Example 2.** $r: (1 + 2t, 3 - t, t)$ and $\pi: x + y - z = 4$. $\vec{d}\cdot\vec{n} = 2 - 1 - 1 = 0$. The point $(1, 3, 0)$ gives $1 + 3 - 0 = 4$, so it is in the plane. The whole line lies in $\pi$.

**Example 3.** $s: (t, 1 + t, 2 - t)$ with the same plane. Substitute the general point: $t + 1 + t - 2 + t = 4$, so $t = \frac{5}{3}$. They meet at $\left(\frac{5}{3}, \frac{8}{3}, \frac{1}{3}\right)$.

Substituting the general point always works. If the parameter disappears and leaves something false, they are parallel, and if it leaves something true, the line lies in the plane.

## How can planes be placed?

**Two planes.** Compare the coefficients. If the normals aren't proportional, the planes cut along a **line**. If they are, the planes are parallel, or the same one if the constants follow the same ratio.

**Three planes.** It is a system of three equations, and the ranks decide.

| rank $A$ | rank $A^*$ | Position |
| --- | --- | --- |
| 3 | 3 | one common point |
| 2 | 3 | no common point: a triangular prism, or two parallel planes cut by the third |
| 2 | 2 | a common line |
| 1 | 2 | parallel, not all the same |
| 1 | 1 | the same plane |

When the ranks are 2 and 3, look at the normals two by two. If two of them are proportional, those planes are parallel. If none are, you have a prism, like the roof and the floor of a tent.

![Four drawings of three planes: meeting at a point, sharing a line, forming a triangular prism, and two parallel planes cut by a third.](/figures/three-planes.svg)

## How do you discuss with a parameter?

**Example 4.** Study the position of $\pi_1: x + y + z = 2$, $\pi_2: x - y + mz = 0$ and $\pi_3: 2x + (m + 1)z = 2$.

$$
|A| = \begin{vmatrix} 1 & 1 & 1 \\ 1 & -1 & m \\ 2 & 0 & m + 1 \end{vmatrix} = (-m - 1 + 2m + 0) - (-2 + m + 1) = 0
$$

It is zero for every $m$. In fact, the third equation is the sum of the first two, on both sides: $2 = 2 + 0$. The rank is 2 in both matrices, because the first two normals are never proportional. The three planes share a line for every value of $m$.

If the last constant were 5, the sum would fail. The ranks would be 2 and 3, and the planes would form a prism.

**Example 5.** For which $k$ do $r: (k, 1, 0) + \lambda(2, 1, 1)$ and $s: (1, 0, 2) + \mu(1, -1, 0)$ cross? The directions aren't parallel. $\vec{PQ} = (1 - k, -1, 2)$, and

$$
\begin{vmatrix} 1 - k & -1 & 2 \\ 2 & 1 & 1 \\ 1 & -1 & 0 \end{vmatrix} = (0 - 1 - 4) - (2 - (1 - k) + 0) = -6 - k
$$

They cross only for $k = -6$. For all the others they are skew.

## Your turn

**What are skew lines?** Lines in space that aren't parallel and don't meet. No plane contains both of them.

**How do you know that a line is parallel to a plane?** Its direction vector is perpendicular to the normal of the plane, so their dot product is zero, and none of its points is in the plane.

**Why must you use two different parameters to find where two lines cross?** Each line passes through the common point with its own value. A single parameter would demand that both values be equal, which isn't required.

**Three planes have ranks 2 and 3 and no two of them are parallel. What do they form?** A triangular prism. They cut each other two by two along parallel lines, but there is no point common to the three.

**What does it mean if the parameter disappears when you put a line into a plane?** The line is parallel to the plane if a false equality remains, and it lies in the plane if a true one does.

## What to take away

For two lines, compare the directions first and then use the determinant with the vector that joins a point of each: zero means that they cross and any other value that they are skew. For a line and a plane, use the dot product of the direction and the normal, or substitute a general point. For three planes, compare the ranks and then the normals two by two. With parameters, study separately the values that make a determinant zero.
