---
title: "The Methods and Principles of the Geological Record"
level: 5
subject: geology
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The rock record is a physical archive. Here is how it is read, what it can and cannot tell you, and how the confidence in a date is assessed."
---
The geological record is an archive, and an archive has two problems. And the first is that it is incomplete, because most of what happened left no trace, and the second is that it is **reworked**, because the rocks have been buried, heated, deformed, eroded and redeposited since they were made.

And every method in this field exists to deal with one of those two problems.

## The three subfields of stratigraphy

And **stratigraphy** is the study of rock layers and layering, and it has three related subfields, and each answers a different question.

And **lithostratigraphy** classifies by rock type, into formations, groups and members, and it is the practical language of the geological map.

And **biostratigraphy** classifies by fossils, and it is the tool that correlates rocks between continents, because the fossils are the same on both sides of an ocean that was not there when they were deposited.

And **chronostratigraphy** classifies by age, and it is the framework of the geological time scale.

And the three are related but not identical, and the difference between them is a source of endless confusion.

## The principles, again and in earnest

And at this level the principles are not a list but a logical system, and they are used in a fixed order of authority.

And the **principles of relative dating** are: original horizontality, superposition, lateral continuity, cross-cutting relationships, inclusions and faunal succession. And these are assumptions, not observations, and they are assumptions that can fail.

And original horizontality fails in a depositional environment with strong bottom currents, like the turbidite systems of deep basins, where the sand is laid down at an angle.

And superposition fails in an overturned sequence, where the whole package has been rotated past vertical by the same deformation that folded it, and it also fails where the section is not what it appears to be, for instance where a large slump has brought young material over old.

And the **principle of uniformitarianism**, or actualism, is the framework assumption, and it says that the processes operating now have operated in much the same way over geologic time.

And the **principle of uniformitarianism** has a corollary that matters. And it does not claim that the rates have been constant.

## Correlating between sequences

And the practical problem of stratigraphy is that a single exposure gives you a local sequence, and you have to connect it to every other exposure, and there are three ways to do it.

And **lithological correlation** matches rock character, and it works where the same facies continues, and it fails across a facies change, because the same rock type in two places does not have to be the same age.

And **biostratigraphic correlation** matches fossils, and it is the most powerful method in the discipline, because a fossil assemblage is effectively a global marker.

And **chronostratigraphic correlation** uses radiometric dates, and it is the most precise and the least transferable, because it requires the volcanic rock that brackets the sequence.

And the hierarchy of these three is worth stating. And the **fossil** is the primary correlation tool, and the **radiometric date** is the check, and the **rock type** is the descriptive framework.

## Worked calculation: the confidence of a date

And here is the calculation that has become standard in the literature, and it is called the **CITAGE** approach, and it works by propagating the uncertainty of every input.

### Worked calculation

And take a date from the radiocarbon method. And the laboratory reports an age of 8,450 plus or minus 120 years, and the calibration curve for that part of the range has a slope of 1.3 calendar years per radiocarbon year.

And the uncertainty in calendar years is then

$$
\sigma_c = \sigma_r \times \frac{dC}{dR} = 120 \times 1.3 = 156 \text{ years}
$$

And that is the **laboratory error propagated through the calibration**, and it is the number that should be quoted, and not the raw radiocarbon uncertainty. And and the reason is worth stating, because it catches people out: a radiocarbon year is not a calendar year, and the two have drifted apart over the three thousand years the method reaches back.

And now the second layer, which is the one most people forget, and it is the geological context of the sample. And if the sample came from a layer 1,000 meters above sea level, and the regional rate of change in the shoreline was 1.2 meters per year, then the time since the sample was deposited is uncertain by

$$
\sigma_t = \frac{\sigma_h}{v} = \frac{1 \text{ m}}{1.2 \text{ m/yr}} \approx 0.83 \text{ years}
$$

And in that case the shoreline contributes almost nothing, and the date is still dominated by the laboratory error.

And now the third layer, which usually dominates, and it is the layer the sample came from. And that layer has a thickness, and the rate of sediment accumulation in the basin it lies in is only known to within a certain amount, and so the age of the layer is uncertain by 100 years on that account alone, and the total uncertainty is then the quadrature sum of the independent sources:

$$
\sigma_{\text{total}} = \sqrt{156^2 + 100^2} = \sqrt{24336 + 10000} = \sqrt{34336} \approx 185 \text{ years}
$$

And that is the number that should appear in the final report, and it is 185 years and not 120. And the difference is not a small correction, and it comes from two places: the calibration, which on its own turns 120 into 156, and the uncertainty in the layer the sample came from.

## The limits of the record

And there are four limits worth naming explicitly, because they are where geological arguments go wrong.

And the first is the **unconformity**, which is a gap, and there are two kinds.

And the second is the **reworking**, where a bed has been eroded and redeposited elsewhere, and the sediment in it has been mixed.

And the third is the **incomplete section**, where the exposure stops, and the temptation is to extrapolate, and the extrapolation is where most overinterpretation happens.

And the fourth is the **absence of evidence**, which is not evidence of absence, and it is the error that a paleontology claim of a sudden extinction has to get right, because a genuine extinction and a gap in the record look identical in a single section.

## Your turn

**What is the difference between lithostratigraphy and chronostratigraphy?** Lithostratigraphy classifies by rock type into formations and groups, while chronostratigraphy classifies by age against the geological time scale.

**Why is a radiocarbon age of 8,450 years with a laboratory error of 120 years quoted as 8,450 plus or minus 156 years?** Because the calibration curve has a slope of 1.3, and the laboratory uncertainty has to be propagated through it.

**A sample is 50 meters from the edge of a channel that was active for between 5 and 120 years. What is the uncertainty from that source, and what is the total if the laboratory error is 100 years?** The channel contributes 57.5 years, and the total is $\sqrt{100^2 + 57.5^2} = 115$ years.

**Why does an angular unconformity record more than a simple gap in time?** Because the beds below it are tilted, so an episode of deformation as well as an episode of erosion is recorded at that surface.

**Why is a correlation based on matching rock types alone weak?** Because the same rock type can be deposited at very different times in different places, particularly across a change of depositional environment.

## What to take away

Stratigraphy has three subfields, and lithostratigraphy maps, biostratigraphy correlates and chronostratigraphy dates, and the fossil is the primary correlation tool while the rock type is only descriptive. The relative dating principles are assumptions that can fail, and they fail in specific and recognizable ways: tilted turbidites, overturned sequences and slumped sections. Uniformitarianism licenses the use of modern process to interpret the past, but says nothing about constant rates. The uncertainty in a date must include the calibration curve and the geological context of the sample, and in the worked example the total uncertainty of 185 years comes mostly from the context and not from the laboratory. And the four classic traps are the unconformity, the reworked bed, the incomplete section and the absence of evidence.
