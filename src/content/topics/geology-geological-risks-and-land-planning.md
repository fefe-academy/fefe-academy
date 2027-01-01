---
title: "Geological Risks and Land Planning"
level: 5
subject: geology
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A strong earthquake killed a few people in one country and 200,000 in another. The ground wasn't what made the difference. Learn to calculate a risk, to draw it on a map and to ask before you buy a house."
---
In January 2010 an earthquake of 7.0 in Haiti killed over 200,000 people. A month later one of 8.8 in Chile, five hundred times stronger, killed 525. It's the same planet and the same rock. What was different were the building rules, the drills and the money. "Natural disasters" aren't as natural as they seem. Nature provides the shake, and we decide where to put the house.

## What is a risk?

$$
R = P \times E \times V
$$

- **Hazard**, $P$: how probable it is, and how strong.
- **Exposure**, $E$: what's there.
- **Vulnerability**, $V$: what share is lost.

A volcano on a desert island is a great hazard and zero risk.

**Problem 1.** A flood with $P = 0.02$ a year reaches 500 houses worth 200,000 dollars, and destroys 30%. $R = 0.02 \times 10^8 \times 0.30 = 600{,}000$ dollars a year. A levee for 5 million pays for itself in 8 years.

**Return period**, $T = \frac{1}{P}$. The "hundred-year flood" is misunderstood. It isn't one every hundred years, but 1% **each year**.

$$
P_n = 1 - \left(1 - \frac{1}{T}\right)^n
$$

**Problem 2.** A house with a 30-year mortgage in the 100-year zone: $1 - 0.99^{30} = 26\%$. More than one in four.

## Which are they?

| Internal | External | From outside | Made by us |
| --- | --- | --- | --- |
| earthquakes, volcanoes, tsunamis | **floods**, **landslides**, avalanches, sinking ground, coasts, storms | meteorites | wells that make the ground sink, dams, mines |

**Floods** do the most damage of all, almost everywhere. Causes: heavy rain, melting snow, storm surges, dams that break. We make it worse with asphalt, by cutting down forests and by building on the riverbed. "The river takes back its own."

**Landslides:** a slope is stable if what holds it is more than what pulls it.

$$
FS = \frac{c\,A + (W\cos\alpha - U)\tan\varphi}{W\sin\alpha}
$$

**Problem 3.** $W = 10^7$ N on 25°, $A = 100$ m², $c = 10$ kPa, $\varphi = 25°$. Dry: $\frac{10^6 + 4.23 \times 10^6}{4.23 \times 10^6} = 1.24$. With water, $U = 3 \times 10^6$: $\frac{10^6 + 2.83 \times 10^6}{4.23 \times 10^6} = 0.91$: it falls. That's why they come after rain. The cheapest cure is a drain.

![A block on a slope with its weight split into two, friction, cohesion and the push of the water, with a wet and a dry version.](/figures/slope-stability.svg)

## What can be done?

1. **Predict**: say where, when and how strong. *Where*: nearly always. *When*: volcanoes and floods, yes; earthquakes, no.
2. **Prevent**:
   - **Structural**: levees, dams, walls, drains, buildings that bend.
   - **Non-structural** (cheaper, last longer): **maps**, rules on where to build, warnings, drills, insurance, forests, teaching. A child who knows that the sea going out means a tsunami saves a whole beach. It happened in 2004: Tilly Smith was 10 and had learned it at school two weeks before.
3. **Correct** and learn afterward.

**Early warning** for earthquakes: P waves arrive before S, and a message goes faster than both. In Mexico City, up to 60 seconds: enough to stop the metro and get out.

$$
\Delta t = d\left(\frac{1}{v_S} - \frac{1}{c_{\text{alert}}}\right) - t_0
$$

**Problem 4.** The source is at 300 km, S waves go at 3.6 km/s and the system takes 10 s: $83 - 10 = 73$ s.

## Drawing it on a map

- **Hazard map** + **exposure map** + **vulnerability map** → **risk map**. Laid one over another on a computer: a **GIS**.
- **Land planning**: deciding what goes where. Red: nothing gets built. Orange: with conditions. Green: yes. In a floodable area you can have parks, crops and soccer fields. Not hospitals or campgrounds.

In 1996 at Biescas, in the Pyrenees, 87 people died in a campground on the fan of a torrent. The fan was there because the torrent had been building it for thousands of years. A geologist would have seen it in five minutes.

**Before buying a house**, ask: what does the flood map say? What's under it? Is there an old stream? It's free, and hardly anyone does.

## Your turn

**What three factors make up a risk?** How probable the event is, how many people or goods are exposed and how vulnerable they are.

**What does a return period of 100 years mean?** That each year there's a 1% chance of it, so it may happen twice in a short time or not at all in a century.

**Why do landslides often come after heavy rain?** Water adds weight and pushes up between the grains, so friction can no longer hold the slope.

**What are non-structural measures?** Those that aren't building works, such as risk maps, rules on where to build, warnings and education.

**Can earthquakes be predicted?** It's known where they're likely, but not the day. What can be done is to warn some seconds before the strong waves arrive.

## What to take away

Risk is probability times exposure times vulnerability. The hazard can hardly ever be changed, but the other two can. The return period is a yearly probability, not a calendar. Floods do the most damage, and water is what sets off landslides. It's better to prevent than to repair, and the cheapest measures are maps, rules, warnings and drills. Land planning puts each thing in its place, and the first question is what the ground did before we arrived.
