---
title: "Darcy's Law and Groundwater"
level: 5
subject: geology
unit: "F"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "To build the fountains of Dijon, Henry Darcy filled an iron tube with sand and watched water trickle through. His one equation tells you how fast a poison is heading for your well."
---
In the 1830s, Dijon's water was so filthy that people died of it. Henry Darcy, the city's engineer, brought in clean water from a spring 12 km away, with so much to spare that there were 120 free fountains on the streets. He didn't want any money for it. What he did accept was free water for the rest of his life. Years later, already ill, he wanted to know how large a sand filter should be. He packed a tube of 35 cm in diameter with sand from the Saône river, and let water run through under different pressures. Out of it came a footnote, in 1856, that every hydrologist today knows by heart.

## The law

![A tube full of sand. Two thin pipes show the water level at the beginning and the end, and the difference drives the flow.](/figures/darcy-tube.svg)

$K$ is different for every material, and by a factor that's hard to imagine:

| Material | K (m/s) | K (m/day) |
| --- | --- | --- |
| Gravel | 10⁻² | 860 |
| Clean sand | 10⁻⁴ | 8.6 |
| Silt | 10⁻⁷ | 0.009 |
| Clay | 10⁻¹⁰ | 0.000009 |
| Limestone with caves | up to 1 | up to 86,000 |

**Example 1.** A layer of sand ($K = 2\cdot 10^{-4}$ m/s) is 15 m thick and 400 m wide. The water table drops by 3 m over 600 m. $Q = 2\cdot 10^{-4}\cdot 6{,}000\cdot\frac{3}{600} = 6.0\cdot 10^{-3}$ m³/s, or 518 m³ a day. That's enough for 2,500 people.

## How fast is the water itself?

Water only moves through the **pores**. So it's faster than $Q/A$ would suggest:

**Example 2. A leaking tank.** 900 m uphill from a village well, a tank leaks. $K = 2\cdot 10^{-4}$ m/s, gradient 0.005, $n_e = 0.25$. $v = \frac{10^{-6}}{0.25} = 4\cdot 10^{-6}$ m/s, so 0.35 m a day. It gets there after about 7 years. That's the good news, as well as the bad: there's time to act, but whoever did it has moved away long ago by the time somebody tastes it. Many substances also stick to clay and need several times as long.

## What are aquifers?

- **Aquifer**: a layer that holds water and lets it through.
- **Aquitard**: a layer that hardly lets any through, such as clay.
- **Unconfined**: open at the top. The water table rises and falls.
- **Confined**: with clay on top and under pressure. If you drill into it, the water rises, sometimes right out of the ground: an **artesian well**.

![A cross-section with an open aquifer on top and one enclosed between two clay layers. In one well, the water stands at the water table; in the other, it rises above the ground.](/figures/artesian-layers.svg)

**Porosity isn't the same as conductivity.** Clay consists of up to 50% water, but its pores are so tiny that it doesn't give any away. Gravel holds 25% and lets everything through.

**Example 3. How much does it hold?** An open aquifer of 50 km² drops by 2 m, and it gives back 18% of its volume: 18 million m³. In a confined one, the water's only squeezed out a little (0.0005 per meter), and with the same 2 m, it's 50,000 m³. So there the level falls very quickly when you pump.

## Layers on top of each other

If the water flows **along** the layers, the best one decides. If it has to go **through** them, the worst one does:

**Example 4.** 9 m of sand (10⁻⁴) and 1 m of clay (10⁻⁹): along, $9\cdot 10^{-5}$ m/s. Across, $\frac{10}{9\cdot 10^4+10^9} = 10^{-8}$ m/s, so 9,000 times less. One meter of clay under a garbage dump protects the groundwater. One crack in it doesn't.

## A well draws a funnel

When you pump, the water has to flow in through ever smaller circles, so it gets steeper and steeper: a **cone of depression**. For an open aquifer:

**Example 5.** $K = 10^{-4}$ m/s. In the well ($r_1 = 0.2$ m), the water stands at 14 m, and 300 m away at 20 m. $Q = \frac{\pi\cdot 10^{-4}\cdot(400-196)}{\ln 1500} = 8.8\cdot 10^{-3}$ m³/s = 760 m³ a day.

**By the sea**, fresh water floats on salt water because it's a bit lighter. For each meter that it stands above sea level, there are **40 m** of fresh water below. If you pump it down by 1 m, the salt rises by 40.

## Your turn

**What does the flow depend on in Darcy's law?** On the conductivity, the cross-section and the gradient.

**Why's the water faster than Q/A?** It only moves through the pores, so it has less room.

**Why isn't clay an aquifer, even though it's full of water?** Its pores are so tiny that the water hardly moves.

**What's an artesian well?** A well in a confined aquifer where the pressure pushes the water up above the ground.

**What happens by the sea if you pump too much?** Salt water rises, by 40 m for each meter that the water table drops.

## What to take away

Darcy's law: Q = KA·Δh/L. The water itself is faster, because it only moves through the pores: v = K·(Δh/L)/n. K differs by eight orders of magnitude between gravel and clay. Along layers, the best one decides, and across them the worst one. A well makes a cone in the water table. By the sea, 40 m of fresh water lie under every meter above sea level.
