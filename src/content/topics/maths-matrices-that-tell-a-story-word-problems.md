---
title: "Matrices That Tell a Story: Word Problems"
level: 5
subject: maths
unit: "A"
order: 14
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Tables of prices, moves and ages turn into matrix products. Learn to set up the tables so that the multiplication means something, and read the answer in words."
---
A carpenter builds chairs, tables and shelves in two workshops. Each piece needs wood, hours and screws. Wood, hours and screws cost money, and prices change every month. You could fill a whole notebook with multiplications. Or you write three small tables side by side and multiply them, and every question anybody could ask about the workshop is answered at once. The hard part isn't the calculation. It's putting the right thing in the rows.

## Labels decide everything

Before you write a number, write the **labels**. Rows have a meaning, and so do columns. In a product, the columns of the first must have the **same labels** as the rows of the second:

$$
(\text{workshop} \times \text{furniture})\cdot(\text{furniture} \times \text{material}) = (\text{workshop} \times \text{material})
$$

The label in the middle disappears. If the labels don't fit, transpose one of the tables. And if the sizes happen to fit but the labels don't, you'll get a number, and it'll mean nothing at all.

**Example 1.** Production per week: $P = \begin{pmatrix} 10 & 4 & 2 \\ 6 & 5 & 8 \end{pmatrix}$ (rows: workshops North and South; columns: chairs, tables, shelves). Needed per piece: $N = \begin{pmatrix} 3 & 2 \\ 8 & 5 \\ 5 & 1 \end{pmatrix}$ (columns: kilograms of wood, hours).

$$
PN = \begin{pmatrix} 72 & 42 \\ 98 & 45 \end{pmatrix}
$$

South needs 98 kg of wood and 45 hours.

**Example 2.** Wood costs \$4 per kilogram and an hour \$20: $C = \begin{pmatrix} 4 \\ 20 \end{pmatrix}$. $PNC = \begin{pmatrix} 1128 \\ 1292 \end{pmatrix}$: what each workshop costs per week. And $NC = (52, 132, 40)^t$: what a chair, a table and a shelf cost. The brackets can be set in two ways, and each of them answers a different question on the way.

![Three tables in a row with labels on their edges. Matching labels touch each other and disappear, and the outer labels stay on the result.](/figures/labelchain.svg)

**Example 3.** How do you add up a row or a column? Multiply by ones. $\begin{pmatrix} 1 & 1 \end{pmatrix}P = \begin{pmatrix} 16 & 9 & 10 \end{pmatrix}$ is the production of both workshops together.

## Who knows whom?

Four islands are connected by ferries. A 1 means that there's a direct ferry from the row island to the column island:

$$
F = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}
$$

**Example 4.** What does $F^2$ tell you? Its entry in row 1, column 4 is $0\cdot0 + 1\cdot0 + 1\cdot1 + 0\cdot0 = 1$: there's one way from the first to the fourth island with **exactly two** ferries, over the third one. $F^3$ counts the trips with three ferries. And $F + F^2$ counts all the trips with at most two.

![Four islands with arrows for the ferries between them, next to the table of zeros and ones that describes the same connections.](/figures/ferryislands.svg)

Airlines and social networks work like this. "People you may know" are simply the large numbers in the square of a gigantic matrix.

## How things move

Every year, 10% of the people in a city move to the suburbs, and 5% of those in the suburbs move to the city. With $X = \binom{\text{city}}{\text{suburbs}}$:

$$
T = \begin{pmatrix} 0.90 & 0.05 \\ 0.10 & 0.95 \end{pmatrix}, \qquad X_{n+1} = TX_n
$$

Here, each **column** adds up to 1, because everybody who was there at the start has to be somewhere at the end.

**Example 5.** With 600 (thousand) in the city and 300 in the suburbs: $X_1 = \binom{555}{345}$, $X_2 = \binom{516.75}{383.25}$.

**Example 6.** Does it ever settle down? We're looking for an $X$ with $TX = X$: $0.9c + 0.05s = c$, so $s = 2c$. With 900 altogether: 300 in the city and 600 in the suburbs. Every year, 30 move out and 30 move in, and nobody notices anything from the outside.

Notice that you'd have to solve $(T - I)X = 0$, a system with zeros on the right and a determinant of zero. So the mathematics of balance is always a homogeneous system.

## Growing up

**Example 7.** In a fish population, there are young and adult fish. Each adult has 3 young that are counted a year later. Half of the young grow up, and 40% of the adults survive: $L = \begin{pmatrix} 0 & 3 \\ 0.5 & 0.4 \end{pmatrix}$. From 100 young and 50 adults: $\binom{150}{70}$, then $\binom{210}{103}$. Fishers want to know how many they can catch without emptying the lake, and this small table is where they start.

**Example 8.** And last year? Turn it around with the inverse: $|L| = -1.5$, $L^{-1} = \frac{1}{-1.5}\begin{pmatrix} 0.4 & -3 \\ -0.5 & 0 \end{pmatrix}$. From $\binom{150}{70}$: $\frac{1}{-1.5}\binom{60 - 210}{-75} = \binom{100}{50}$. ✓

## Finding the unknown table

**Example 9.** A café sold 20 coffees and 10 teas on Monday for \$110, and 15 coffees and 20 teas on Tuesday for \$120. $\begin{pmatrix} 20 & 10 \\ 15 & 20 \end{pmatrix}\binom ct = \binom{110}{120}$. The inverse is $\frac1{250}\begin{pmatrix} 20 & -10 \\ -15 & 20 \end{pmatrix}$: $c = 4$, $t = 3$.

| The story says | You write |
| --- | --- |
| for each ... you need ... | a product of two tables |
| altogether | multiply by a row or column of ones |
| all prices rise by 5% | $1.05\,C$ |
| after $n$ years | $T^nX_0$ |
| it doesn't change anymore | $TX = X$ |
| a year ago | $T^{-1}X$ |

And at the end, go back to the story. Write a sentence with units. "$\begin{pmatrix} 72 & 42 \\ 98 & 45 \end{pmatrix}$" isn't an answer, "the South workshop needs 98 kg of wood" is one.

## Your turn

**What has to agree when you multiply two tables in a story?** The labels of the columns of the first and of the rows of the second, and not only their number.

**What does an entry of $F^2$ mean if $F$ shows direct connections?** The number of ways from one place to the other with exactly two steps.

**How do you find a distribution that doesn't change anymore?** Solve $TX = X$ together with the total.

**All prices rise by 8%. What happens to the matrix?** It's multiplied by 1.08.

**How do you go back one year if $X_1 = TX_0$?** $X_0 = T^{-1}X_1$, if $T$ has an inverse.

## What to take away

Write the labels first. The inner labels have to match and then disappear. Powers mean many steps, TX = X means balance, and the inverse goes back in time.
