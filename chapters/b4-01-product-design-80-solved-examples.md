# Product Design: 80 Solved Examples

Created Dec 5, 2026 · Last updated Dec 28, 2026, 14:12 IST (extended from 28 to 80 examples and rebuilt; the audit log is file 15 in the project) · @Abhinav

## How to read this

Every example below runs the same nine steps, so you can see which decision came from which step. Facts tagged \[checked\] were confirmed in Google or press pages on Dec 5, 2026. Anything tagged \[not checked\] is reasoning, and in an interview you would flag it as uncertain.

**How each example is built (updated Dec 25 after the audit).** Every example has the notes form (the short lines from Prompt to Metric and guardrail) and then two paragraphs that carry what you say aloud in an interview: **Step 8, version one and what it gives up**, and **Step 9, the numbers and the reasons**. Step 9 always has five parts: the metric compared with a named group, with today’s number and an expected number AND the reason for it; the person who could be hurt with a stop number AND the reason for it, and how it is measured; the drop number AND the reason for it; the wait AND the reason for it; and the direction check you ask the interviewer. The numbers are the coach’s guesses, chosen so you can see the shape; do not memorise them, choose your own and give your own reasons. They are the same numbers as in the nine-step document, which shows the same 80 examples gate by gate. For device questions also say who uses it and who buys it, and what the hardware costs in version one.

**What was added on Dec 28.** Every example now ends with two parts after the numbers: **Why these were chosen** (why this person, this option and this metric, each as a comparison with the ones left out) and **Follow-ups the interviewer could ask, with answers** (the pushes that come after your answer, each with a short answer in the first person). Examples 29 to 80 are new, in Parts 6 to 12; Examples 1 to 28 keep their original numbers and gained the two new parts. Before Part 1 are two new sections: how Google’s own advice maps onto the nine steps, and the rules for deciding at each step. Product facts in the new examples are labelled \[not checked\] or “as far as I know”, and every number is a guess with a reason.

**The nine steps**

1. Name the question type: design for a user, improve a product, or new product.
2. Ask up to three clarifying questions that pass the swap test.
3. State assumptions as questions: “I’ll assume X; tell me if not.”
4. Split users by what changes their needs. Choose one segment and say why.
5. Write the goal as a person plus an outcome, then Google’s benefit. No product names, no feature words.
6. Check what already exists, then name the gap that remains.
7. List premises and a test for each.
8. Give three distinct options, choose one, and scope the first version.
9. Close with one success metric, one guardrail, and a direction check.

**Three tests used throughout**

- Swap test: flip the answer to a question. If your design would not change, drop the question.
- Three-features test: could three different features satisfy the goal? If only one can, you wrote a solution.
- Premise test: finish “this only works if…”. Each blank gets a test you could run in a week.

**One habit that separates good from average.** After step 6, ask whether the problem is already solved for this person. In several examples below it largely is, and the strong answer moves to who is still left out.

**When you are unsure a feature exists.** You will have no internet in the interview. Use this sentence: “As far as I know, X does Y. I’m not sure whether Z, so I’ll assume W and tell you if that changes the answer.”

## How Google’s own advice maps onto the nine steps

Google publishes advice, not a framework. The source is Google’s Interview Prep Guide for the Associate Product Manager role (2023 edition). It says the phone round is one 45-minute interview with a Product Manager on product insights, strategic insights and analytical thinking, with only a few questions about your background. Product design and improving a product are the “product insights” part. The nine steps are the coach’s structure, built so that each piece of Google’s advice shows up as something you say aloud. Nothing public says Google requires these steps, a swap test or a number with a reason; those are the coach’s standard, chosen because an interviewer can push on a stated number and you can defend it.

| Google’s advice (paraphrased) | Where it lives in the nine steps | What you say aloud |
| --- | --- | --- |
| Explain your thinking as you go | Every step | “There are three parts: who it is for, what hurts them, and what I would build.” |
| State assumptions and check them with the interviewer | Step 3, and the direction check in step 9 | “I will assume a departing passenger in India. Tell me if that is wrong.” |
| Clarify before you proceed | Step 2 | “Departing or arriving? That decides which product I design.” |
| Start with a simple answer, say that it is simple, then improve it | Step 8, version one | “Version one is only this card. The richer version comes after people prove they use it.” |
| Be user-centric | Steps 4, 5 and 6 | One named person at one moment, not “users”. |
| Find several solutions before choosing the best | Step 8, three options | Three options that work differently, then one choice with the reason. |
| Seek hints if you need them | The direction check, and any point where you are stuck | “I am choosing between A and B. Which direction is more useful to you?” |
| Be inventive and flexible | Step 8, option C, and how you react to an interruption | “Good. My goal now changes to X, so my choice changes to Y.” |
| Be yourself | The moments and examples you use | Your own real moment of use, in your own words. |

## How to decide at each step: the rules behind every choice below

The nine steps tell you what to say. These rules tell you how to choose. Each one was used in the examples, and the numbers in brackets say where. The nine-step document teaches each step at more length with the same examples.

**Step 1: name the question type.** *Rule:* read the verb and the noun. “Design a product for a named person” is design for a user (1, 2, 3). “Improve” followed by a Google product is an improve question (18, 29, 31). “Design an AI product” or a product with no existing version is a new product (24, 25, 73). A physical object is a device question (32, 49). *How to apply it:* say the type in one sentence and what it means for your first move: improve questions start with what exists, design questions start with the person, new-product questions start with whether the thing should exist. If you are unsure, say which you think it is and ask. *Why:* the type decides your first move, so naming it tells the interviewer you will not jump to features. *Wrong move:* listing features before saying who they are for. *The interviewer may push:* “Is it really an improve question?” Answer with what you would check first.

**Step 2: clarify with the swap test.** *Rule:* ask at most three questions, and keep a question only if you can finish “if the answer is X I will design A; if Y, I will design B”. *How to apply it:* write the two answers in your head, picture the two designs, and ask only if they differ. Examples that pass: speed or cost (10), weak or absent network (22), captions or sign language (13), missed by accident or by choice (18), does the person choose or check (29). Examples that fail and are skipped: which city, which airline, operating hours (7). *Why:* every question you ask should change what you build, and the fork you say aloud is what the interviewer hears. *Wrong move:* five generic questions that sound thorough. *The interviewer may push:* “I don’t know, you decide.” Then you decide, and say it as an assumption.

**Step 3: state assumptions as questions.** *Rule:* turn every question you did not ask into “I will assume X; tell me if not”. *How to apply it:* assume the common case, name a place and a person, and keep it short. *Why:* it saves you the questions, keeps control of the interview, and gives the interviewer a lever to correct you. Google’s guide asks you to state assumptions and check them. *Wrong move:* assuming silently, or assuming a case that makes your idea easy.

**Step 4: split the users, then choose with three reasons.** *Rule:* split by the thing the people differ on that changes what they need, then run the need-difference test: if two groups would be served by the same build, they are one group. *How to apply it:* ask “what do these people differ on, that changes what they need?” The answer is your rule. It was the reason people fail (6, 9), the situation (13, 22, 25), the constraint (2, 10), the relationship (17), buyer versus user (27), or how the person responds to a message (66). Then choose one group and say three reasons aloud: how strong the pain is, how underserved the group is, and whether you can measure a result (29). *Why:* a split by age or city usually changes nothing, and an interviewer will ask “why that group and not the others”. Each reason is a comparison, so it is reusable. *Wrong move:* choosing the biggest group because it is big, or choosing without saying why. *The interviewer may push:* “Why not the group that is larger?” Answer from the three reasons: a larger group that is already served gives you nothing to show.

**Step 5: write the goal as a person and an outcome, then Google’s benefit.** *Rule:* no product names and no feature words; it passes if three different features could satisfy it (the three-features test). *How to apply it:* write “A \[person\] \[outcome\]. Google gains \[benefit\]”. Then try to name three features; if only one fits you have written a solution. *Why:* the goal is what the metric will measure, so it must be about the person and not about your idea. *Wrong move:* “to build an app that …”.

**Step 6: check what exists, then name the gap.** *Rule:* ask “is the problem already solved for this person?” and name the gap as a person or a moment. There are four gap types. A moment gap: the information exists but not at the moment it matters (1, 65). A left-out gap: the product does not reach some people or places (3, 20, 27). A job gap: the product does one job and the person needs another (5, 29, 35). A usage gap: the product works and the person does not start or keep using it (11, 21, 22, 33). *How to apply it:* use “as far as I know, X does Y; I am not sure whether Z, so I will assume W”. Label facts \[checked\] when confirmed and \[not checked\] when you are reasoning from memory. *Why:* in several examples the obvious product already exists (4 Google Pay Groups, 11 Read Along, 17 Family Link, 18 Meet notes, 22 Translate offline, 28 the credit report), and the strong answer moves to who is still left out. *Wrong move:* inventing a product that exists, or stating a feature as fact when you are unsure.

**Step 7: list premises, test the weakest first.** *Rule:* finish “this only works if …” three times, give each a test you could run in a week, and name the weakest. *How to apply it:* the weakest is the one that, if false, collapses the idea or harms someone. In these examples it was counter time (7), a free hand (14), standing on a crowded bus (19), code-mixed speech (26), diet tags (29), a status feed (65). *Why:* a design built on an untested premise is a guess, and the interviewer will find the premise if you do not. *Wrong move:* testing the easy premise first, or listing premises that cannot be tested.

**Step 8: three options, one choice, version one.** *Rule:* the three options must differ in mechanism, not in polish. Choose one, say why it beats each of the others, and scope version one with In, Out for now, what it gives up, and why you accept that. *How to apply it:* ask what the cheapest test of the weakest premise is. Reject an option for a reason you can say: it contradicts your chosen group (1), it needs partners you have not earned (3, 29), it carries a harm you will not take (5, 28, 79), or it already exists (4, 18). *Why:* Google’s guide asks for several solutions and a simple first answer. The “gives up” sentence shows you know what version one costs. *Wrong move:* three versions of one idea, or a first version that includes everything.

**Step 9: one metric, one guardrail, five numbers, a direction check.** *Rule:* the metric is compared with a named group, and every number has a reason. *How to apply it:* (1) the metric, with a comparison group and how you measure it; (2) today’s number as a guess and the expected number with the reason the gain is that size and not larger; (3) who could be hurt, and the stop number in people, with the arithmetic, and how you measure it; (4) the drop number and the wait, each with a reason; (5) a direction check question. For the stop number, convert the percentage to people per day: at 200,000 cards a day, 1 in 1,000 is 200 people (1). Where one failure can cost a life or savings, the stop number is zero (5, 14, 26). Set the drop number inside the normal noise, so that you do not mistake luck for the product. Set the wait by the cycle of the behaviour: a monthly habit needs three months (12, 20). *Why:* a number with a reason is something the interviewer can push on and you can defend. *Wrong move:* a metric that can rise while the person is worse off; numbers with no reason.

**Three questions every interviewer ends up asking.** Why this person and not the others? Why this option and not the others? Why this number? The “Why these were chosen” part of each example answers the first two and the metric choice, and the follow-ups carry the third. If you can answer those from your own reasoning, a push does not move you.

**How to practise with an example.** (1) Read only the prompt. (2) Answer aloud, step by step, before reading anything else. (3) Read the example and mark where your answer differed. (4) Cover the follow-ups, answer each aloud, then compare. (5) Change one fact in the prompt, such as the segment or the product, and answer again. Copy the structure and not the numbers: choose your own and give your own reasons.

## Part 1: Everyday consumer problems

Six problems where the user is an ordinary person at one specific moment. The skill here is picking the moment.

### 1. Airport check-in

**Prompt:** Design a product for a user who has just checked in at an airport. (Candidates report this prompt for Bengaluru.)

**Type and clarify:** Design for a user at a moment. Ask whether they are departing or arriving, because that swaps security and gate for baggage and transport. Ask whether the trip is domestic or international, because that changes documents and queues. Skip “which airline”: the design does not change. Assume departing, domestic, India.

**User and why:** Split by what the passenger needs during the wait: the rushed (tight on time, afraid of missing the flight), the idle (two hours or more) and the helper (travelling with children or parents). Choose the rushed. A mistake costs most there, the emotion is strongest and success is measurable.

**Goal:** A departing passenger who has just checked in reaches the right gate calmly, with time to spare. Google gains a daily, high-trust moment across Maps, Wallet and Search.

**What exists, and the gap:** \[checked\] Google Wallet in India stores boarding passes from airline and travel partners and can build a pass from any image with a barcode. Storing the pass is solved. The gap is the stretch between check-in and gate: the security queue, the walking time and gate changes.

**Premises and tests:** (1) Passengers fear running out of time more than boredom. Ask eight recent flyers what they checked after check-in. (2) Walking time to the gate is the number they guess. Ask how they estimate it. (3) Gate and boarding time reach the phone reliably \[not checked\]. Ask what happened the last time a gate changed.

**Options and choice:** (A) a “leave for your gate by 6:42” card that counts down from the boarding pass; (B) a live indoor walking guide with security queue times; (C) food and lounge suggestions. Choose A. It needs no new app and rests on data Wallet already holds. B follows once A proves people act on it. C serves the idle, not the rushed.

**Step 8, version one and what it gives up.** In: one card on the boarding pass that says when to leave for the gate, built from the gate and boarding time Wallet already holds, for domestic departures. Out for now: indoor maps, security-queue times, food and lounge suggestions. It gives up the idle passenger and any walking guidance; I accept that because the rushed passenger’s mistake costs a missed flight, and this card can be tested on data we already hold.

**Metric and guardrail:** Share of passengers at the gate before boarding closes. Guardrail: opt-out rate of the card. A wrong “leave now” is worse than silence.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of passengers at the gate before boarding closes, among passengers who got the card, compared with a 10% holdout on the same flights that does not get it; I measure it by matching each gate-scan time to the boarding-close time.
- **The number and the reason.** Today I guess 88% (I would look it up first). I expect 93%, because the card removes the guess about when to leave but cannot shorten a queue, so the gain is about 5 points, not 15.
- **Who could be hurt, and the stop number.** A passenger sent to the wrong gate by wrong data. I stop if more than 1 in 1,000 cards shows a gate different from the airline’s final one, because at 200,000 cards a day that is 200 people sent the wrong way every day, and a wrong gate can cost someone the flight. I measure it by matching every card to the final gate in the airline feed.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 2 points, or more than 30% of people switch the card off, because under 2 points is inside the difference I expect between flights, and a card that three in ten people switch off has failed. I wait 8 weeks before judging, because most people fly once a month or less, so 8 weeks gives most of them a second trip to compare.
- **Direction check.** “Does focusing on the rushed passenger work for you, or would you rather I explore the idle one?”

**Why these were chosen.** *The person:* The idle passenger has time, so a mistake costs little and a new feature could only add delight, which I could not measure as a change. The helper, travelling with children or parents, has a real need, but it is a need for people and extra time, not for information on a phone. The rushed passenger loses a flight when things go wrong, feels it most, and either reaches the gate in time or does not, which I can count. *The option:* A needs no new app and uses the gate and boarding time Wallet already holds, so I can learn within weeks whether people act on it. B needs indoor maps and queue-time data that I do not have, so a test of B would mostly test the data. C serves the idle passenger, whom I did not choose. A is also the step that B builds on. *The metric:* Card views would rise just because the card sits on the boarding pass, which proves nothing. The share at the gate before boarding closes is the result the passenger cares about, and it can be matched to gate scans. A passenger who would have been early anyway hides the effect, so I compare with a holdout on the same flights. Switch-offs are the guardrail for a card that nags.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the rushed passenger and not the idle one, who has more time to use an app?” The idle passenger has time, so a mistake costs little and a feature can only add delight. The rushed passenger’s mistake costs a flight, and I can count the result. The idle passenger comes later, with food and lounge ideas.
- *Harm.* “What if the card shows the wrong gate?” That is my weakest premise, gate and boarding time reaching the phone reliably. I match every card to the airline’s final gate and stop if more than 1 in 1,000 differ, because at 200,000 cards a day that is 200 people sent the wrong way.
- *Cost.* “Your first version has no indoor map. Isn’t the walk the hard part?” It may be. A walking guide needs indoor map and queue data I do not have, so it would test the data and not the idea. If the card shows that people leave on time, the map is my second step.
- *Number.* “Why a gain of 5 points and not 15?” The card removes the guess about when to leave but cannot shorten a queue or fix a late taxi. If 88 in 100 reach the gate today, 12 do not, and a gain of 5 points means about 4 of those 12 are saved. If a pilot showed 15, I would believe it then, not before.
- *Exists.* “Doesn’t Wallet already show the boarding pass?” As far as I know it does, from airline and travel partners, and that is why I did not build it. The gap is the stretch after check-in, when the pass does not say when to leave.
- *Business.* “How does this help Google?” It is a daily, high-trust moment that repeats on every trip, across Wallet, Maps and Search. A traveller who trusts the card opens Google’s tools at the airport every time.

**What to learn:** Pick a high-stakes moment and extend a surface people already use. Do not list ten airport features.

### 2. Weeknight dinner for a working couple

**Prompt:** Design a product that helps a working couple decide what to cook on weeknights.

**Type and clarify:** Design for a specific user. Ask whether they cook most nights or mostly order in. If they order in, the problem is a habit shift, not a decision aid. Skip “which cuisine”: it changes content, not design. Assume they cook four or five nights a week in a city flat.

**User and why:** Split by constraint: time-poor and tired, health-driven, budget-driven. Choose time-poor. The pain is the 6pm decision and a missing ingredient, not cooking skill.

**Goal:** A working couple settles dinner in under five minutes and eats something both like. Google gains a daily habit across Search, Gemini and shopping.

**What exists, and the gap:** \[not checked\] Recipe and grocery apps exist and Search returns recipes. In an interview say: “As far as I know recipe and grocery apps are common. I’m not sure any starts from what is already at home, so I’ll assume none does well.” The gap is deciding when tired.

**Premises and tests:** (1) The decision, not the cooking, is the bottleneck. Ask for the last three nights: what was decided, when, how long it took. (2) The partners disagree often. Ask who usually proposes. (3) People will tell an app what is at home. Test whether they will photograph a shelf.

**Options and choice:** (A) a weekly planner; (B) one 6pm suggestion built from what is at home, with missing items added to a cart in one tap; (C) a shared taste profile that learns both partners. Choose B. It meets the pain at the moment it happens. C feeds B later. A fails because people abandon planners.

**Step 8, version one and what it gives up.** In: one 6pm suggestion built from what is at home, with the missing items added to a cart in one tap. Out for now: the weekly planner and the shared taste profile. It gives up couples who like to plan a week ahead, and what a taste profile would learn; I accept that because the pain happens at 6pm when people decide tired, and a suggestion meets it right there.

**Metric and guardrail:** Share of evenings the suggestion is accepted without edits. Guardrail: repeated suggestions and food waste.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of evenings the suggestion is accepted without edits, among couples who use it, compared with the same couples’ first two weeks on plain recipe search, counted as evenings they cook the first recipe they open; I measure it from the accept tap and the cart log.
- **The number and the reason.** Today I guess 15% (I would look it up first). I expect 35%, because a suggestion saves the search, but a couple’s taste will still turn down many, so I would more than double it, not reach 70%.
- **Who could be hurt, and the stop number.** A household that throws food away or gets the same dish again and again. I stop if more than 20% of accepted suggestions end with an ingredient thrown away, because one in five means the feature makes people buy food they do not use, which is the opposite of the goal. I measure it with a one-tap question the next morning, asked of about 2,000 homes.
- **The drop number and the wait.** I drop the idea if acceptance is under 20%, because under 20% is hardly better than the 15% they reach alone, so it is not worth the work. I wait 6 weeks before judging, because the first two weeks show novelty, and weeks 3 to 6 show whether the habit holds.
- **Direction check.** “Is the 6pm moment the right place to focus, or do you want me to look at the weekly shop?”

**Why these were chosen.** *The person:* A health-driven couple already has a goal and often a plan, and a budget-driven couple is choosing on price. Both know what they want, and the trouble is only following it. The time-poor couple fails at a clock time, 6pm, when they decide tired and find an ingredient missing. The pain is the decision and not cooking skill, and I can count whether they accept the answer. *The option:* B meets the pain at the moment it happens. A weekly planner asks for effort when nobody is hungry, and people abandon planners. C needs weeks of learning before it helps, and it is easier to build once B shows what each partner accepts, so it feeds B later. *The metric:* Suggestions shown would rise whether or not anyone cooks them. Accepted without edits is the one result that shows the suggestion was good enough to cook. It does not show that the couple enjoyed the meal. The guardrail on thrown-away food covers a suggestion that makes people buy what they do not use.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the time-poor couple and not the health-driven one?” The health-driven couple has a goal and often a plan already. The time-poor couple fails at one moment, 6pm, which I can design for and count. Health can be added as an option later.
- *Harm.* “What if the suggestion makes people buy food they throw away?” That is the opposite of the goal. I ask a one-tap question the next morning in about 2,000 homes, and I stop if more than 20% of accepted suggestions end with an ingredient thrown away, which is one home in five.
- *Cost.* “Why no weekly planner? Isn’t that how most people plan?” A planner asks for effort when nobody is hungry, and people drop it. If couples tell me they want to plan ahead, the planner is a second step on top of the suggestion.
- *Number.* “Why 35% and not 70%?” A suggestion saves the search, but two people’s tastes still turn down many suggestions, so I expect to more than double the 15% they reach alone and not to reach 70%.
- *Constraint.* “What if people will not tell the app what is at home?” That is premise 3, so I test whether they will photograph a shelf. If they will not, the suggestion cannot start from what is at home, and I would say that my first version is smaller.
- *Exists.* “Don’t recipe and grocery apps already do this?” As far as I know recipe and grocery apps are common. I am not sure any starts from what is already at home, so I assume none does well, and I would check.

**What to learn:** Solve at the moment of pain. Planners ask for effort when nobody is hungry.

### 3. Parking in a crowded city

**Prompt:** Design a product that helps drivers find parking in a crowded Indian city.

**Type and clarify:** Design for a user. Ask whether the vehicle is a car or a two-wheeler, because supply and space type differ. Ask whether they are heading to a known place or a new one, because habit changes the need. Assume cars, an unfamiliar destination.

**User and why:** Split by trip: repeat commuters, one-off visitors to malls and events, and drivers for hire. Choose one-off visitors. Commuters solve parking privately, and visitors face the most uncertainty at a moment Maps already owns.

**Goal:** A driver visiting an unfamiliar place decides where to park before arriving and does not circle. Google gains trust in Maps for the last mile.

**What exists, and the gap:** \[checked\] Google Maps shows parking difficulty from historical data and has a Find Parking option. It launched in 25 US metros in 2017 and later expanded. \[not checked\] India coverage. In an interview: “I believe Maps shows parking difficulty in some cities. I don’t know Indian coverage, so I’ll assume it is thin.” The gap in India is live and informal parking, where no sensor or operator data exists.

**Premises and tests:** (1) Informal and street parking dominates visits. Count mapped lots in three busy areas against what you see on the ground. (2) Drivers will tap one button at the end of a trip. Test with a pilot of 50 drivers. (3) Historical difficulty alone is not enough. Compare it with their last three experiences.

**Options and choice:** (A) crowd taps (“found a spot” or “full”) like a map correction; (B) live counts from mall and garage operators; (C) historical difficulty by time of day. Choose C with A on top. Both need no hardware. B needs deals, so it comes later.

**Step 8, version one and what it gives up.** In: the usual difficulty of parking by time of day, shown in Maps at the destination, plus one tap for ‘found a spot’ or ‘full’. Out for now: live garage counts and operator deals. It gives up live accuracy, since day-one ratings are history and not now; I accept that because history works on day one with nobody’s cooperation, and the taps make it better over time.

**Metric and guardrail:** Minutes spent circling after arriving. Guardrail: report accuracy, so one wrong “free” does not break trust.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The minutes spent circling after arriving, among drivers who saw the rating, compared with drivers on the same streets at the same hours who did not; I measure it from trip logs, as the time between arrival and parking.
- **The number and the reason.** Today I guess 9 minutes (I would look it up first). I expect 6 minutes, because a warning lets a driver pick a better garage but cannot create spaces, so the saving is about a third, not half.
- **Who could be hurt, and the stop number.** A driver told ‘easy’ who then circles for half an hour and misses an appointment. I stop if more than 10% of ‘easy’ ratings are followed by 15 or more minutes of circling, because if one ‘easy’ in ten fails badly, drivers will stop believing the label. I measure it from the same trip logs.
- **The drop number and the wait.** I drop the idea if the gain is under 1 minute, because a minute is hardly noticeable to a driver and not worth the complexity. I wait 8 weeks before judging, because parking difficulty changes by weekday, weekend and event, so I need at least two full cycles of weeks.
- **Direction check.** “Does focusing on visitors to unfamiliar places match what you had in mind?”

**Why these were chosen.** *The person:* Repeat commuters park in the same place most days and solve it themselves. Drivers for hire know the streets. The one-off visitor to a mall or an event has the least information and is at a place Maps already owns, at the moment of arriving. *The option:* C, the usual difficulty by time of day, works on day one with nobody’s cooperation. A, the taps, makes C better over time at the cost of one tap. B needs live counts from operators, which means deals I have not earned, so it comes later. *The metric:* Minutes spent circling after arriving is the thing the driver feels. Ratings viewed would rise with no benefit to anyone. A driver who gives up and parks far away shows zero circling, so the guardrail checks how many ‘easy’ ratings were followed by long circling.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why visitors and not daily commuters?” A commuter has a known spot or a habit. A visitor to an unfamiliar place is guessing, and that is when Maps is already open.
- *Harm.* “What if a place is rated easy and it is full?” That is the guardrail. I stop if more than 10% of ‘easy’ ratings are followed by 15 or more minutes of circling, because if one ‘easy’ in ten fails badly drivers will stop believing the label.
- *Cost.* “Why history and not live counts from garages?” Live counts need deals with operators, which take time, and I would not know whether the idea works. History needs nobody, and taps from drivers make it more live over time.
- *Number.* “Why 6 minutes and not 3?” A warning lets a driver pick a better garage but cannot create spaces, so the saving is about a third and not a half.
- *Exists.* “Doesn’t Maps already show parking difficulty?” As far as I know it does in some cities, from history. I do not know the coverage in India, so I assume it is thin, and I would check.
- *Constraint.* “What if street parking dominates and nothing is mapped?” That is premise 1, so I count mapped lots in three busy areas against what I see on the ground. If most parking is informal, the taps matter more than the history.

**What to learn:** When data is the blocker, answer where the data comes from before designing the screen.

### 4. Roommates splitting expenses

**Prompt:** Design a product that helps roommates share expenses.

**Type and clarify:** Design for a user, and check first whether this already exists. Ask whether the pain is tracking or awkwardness, because tracking needs a ledger and awkwardness needs a neutral nudge. Assume both, with awkwardness stronger.

**What exists, and the gap:** \[checked\] Google Pay in India has Groups and bill split for up to 20 people, with settling through UPI and reminders. Splitting is solved. The gap is the recurring shared bill (rent, internet, groceries) where usage is unequal and one roommate becomes the collector.

**User and why:** Split by pattern: friends splitting a one-off dinner (served), roommates with recurring bills, families. Choose roommates with recurring bills. Recurrence makes the collector role permanent, and that is where friction builds.

**Goal:** Roommates settle shared costs on time and nobody feels like the collector. Google gains repeat, monthly use of Google Pay among young adults.

**Premises and tests:** (1) The collector role causes the friction. Interview six flats about who chases and how it feels. (2) People pay faster when a neutral app reminds them. A/B the sender of the reminder. (3) Roommates will share transaction data to auto-detect bills. Ask directly; expect hesitation.

**Options and choice:** (A) recurring bill templates; (B) auto-detect shared bills from payment history; (C) neutral automatic reminders from the app. Choose A and C as an extension of Groups. B needs a trust level you have not earned yet.

**Step 8, version one and what it gives up.** In: recurring bill templates and a neutral reminder inside Google Pay Groups. Out for now: auto-detecting shared bills and any new app. It gives up roommates who never use Groups, and the convenience of automatic detection; I accept that because automatic detection needs trust I have not earned yet, and templates plus reminders extend what already exists.

**Metric and guardrail:** Median days to settle a bill. Guardrail: group abandonment and complaints about reminders.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median days to settle a shared bill, among groups using templates, compared with similar groups that do not; I measure it from the date of the bill and the date of the last settlement in the group.
- **The number and the reason.** Today I guess 7 days (I would look it up first). I expect 3 days, because a reminder from the app removes the awkward chase, which is most of the delay, but some people simply have no money until payday.
- **Who could be hurt, and the stop number.** The roommate who feels nagged and leaves the group, or who cannot pay on time and feels shamed. I stop if more than 5% of groups with reminders lose a member within 4 weeks, against about 2% without, because more than double the normal rate of exits means the reminder is driving people away; with 500,000 groups that is about 15,000 extra groups losing a member. I measure it from group exits.
- **The drop number and the wait.** I drop the idea if the median does not fall below 5 days, because a saving of under 2 days is hardly noticed by a roommate who pays on payday. I wait 8 weeks before judging, because that is two monthly billing cycles, and rent and bills fall due once a month.
- **Direction check.** “Does focusing on roommates with recurring bills work for you, or should I look at one-off dinners or families?”

**Why these were chosen.** *The person:* One-off dinners are already served by bill split in Google Pay. Families settle in other ways. Roommates with recurring bills have the same collector every month, and that permanent role is where the friction builds. *The option:* A and C extend Groups in Google Pay, which already exists, so I build on what people use and need nothing new. B needs roommates to share their transaction data, where I expect hesitation, and I have not earned that trust. *The metric:* Median days to settle a bill is what the collector feels as chasing. Groups created would rise with no change in behaviour. A median hides the roommate who cannot pay until payday, which is why I watch for people leaving the group.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why roommates and not families?” Roommates have recurring bills with unequal use and one person who ends up collecting. Families settle in other ways. I can reach families later with the same templates.
- *Harm.* “Could the reminder make people leave the group?” Yes, and I compare exits with and without reminders. Normal is about 2% in four weeks and I stop above 5%, which with 500,000 groups is about 15,000 extra groups losing a member.
- *Cost.* “Why not detect the bills automatically? It is easier for the user.” It is, and it needs roommates to share their transaction data. I expect hesitation, so it needs trust I have not earned. Templates and reminders extend Groups and need nothing new.
- *Number.* “Why 3 days and not 1?” A reminder from the app removes the awkward chase, which is most of the delay, but some people have no money until payday, and a reminder cannot change that.
- *Exists.* “Doesn’t Google Pay already split bills?” As far as I know it does, for up to 20 people, with settling through UPI and reminders. So splitting is solved, and I design only for the recurring shared bill.
- *Business.* “Why is this good for Google?” It is a monthly use of Google Pay by young adults, and it comes back every billing cycle.

**What to learn:** Here the right answer is to extend, not build. Say that out loud.

### 5. Finding the right doctor

**Prompt:** Design a product to help people find the right doctor for a non-emergency problem.

**Type and clarify:** Design for a user with a safety constraint. Ask whether the person already knows the specialty. If yes, they need search and booking. If no, they need guidance first. Ask whether this is for adults or a family member. Assume an adult with a new symptom and no specialty in mind.

**User and why:** Split by what they know: knows the specialty, knows the symptom but not the specialty, manages a long-term condition. Choose the middle group. They are the largest gap, and a wrong first visit costs money and weeks.

**Goal:** A person with a new symptom reaches the right type of doctor on the first visit. Google gains trust in Search and Maps for health, which carries risk and must be earned.

**What exists, and the gap:** \[not checked\] Search and Maps list clinics, hours and reviews. I have not verified booking or guidance features. Say so. Assume the gap is the step between symptom and specialty.

**Premises and tests:** (1) People know symptoms, not specialties. Ask ten people how they chose their last doctor. (2) They would follow a suggested specialty. Test with a mock screen. (3) Reviews mislead on quality of care. Compare reviews with referral outcomes if you can.

**Options and choice:** (A) a symptom checker that names conditions; (B) guidance that names only the type of doctor, with a nearby clinic list; (C) call a family doctor first. Choose B. A carries diagnostic liability. B stays inside safe limits.

**Step 8, version one and what it gives up.** In: guidance that names only the type of doctor plus a nearby clinic list, with emergency words routed to emergency help. Out for now: naming conditions and booking. It gives up the satisfying answer to ‘what do I have’, so some users will leave for a tool that diagnoses; I accept that because naming conditions carries liability and can harm, and the right type of doctor is the part I can do safely.

**Metric and guardrail:** Share who say a month later that the first doctor was right. Guardrail: harm reports, and emergency words must route to emergency help, not a clinic list.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share who say a month later that the first doctor was right, among users who followed the guidance, compared with a matched sample who chose a doctor from plain search; I measure it with a one-question follow-up message after a month.
- **The number and the reason.** Today I guess 55% (I would look it up first). I expect 75%, because matching symptom to specialty fixes the common mistake of starting with the wrong doctor, but some problems need two visits anyway.
- **Who could be hurt, and the stop number.** A person with an emergency symptom sent to a clinic list. I stop if any single missed emergency phrase in a weekly test of 200 scripted phrases, or more than 1 harm report per 10,000 users, because one miss can cost a life, so that line is zero; with 1 million users, 1 in 10,000 is 100 people reporting harm. I measure it from the scripted test and the harm-report form.
- **The drop number and the wait.** I drop the idea if the gain over plain search is under 10 points, because under 10 points, people would do as well by asking a family member, and the health risk is not worth a small gain. I wait 8 weeks before judging, because a follow-up a month after the visit needs a full month of users first, and a second month builds the sample.
- **Direction check.** “Is it acceptable to limit the first version to specialty guidance?”

**Why these were chosen.** *The person:* A person who knows the specialty needs search and booking, which I believe exist. A person with a long-term condition already has a doctor. The person who knows the symptom but not the specialty is the largest gap, and a wrong first visit costs money and weeks. *The option:* A names conditions, which carries diagnostic liability and can harm. C asks the person to do the work and uses no product at all. B stays inside safe limits and fills the one missing step between the symptom and the specialty. *The metric:* Whether the first doctor was right, a month later, is the outcome the person wants. Clicks on a clinic would rise with no benefit. The answer depends on a reply, so I compare with a matched group, and the harm guardrail catches what this metric would not.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not people who already know their specialty?” They need search and booking, which Search and Maps already do as far as I know. The gap is the step before that.
- *Harm.* “What if someone describes an emergency?” Emergency words must go to emergency help, not to a clinic list. I test 200 scripted phrases every week and stop at one miss, because one miss can cost a life, so that line is zero.
- *Cost.* “Users want to know what they have. Won’t they leave for a tool that diagnoses?” Some will, and I accept that. Naming conditions carries liability and can harm, and the right type of doctor is the part I can do safely.
- *Number.* “Why 75% and not 95%?” Matching the symptom to the specialty fixes the common mistake of starting with the wrong doctor, but some problems need two visits whatever the guidance says.
- *Exists.* “Don’t Search and Maps already list doctors?” As far as I know they list clinics, hours and reviews. I have not verified booking or guidance features, so I assume the gap is the step between symptom and specialty.
- *Constraint.* “What if the reviews mislead on quality?” That is premise 3. Version one names the type of doctor and lists nearby clinics, and I would compare reviews with referral outcomes if I could get them.

**What to learn:** Put the safety constraint into the first version, not into a later phase.

### 6. Staying at the gym past month one

**Prompt:** Design a product to help people who join a gym keep going beyond the first month.

**Type and clarify:** Design for a user. Ask whether they go alone or with friends, because the mechanism changes (accountability vs. coaching). Ask whether the gym is a partner or whether this is independent. Assume alone, independent.

**User and why:** Split by why people quit: no idea what to do there, schedule collisions, motivation loss. Choose the first, the lost beginner. Walking in without a plan has an immediate fix, and it is the only reason that appears before motivation.

**Goal:** A first-month gym member walks in knowing exactly what to do and sees progress by week four. Google gains a daily-use health habit tied to Calendar and the phone.

**What exists, and the gap:** \[not checked\] Fitness trackers and workout apps exist. Assume they log well and plan poorly for a beginner who has no equipment knowledge. Say so.

**Premises and tests:** (1) Beginners quit because of confusion, not laziness. Ask lapsed members what they did on the last visit. (2) A 40-minute plan fits their slot. Check against calendars. (3) They will log a session by voice. Test with ten users.

**Options and choice:** (A) a full programme; (B) a “next session” card at the usual time, with a 40-minute plan adjusted by what they did last time; (C) a buddy system. Choose B. It removes the decision at the door. C helps motivation, which is a different problem.

**Step 8, version one and what it gives up.** In: a ‘next session’ card at the member’s usual time with a 40-minute plan adjusted by the last visit. Out for now: the full programme and the buddy match. It gives up advanced members, and people who quit for lack of motivation and not confusion; I accept that because a beginner quits at the door when they do not know what to do, and the card removes that decision.

**Metric and guardrail:** Share of members still at three or more visits a week in week five. Guardrail: injury reports and notification fatigue.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of members still at three or more visits a week in week five, among members who got the card, compared with members of the same gym who did not; I measure it from the sessions members log by voice or one tap, and it misses people who forget to log.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 45%, because removing the decision helps the confused but not the unmotivated, so about a fifth of the members who are not at three visits today come back, a gain of 15 points.
- **Who could be hurt, and the stop number.** A beginner given a plan that is too hard. I stop if injury reports pass 1 per 1,000 members in a month, because at 100,000 members that is 100 injured people a month, which I could not defend for a beginner product. I measure it from app reports and a one-tap question after each session.
- **The drop number and the wait.** I drop the idea if the gain is under 5 points, because a card that keeps fewer than 1 extra member in 20 is not worth the plans it needs. I wait 8 weeks before judging, because members usually drop out around week five, so 8 weeks lets me see week five for two intakes of new members.
- **Direction check.** “Is the first-month member the right person to focus on, or would you rather I look at people who return after a break?”

**Why these were chosen.** *The person:* People who lose motivation, or whose schedules collide, quit for reasons a plan cannot fix. The lost beginner quits at the door, and a plan removes exactly that. It is also the only reason that appears before motivation does. *The option:* B removes the decision at the door with one session at the usual time. A full programme asks a beginner to plan and follow weeks of work they do not yet understand. C helps motivation, which is a different problem. *The metric:* Sign-ups would rise with no change in who stays. Visits per week in week five is where members usually drop out, so it shows whether the habit holds. The injury guardrail covers a plan that is too hard.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the beginner and not people who lose motivation?” Motivation loss is a different problem, and a buddy might help it. The confused beginner has a clear moment, the door, and a fix I can test.
- *Harm.* “What if a beginner is hurt by the plan?” A plan that is too hard is the harm. I stop if injury reports pass 1 per 1,000 members in a month, which at 100,000 members is 100 injured people a month.
- *Cost.* “Why not give them a full programme?” A programme asks for weeks of following. The card gives one session at the time they usually come, adjusted by what they did last time.
- *Number.* “Why 45% and not 70%?” Removing the decision helps the confused but not the unmotivated. If 7 in 10 members are not at three visits by week five today, I guess about a fifth of them come back, which is the 15 points.
- *Exists.* “Don’t fitness apps already do this?” As far as I know trackers and workout apps exist and log well. I assume they plan poorly for a beginner with no equipment knowledge, and I would check.
- *Constraint.* “What if the gym will not share check-in data?” Then I measure from sessions the members log by phone, which is premise 3, and I say that it misses people who forget to log.

**What to learn:** Find the exact moment the user fails and design for that moment only.

## Part 2: India and emerging markets

Six problems where language, cost, trust, shared devices or cash change the design. Google interviews in Bengaluru lean on these.

### 7. Kirana shop owners (full model answer)

**Prompt:** Design a product for kirana shop owners.

**Type and clarify:** Design for a specific user. Ask (1) whether the aim is owners’ livelihoods in general or tied to a Google business such as payments, because that decides whether payments data is in play. Ask (2) whether shops already take digital payments, because that sets the starting point. Skip operating hours: it changes nothing. Assume India, owner-run, one counter, one or two helpers.

**User and why:** Split by how they run the shop today: cash and memory only; UPI by QR but paper books; already on a billing or ledger app. Choose the middle group. They already leave a digital trail, nobody has linked it to stock, and it is the smallest step. The first group is too far from adopting anything. The third is served.

**Goal:** A kirana owner never loses sales to items running out and never has cash stuck in stock that does not sell. Google deepens its role in small-business payments.

**What exists, and the gap:** \[checked\] Google Pay for Business already serves merchants who take UPI payments by QR and phone number. \[checked, vendor claims\] Billing and inventory apps such as Vyapar and credit-ledger apps such as OkCredit exist. So “another tracker” is not Google’s edge. The edge is that the owner’s QR and phone already sit in Google’s ecosystem, and Gemini can read shelf photos and local-language voice \[not checked how well\]. One 2022 survey of 200 owners found most reported trouble with stock and ordering \[checked, thin\]. Treat it as a hypothesis.

**Premises and tests:** (1) Owners adopt only what adds no counter time. Ask ten owners how many seconds per sale they would tolerate. (2) Stock-outs cost noticeable sales. Ask how often it happens and what customers do. (3) They would trust a reorder suggestion over memory. Compare suggestions with what they actually order.

**Options and choice:** (A) item entry at billing, which breaks premise 1; (B) a 30-second weekly shelf photo or voice check in the owner’s language that drafts the supplier order; (C) demand hints from payment patterns. Choose B. Add C later as the data side.

**Step 8, version one and what it gives up.** In: a 30-second weekly shelf photo or voice check, in the owner’s language, that drafts the supplier order, for shops that already take UPI. Out for now: demand hints and entry at billing. It gives up shops without regular UPI, and the continuous record that billing entry would give; I accept that because entry at billing needs the owner’s hands at the busiest moment, which is the premise that failed.

**Metric and guardrail:** Share of shops that complete the weekly check four weeks in a row. Guardrail: suggestions that cause over-stock, and owner annoyance.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of shops that complete the weekly check four weeks in a row, among shops offered it, compared with shops that only get a plain supplier reminder; I measure it from the check log.
- **The number and the reason.** Today I guess 15% (I would look it up first). I expect 40%, because a drafted order saves the owner the writing, but small shops are busy and many will skip a week.
- **Who could be hurt, and the stop number.** The owner whose cash gets stuck in stock that a wrong suggestion told them to buy. I stop if more than 10% of shops order more than twice what they sold, because over-ordering ties up cash, and a kirana’s cash is a few weeks of margin; with 50,000 shops that is 5,000 owners over-stocked. I measure it from orders compared with payment data.
- **The drop number and the wait.** I drop the idea if four-week completion is under 25%, because a habit that fewer than one shop in four keeps is not a habit worth building around. I wait 8 weeks before judging, because four weeks to form the habit and four more to see who stays, and the supplier cycle is weekly.
- **Direction check.** “Does focusing on UPI-ready shops and restocking feel like the right problem?”

**Why these were chosen.** *The person:* The first group, cash and memory only, is too far from adopting anything. The third group already has a billing or ledger app and is served. The middle group, UPI by QR and paper books, already leaves a digital trail that nobody has linked to stock, and that is the smallest step. *The option:* A, item entry at billing, breaks premise 1, because it needs the owner’s hands at the busiest moment. B adds no counter time. C, demand hints from payment patterns, is the data side that makes B better, so it comes later. *The metric:* Four weeks in a row shows a habit, where one use shows only curiosity. Sales growth would be slow and affected by much else. It does not show that the order was good, so the guardrail checks for over-ordering.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why shops that already use UPI?” They leave a digital trail and already have a phone at the counter. Cash-only shops are too far from adopting anything, and shops with a billing app are served.
- *Harm.* “What if the drafted order makes an owner overstock?” A kirana’s cash is a few weeks of margin. I stop if more than 10% of shops order more than twice what they sold, which with 50,000 shops is 5,000 owners.
- *Cost.* “Why not capture every sale at billing? It is the best data.” It is, and it fails premise 1: owners adopt only what adds no counter time. A 30-second weekly check changes the input method and keeps the goal.
- *Number.* “Why 40% and not 80%?” A drafted order saves the writing, but these shops are busy and many will skip a week.
- *Exists.* “Don’t billing and ledger apps like Vyapar and OkCredit already do this?” They exist, by their own claims, so another tracker is not Google’s edge. The edge is that the owner’s QR and phone already sit in Google’s ecosystem.
- *Business.* “How does this help Google?” It deepens Google’s role in small-business payments, starting with owners who already take UPI.

**What to learn:** An idea that adds counter time breaks the first premise. Change the input method, not the goal.

### 8. Small farmers deciding when and where to sell

**Prompt:** Design a product that helps small farmers decide when and where to sell their crop.

**Type and clarify:** Design for a specific user. Ask whether the crop is perishable or storable, because storage gives the farmer a choice to wait. Ask how far the nearest alternative market is, because transport cost can cancel a better price. Assume a perishable vegetable grower within a day’s reach of two or three markets.

**User and why:** Split by crop life and land size: perishable growers, storable-grain growers, larger holders. Choose perishable growers. They must decide in days, the cost of a wrong decision is immediate and prices move fast.

**Goal:** A small farmer selling a perishable crop picks the day and market that earn the most after transport, without relying only on a middleman’s word. Google gains trust in Search, Maps and voice in local languages.

**What exists, and the gap:** \[not checked\] Government price portals and agriculture apps exist. In an interview: “As far as I know, price information is published. I’m not sure it is net of transport or available in the farmer’s language, so I’ll assume the gap is a decision, not a number.”

**Premises and tests:** (1) Farmers lack price information. Check whether they already know yesterday’s price and are instead short of alternatives. (2) They have a phone with data in the evening. Ask when they last used it. (3) They can choose between markets. Ask how they got their last price.

**Options and choice:** (A) a price board; (B) a “sell today or wait” nudge in the farmer’s language with net-of-transport earnings for two or three markets; (C) a marketplace that bypasses middlemen. Choose B. A is likely to exist already. C needs trust, logistics and buyers at once.

**Step 8, version one and what it gives up.** In: a ‘sell today or wait’ nudge in the farmer’s language for one crop and two or three markets, with earnings after transport shown as a range. Out for now: the marketplace and other crops. It gives up the wider reach a marketplace would bring, and farmers who do not use a phone; I accept that because a marketplace needs trust, transport and buyers all at once, which is too many cold starts for version one.

**Metric and guardrail:** Net price received against the local middleman’s price. Guardrail: a forecast error that makes a farmer lose money ends trust, so show uncertainty and never promise.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The net price received against the local middleman’s price, among farmers using it, compared with similar farmers in the same villages who do not; I measure it from sale receipts of a sample of 200 farmers.
- **The number and the reason.** Today I guess equal to the middleman’s price (I would look it up first). I expect 8% better, because knowing prices in two more markets lets a farmer bargain, but transport eats part of any gain, so the gain is under a tenth.
- **Who could be hurt, and the stop number.** A farmer who waits on the advice and sells lower. I stop if more than 15% of ‘wait’ nudges end in a lower net price, because a farmer’s margin is thin and one bad wait can cost a month of income, so more than one in seven is too many. I measure it from price logs and the receipts.
- **The drop number and the wait.** I drop the idea if the gain is under 3%, because under 3% is less than the price swing between two days, so I could not tell the product from luck. I wait one season before judging, because prices follow the harvest cycle, so one full season is the only fair comparison.
- **Direction check.** “Does focusing on one perishable crop and the sell-or-wait decision work for you, or should I look at where to sell first?”

**Why these were chosen.** *The person:* Storable-grain growers can wait, so the decision is not urgent. Larger holders have more options. Perishable growers must decide in days, a wrong decision costs at once, and prices move fast. *The option:* A price board is, as far as I know, likely to exist already. C, a marketplace, needs trust, transport and buyers all at once, which is too many cold starts. B answers the decision the farmer lacks, and it shows uncertainty instead of promising. *The metric:* Net price against the middleman’s price is the money the farmer keeps. Nudges read would say nothing about money. The drop number of 3% is set above a normal two-day price swing, so that luck is not mistaken for the product.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why perishable growers?” They decide in days, so a wrong choice costs at once and there is no storage to hide behind.
- *Harm.* “What if a ‘wait’ nudge makes the farmer sell lower?” I stop if more than 15% of ‘wait’ nudges end in a lower net price, which is more than one in seven, because one bad wait can cost a thin margin a month of income. I show uncertainty and never promise.
- *Cost.* “Why not build a marketplace that bypasses middlemen?” It needs trust, logistics and buyers all at once. That is too many cold starts for version one.
- *Number.* “Why 8% better and not 20%?” Prices in two more markets give the farmer something to bargain with, but transport eats part of any gain, so I expect under a tenth.
- *Exists.* “Don’t government price portals exist?” As far as I know price information is published. I am not sure it is net of transport or in the farmer’s language, so I assume the gap is a decision and not a number, and premise 1 tests that.
- *Constraint.* “Why wait a whole season to judge?” Prices follow the harvest cycle, so only a full season is a fair comparison. A few weeks would mostly measure the weather.

**What to learn:** Sometimes the missing piece is not information but a safe alternative. Test premise 1 before you build a price screen.

### 9. First digital payment for a first-time smartphone user

**Prompt:** Design a product that helps first-time smartphone users in a small town make their first digital payment.

**Type and clarify:** Design for a user at a first moment. Ask whether they read their language fluently, because low literacy changes the design from text to voice. Ask whether a family member or a shopkeeper usually sets up their phone. Assume they read slowly and a relative helped with set-up.

**User and why:** Split by what stops them: fear of losing money, not understanding the screen, not seeing why it is better than cash. Choose fear. Evidence is thin \[not checked\], so premise 1 below tests it before you commit.

**Goal:** A first-time user completes a first payment and feels safe doing it again. Google gains a new user who builds a payment habit for life.

**What exists, and the gap:** \[not checked\] Payment apps in India offer several languages and a first-payment walkthrough. Assume walkthroughs teach steps but do not remove fear.

**Premises and tests:** (1) Fear of losing money outweighs confusion. Ask ten non-users to say what they would worry about. (2) A trusted person is present for the first use. Ask who. (3) A rehearsal with no real money would calm them. Test with a mock.

**Options and choice:** (A) a voice-guided tutorial; (B) a practice mode that sends a token amount to a family member and plays a clear confirmation; (C) shopkeeper-assisted first payments. Choose B. It treats fear with a safe rehearsal. A treats confusion, which may not be the issue.

**Step 8, version one and what it gives up.** In: a practice mode that sends a token amount to a family member and plays a clear confirmation. Out for now: the voice tutorial and shopkeeper-assisted payments. It gives up users who are confused rather than afraid, and those with no family member to send to; I accept that because the first payment fails from fear more than from confusion, and a safe rehearsal treats fear.

**Metric and guardrail:** Share who make a second payment within seven days. Guardrail: fraud attempts against first-time users, so add friction on large first payments.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share who make a second payment within seven days, among first-time users who did the practice, compared with a holdout of first-time users who skip it; I measure it from payment logs.
- **The number and the reason.** Today I guess 35% (I would look it up first). I expect 50%, because practice lowers fear, but many first-time users also have no shop nearby that takes UPI, so the gain is 15 points.
- **Who could be hurt, and the stop number.** A first-time user targeted by a fraudster. I stop if fraud reports among first-time users pass 1 per 1,000, because at 300,000 new users a month that is 300 people losing money in their first month, which would end their trust for good. I measure it from fraud reports and blocked attempts.
- **The drop number and the wait.** I drop the idea if the gain is under 5 points, because under 5 points, the practice step costs more in development and in a new user’s first minute than it returns. I wait 6 weeks before judging, because a second payment within seven days needs a full week for each user, and 6 weeks gives enough new users for both groups.
- **Direction check.** “Does focusing on fear of the first payment work for you, or should I explore confusion at the shop counter instead?”

**Why these were chosen.** *The person:* Not understanding the screen, and not seeing why it beats cash, are real, but I have thin evidence on which matters most, which is why premise 1 asks ten non-users what they would worry about before I commit. Fear is the one that a rehearsal can remove, so it is the one I test first. *The option:* B treats fear with a safe rehearsal. A, a voice tutorial, treats confusion, which may not be the issue. C needs a shopkeeper to be present for every first payment, which I cannot rely on. *The metric:* A second payment within seven days shows the person felt safe enough to repeat it. A first payment alone could have been done by someone else on their behalf. Some users have no shop nearby that takes UPI, which the expected gain already allows for.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why fear and not confusion?” The evidence is thin, which is why premise 1 comes before I commit. If ten non-users name confusion and not fear, option A is the build.
- *Harm.* “What about fraud against first-time users?” I stop if fraud reports among first-time users pass 1 per 1,000, because at 300,000 new users a month that is 300 people losing money in their first month. Large first payments get added friction.
- *Cost.* “What about users with no family member to send to?” They are given up in version one. Shopkeeper-assisted first payments could serve them as a later step.
- *Number.* “Why 50% and not 80%?” Practice lowers fear, but many first-time users also have no shop nearby that takes UPI, so the gain is 15 points.
- *Exists.* “Don’t payment apps already have a first-payment walkthrough?” As far as I know they offer several languages and a walkthrough. A walkthrough teaches steps and does not remove fear, so I assume that is the gap.
- *Constraint.* “What if the user reads slowly?” I assumed that they do. The practice mode plays a clear confirmation, which is sound, so it does not depend on reading the screen.

**What to learn:** Separate fear from friction. They need different fixes.

### 10. Video for people on a daily data cap

**Prompt:** Design video watching for people on slow and expensive mobile data.

**Type and clarify:** Design for a user constraint. Ask whether the limit is speed or cost, because streaming quality helps speed while a data meter helps cost. Ask whether they have Wi-Fi at home or work. Assume prepaid daily data caps and some Wi-Fi.

**User and why:** Split by constraint: capped but fast, slow but uncapped, both. Choose capped. A visible cap makes people anxious and drives clear behaviour.

**Goal:** A viewer with a daily data cap watches what they want without running out before evening. Google gains watch-time and goodwill from price-sensitive users.

**What exists, and the gap:** \[not checked\] Quality settings exist. \[checked earlier, re-verify\] YouTube Premium Lite has been reported to add downloads and background play in India from March 2026 at a lower price. Assume cost is still shown to users only after they spend it.

**Premises and tests:** (1) Users are surprised when data runs out. Ask when it last happened. (2) They have time on Wi-Fi to download first. Ask how many hours. (3) They will pick lower quality if shown the cost. Test with a prompt.

**Options and choice:** (A) show “this video costs about 40 MB” before play and a daily meter; (B) overnight smart downloads of what they usually watch, on Wi-Fi; (C) lower quality by default on mobile data. Choose A with C as the default. B helps only those with Wi-Fi.

**Step 8, version one and what it gives up.** In: the data cost shown before play and a daily meter, with lower quality as the default on mobile data. Out for now: overnight smart downloads. It gives up the Wi-Fi owners who would gain most from downloads; I accept that because downloads help only people with Wi-Fi time, which is a narrower group than the capped viewers I chose.

**Metric and guardrail:** Sessions ended because the data ran out. Guardrail: watch-time per user and complaints about quality.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of days a session ends because the data ran out, among users with the meter, compared with a holdout without it; I measure it from session logs.
- **The number and the reason.** Today I guess 14% (I would look it up first). I expect 8%, because seeing the cost and getting lower quality by default saves about half the data, but some viewers will still choose high quality.
- **Who could be hurt, and the stop number.** A viewer who now gets a blurry picture and watches less. I stop if watch time per user falls more than 10%, or quality complaints pass 2% of users, because a fall of more than a tenth means we are trading their enjoyment for their data, and 2% complaints is 20,000 people per million users. I measure it from watch-time logs and in-app complaints.
- **The drop number and the wait.** I drop the idea if the data-ran-out share falls by under 2 points, because under 2 points is a change a viewer would not notice in a month. I wait 6 weeks before judging, because data caps reset monthly, so I need more than one monthly cycle, and 6 weeks gives a month and a half.
- **Direction check.** “Does focusing on viewers with a daily cap work for you, or would you rather I look at people on shared Wi-Fi?”

**Why these were chosen.** *The person:* Viewers who are slow but uncapped wait and do not lose money. Viewers with both problems are harder to separate. A visible cap makes capped viewers anxious, and anxiety drives behaviour that I can change. *The option:* A shows the price before the person spends it, and C lowers the price by default so nobody has to choose each time. B, overnight downloads, helps only people with Wi-Fi time, a narrower group than the capped viewers I chose. *The metric:* The share of days a session ends because the data ran out is the pain itself. Watch time would fall if I simply cut quality, so it is the guardrail and not the goal.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why capped viewers and not people on slow connections?” A cap has a visible price and creates anxiety that drives clear behaviour. A slow connection makes people wait and does not cost them money.
- *Harm.* “Doesn’t a lower quality default make the video worse?” That is the guardrail. I stop if watch time per user falls more than 10% or quality complaints pass 2% of users, which is 20,000 people per million.
- *Cost.* “Why not overnight downloads, which would save the most data?” They help only people with Wi-Fi time, a narrower group than the capped viewers I chose. Premise 2 asks how many hours they have.
- *Number.* “Why 8% and not 0%?” Seeing the cost and getting lower quality by default saves about half the data, but some viewers will still choose high quality.
- *Exists.* “Isn’t there already a quality setting?” As far as I know quality settings exist, and Premium Lite was reported to add downloads and background play in India from March 2026, which I would re-verify. I assume the cost is still shown only after it is spent.
- *Business.* “Why would Google care about people on data caps?” Watch time and goodwill from price-sensitive users, who can then watch what they want and not only what they can afford.

**What to learn:** Show cost to the user before they spend. A hidden price is a pain point.

### 11. Reading practice on a family’s shared phone

**Prompt:** Design a learning product for children in a village where one phone is shared by the family.

**Type and clarify:** Design for a user and, because this exists, check first. Ask whether the phone is at home in the evening, because that sets the usable time. Ask which language the child studies in. Assume evenings, a regional language.

**What exists, and the gap:** \[checked\] Read Along is a free Android app that listens to a child reading aloud and gives feedback, and it works offline after download. It has languages including Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati and Urdu, individual learner profiles, and a web version where speech recognition runs on the device. Sources disagree on the target age, so confirm the current range. Content, profiles and offline use are solved. The gap is the home: who reminds the child, and when.

**User and why:** Split by who is present: child alone, child with an older sibling, child with a parent. Choose child alone in the evening. Without an adult nudge, the habit must carry itself.

**Goal:** A child who shares a family phone practises reading for 15 minutes a day without a parent needed. Google gains a generation that learns on Google’s tools.

**Premises and tests:** (1) The phone is at home at a predictable hour. Ask what time. (2) Parents will encourage daily use if they see progress. Test a weekly message to the parent. (3) A reminder from the phone works better than a reminder from a person. Compare.

**Options and choice:** (A) a teacher dashboard; (B) a reminder tied to when the phone is home, with weekly stars sent to the parent; (C) story packs shared offline by Bluetooth. Choose B. The product exists, so the gap is motivation and timing, not content.

**Step 8, version one and what it gives up.** In: a reading reminder tied to when the phone is at home, and weekly stars sent to the parent. Out for now: the teacher dashboard and offline story packs. It gives up school-led use; I accept that because the gap is motivation and timing, not content, and a reminder fixes timing.

**Metric and guardrail:** Days practised per week. Guardrail: parents’ worry about screen time, and one child dominating the shared phone.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The days practised per week, among children who get the reminder, compared with matched children who do not; I measure it from the app’s session log.
- **The number and the reason.** Today I guess 2 days (I would look it up first). I expect 3.5 days, because a reminder at the right hour adds practice on the days a child forgets, but a phone that leaves with the parent caps the gain.
- **Who could be hurt, and the stop number.** A second child who loses the shared phone, and a parent who worries about screen time. I stop if more than 10% of parents turn the reminder off within 4 weeks, because one parent in ten switching it off means the reminder is a nuisance to the household that has to say yes. I measure it from opt-outs.
- **The drop number and the wait.** I drop the idea if the gain is under half a day a week, because half a day is one extra session in two weeks, too small to change reading. I wait 6 weeks before judging, because the first weeks show novelty, and a child’s habit shows over 6 weeks.
- **Direction check.** “Does focusing on the child at home in the evening work for you, or should I explore the school setting?”

**Why these were chosen.** *The person:* Where an adult is present, the adult supplies the nudge. Where an older sibling is present, the sibling helps. The child alone in the evening has nobody to nudge them, so the habit has to carry itself, and that is where a product can matter. *The option:* Read Along already has content, profiles and offline use, so the gap is motivation and timing and not content. B fixes timing and tells the parent. A depends on schools adopting a dashboard. C is more content, which is not the gap. *The metric:* Days practised per week shows a habit. Minutes would rise if a child simply left the app open. The parent guardrail is there because the phone belongs to the whole household.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the child alone and not the child with a parent?” A parent who is present can nudge. The child alone needs the habit to carry itself.
- *Harm.* “Won’t one child dominate the shared phone?” That is a guardrail, together with parents’ worry about screen time. I stop if more than 10% of parents turn the reminder off within 4 weeks, because the household has to say yes.
- *Cost.* “Why not a teacher dashboard?” It would serve school-led use and needs schools to adopt it. The gap I found is at home, in timing and motivation.
- *Number.* “Why 3.5 days and not 7?” A reminder at the right hour adds practice on the days a child forgets, but the phone leaves with the parent on some days, which caps the gain.
- *Exists.* “Doesn’t Read Along already do this?” As far as I know yes: it listens to a child read aloud, gives feedback, works offline and has several Indian languages and learner profiles. Content is solved, so I design only for the home.
- *Constraint.* “What if the phone is not at home at a fixed hour?” Premise 1 asks what time. The reminder is tied to when the phone is at home, so if there is no pattern there is nothing to tie it to, and I would learn that in the first interviews.

**What to learn:** When the product already exists, the gap is usage, not features.

### 12. Sending money home from a migrant job

**Prompt:** Design a product that helps migrant workers send money to family in villages.

**Type and clarify:** Design for a user in a chain. Ask whether the worker is paid in cash or into a bank account, because cash means the first step is getting money into the system. Ask whether the family’s account is linked to UPI. Assume cash wages and a family account that exists but is rarely used.

**User and why:** Split by pay and frequency: monthly construction workers, weekly domestic workers, seasonal workers. Choose monthly construction workers paid in cash. They send the largest amounts and rely on informal agents.

**Goal:** A worker sends a fixed amount home on payday with no surprise charges, and the family knows it arrived. Google gains payment volume from a segment banks reach badly.

**What exists, and the gap:** \[not checked\] UPI payments are widely used, and informal agents remain common. Assume digital transfer fails at the first step: turning cash into a balance.

**Premises and tests:** (1) Cash wages are why they use agents. Ask five workers how they send money now. (2) Agents charge a visible fee. Ask the total cost per transfer. (3) The family can confirm receipt without help. Call two families.

**Options and choice:** (A) a standing monthly transfer; (B) a confirmation call or message to the family; (C) neighbourhood shops as cash-in points that load the balance and send in one visit. Choose C as the first step, with B on top. A cannot start without a balance.

**Step 8, version one and what it gives up.** In: neighbourhood shops that load a balance and send it in one visit, with a confirmation message to the family. Out for now: standing monthly transfers. It gives up workers who live far from a shop, and the ease of a standing order; I accept that because a standing order cannot start until the worker has a balance, and the shop is how the balance gets loaded.

**Metric and guardrail:** Share of remittances sent through the product, and total cost per transfer. Guardrail: fraud and agent misbehaviour, with a cap on cash-in per day.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of the worker’s remittances sent through the product, and the cost per transfer, among workers who tried it, compared with the same worker’s previous method; I measure it from transfer logs and a survey of 300 workers on what they paid before.
- **The number and the reason.** Today I guess 0% through us, at about 4% cost (I would look it up first). I expect 30% of remittances at 2% cost, because a cheaper send in a shop they already pass will win some transfers, but cash habits and trust in the old agent will keep most.
- **Who could be hurt, and the stop number.** The worker cheated by an agent or a fraudster. I stop if more than 2 in 1,000 transfers are disputed, or complaints repeat about one agent, because money sent home is a month of a family’s budget, so even 2 in 1,000 is two families a day at 1,000 transfers a day. I measure it from dispute reports per agent.
- **The drop number and the wait.** I drop the idea if the cost is not at least 1 point below the old method, because under 1 point on a 4% fee is a saving of one rupee on a hundred, not enough to make a worker change habit. I wait 3 months before judging, because workers send once a month, so I need three paydays to see who comes back.
- **Direction check.** “Does starting with the cash-in step work for you, or should I go deeper on the family’s side?”

**Why these were chosen.** *The person:* Weekly domestic workers and seasonal workers send smaller or irregular sums. Monthly construction workers paid in cash send the largest amounts and rely on informal agents, so a cheaper and safer path matters most to them. *The option:* A standing order cannot start until the worker has a balance, and cash wages mean there is none, so the first broken link is cash-in. C is how the balance gets loaded, and B tells the family it arrived. *The metric:* The share of remittances and the cost per transfer together show whether we win transfers and whether we are cheaper. Installs would show neither. The cost comparison uses a survey, because the old method leaves no record with us.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why construction workers and not domestic workers?” They send the largest amounts, are paid in cash and use informal agents, so both the saving and the gap are biggest.
- *Harm.* “What if an agent cheats a worker?” I stop if more than 2 in 1,000 transfers are disputed, or if complaints repeat about one agent. At 1,000 transfers a day, 2 in 1,000 is two families a day, and the money is a month of a family’s budget.
- *Cost.* “Why not start with a standing monthly transfer? It is the easiest.” It cannot start without a balance, and turning cash into a balance is the broken first link. I add the standing order after cash-in works.
- *Number.* “Why 30% of remittances and not 70%?” A cheaper send at a shop they already pass will win some transfers, but cash habits and trust in the old agent will keep most.
- *Exists.* “Isn’t UPI already widely used?” As far as I know it is, and informal agents remain common. I assume digital transfer fails at the first step, cash into a balance, and I ask five workers how they send money now to check.
- *Constraint.* “What if workers live far from a shop?” They are given up in version one. The five worker interviews would tell me how common that is.

**What to learn:** Find the real first step in the chain. Here it is cash, not an app screen.

## Part 3: Accessibility, children and older adults

Five problems where the user is not like the designer. Google asks about these often, and the rule is to design with the community, not for it.

### 13. Following a group conversation with hearing loss

**Prompt:** Design a product that helps a hard-of-hearing person follow a group conversation.

**Type and clarify:** Design for a user with a disability. Ask whether the person reads captions or uses sign language, because the output changes. Ask whether the setting is quiet or noisy. Assume captions and a family dinner.

**What exists, and the gap:** \[checked\] Live Transcribe is an Android service that captions speech in over 70 languages and dialects. Google built it with Gallaudet University and added a type-back keyboard so the user can reply. Reports mention offline support, but sources disagree, so confirm. \[not checked\] I do not know whether it labels who is speaking. Assume it does not, because one microphone hears everyone.

**User and why:** Split by situation: one-to-one chats, small groups around a table, large rooms. Choose small groups. They are the most common case at home, and one speaker at a time is where a single microphone breaks down.

**Goal:** A hard-of-hearing person follows who said what in a table conversation, without asking people to repeat. Google gains trust in Android accessibility and useful ambient speech technology.

**Premises and tests:** (1) Group conversations fail mainly on who is talking, not on words. Ask five users about their last dinner. (2) Noise at the table lowers accuracy. Test in a real kitchen. (3) Others at the table accept being transcribed. Ask them, because consent is a design constraint.

**Options and choice:** (A) colour-coded speaker labels on the phone; (B) caption glasses, which is hardware; (C) a second screen, such as the TV, showing the captions. Choose A. It uses a phone people already own. B is a later hardware bet.

**Step 8, version one and what it gives up.** In: colour-coded speaker labels on the phone for small table conversations. Out for now: caption glasses and the second screen. It gives up large groups and noisy rooms; I accept that because a phone is the one device they already own, and a table of four is where the need is clearest.

**Metric and guardrail:** Self-reported share of the conversation understood. Guardrail: privacy of other people’s speech, with clear on-screen notice that captioning is on.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The self-reported share of the conversation understood, among users in a week of table conversations, compared with the same users on plain captions; I measure it with a one-tap question after each session.
- **The number and the reason.** Today I guess 60% (I would look it up first). I expect 85%, because labels solve who spoke, which plain captions lose, but crosstalk will still be missed.
- **Who could be hurt, and the stop number.** Other people whose speech is captioned without their knowing. I stop if more than 3% of sessions bring a complaint from a third person, because a complaint from someone who did not choose to be captioned is a privacy harm, and 3% of 100,000 sessions a week is 3,000 people. I measure it from in-app reports, and I keep a notice on screen.
- **The drop number and the wait.** I drop the idea if understanding rises by under 10 points, or users start leaving conversations, because under 10 points is not worth the privacy risk, and leaving conversations would mean the number is lying. I wait 8 weeks before judging, because social habits form slowly, and two months covers several gatherings per user.
- **Direction check.** “Does focusing on small table conversations work for you, or should I look at large rooms such as a classroom?”

**Why these were chosen.** *The person:* In one-to-one chats, plain captions work. In large rooms the problem is a bigger one that needs more than a phone. In small groups around a table, one microphone hears everyone, and who is speaking is exactly where it breaks. *The option:* A uses the phone people already own. B, caption glasses, is hardware and a later bet. C needs a second screen that a family dinner may not have. *The metric:* Self-reported share understood is what the person cares about, and each person can answer it in one tap. Word accuracy would measure the engine and not the conversation.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why small groups and not a classroom?” Small groups at home are the most common case, and one speaker at a time is where a single microphone fails. A classroom is a later step.
- *Harm.* “What about the privacy of the people being captioned?” I keep a notice on the screen, and I stop if more than 3% of sessions bring a complaint from a third person, which at 100,000 sessions a week is 3,000 people.
- *Cost.* “Why not caption glasses?” That is a hardware bet. The phone is the one device they already own.
- *Number.* “Why 85% and not 100%?” Labels solve who spoke, which plain captions lose, but crosstalk will still be missed.
- *Exists.* “Doesn’t Live Transcribe already caption?” As far as I know yes, in over 70 languages and dialects, built with Gallaudet University. I do not know whether it labels who is speaking, and I assume it does not, because one microphone hears everyone.
- *Constraint.* “What if the table is noisy?” Premise 2 says noise lowers accuracy, and I would test in a real kitchen. Noisy rooms are given up in version one.

**What to learn:** Design with the community and respect the people around the user.

### 14. A blind commuter walking to the bus stop

**Prompt:** Design a product that helps a blind person get to the right bus stop and board the right bus alone.

**Type and clarify:** Design for a user with a safety constraint. Ask whether they use a cane or a guide dog, because that decides what hands are free. Ask whether the stop is a pole by the road or a shelter. Assume a cane and a pole.

**What exists, and the gap:** \[checked\] Lookout is an Android app for people who are blind or have low vision. It uses the camera to read text, identify objects and currency, and the core processing runs on the device, so it works without internet. \[not checked\] How precisely Maps guides the last few metres. Say so, and assume it is weakest there.

**User and why:** Split by how much vision remains: no vision, low vision, situational. Choose no vision. If it works for them, it works for the rest.

**Goal:** A blind commuter reaches the correct stop and boards the correct bus independently. Google gains trust and a standard in Maps accessibility.

**Premises and tests:** (1) GPS error is larger than the stop itself near buildings. Walk the route with a tester. (2) The user cannot hold a phone and a cane at once. Ask how they carry things. (3) Bus numbers can be announced reliably \[not checked\]. Ask how drivers and operators handle this.

**Options and choice:** (A) audio and haptic cues through earbuds, hands-free, for the final 50 metres; (B) camera-based bus number reading, which needs a raised phone; (C) beacons at stops, which needs operators. Choose A. It respects the hands-free constraint. B demands a free hand. C needs partners.

**Step 8, version one and what it gives up.** In: audio and haptic cues through earbuds for the last 50 metres, on 20 routes in one city. Out for now: camera reading of bus numbers and stop beacons. It gives up the commuter who needs the bus number read from far away; I accept that because hands-free cues respect that one hand holds a cane or a bag, and they can be tested without a partner.

**Metric and guardrail:** Share of trips ending at the right stop and bus with no help. Guardrail: safety incidents and confusing audio near traffic.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of trips that end at the right stop and bus with no help, among commuters on the 20 routes, compared with the same commuter’s first two weeks without the cues; I measure it from trip logs and a weekly call to 50 commuters.
- **The number and the reason.** Today I guess 65% (I would look it up first). I expect 85%, because the last 50 metres is where most help is needed, but missed buses and crowded stops will stay.
- **Who could be hurt, and the stop number.** A commuter confused by audio near traffic. I stop if any safety incident, or near-miss reports pass 1 in 500 trips, because a safety incident for a blind commuter can be a serious injury, so that line is zero; 1 in 500 at 2,000 trips a day is 4 near-misses a day. I measure it from reports and a follow-up call.
- **The drop number and the wait.** I drop the idea if the gain is under 10 points, hard routes included, because under 10 points, a commuter would not change a daily habit. I wait 8 weeks before judging, because a commute repeats daily, so 8 weeks gives about 40 working days per person.
- **Direction check.** “Does focusing on the last 50 metres work for you, or should I look at the whole journey, hard routes included?”

**Why these were chosen.** *The person:* Low-vision and situational users have some sight to help them. If a design works for a person with no vision, it works for the rest, and the reverse is not true. *The option:* A respects the hands-free limit, because one hand holds a cane. B needs a raised phone, which needs a free hand. C needs operators to put beacons at stops, which needs partners. *The metric:* The share of trips that end at the right stop and bus with no help is the whole journey in one number. GPS accuracy would measure the engine and not the trip. The safety guardrail covers confusing audio near traffic.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why no vision, which is the smaller group?” If it works for a person with no vision it works for people with low vision. If I designed for low vision it might not work for the first group.
- *Harm.* “Could audio near traffic be dangerous?” Yes. I stop on any safety incident, and at near-miss reports above 1 in 500 trips, which at 2,000 trips a day is 4 near-misses a day.
- *Cost.* “Why not read bus numbers with the camera?” It needs a raised phone, which needs a free hand, and one hand holds the cane. It may come later for people who can use it.
- *Number.* “Why 85% and not 100%?” The last 50 metres is where most of the help is needed, but missed buses and crowded stops will stay.
- *Exists.* “Doesn’t Lookout already help?” As far as I know it reads text, objects and currency with the camera, on the device. I do not know how precisely Maps guides the last few metres, and I assume it is weakest there.
- *Constraint.* “What if GPS error is bigger than the stop itself?” That is premise 1, so I walk the route with a tester first. If it is, a cue based on GPS alone cannot work in the last 50 metres, and I would say so and look at beacons with operators.

**What to learn:** The binding constraint is often hands and attention, not information.

### 15. A child stuck on maths homework with no parent who can help

**Prompt:** Design a product that helps a 10-year-old get unstuck on homework when no adult at home can help.

**Type and clarify:** Design for a child, with the parent as the buyer. Ask whether the child studies in English or a regional language. Ask whether they have a phone of their own or share one. Assume a regional language and a shared phone.

**What exists, and the gap:** \[checked\] Guided Learning in Gemini works as a tutor: it gives step-by-step hints and questions instead of only the answer. Google reports India as the top country using it. Access rules for children under 13 \[not checked\]. The gap is the parent: no one knows what the child struggled with, and whether the hint became the answer.

**User and why:** Split by who is stuck: the child who needs a hint, the child who wants the answer, the parent who does not know the topic. Choose the child who needs a hint, with the parent as the second user who must trust it.

**Goal:** A child gets unstuck within five minutes without being handed the answer, and the parent knows what was hard. Google gains parents’ trust for AI in learning, which decides whether schools adopt it.

**Premises and tests:** (1) Parents worry more about cheating than about wrong answers. Ask ten parents. (2) A hint is enough to unstick most children. Watch five children. (3) Parents will read a weekly summary. Test the format.

**Options and choice:** (A) a parent dashboard of concepts that needed hints; (B) matching the hints to the child’s textbook; (C) a teacher view. Choose A. It builds the parent’s trust, which Guided Learning alone does not provide. B is valuable but depends on syllabus data.

**Step 8, version one and what it gives up.** In: a parent dashboard of the concepts that needed hints, for one subject. Out for now: textbook matching and the teacher view. It gives up syllabus alignment across boards; I accept that because the parent’s trust decides whether the child uses it at all, and the dashboard builds that trust.

**Metric and guardrail:** Share of problems the child finishes after a hint without asking for the answer. Guardrail: answer leakage, and any wrong explanation.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of problems the child finishes after a hint without asking for the answer, among children using hints, compared with children using plain answer mode; I measure it from the session log.
- **The number and the reason.** Today I guess 35% (I would look it up first). I expect 60%, because hints keep the child working on the step where they are stuck, but some will still ask for the answer when tired.
- **Who could be hurt, and the stop number.** A child given a wrong explanation, or the answer. I stop if more than 2% of a weekly sample of 200 hints are wrong or give the answer away, because a wrong explanation teaches the wrong method, and 2% of the many thousands of hints a day is hundreds of children. I measure it by reading the weekly sample of 200 hints.
- **The drop number and the wait.** I drop the idea if the gain is under 10 points, or fewer than 20% of parents open the dashboard, because under 10 points means hints help little, and if one parent in five opens the dashboard the trust idea has failed. I wait 8 weeks before judging, because homework is weekly, so 8 weeks gives eight homework cycles.
- **Direction check.** “Does focusing on the parent’s trust work for you, or should I go deeper on the child’s experience?”

**Why these were chosen.** *The person:* The child who wants the answer is not helped by hints. The parent who does not know the topic cannot help directly. The child who needs a hint is where a hint tutor works, and the parent is the second user who decides whether the child keeps using it. *The option:* A builds the parent’s trust, which a hint tutor alone does not provide. B, matching the textbook, is valuable but depends on syllabus data across boards that I do not have. C is a teacher view, and the teacher is not at home. *The metric:* Finishing after a hint without asking for the answer shows that the hint did its job. Hints requested would rise with frustration. A child may finish by guessing, which is why a weekly sample of hints is read for wrong or leaked answers.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why design for the child and the parent, two users?” The buyer and the user differ. The child gets unstuck, and the parent decides whether the child continues. I put the parent’s trust first.
- *Harm.* “What if a hint is wrong or gives the answer away?” I read a weekly sample of 200 hints and stop if more than 2% are wrong or give the answer away, because a wrong method is learned as right.
- *Cost.* “Why not match the child’s textbook first?” It is valuable but depends on syllabus data across boards. The parent’s trust decides whether the child uses the tool at all.
- *Number.* “Why 60% and not 90%?” Hints keep the child working on the step where they are stuck, but a tired child will still ask for the answer.
- *Exists.* “Doesn’t Guided Learning in Gemini already do this?” As far as I know it gives step-by-step hints and Google reports India as the top country using it. The gap is the parent: nobody knows what the child struggled with. I am not sure of the access rules for children under 13.
- *Constraint.* “What if the parent never opens the dashboard?” I drop the idea if fewer than 20% of parents open it, because then the trust idea has failed.

**What to learn:** When the buyer and the user differ, design for both and put the trust feature first.

### 16. Grandparents joining video calls without help

**Prompt:** Design a product that lets grandparents join video calls with grandchildren without anyone helping.

**Type and clarify:** Design for two users. Ask whether the grandparent already owns a smartphone, because software on a phone differs from a new device. Ask whether the grandchildren can set it up remotely. Assume a phone they already own, and a child who can set it up.

**User and why:** Split by skill: can use a phone but not new apps; can answer calls only; cannot use a touch screen. Choose the first group. They can learn, but they forget steps between calls.

**Goal:** A grandparent starts or answers a family video call with a single tap and nothing to remember. Google gains family connection, a daily-use habit and trust across generations.

**What exists, and the gap:** \[not checked\] Video calling apps exist on every phone. In an interview: “As far as I know, apps exist. I’m not sure any treats set-up and daily use as two different people, so I’ll assume the gap is set-up.”

**Premises and tests:** (1) The barrier is remembering steps, not fear. Watch three grandparents try. (2) The child can configure the parent’s phone remotely. Test with two families. (3) Accidental calls would be rare. Check with a pilot.

**Options and choice:** (A) a simplified home screen with family photos as call buttons; (B) set-up done once by the child from their own phone; (C) voice commands. Choose A with B. The setup person and the daily user are different, and the design must split their jobs. C fails in noisy rooms and with accents.

**Step 8, version one and what it gives up.** In: a home screen with three family photos that each start a call in one tap, set up once by the child from their own phone. Out for now: voice commands and auto-answer. It gives up a grandparent who cannot tap at all; I accept that because the two jobs are split, setup is the child’s and the one-tap call is the grandparent’s, and voice fails in noisy rooms.

**Metric and guardrail:** Calls started by the grandparent per week. Guardrail: accidental calls and scam calls, so only approved contacts appear.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The calls started by the grandparent per week, among grandparents with the home screen, compared with the same grandparents’ first two weeks before it; I measure it from call logs.
- **The number and the reason.** Today I guess 1 call (I would look it up first). I expect 3 calls, because one tap removes the barrier, and a family usually has a few natural call times a week.
- **Who could be hurt, and the stop number.** A grandparent who makes accidental calls or gets scam calls. I stop if more than 1% of calls are accidental, or any call arrives from outside the approved list, because one accidental call in a hundred makes a grandparent afraid to touch the screen, and a scam call to this group can cost savings, so the second line is zero. I measure it from call logs and the approved list.
- **The drop number and the wait.** I drop the idea if calls started are under 1.5 a week, because 1.5 is half the gain I expect, and below it the screen has changed little. I wait 6 weeks before judging, because family call habits are weekly, so 6 weeks gives six cycles.
- **Direction check.** “Does starting with one-tap calls and a child-led set-up work for you, or should I explore voice?”

**Why these were chosen.** *The person:* Someone who can only answer calls needs something else, and someone who cannot use a touch screen needs a different device. The first group can use a phone but forgets steps between calls, which a single tap fixes. *The option:* A with B splits the two jobs: the child sets up once, and the grandparent taps daily. C, voice, fails in noisy rooms and with accents. *The metric:* Calls started by the grandparent shows independence. Calls received would count the family’s effort and not the grandparent’s. The approved-contact guardrail covers scam calls.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why two users?” Setting up and using daily are different jobs done by different people. I design both.
- *Harm.* “What about accidental and scam calls?” Only approved contacts appear. I stop if more than 1% of calls are accidental, or if any call arrives from outside the approved list. The second is zero, because a scam call to this group can cost savings.
- *Cost.* “Why not voice?” Voice fails in noisy rooms and with accents. It could come later.
- *Number.* “Why 3 calls a week and not 7?” One tap removes the barrier, and a family usually has a few natural call times a week.
- *Exists.* “Don’t video calling apps already exist on every phone?” As far as I know they do. I am not sure any treats set-up and daily use as two different people, so I assume the gap is set-up.
- *Constraint.* “What if the grandparent cannot tap at all?” They are given up in version one. That is a different product.

**What to learn:** Two users with different jobs: the one who sets up and the one who uses daily.

### 17. Parents and teenagers agreeing on phone use

**Prompt:** Design a product that helps a parent and a teenager agree on healthy phone use.

**Type and clarify:** Design for two users in conflict. Ask whether the problem is the amount of time or the content, because limits address time and filters address content. Ask whether the teen shares the phone. Assume time, with a teen who has their own phone.

**What exists, and the gap:** \[checked\] Family Link already offers screen time limits, per-app limits, bonus time, School time, and Bedtime and Take a Break reminders that parents can customise. It also shows location and parent-managed contacts on Android. Controls are solved. The gap is the argument: limits set by a parent create a fight.

**User and why:** Split by relationship: cooperative pairs, conflict-prone pairs, teens already hiding use. Choose conflict-prone pairs. Tools help least there, and every added limit adds conflict.

**Goal:** A parent and a teenager agree on phone rules both accept and rarely argue about them. Google gains trust from families, which protects Android and YouTube.

**Premises and tests:** (1) Teens accept limits they help set. Ask ten teens. (2) Parents want visibility more than control. Ask ten parents. (3) Both will use a shared screen. Test with five families.

**Options and choice:** (A) stricter limits, which exist; (B) a shared agreement where the teen proposes limits, earns flexibility with kept promises, and both see the same data; (C) a teen-only insight view. Choose B. It moves the product from control to negotiation. C helps the teen but leaves parents out.

**Step 8, version one and what it gives up.** In: one rule, one week, one shared screen that both parent and teenager see, with the teenager proposing the limit. Out for now: the teen-only view. It gives up the strict control some parents want; I accept that because a parent who is left out goes back to control, so both must see the same screen.

**Metric and guardrail:** Weekly count of rule-change requests and self-reported conflict. Guardrail: teens bypassing the product, and privacy of teen data.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The self-reported phone arguments per week, among families using it, compared with families on plain limits; I measure it from a two-question weekly survey sent to parent and teenager separately.
- **The number and the reason.** Today I guess 4 a week (I would look it up first). I expect 2 a week, because a limit the teenager proposed is argued about less, but one rule cannot settle every disagreement, while plain limits should fall only to 3.
- **Who could be hurt, and the stop number.** The teenager who bypasses the product, or whose data is exposed. I stop if more than 25% of teenagers remove it within 4 weeks, or any leak of teen data, because one in four removing it means the shared screen is felt as surveillance, and any leak of a young person’s data is a harm I could not defend. I measure it from removals and the security log.
- **The drop number and the wait.** I drop the idea if arguments are no lower than in the comparison group, because if plain limits do as well, the shared screen adds nothing. I wait 8 weeks before judging, because family rules play out over school weeks, and 8 weeks covers an exam period too.
- **Direction check.** “Does a shared agreement rather than stricter control work for you, or should I look at what teenagers want alone?”

**Why these were chosen.** *The person:* Cooperative pairs need little help. Teens who already hide their use need a different product. Conflict-prone pairs gain the least from tools, because every added limit adds conflict, so a gain there is a real gain. *The option:* A, stricter limits, exists already in Family Link. B moves from control to negotiation. C helps the teen but leaves the parent out, and a parent who is left out goes back to control. *The metric:* Arguments per week is what the family feels. Screen time would measure the limit and not the agreement. It is self-reported, so I ask the parent and the teenager separately.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why conflict-prone pairs, who are the hardest?” Controls help them least and each limit adds conflict, so a gain is a real gain. Cooperative pairs would improve anyway.
- *Harm.* “What if teenagers feel watched and leave?” I stop if more than 25% remove it within 4 weeks, because that means it feels like surveillance, and on any leak of a young person’s data.
- *Cost.* “Parents want control. Why only one rule for one week?” A parent who is left out goes back to strict control. One rule makes the agreement easy to test.
- *Number.* “Why 2 arguments a week and not 0?” A limit the teenager proposed is argued about less, but one rule cannot settle every disagreement. Plain limits should fall only to 3.
- *Exists.* “Doesn’t Family Link already do this?” As far as I know it offers screen time limits, bonus time, School time, Bedtime reminders and location. Controls are solved, and the gap is the argument.
- *Constraint.* “What if the teenager shares the phone?” I assumed their own phone. A shared phone changes who the rule applies to, so I would treat it as a different segment.

**What to learn:** When controls already exist, the gap is the relationship.

## Part 4: Improving products Google already ships

Six “improve X” problems. Three of them are your own goals from Drill 3, solved properly. The rule: diagnose the gap before you propose a feature.

### 18. Google Meet for people who miss meetings

**Prompt:** Improve Google Meet for people who miss meetings. (Your Drill 3 goal 3.)

**Type and clarify:** Improve an existing product. Ask whether the person missed it by accident or by choice, because accident needs a recap and choice needs a filter. Ask whether notes were taken. Assume they skipped it by choice because they thought it did not concern them.

**What exists, and the gap:** \[checked\] “Take notes for me” writes notes into a Google Doc with action items, and “Summary so far” catches up latecomers. Ask Gemini in Meet lets a person privately ask what they missed, but cannot answer about discussion before they joined unless notes were already on. It works in eight spoken languages (English, French, German, Italian, Japanese, Korean, Portuguese, Spanish), one per meeting. Hindi is not on the list. Access needs an eligible Workspace edition or Google AI plan. In June 2026 Google extended it to AI Pro and Ultra subscribers on web and mobile, and it works for in-person meetings. So your goal is largely served for those with the plan, in those languages, when someone turned notes on. Three gaps remain: notes are off in many meetings, Indian-language meetings are not covered, and a summary is not an answer to “does anything need me?”

**User and why:** Split by reason for missing: late, absent and needed, absent by choice. Choose absent by choice. Their question is narrow (“is anything for me?”), and a full summary costs them the time they saved.

**Goal:** A person who skipped a meeting knows within two minutes whether anything requires their action. Google gains daily stickiness for Meet and Gemini in the workplace.

**Premises and tests:** (1) Skippers mainly want to know if they are affected. Ask ten colleagues what they check afterwards. (2) Mentions of their name, tasks and decisions in their area are enough to judge. Test against past meetings. (3) Notes will exist. Check how often notes are on by default.

**Options and choice:** (A) a better general summary, which exists; (B) a personalised digest limited to what affects me: my name, my tasks, decisions in my area; (C) record everything by default. Choose B. A already exists. C raises consent and retention issues.

**Step 8, version one and what it gives up.** In: a digest of what affects me (my name, my tasks, decisions in my area), three items at most, English only, for meetings where notes are on. Out for now: record-everything and a general summary. It gives up the rest of the meeting; I accept that because the person asked only whether anything needs them, and a short personal answer is the one a general summary does not give.

**Metric and guardrail:** Share of digests opened and acted on. The guardrail is the key one: a false “nothing for you” costs far more than a false “look at this”. Bias toward showing too much, and measure misses.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of digests opened and acted on, among people who missed a meeting, compared with the ordinary summary for the same people; I measure it from open and click logs.
- **The number and the reason.** Today I guess 20% (I would look it up first). I expect 40%, because a digest limited to me is more relevant than a summary of everyone, but many missed meetings truly need nothing.
- **Who could be hurt, and the stop number.** A person told ‘nothing for you’ who then misses a task. I stop if more than 2% of digests miss an item assigned to the person, because a missed task costs a deadline and trust, and 2% of 100,000 digests a week is 2,000 people. I measure it by checking the digests against the action items of 300 meetings every week.
- **The drop number and the wait.** I drop the idea if acted-on is under 25%, or misses pass 5%, because under 25% is barely better than the 20% of the summary, and 5% misses means the digest cannot be trusted. I wait 6 weeks before judging, because people miss a meeting a few times a month, so 6 weeks gives each person several digests.
- **Direction check.** “Does a personal digest rather than a general summary work for you, or should I look at recording?”

**Why these were chosen.** *The person:* A latecomer is served by Summary so far. A person who is absent and needed will read everything anyway. The person who skipped by choice asks one narrow question, is anything for me, and a full summary costs them the time they saved. *The option:* A, a better general summary, already exists. C, recording everything, raises consent and retention issues. B answers the narrow question with my name, my tasks and decisions in my area. *The metric:* Opened and acted on shows the digest was relevant. Opens alone would rise with curiosity. The errors are not equal: a false ‘nothing for you’ costs more than a false ‘look at this’, so I set the threshold on purpose and measure misses.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the person who skipped by choice?” They ask one narrow question, is anything for me, and a full summary costs them the time they saved.
- *Harm.* “What if the digest says nothing for me and there was something?” That is the worse error. I check digests against the action items of 300 meetings every week and stop if more than 2% miss an assigned item, which at 100,000 digests a week is 2,000 people.
- *Cost.* “Why lean toward showing too much?” A false ‘look at this’ costs a minute. A false ‘nothing for you’ costs a task and trust, so I bias toward showing.
- *Number.* “Why 40% and not 80%?” A digest limited to me is more relevant than a summary of everyone, but many missed meetings truly need nothing.
- *Exists.* “Doesn’t Meet already take notes?” As far as I know yes. Take notes for me writes notes with action items and Summary so far catches up latecomers. But notes are off in many meetings, Hindi is not on the list of languages, and a summary is not an answer to whether anything needs me.
- *Constraint.* “What if notes were not turned on?” Then there is nothing to build the digest from, and version one covers only meetings where notes are on. Premise 3 asks how often they are on by default.

**What to learn:** Notice asymmetric error costs. One kind of wrong is worse than the other, so set the threshold on purpose.

### 19. Google Maps for Bengaluru bus commuters

**Prompt:** Improve Google Maps for people who commute by public bus in Bengaluru. (Your Drill 1 and Drill 3 goal 4.)

**Type and clarify:** Improve an existing product. Ask whether the target is the morning trip, the evening trip, or both, because crowding and certainty differ. Ask whether they can sit. Assume office commuters, with the evening return as the hard part.

**What exists, and the gap:** \[checked earlier, re-verify\] Live bus times in Bengaluru were reported from 2019. \[not checked\] Today’s coverage and any crowding data. Say so, and assume ETA exists, seat availability does not.

**User and why:** Split by the commute itself: seated, standing in a crowd, long wait at the stop. Choose the evening, standing, long-wait commuter. Their pain is certainty and comfort, not boredom.

**Goal:** A commuter leaving the office knows which bus gets them home soonest and whether they will have a seat. Google gains daily use of Maps and transit data.

**Premises and tests:** (1) Waiting time matters more than the ride. Ask ten commuters to split their frustration. (2) Seat availability matters more than ETA after a long day. Ask which they would pay attention to. (3) Standing in a crowd means no one can watch video. This is the premise your earlier answer needed. Ask how many commuters actually have both hands free and a seat.

**Options and choice:** (A) a “leave now or wait ten minutes” nudge using existing ETAs; (B) crowd level from rider reports; (C) bus versus metro versus cab with cost. Choose A first. It needs only data Maps already has. B follows once A shows people act on nudges. Use your commute-learning idea later, only for the seated segment.

**Step 8, version one and what it gives up.** In: a ‘leave now or wait ten minutes’ nudge built on the arrival times Maps already has. Out for now: crowd levels and the bus, metro or cab comparison. It gives up the seat question; I accept that because the arrival times exist today, while crowd data has no source yet.

**Metric and guardrail:** Median wait at the stop. Guardrail: a wrong ETA that makes a commuter miss the bus ends trust quickly.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median wait at the stop, among commuters who got the nudge, compared with commuters on the same routes who did not; I measure it from trip logs.
- **The number and the reason.** Today I guess 9 minutes (I would look it up first). I expect 6 minutes, because the nudge cuts the time standing at a stop but cannot make buses come, so the saving is about a third, not half.
- **Who could be hurt, and the stop number.** A commuter who misses a bus because a time was wrong. I stop if more than 3% of nudges end in a wait more than 5 minutes longer than promised, because at 500,000 nudges a day that is 15,000 commuters let down daily, which would end trust in the nudge. I measure it from trip logs.
- **The drop number and the wait.** I drop the idea if the gain is under 1 minute, because a minute off a 9-minute wait is not something a commuter would notice. I wait 8 weeks before judging, because bus timing differs between weekdays, weekends and rain, so I need two full cycles of weeks.
- **Direction check.** “Does focusing on the wait at the stop work for you, or should I look at the seat and the crowd instead?”

**Why these were chosen.** *The person:* A seated commuter can use the time, which is where my earlier video idea would fit. The standing evening commuter with a long wait has a pain in certainty and comfort, not boredom. *The option:* A needs only the arrival times Maps already has. B, crowd level from rider reports, has no source yet. C compares modes and does not fix the wait. *The metric:* Median wait at the stop is what the commuter feels. Nudges seen would rise with no change. A wrong ETA that makes a commuter miss the bus ends trust quickly, so it is the guardrail.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the standing evening commuter?” Their pain is certainty and comfort. A seated commuter could watch a video, but a person standing in a crowd cannot.
- *Harm.* “What if the arrival time is wrong?” I stop if more than 3% of nudges end in a wait more than 5 minutes longer than promised, which at 500,000 nudges a day is 15,000 commuters let down daily.
- *Cost.* “Why not show crowd levels?” There is no source of crowd data yet. Arrival times exist today.
- *Number.* “Why 6 minutes and not 4?” The nudge cuts the time standing at a stop but cannot make buses come, so the saving is about a third and not a half.
- *Exists.* “Doesn’t Maps already show bus times?” Live bus times in Bengaluru were reported from 2019, which I would re-verify. I do not know today’s coverage or any crowding data, and I assume arrival times exist and seat availability does not.
- *Constraint.* “What if live times are missing on many routes?” Then the nudge cannot cover them. I would count coverage first and start with the routes that have live data.

**What to learn:** An idea must pass the “can they actually use it there?” test. Standing on a crowded bus cannot watch a video.

### 20. Google Photos for people with 20,000 photos

**Prompt:** Improve Google Photos for people with thousands of unorganised photos.

**Type and clarify:** Improve an existing product. Ask whether the pain is finding photos, storage, or the guilt of mess, because each wants a different fix. Assume finding and guilt, with storage a trigger.

**What exists, and the gap:** \[checked\] Photos groups similar shots into stacks and sorts screenshots and document photos into albums. Ask Photos, an experimental Gemini-powered search, is available in select countries and languages. Reports from app code suggest bulk clean-up commands may come, but Google has not announced them, so do not rely on that. The gap is the user who never organises and will not start.

**User and why:** Split by habit: organisers, people who take many photos and never sort, people who only keep screenshots. Choose the never-sort group. They are the largest and no tool asks them to change behaviour.

**Goal:** A person with thousands of photos can find or relive a moment without ever organising. Google gains retention and storage plan upgrades with consent.

**Premises and tests:** (1) These users will not organise even with help. Ask whether they ever opened albums. (2) They will spend two minutes a month on a swipe. Test with a pilot. (3) Deleted photos are recoverable, which makes them willing. Check how they feel about trash.

**Options and choice:** (A) clean-up suggestions; (B) an automatic “year in review” story; (C) a monthly two-minute “keep or toss” swipe of 20 low-value shots. Choose C. It turns organisation into a by-product of a small habit. B is a delight but not a fix.

**Step 8, version one and what it gives up.** In: one two-minute monthly swipe of 20 low-value photos, with Trash by default. Out for now: the year-in-review and fully automatic clean-up. It gives up the delight of highlights and the zero-effort option; I accept that because a small habit turns organising into a by-product, and the Trash default keeps it safe.

**Metric and guardrail:** Storage freed per user, and whether they come back next month. Guardrail: accidental deletion. Everything goes to Trash first and is recoverable.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The storage freed per user and the share who return next month, among users shown the swipe, compared with users shown the plain clean-up suggestion; I measure it from deletion and return logs.
- **The number and the reason.** Today I guess 150 MB and 15% (I would look it up first). I expect 400 MB and 40%, because a swipe is a smaller ask than a clean-up, so more people finish it, but a monthly habit will lose many by month three.
- **Who could be hurt, and the stop number.** A person who deletes a photo that mattered. I stop if restores from Trash pass 2% of deleted photos, because a restore means a person regretted a delete, and above 2% means the swipe pushes people too fast; at 10 million deletes a month that is 200,000 regretted photos. I measure it from restore logs.
- **The drop number and the wait.** I drop the idea if the return rate is under 20%, because under 20% is barely better than the 15% of plain suggestions. I wait 3 months before judging, because the habit is monthly, so I need three cycles.
- **Direction check.** “Does a small monthly habit rather than automatic clean-up work for you, or should I look at highlights?”

**Why these were chosen.** *The person:* Organisers already do the work. People who only keep screenshots have a narrow problem. The never-sort group is the largest, and no tool asks them to change behaviour, so a small habit is the right size of ask. *The option:* C turns organising into a by-product of a small habit. A, clean-up suggestions, asks for a decision that this group will not make. B, a year in review, is a delight and not a fix. *The metric:* Storage freed with the share who return next month shows that it did something and was repeated. Storage alone would reward a one-off purge. Restores from Trash tell me whether the swipe pushes people too fast.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why people who never organise?” They are the largest group, and every other tool asks them to change behaviour.
- *Harm.* “What if someone deletes a photo that mattered?” Everything goes to Trash first and can be restored. I stop if restores pass 2% of deleted photos, which at 10 million deletes a month is 200,000 regretted photos.
- *Cost.* “Why not make clean-up fully automatic?” Zero effort is attractive, but deleting without the person’s say is the harm I am avoiding. The swipe keeps the person in control.
- *Number.* “Why 40% returning and not 80%?” A swipe is a smaller ask than a clean-up, so more people finish it, but a monthly habit will lose many by month three.
- *Exists.* “Doesn’t Photos already clean up?” As far as I know it groups similar shots into stacks and sorts screenshots and document photos into albums. Reports from app code suggest bulk clean-up may come, but Google has not announced it, so I do not rely on it.
- *Business.* “How does this help Google?” Retention, and storage plan upgrades with the person’s consent.

**What to learn:** Make the destructive action reversible.

### 21. Gmail for people drowning in newsletters

**Prompt:** Improve Gmail for people who subscribe to dozens of newsletters and read few.

**Type and clarify:** Improve an existing product. Ask whether they want to read some of them or none, because that sets the default. Assume a few matter and most are noise.

**What exists, and the gap:** \[not checked\] Gmail has unsubscribe prompts and AI summaries. This is the place to practise the sentence: “As far as I know, Gmail suggests unsubscribing from senders. I’m not sure of today’s state, so I’ll assume it asks people to decide one email at a time.” The gap is that deciding costs effort.

**User and why:** Split by reading behaviour: read most, read some, read none. Choose read some. They have both the need and the guilt.

**Goal:** A person subscribed to many newsletters reads the few that matter and stops seeing the rest, without sorting by hand. Google gains a cleaner inbox and trust in Gmail’s AI.

**Premises and tests:** (1) Most newsletters go unread. Check read rates in a pilot. (2) People trust an automatic rule if they can undo it. Test with a mock. (3) A few newsletters are valued strongly. Ask which ones they would miss.

**Options and choice:** (A) bulk unsubscribe; (B) one daily digest of all newsletters; (C) automatically move newsletters unread for 60 days out of the inbox, with an undo and a weekly note. Choose C. It acts by default but is reversible. B still adds to the pile.

**Step 8, version one and what it gives up.** In: newsletters unread for 60 days moved out of the inbox, a weekly note of what moved and a one-tap undo. Out for now: bulk unsubscribe and the daily digest. It gives up people who want to decide each one; I accept that because the default acts for people who will not sort by hand, and undo keeps it reversible.

**Metric and guardrail:** Unread newsletter count and read rate of the ones kept. Guardrail: missed important mail. Make the threshold conservative and show what moved.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The read rate of the newsletters kept, among users with the feature, compared with users offered only bulk unsubscribe; I measure it from read logs.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 45%, because removing the ones nobody reads leaves the ones people want, so the read rate of the rest should rise by about half.
- **Who could be hurt, and the stop number.** A person whose important mail is moved. I stop if undo is used on more than 3% of moved messages, because undo means we moved something a person wanted; at 20 million messages moved a week, 3% is 600,000 wrong moves. I measure it from undo logs.
- **The drop number and the wait.** I drop the idea if the read rate has not risen by 5 points, because under 5 points the inbox looks the same to people. I wait 6 weeks before judging, because the existing backlog moves on day one, and 6 weeks covers six weekly notes.
- **Direction check.** “Does moving unread newsletters by default, with undo, work for you, or should I look at bulk unsubscribe?”

**Why these were chosen.** *The person:* People who read most have little noise. People who read none can ignore the lot. People who read some have both the need and the guilt, and a default can protect the few they value. *The option:* C acts by default and can be undone. A, bulk unsubscribe, asks a tired person to decide sender by sender. B, a daily digest, still adds one more thing to the pile. *The metric:* The read rate of the newsletters that are kept shows that I removed noise and not value. The unread count alone would fall if I moved everything. Undo is the signal that something wanted was moved.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why people who read some?” They have both the need and the guilt, and they will notice if something they value disappears.
- *Harm.* “What if an important newsletter is moved?” A weekly note shows what moved, with a one-tap undo. I stop if undo is used on more than 3% of moved messages, which at 20 million moved a week is 600,000 wrong moves.
- *Cost.* “Why not just offer bulk unsubscribe?” It asks a tired person to decide on each sender. A default with undo acts for them and can be reversed.
- *Number.* “Why 45% and not 70%?” Removing the ones nobody reads leaves the ones people want, so the read rate of the rest should rise by about half.
- *Exists.* “Doesn’t Gmail already suggest unsubscribing?” As far as I know it does, and it has AI summaries. I am not sure of today’s state, so I assume it asks people to decide one email at a time.
- *Constraint.* “Why 60 days of unread before a newsletter moves?” It keeps the threshold conservative, so that important mail is rarely moved, and the weekly note shows what moved. I would adjust it from the undo logs.

**What to learn:** Defaults beat decisions when the user is tired. Pair the default with an undo.

### 22. Google Translate when the network is weak

**Prompt:** Improve Google Translate for people with a weak mobile network. (Your Drill 3 goal 2.)

**Type and clarify:** Improve an existing product. Ask whether the network is weak or absent, because they fail in different ways. Ask whether the user planned ahead. Assume weak and unplanned.

**What exists, and the gap:** \[checked\] Translate lets people download languages for offline use, around 35 to 45 MB each, and by default the download needs Wi-Fi. It added offline transliteration for Indian languages including Bengali, Gujarati, Kannada, Marathi, Tamil and Telugu. So your goal is already solved for someone who downloaded the pack beforehand. The gap is discovery (nobody knows to download), and the weak-but-not-zero state, where online translation hangs and offline is not used.

**User and why:** Split by situation: travellers abroad, domestic migrants in a new language region, people in low-coverage areas. Choose domestic migrants. They are a large group in India, they often need it suddenly, and they rarely plan.

**Goal:** A person who suddenly needs a translation gets one even when their signal drops, without having prepared. Google gains reliability in the moment of need.

**Premises and tests:** (1) People do not know about offline packs. Ask ten users. (2) Weak signal is worse than none because the app waits. Test on a throttled connection. (3) Storage is acceptable for one or two packs. Check device storage in the target group.

**Options and choice:** (A) a prompt when they travel to a new language region: “Download Marathi, 40 MB?”; (B) switching to the offline model automatically when the network is slow; (C) smaller, compressed packs. Choose B, with A as prevention. B fixes the actual failure. A needs location permission.

**Step 8, version one and what it gives up.** In: an automatic switch to an offline pack already on the phone after a timeout, with a small label saying ‘translated offline’. Out for now: the travel-time download prompt and smaller packs. It gives up first-time use of a language with no pack downloaded; I accept that because it fixes the actual failure, the hang, while the prompt needs location permission and an action from the user.

**Metric and guardrail:** Share of translation attempts that fail or time out on a weak network. Guardrail: quality drop in offline mode, and storage complaints.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of translation attempts that fail or time out on a weak network, among users with the fallback, compared with the same users before it; I measure it from request logs.
- **The number and the reason.** Today I guess 15% (I would look it up first). I expect 4%, because for languages with a pack on the phone the fallback removes almost every timeout, but not for languages without a pack.
- **Who could be hurt, and the stop number.** A traveller who gets a worse translation because the fallback fired on a good network. I stop if the fallback fires on over 2% of good-network attempts, or quality ratings there drop more than 3%, because a worse translation where the network was fine is a regression people feel, and 2% of 50 million good attempts a day is a million worse translations. I measure it from network-quality tags on requests and from quality ratings.
- **The drop number and the wait.** I drop the idea if failures are not under 10%, because from 15% to above 10% is a gain of under a third, not worth the storage cost. I wait 6 weeks before judging, because weak networks come and go with travel, so I need enough weeks for users to hit one several times.
- **Direction check.** “Does fixing the hang with an offline fallback work for you, or should I look at prompting downloads?”

**Why these were chosen.** *The person:* Travellers abroad can plan ahead. People in low-coverage areas are many but varied. Domestic migrants are a large group in India, they need a translation suddenly, and they rarely plan. *The option:* B fixes the actual failure, the hang. A needs location permission and an action from someone who does not plan, so it is prevention and not the fix. C, smaller packs, does not change the hang. *The metric:* The share of attempts that fail or time out on a weak network is exactly the failure. Total translations would not show it. The good-network guardrail catches a fallback that fires when it should not.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why domestic migrants?” They are a large group in India, they often need a translation suddenly, and they rarely plan.
- *Harm.* “What if the fallback makes a good-network translation worse?” I stop if the fallback fires on more than 2% of good-network attempts, or quality ratings there drop more than 3%, because 2% of 50 million attempts a day is a million worse translations.
- *Cost.* “Why not just prompt people to download packs?” It needs location permission and an action from someone who does not plan. It stays as the prevention step.
- *Number.* “Why 4% and not 0%?” For languages with a pack on the phone the fallback removes almost every timeout, but not for languages without a pack.
- *Exists.* “Doesn’t Translate already work offline?” As far as I know it does, with packs of around 35 to 45 MB that download over Wi-Fi by default. So the goal is solved for someone who downloaded a pack beforehand. The gap is discovery and the weak-but-not-zero state.
- *Constraint.* “What about phone storage?” Premise 3 checks device storage in the target group for one or two packs. If storage is short, smaller packs, option C, matter more.

**What to learn:** “Weak” and “none” are different problems. Name the state that is not served.

### 23. YouTube for people who want to learn a skill

**Prompt:** Improve YouTube for people who want to learn a skill in 30 days. (Your Drill 1 idea, rebuilt.)

**Type and clarify:** Improve an existing product. Ask whether they want a skill for a job, a hobby or school, because pressure and evidence differ. Assume a job skill.

**What exists, and the gap:** \[not checked\] YouTube holds a large amount of tutorial content and playlists. I recall a Courses feature that was tested, but I am not sure of its status, so I will not build on it. Assume the gap is sequence and proof, not content.

**User and why:** Split by intent: casual curiosity, goal-driven learners with a deadline, professionals upskilling. Choose goal-driven learners. They need structure, and they notice when it is missing.

**Goal:** A learner picks up a job skill in 30 days with a clear path and evidence that they can do it. Google gains watch-time with purpose and a stronger case for YouTube against paid course sites.

**Premises and tests:** (1) The problem is order and quality, not the lack of videos. Ask ten learners how they chose what to watch next. (2) Learners will take a short quiz. Test with a mock. (3) Creators will tag their videos by level. Ask five creators.

**Options and choice:** (A) curated playlists; (B) a learning path with checkpoints and a short quiz at the end of each week; (C) live cohorts with creators. Choose B. YouTube already has the content, and the missing pieces are sequence and proof. C needs creators to commit.

**Step 8, version one and what it gives up.** In: one skill, four weeks, four quizzes and a fixed pass bar. Out for now: live cohorts and plain playlists. It gives up creator-led, social learning; I accept that because the missing parts are order and proof, and a quiz supplies proof from content that already exists.

**Metric and guardrail:** Share of learners who finish week four and pass the final check. Guardrail: low-quality or misleading videos in the path.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of learners who finish week four and pass the final check, among learners who started, compared with learners who follow a plain playlist for the same skill; I measure it from the quiz and completion logs.
- **The number and the reason.** Today I guess 8% (I would look it up first). I expect 25%, because a path with checkpoints keeps people going, but most learners still drop out after week one, so the gain is about three times, not ten.
- **Who could be hurt, and the stop number.** A learner taught something wrong by a bad video in the path. I stop if more than 2% of the 100 videos reviewed each week fail the quality check, because a path sends the same videos to every learner on it, so one bad video reaches all of them. I measure it by reviewing a sample of 100 videos each week.
- **The drop number and the wait.** I drop the idea if the pass share is under 12%, because under 12% is barely above the 8% of a playlist. I wait 8 weeks before judging, because the path itself takes four weeks, so I need a second four weeks for the next group to finish.
- **Direction check.** “Does a path with weekly quizzes work for you, or should I look at live cohorts?”

**Why these were chosen.** *The person:* Casual learners have no deadline, and professionals upskilling have many paid courses. Goal-driven learners need structure and notice when it is missing. *The option:* B builds structure around content that already exists. A, curated playlists, is the comparison group, so it cannot be the product. C needs creators to commit. *The metric:* Finishing week four and passing the final check is proof. Watch time would count hours of aimless viewing. The weekly review of videos in the path covers the harm of a bad video.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why goal-driven learners?” They have a deadline and need order and proof, and they notice when either is missing.
- *Harm.* “What if a bad video is in the path?” A path sends the same videos to every learner, so one bad video reaches all of them. I review 100 videos every week and stop if more than 2% fail the quality check.
- *Cost.* “Why not live cohorts with creators?” They need creators to commit. The missing pieces are order and proof, and a quiz supplies proof from content that already exists.
- *Number.* “Why 25% and not 50%?” A path with checkpoints keeps people going, but most learners still drop out after week one, so the gain is about three times and not ten.
- *Exists.* “Doesn’t YouTube already have courses?” I recall a Courses feature that was tested, but I am not sure of its status, so I do not build on it. I assume the gap is sequence and proof and not content.
- *Business.* “How does this help Google?” Watch time with purpose, and a stronger case for YouTube against paid course sites.

**What to learn:** When the content exists, build the structure around it.

## Part 5: New products, AI and hardware

Five open-ended problems with no product to extend. Here the hard part is choosing a small first version.

### 24. An alarm for people who cannot wake up

**Prompt:** Design a product for people who cannot wake up on time.

**Type and clarify:** Design a new product. Ask whether the problem is too little sleep or the act of getting up, because the first needs a bedtime fix and the second a wake-up fix. Ask whether they own a wearable. Assume they sleep enough but snooze repeatedly, and own a phone only.

**User and why:** Split by cause: late-night habits, heavy sleepers, shift workers. Choose heavy sleepers who snooze and arrive late. The need is clear and measurable (snooze count), and the first version needs no wearable.

**Goal:** A heavy sleeper gets out of bed on the first alarm. Google gains a daily morning touchpoint on the phone.

**What exists, and the gap:** \[not checked\] Phones have alarms with snooze, and some track sleep. In an interview: “As far as I know, alarms are loud and repeatable. I’m not sure any of them requires me to be awake, so I’ll assume the gap is the confirmation of being awake.”

**Premises and tests:** (1) Heavy sleepers can be woken but fall back. Ask how many snoozes they use. (2) A gradual light and sound ramp wakes them better than a loud tone. Test for a week. (3) A small task would keep them up. Ask whether they would accept it.

**Options and choice:** (A) a louder alarm; (B) a gradual ramp that starts 20 minutes before, then asks for a small action such as a one-line answer; (C) a hardware light that senses sleep stage. Choose B on the phone. C needs a wearable and hardware cost, so test whether B works first.

**Step 8, version one and what it gives up.** In: a 20-minute ramp, then one question to answer, with an opt-out that is easy to see. Out for now: the hardware light and a louder alarm. It gives up people who need a loud alarm to wake; I accept that because a louder alarm is the obvious answer and the one most likely to exist, and the ramp tests a new idea on the phone with no hardware.

**Metric and guardrail:** Snoozes per morning, and share arriving on time. Guardrail: sleep quality and opt-outs after a week. An alarm people disable has failed.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The snoozes per morning, among users of the ramp, compared with the same users before, and users of a standard alarm; I measure it from alarm logs.
- **The number and the reason.** Today I guess 3 (I would look it up first). I expect 1.5, because a gentle ramp wakes people before the loud moment and the question makes them think, but a very heavy sleeper will still snooze once.
- **Who could be hurt, and the stop number.** A heavy sleeper who misses work. I stop if opt-outs pass 25% in week one, or missed wake-ups pass 2% of mornings, because one in four opting out means the ramp is felt as a nuisance, and 2% is about one missed morning in two months, which a person would blame on us. I measure it from logs and a one-tap check each morning.
- **The drop number and the wait.** I drop the idea if snoozes are not under 2.5, because from 3 down to 2.5 is half a snooze, not worth changing someone’s morning. I wait 4 weeks before judging, because a sleep habit settles in about three weeks, so 4 weeks shows the new pattern.
- **Direction check.** “Does a gradual ramp on the phone work for you, or should I look at hardware?”

**Why these were chosen.** *The person:* Late-night habits need a bedtime fix, and shift workers need something for their schedule. Heavy sleepers who snooze have a clear, measurable need, the snooze count, and version one needs no wearable. *The option:* A louder alarm is the obvious answer and the one most likely to exist already. B tests a new idea on the phone with no hardware. C needs a wearable and a hardware cost, so I test whether B works first. *The metric:* Snoozes per morning counts the failure directly. Alarms set would not. An alarm people disable has failed, which is why opt-outs are the guardrail.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why heavy sleepers who snooze?” The need is clear and measurable, and the first version needs no wearable.
- *Harm.* “What if the person misses work?” I stop if opt-outs pass 25% in week one, or missed wake-ups pass 2% of mornings, which is about one missed morning in two months.
- *Cost.* “Why not build the hardware light?” It needs a wearable and a hardware cost. I prove the behaviour on the phone first.
- *Number.* “Why 1.5 snoozes and not 0?” A gentle ramp wakes people before the loud moment and the question makes them think, but a very heavy sleeper will still snooze once.
- *Exists.* “Don’t alarms already track sleep?” As far as I know alarms are loud and repeatable and some track sleep. I am not sure any requires me to be awake, so I assume the gap is the confirmation of being awake.
- *Constraint.* “What if the person simply sleeps too little?” I assumed they sleep enough and snooze anyway. If the cause is too little sleep, that is a bedtime fix and a different product.

**What to learn:** For hardware ideas, prove the behaviour on the phone first.

### 25. A tutor for Class 10 board exams

**Prompt:** Design an AI product that helps Class 10 students in India prepare for board exams.

**Type and clarify:** Design a new AI product. Ask which board (CBSE, ICSE or a state board), because the syllabus and question style differ. Ask whether students have coaching. Assume CBSE, six months to the exam, studying mostly alone in a smaller city.

**What exists, and the gap:** \[checked\] Guided Learning in Gemini behaves like a tutor, giving step-by-step hints and questions. Google reports India as its top country by use. A free year of Google AI Pro was offered to college students in India, not to Class 10 students. The gap is not explanation. It is that a student who does not know what they do not know asks no question.

**User and why:** Split by situation: with coaching, without coaching but with good schooling, without either. Choose the last two. They cannot pay for diagnosis, and a plan is what coaching sells.

**Goal:** A Class 10 student finds and fixes their weak chapters before the board exam without paying for coaching. Google gains trust with families, which grows Gemini’s base.

**Premises and tests:** (1) Students lack a map of their weak chapters. Give ten students a quiz and compare it to their belief. (2) A diagnostic of 20 questions is accurate enough. Check against marks. (3) Content can match the syllabus exactly \[not checked\]. Audit 100 answers.

**Options and choice:** (A) a chat tutor, which exists; (B) a diagnostic test that produces a weak-chapter map and a 30-minute daily plan; (C) a teacher dashboard. Choose B. Chat answers only what the student already knows to ask. B supplies the missing question.

**Step 8, version one and what it gives up.** In: one subject, one diagnostic test and a 30-minute daily plan. Out for now: the teacher dashboard and open chat. It gives up students who need a person; I accept that because chat answers only what the student already knows to ask, and the diagnostic supplies the missing question.

**Metric and guardrail:** Improvement in the diagnostic between week one and week eight. Guardrails: wrong or off-syllabus answers, and exam stress.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The gain on the diagnostic from week one to week eight, with rotated questions, among students who follow the plan, compared with students who only use chat; I measure it from the diagnostic scores.
- **The number and the reason.** Today I guess 6 points (I would look it up first). I expect 15 points, because a plan aimed at the weak chapters should more than double the gain of free chat, but a daily half hour is hard to keep.
- **Who could be hurt, and the stop number.** A student given a wrong or off-syllabus answer, or made anxious. I stop if more than 3% of a weekly sample of 100 answers are wrong, or stress complaints pass 5%, because a wrong answer is learned as right the night before an exam, and anxiety in an exam year harms the very student we serve. I measure it by checking the weekly sample against the textbook and with a one-tap stress question.
- **The drop number and the wait.** I drop the idea if the gain over the comparison is under 5 points, because under 5 points, a student would do as well with free chat. I wait 8 weeks before judging, because the gain is measured from week one to week eight by design.
- **Direction check.** “Does a diagnostic and a daily plan work for you, or should I look at a teacher view?”

**Why these were chosen.** *The person:* A student with coaching already buys diagnosis and a plan. A student without coaching cannot pay for diagnosis, and a plan is what coaching sells, so a diagnostic and a plan are what they are missing. *The option:* A, a chat tutor, exists and answers only what the student already knows to ask. B supplies the missing question. C needs teachers on the other side. *The metric:* The gain on a diagnostic with rotated questions measures learning. Time in the app would not. The wrong-answer and stress guardrails cover an exam year.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why students without coaching?” They cannot pay for diagnosis, and a plan is what coaching sells.
- *Harm.* “What if an answer is wrong or off the syllabus?” I check a weekly sample of 100 answers against the textbook and stop if more than 3% are wrong, or stress complaints pass 5%, because a wrong answer is learned as right the night before an exam.
- *Cost.* “Why not just a chat tutor?” Chat answers only what the student already knows to ask. A student who does not know their weak chapters asks nothing.
- *Number.* “Why 15 points and not 30?” A plan aimed at the weak chapters should more than double the gain of free chat, but a daily half hour is hard to keep.
- *Exists.* “Doesn’t Gemini already tutor?” As far as I know Guided Learning gives step-by-step hints and Google reports India as its top country by use. The gap is not explanation but that a student who does not know what they do not know asks no question.
- *Constraint.* “What if the content does not match the syllabus?” That is premise 3, so I audit 100 answers first. If many are off-syllabus, version one is not safe to launch.

**What to learn:** For AI, ask where AI is the right tool, and say how you would evaluate it.

### 26. Handling appointment calls for a small clinic

**Prompt:** Design an AI product that helps small clinics handle appointment calls.

**Type and clarify:** Design a new AI product with a safety edge. Ask whether it is a solo doctor or a clinic with several, because queue logic differs. Ask what language mix patients speak. Assume a clinic with two doctors, patients who mix Hindi and English, and no receptionist.

**User and why:** Split by who answers calls today: a receptionist, the doctor between patients, nobody. Choose nobody or the doctor. Missed calls there are direct lost revenue and they have no staff to hire.

**Goal:** A small clinic never loses a patient to an unanswered call, without hiring a receptionist. Google gains a use case for voice AI in India with a clear return.

**What exists, and the gap:** \[not checked\] Voicemail and menu-based phone systems exist. Say so, and assume voicemail loses patients who hang up.

**Premises and tests:** (1) Missed calls are common and costly. Check the call log of five clinics. (2) Patients accept a voice assistant that books slots. Test with a pilot clinic. (3) The assistant can handle code-mixed speech \[not checked\]. Test on 100 recorded calls.

**Options and choice:** (A) voicemail with a transcript; (B) an assistant that answers, books a slot, and sends a confirmation message, handing off to a human when unsure; (C) a menu with number choices. Choose B with hand-off. A loses callers. C annoys them.

**Step 8, version one and what it gives up.** In: booking only, one language mix, and a hand-off to a human on any doubt. Out for now: medical questions and number menus. It gives up callers who want advice; I accept that because advice carries medical risk, and the hand-off keeps a human in the loop.

**Metric and guardrail:** Share of calls ending in a correct booking. Guardrails: wrong-slot bookings, any medical advice (the assistant must refuse), and emergency words routing to a human or to emergency help.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of calls that end in a correct booking, among calls to the clinic, compared with the clinic’s own record before it; I measure it by comparing the bookings with the clinic’s diary and a weekly review of 100 calls.
- **The number and the reason.** Today I guess 45%, counting calls answered and booked (I would look it up first). I expect 70%, because the assistant answers every call, including those missed today, but some callers will refuse to speak to it, so the gain is 25 points.
- **Who could be hurt, and the stop number.** A patient given a wrong slot, any medical advice, or an emergency not handed over. I stop if wrong bookings pass 3%, or any emergency phrase is missed, because a wrong slot wastes a sick person’s trip, and a missed emergency can cost a life, so that line is zero. I measure it in a weekly review of 100 calls.
- **The drop number and the wait.** I drop the idea if correct bookings are under 55%, because 55% is only 10 points above today’s 45%, which a part-time receptionist could reach. I wait 6 weeks before judging, because a clinic’s call volume varies by weekday and season, so 6 weeks gives at least one full cycle of weekly peaks.
- **Direction check.** “Does booking only, with a human hand-off, work for you, or should I look at medical questions?”

**Why these were chosen.** *The person:* Where a receptionist answers, calls are handled. Where the doctor answers between patients, or nobody does, a missed call is lost revenue and there is no staff to hire. *The option:* A, voicemail with a transcript, loses callers who hang up. C, a number menu, annoys them. B answers every call, books, confirms and hands off to a human on any doubt. *The metric:* A correct booking is what the clinic needs. Calls answered would count wrong bookings too. The guardrails cover wrong slots, any medical advice and a missed emergency.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why clinics with nobody to answer?” Missed calls there are direct lost revenue and they have no staff to hire.
- *Harm.* “What if the assistant gives medical advice or misses an emergency?” It must refuse advice and hand an emergency to a human or to emergency help. I stop if wrong bookings pass 3% or any emergency phrase is missed. The second line is zero, because a missed emergency can cost a life.
- *Cost.* “Why no medical questions?” Advice carries medical risk. The hand-off keeps a human in the loop.
- *Number.* “Why 70% and not 90%?” The assistant answers every call, including those missed today, but some callers will refuse to speak to it, so the gain is 25 points.
- *Exists.* “Isn’t voicemail enough?” Voicemail and menu-based phone systems exist. I assume voicemail loses patients who hang up.
- *Constraint.* “What if the assistant cannot follow Hindi mixed with English?” That is premise 3, which I test on 100 recorded calls. If it fails, the hand-off covers some calls, but correct bookings would fall below 55% and I drop the idea.

**What to learn:** Design how the AI fails safely, and say how you would measure accuracy.

### 27. Checking on a parent who lives alone

**Prompt:** Design a product for adults whose parent lives alone in another city.

**Type and clarify:** Design a new product for two users. Ask whether the worry is a health emergency or loneliness, because emergencies need alerts and loneliness needs contact. Ask whether the parent uses a smartphone. Assume emergencies, a parent with a basic smartphone.

**User and why:** Split by who is the buyer and who is the user. The adult child buys. The parent lives with it. Choose to design for the parent’s dignity first, because a product the parent rejects is not used.

**Goal:** An adult child knows their parent is fine each day, and the parent does not feel watched. Google gains trust in the home and on the phone with a family purchase.

**What exists, and the gap:** \[not checked\] Cameras, wearables and check-in apps exist. Assume cameras feel invasive to parents and wearables are forgotten, so the gap is a low-intrusion daily signal.

**Premises and tests:** (1) Parents reject cameras. Ask five of them. (2) A few phone signals are enough: charging overnight, screen unlocked, steps. Test whether they predict a normal day. (3) A false alarm costs the child sleep. Count false alarms in a pilot.

**Options and choice:** (A) cameras; (B) passive phone signals with an “I’m fine” tap, shared only with the parent’s consent, and an alert if nothing happens by 11am; (C) a daily scheduled call. Choose B. It avoids surveillance and starts on a phone they already own. C helps loneliness but not emergencies.

**Step 8, version one and what it gives up.** In: three passive phone signals, one ‘I’m fine’ tap, and one alert time set by the parent. Out for now: cameras and the scheduled call. It gives up the certainty of a conversation; I accept that because cameras fail on dignity, and the goal says the parent must not feel watched.

**Metric and guardrail:** Alert precision (share of alerts that were real) and share of parents who keep it on after a month. Guardrail: parent opt-out and privacy of their data.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of alerts that were real, and the share of parents who keep it on after a month, among families using it, compared with families who use a daily call plan; I measure it from alert logs and a one-tap ‘was this real?’ answer from the child.
- **The number and the reason.** Today I guess no precision exists yet, and I guess 55% of call plans are still kept after a month (I would look it up first). I expect 70% real alerts and 80% kept on, because phone signals miss quiet mornings so precision stays below 100%, and a tap is lighter than a call so more families stay.
- **Who could be hurt, and the stop number.** The parent who feels watched and switches it off, or the child alarmed by false alerts. I stop if opt-out passes 20% in month one, or false alerts pass 1 a week per family, because one parent in five switching off means it feels like surveillance, and a false alarm every week teaches the child to ignore a real one. I measure it from opt-out and alert logs.
- **The drop number and the wait.** I drop the idea if fewer than 50% keep it on, because below half it is a product most parents refuse. I wait 2 months before judging, because the parent’s feeling of being watched shows after the novelty, usually in month two.
- **Direction check.** “Does passive signals with one tap, and no cameras, work for you, or should I look at calls?”

**Why these were chosen.** *The person:* The adult child buys, and the parent lives with it. A product the parent rejects is not used, so I design for the parent’s dignity first. *The option:* B avoids surveillance and starts on a phone the parent already owns. A, cameras, fails on dignity. C, a daily call, helps loneliness and not emergencies. *The metric:* The share of alerts that were real tells whether the child can trust an alert. The share of parents who keep it on tells whether the parent accepts it. Both are needed, because a product can be accurate and still be switched off.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why design for the parent when the child pays?” A product the parent rejects is not used, so dignity comes first. The child is the second user who needs to trust the alert.
- *Harm.* “What if the parent feels watched?” I stop if opt-out passes 20% in month one, because one parent in five switching off means it feels like surveillance. Sharing is only with the parent’s consent.
- *Cost.* “Why not a daily scheduled call?” It helps with loneliness but not with emergencies, and I compare against it, since I guess more than half of call plans are still kept after a month.
- *Number.* “Why 70% real alerts and not 95%?” Phone signals miss quiet mornings, so precision stays below 100%, and a tap is lighter than a call so more families stay.
- *Exists.* “Don’t cameras, wearables and check-in apps already exist?” As far as I know they do. I assume cameras feel invasive to parents and wearables are forgotten, so the gap is a low-intrusion daily signal.
- *Constraint.* “What if the parent has no smartphone?” I assumed a basic smartphone. Without one, passive phone signals do not exist, and that would be a different product.

**What to learn:** The buyer is not the user. Privacy is a design constraint, not a footnote.

### 28. Students and credit

**Prompt:** Design a product that helps college students understand credit. (Your Drill 3 goal 1.)

**Type and clarify:** Design for a user, and check what exists first. Ask whether the aim is understanding a score or building credit history, because a student may have no score to see. Assume the aim is to be ready when a loan or card is needed.

**What exists, and the gap:** \[checked\] Google Pay in India lets a user fetch a free credit report powered by TransUnion CIBIL. First-time users give a name and phone number, and PAN is optional. It shows the score band, payment history, credit use and enquiries, gives recommendations to improve the score, offers a simulator for actions such as prepaying a balance or applying for a card, and checking does not affect the score. So “know your score” is already shipped. The question is whether a student has one. \[not checked\] Many students have never borrowed, so there may be nothing to show. Test that.

**User and why:** Split by credit history: none at all, a card or education loan taken, a co-signed account. Choose none at all. A score screen shows them nothing, and they will need credit soon.

**Goal:** A student with no credit history builds one safely before they need a loan. Google gains early trust in Google Pay among young adults.

**Premises and tests:** (1) Most students have no credit file. Ask 20 students. (2) They would act on advice about building history. Test with a mock. (3) Advice will not push them into debt. This is an ethical limit, not only a test.

**Options and choice:** (A) a score check, which exists; (B) a plain explanation of what builds history, with the simulator showing a small first step; (C) partner offers for first cards. Choose B. C is tempting for revenue but pushes debt onto students, and it would damage trust.

**Step 8, version one and what it gives up.** In: one page that explains what builds credit history, and the existing simulator, with no offers. Out for now: partner card offers. It gives up revenue from offers; I accept that because offers push debt onto students and would damage the trust the goal protects.

**Metric and guardrail:** Share of students who say they know their next step, and later the share with a first score. Guardrail: no debt pushed. Track complaints about offers and refuse revenue that depends on student borrowing.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of students who say they know their next step, among students shown the page, compared with students who were not shown it; I measure it from a one-question survey, and later from the share who have a first score.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 65%, because a plain page answers the most common question, but some students will still not act.
- **Who could be hurt, and the stop number.** A student pushed into debt or told something misleading. I stop if more than 1 in 100 says the page was misleading, or missed first payments among these students rise above the group’s baseline, because advice to young people about money must be right, and 1 in 100 of 200,000 views is 2,000 students misled. I measure it from in-page feedback and payment records.
- **The drop number and the wait.** I drop the idea if the gain is under 15 points, because under 15 points, the page is not clearer than what students already find. I wait 8 weeks before judging, because a first score takes a billing cycle or two to appear, so I need two months.
- **Direction check.** “Does explaining before offering anything work for you, or should I look at partner offers?”

**Why these were chosen.** *The person:* Students with a card or an education loan already have a score. Students with a co-signed account have another path. Students with no history see nothing on a score screen, and they will need credit soon. *The option:* A, a score check, is already shipped. C, partner card offers, is tempting for revenue but pushes debt onto students and would damage trust. B explains what builds history and shows a small first step with the simulator. *The metric:* Knowing the next step is what the page is for, and the share with a first score comes later. Offer clicks would reward the wrong thing. The misleading and missed-payment guardrails protect the student.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why students with no history and not those who already have a loan?” A score screen shows the first group nothing, and they will need credit soon. The others have something to look at.
- *Harm.* “What if the page is misleading or pushes debt?” I stop if more than 1 in 100 says the page was misleading, or missed first payments among these students rise above the group’s baseline, because 1 in 100 of 200,000 views is 2,000 students misled.
- *Cost.* “Why give up revenue from partner offers?” Offers push debt onto students and would damage the trust the goal protects. I never present the revenue option as the user’s option.
- *Number.* “Why 65% and not 90%?” A plain page answers the most common question, but some students will still not act.
- *Exists.* “Doesn’t Google Pay already show a credit score?” As far as I know it does: a free credit report powered by TransUnion CIBIL, with a simulator. So know your score is shipped, and the question is whether a student has one.
- *Constraint.* “What if most students do have a credit file?” Premise 1 asks 20 students. If most have one, the page changes to what to do with it, and I would say so.

**What to learn:** Never present the revenue option as the user’s option. Say the ethical limit aloud.

## Part 6: Google’s own sample questions

Google’s 2023 guide names four product-insights questions for the phone round: improve restaurant search, build the next great feature for Google Search, improve Google Maps, and design an alarm clock for a person with a visual impairment. Each is answered here in the full form, followed by two new parts: why each choice was made over the others, and the follow-ups an interviewer could ask, with answers. Product facts are labelled \[not checked\] or “as far as I know”; every number is a guess with a reason.

### 29. Restaurant search

**Prompt:** How would you improve restaurant search? (Google’s own sample question for the product-insights part of the phone round.)

**Type and clarify:** Improve an existing product. Ask “Is the person choosing where to eat, or checking one restaurant they already have in mind?”, because choosing needs a short list that fits; checking needs facts such as hours and menu. Those are two different products, so the swap test passes. Ask “Is the person searching alone or deciding for a group?”, because a group needs one place that fits everyone’s limits; one person needs the best match for themselves. That changes the whole design, so it passes too. Skip which city: the design is the same in any large city, and I can say what changes later. Assume an evening search on a phone in a large Indian city, from Google Search or Maps, for a meal out. Tell me if that is wrong.

**User and why:** Split by how the decision is made: the solo quick eater (wants the nearest good open place in a minute); the group organiser (has to find one place that fits several people’s limits such as vegetarian, a budget and a distance); the occasion planner (wants a table booked for a birthday or a business dinner). Choose the group organiser. I say three reasons aloud: the pain is strongest, because one search box takes one person’s wish and the organiser has to argue the rest out in a chat; they are underserved, because search is built for one person’s query; and Google already holds the place data, so it has a real advantage. The quick eater is mostly served already, and the occasion planner needs booking partners I have not earned yet.

**Goal:** A person organising a meal for a group finds one restaurant that everyone can accept, without a long chat thread. Google gains more use of Search and Maps at the moment people decide, and a reason for group members to open Google results too.

**What exists, and the gap:** \[not checked\] As far as I know, Search and Maps let you filter by rating, price, cuisine and open now, and let you save places to a list and share the list. I am not sure whether friends can vote on a shared list, so I will assume they can add places but that nothing merges everyone’s limits. Gap test: is the problem already solved for the organiser? Half. Sharing places is solved; finding a place that fits all limits at once is not. That is a job gap: the product solves a neighbouring job, sharing a place, not the one the organiser is doing, which is satisfying several people.

**Premises and tests:** (1) Groups argue about limits more than about taste. Ask eight people about the last group meal they planned and what the argument was. (2) The organiser will pick limits from one short list instead of typing messages. Show a mock with six choices to ten organisers and watch whether they finish. (3) Diet and price data on places is right often enough to trust. Take 30 restaurants and compare the tags with their menus; it passes if at least 27 match. The weakest is the third. If the diet tags are wrong, a vegetarian friend is sent to a place with nothing for them, and that is worse than no filter. I test it first.

**Options and choice:** (A) a shared shortlist that friends vote on; (B) a filter where the organiser picks the group’s limits from one list and gets three results with a line saying why each fits everyone; (C) a single “decide for us” pick with no list. Choose B. It needs only the organiser to act, and the data check tests the weakest premise inside a week. A depends on every friend answering, which they often do not, so it comes second as the way to confirm the final choice. C removes the reason, and at a social moment people want to see why a place was picked.

**Step 8, version one and what it gives up.** In: one optional “eating with a group” chip on a “restaurants near me” search, where the organiser picks up to three limits from a fixed list (vegetarian, Jain, halal, a price band, within a distance) and sees three results, each with one line such as “fits: vegetarian, under Rs 600 a head, 4 km”. Out for now: voting, inviting friends, booking, parking and noise level. It gives up the friends’ own say and the booking step; I accept that because the organiser is the person in pain, and merging the limits is the part that tests the weakest premise without needing anyone else to act.

**Metric and guardrail:** the share of group searches that end in one chosen result with no new search soon after. It stands in for “everyone accepted”, and it misses whether the friends liked the meal, so I add a one-tap “did everyone eat well” on a small sample. Guardrail: a person with a food rule sent to a place that cannot serve them.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of group searches that end with the organiser sharing or navigating to one of the three results and starting no new restaurant search in the next 30 minutes, among people who saw the chip, compared with a 10% holdout who see ordinary results; I measure it from search and navigation logs.
- **The number and the reason.** Today I guess 55% (I would look it up first). I expect 65%, because showing three results removes the comparing step but cannot change anyone’s taste so the gain is about 10 points and not 25.
- **Who could be hurt, and the stop number.** A guest with a food rule, such as a Jain or vegetarian friend, sent to a place with nothing for them. I stop if more than 2% of chip results are marked “does not fit my diet” or flagged in reviews for diet, because at 300,000 chip searches a day that is 6,000 people sent to the wrong table every day, and a wrong tag breaks trust in the fit line. I measure it from a one-tap “this did not fit” on each result card plus review text that mentions diet.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 3 points, or fewer than 15% of group searches use the chip after 6 weeks, because 3 points is inside the normal week-to-week swing I would expect, and a chip that fewer than one group search in seven opens does not change behaviour. I wait 6 weeks, because an organiser plans a group meal about every two to three weeks, so six weeks gives most of them at least two tries to compare.
- **Direction check.** “Does focusing on the person who organises a group meal work for you, or should I look at the solo diner who wants the best place fast?”

**Why these were chosen.** *The person:* The solo diner is mostly served: ranking by distance, rating and open now already works, so a new feature moves little and I could not show a clear change. The occasion planner has a real pain, but a booking flow needs restaurant partners and payments, so it is slower to test. The organiser has a strong pain, nothing built for it, and a result I can measure in weeks. *The option:* B tests the weakest premise, the data, with one person acting. A needs several people to respond, so the test could fail because friends are slow, not because the idea is bad. C hides the reasoning, and a wrong single pick at a social moment costs more than a short list the organiser can overrule. B also leaves a place for A later. *The metric:* Clicks on results would rise if the screen were simply cluttered, and time to decide would fall if people gave up. Ending in one chosen result with no new search soon after is hard to fake, because it means the organiser stopped looking. The weakness is that it does not show the friends were happy, which is why a small after-meal question is added.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why groups and not solo diners, who are far more numerous?” Because their pain is weaker. Ranking by distance, rating and open now already fits one person, so a new feature moves little. The group has a job nothing does yet. I reach the solo diner later, since the same limits chip works for one person too.
- *Cost.* “Your version one drops friends’ votes. Won’t groups hate that?” Some will. The organiser is the person in pain, and I am testing the data first. If organisers say they still need a vote, voting is my second step, and I would find that out in the first week from the eight-person test.
- *Number.* “Why 10 points and not 25?” The list of three removes the comparing step but cannot change taste or a late friend, so I expect about a fifth of the people who struggle today to stop struggling. If I had seen 25 in a pilot I would believe it, not before.
- *Harm.* “What if the diet tags are wrong?” That is my weakest premise, so I test it before launch on 30 places and I show the evidence in the fit line, for example “menu lists vegetarian dishes”. If more than 2 in 100 results are marked as not fitting, I stop, because that is 6,000 people a day.
- *Business.* “How does this fit Google’s business, and where do ads go?” I would keep ads out of the three results in the test so the fit line stays trustworthy. If the test works, a clearly labelled sponsored result can come later, because a group that trusts the line will use it more often.
- *Constraint.* “What if you have no diet data at all?” I start with what exists as far as I know, which is price band, distance, cuisine and open now, and add diet after the 30-place check. A smaller first version is better than a wrong tag.

**What to learn:** A search box takes one person’s wish. When the prompt says “improve search”, look for the moment where several people’s needs have to meet in one result.

### 30. The next great feature for Google Search

**Prompt:** If you were to build the next great feature for Google Search, what would it be? (Google’s own sample question for the product-insights part of the phone round.)

**Type and clarify:** Improve an existing product with a new-feature twist. Ask “Do you want a feature for a particular group, or the single biggest opportunity wherever it is?”, because a particular group means I design for them; the biggest opportunity means I first pick a group myself and say why. Either way the next step changes, so it passes. Ask “Is the feature meant to help people find better answers, or to make Search earn more?”, because better answers points me at the person’s problem; earning more points me at the business. I will lead with the person and show Google’s gain at the end, unless you tell me otherwise. Skip which device: the idea works on a phone or a laptop and I can note any difference at the end. Assume a search on a phone in India, in English or Hindi, for something the person has to decide, not just look up. Tell me if that is wrong.

**User and why:** Split by what the search is for: the looker-up (wants a fact, one answer, done in seconds); the learner (wants to understand a topic over a few sessions); the decider (has to choose and pay for something over several days, and searches again and again). Choose the decider, for example a first-time buyer of a second-hand smartphone. I say three reasons aloud: a mistake costs real money, which is the strongest pain of the three; they search several times over days, so there is a trail to build on; and Google sees the searches and the shopping results, so it has an advantage. The looker-up is already well served, and the learner is a second step with a different design.

**Goal:** A first-time buyer of a second-hand smartphone buys one with confidence, knowing what to check and what they have already checked. Google gains a reason for the person to come back to Search during the whole decision and not only at the start, and a trusted place at the moment of buying.

**What exists, and the gap:** \[not checked\] As far as I know, Search returns pages and videos for each query, shows shopping results, and keeps a search history the person can open. I am not sure whether Search joins several searches into one piece of research, so I will assume it does not and that the person assembles the checklist alone. Gap test: is the problem already solved for this buyer? Partly. Each search is answered well; the research as a whole is not helped. That is a moment gap: the information exists, but not in one place at the moment the person has to decide whether they are ready to pay.

**Premises and tests:** (1) Buyers search several times over several days before paying. Ask eight recent buyers how many times they searched and over how many days. (2) People will let Search use their earlier searches, with a clear opt-in. Show a mock with the opt-in wording to ten people and count how many accept. (3) The checklist items can be ticked from what the person actually read, and are not ticked wrongly. Take 20 research trails and check each tick by hand against the pages read; it passes if at most 1 in 20 ticks is wrong. The weakest is the third. A wrong tick says “battery checked” when the person only saw a page that mentions batteries, and false comfort is worse than no checklist. I test it first.

**Options and choice:** (A) a “where you left off” card that lists what the person looked at before; (B) a decision brief that builds itself from the searches, with a short what-to-check list and ticks only where the pages read really cover the item; (C) a link to share the research with a relative for a second opinion. Choose B. It reduces the real work, which is assembling the checklist, and it rests on the person’s own searches. A only reminds and saves little effort. C depends on someone else answering and does not help the person decide alone. A can ship inside B later and C follows once people have a brief worth sharing.

**Step 8, version one and what it gives up.** In: for used smartphones only, after three or more searches in a week by a person who has opted in, one card on the results page with the models looked at, the price range seen and a six-item what-to-check list (battery health, whether the phone is reported lost, the bill, warranty, screen, seller), ticked only when a page the person read covers the item. Out for now: other products, price tracking, seller checks and buying inside Search. It gives up every other category and any help with spotting a dishonest seller; I accept that because one narrow category is enough to learn whether people use a brief at all, and a checklist needs no new data.

**Metric and guardrail:** the share of buyers who report buying a phone with no problem in 14 days. It stands in for “bought with confidence”; it misses people who did not answer, so I also watch the response rate. Guardrail: a buyer given false comfort by a wrong tick.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of buyers who say, in a one-question check 14 days later, that they bought a phone and had no problem with it, among people who saw the brief, compared with a 10% holdout who did not; I measure it from that follow-up question.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 76%, because the brief saves the effort of building the list but cannot spot a dishonest seller so the gain is about 6 points and not 15.
- **Who could be hurt, and the stop number.** A buyer who sees a tick next to “battery checked” and pays for a phone whose battery is worn out or that is reported lost. I stop if more than 1% of ticked items are reported wrong in the follow-up, because at 2 million briefs a month that is 20,000 people given false comfort, and the whole value of the card is that a tick can be trusted. I measure it from a follow-up question that asks whether anything ticked turned out to be wrong, plus a one-tap “this tick is wrong” on the card.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 3 points, or fewer than 20% of people who see the card open it, because 3 points is about the noise in a self-reported follow-up, and a card that one viewer in five opens is not part of how people decide. I wait 8 weeks, because a phone purchase is researched over about one to two weeks and checked 14 days after, so eight weeks gives several full cycles for a person to be counted.
- **Direction check.** “Does focusing on someone making a big purchase decision work for you, or would you rather I look at people learning a topic over several sessions?”

**Why these were chosen.** *The person:* The looker-up is already well served and a new feature adds little. The learner has a real need, but the product is a reading order, which is a different design and a harder metric. The decider has a costly mistake, a trail of searches to use and a result I can ask about two weeks later. *The option:* B removes the most work and tests the weakest premise, the ticks, on data I already have. A is a smaller idea that fits inside B. C is a good second step, but it depends on a relative answering, so a failed test would not tell me whether the brief was good. *The metric:* Purchases made would rise if Search simply showed more shopping results, so it does not measure confidence. “Bought with no problem” measures the goal, at the price of a self-report, and I name that weakness and add the response rate. Time spent in Search would rise if the card were confusing, so I do not use it.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why a second-hand phone buyer and not a student or a traveller?” Because a mistake there costs money the person cannot get back, and the person searches over days. The same brief can later serve a traveller planning a trip, but I would not start there because the checklist is harder to define.
- *Exists.* “Isn’t this what shopping comparison tools already do?” Comparison tools list models and prices. As far as I know none builds the checklist from what this person has actually read. If I am wrong and one does, the question becomes why buyers do not use it, which is a usage gap, and my design would move to trust and discovery.
- *Harm.* “What if the checklist makes people overconfident?” That is exactly the guardrail. A tick appears only where the pages read cover the item, the card says what it did not check, and I stop if more than 1 in 100 ticks is reported wrong.
- *Number.* “Why 76 and not 85?” The card saves effort but cannot see a dishonest seller or a hidden fault, so I expect it to fix about a fifth of the problems that remain, not most of them.
- *Privacy.* “Isn’t using someone’s search history creepy?” Only with a clear opt-in, shown in a mock first. If fewer than half of the people in the mock accept, my second premise fails and I change the option to one that uses only the current search.
- *Constraint.* “What would you cut with half the engineers?” I would cut the price range and keep the ticked checklist, because the ticks are what test the weakest premise.

**What to learn:** An open “build the next great feature” question is a design-for-a-person question in disguise. Start from a costly decision and a gap, never from the feature.

### 31. Google Maps, the last 100 metres

**Prompt:** How would you improve Google Maps? (Google’s own sample question for the product-insights part of the phone round.)

**Type and clarify:** Improve an existing product. Ask “Is the person on foot, on a two-wheeler, in a car or on public transport?”, because the mode decides where the trip goes wrong: a driver loses time on the road, a walker on the last stretch. Different modes, different builds, so it passes. Ask “Is the trouble at the start, in the middle or at the arrival?”, because start means choosing a route, middle means traffic and turns, arrival means finding the door. Three different products, so it passes. Skip which operating system: the problem and the idea are the same on any phone. Assume a first-time visitor to a large site in Bengaluru who arrives by car or auto and is already close to the pin. Tell me if that is wrong.

**User and why:** Split by what the person must find at the end: a gate or entrance (the visitor to a hospital, tech park, college or large apartment complex who must find the right gate); a place inside a campus (the person who has reached the site and must find one building or floor); a place to stop (the driver who needs somewhere to park or be dropped). Choose the visitor who must find the right gate. I say three reasons aloud: the failure is plain, because the blue dot reaches the pin and the person is still on the wrong side of a long wall; it happens on every first visit, so the pain is frequent; and I can measure it as the time from being near the pin to being at the right gate. Indoor guidance needs maps I do not have yet, and parking needs live data I do not have.

**Goal:** A first-time visitor to a large site reaches the right entrance without circling the compound or phoning someone for directions. Google gains more trust in Maps at the last step of the trip, and richer place data that every later visitor benefits from.

**What exists, and the gap:** \[not checked\] As far as I know, Maps shows a pin for a site, can show entrances for some places, has indoor maps for some airports and malls, and has Live View walking arrows in some areas. I am not sure how many hospitals, campuses and complexes in Bengaluru have an entrance marked, so I will assume most do not. Gap test: is the problem already solved for this visitor? For a few big places, yes. For most, no. That is a left-out gap: the product works, but not for these sites, because nobody has told Maps which gate is for visitors.

**Premises and tests:** (1) Visitors often arrive at the wrong gate of a big site. Ask eight people when they last went to a hospital or tech park for the first time and which gate they reached. (2) A visitor will answer one question on arrival, such as “which gate did you use”, with one tap. Show a mock of the question to ten people and count the answers. (3) Enough visitors go to the same site to build a trustworthy gate marker, and the answers do not expose where anyone lives. Look at visit counts for 20 public sites; it passes if each has at least 30 visits in a month, and I would only ever mark public sites, never homes. The weakest is the third, for two reasons. If too few people visit a site, the marker is a guess; and if the markers ever reveal where a private person lives, the feature does harm. So the first version covers only public sites with many visits. I test it first.

**Options and choice:** (A) one tap on arrival, “which gate did you use”, that builds a visitor-gate marker from many answers; (B) a camera-based arrow, Live View, that points at the door once you are close; (C) a “meet me at this gate” link, with a photo, that the host sends to a visitor. Choose A. It creates the data Maps lacks, costs the person one tap, and every later visitor benefits. B needs imagery and a signal that I cannot assume at every site. C helps only when a host exists and remembers to send it, so it is a good second step for homes but not for hospitals or tech parks.

**Step 8, version one and what it gives up.** In: for public sites with many visits (hospitals, tech parks, colleges, malls), one tap on arrival asking “which gate did you use”, and from many answers one “visitor entrance” marker shown to the next visitor once at least 30 people have agreed. Out for now: private homes, indoor guidance, parking, camera arrows and host links. It gives up private homes, the inside of the site and the host’s own link; I accept that because public sites are where the failure is common and the safety risk is lowest, and the one-tap question tests whether people will contribute at all.

**Metric and guardrail:** the median time from being near the pin to being at the right gate. A site with a marker should be faster; a marker nobody uses would not move it. Guardrail: a private person’s home or a resident’s entrance exposed by the crowd data.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median time from first being within 300 metres of the pin to being at the marked visitor gate, among visitors to sites with a marker, compared with visitors to similar sites without one; I measure it from the location trail of people who agreed to share it.
- **The number and the reason.** Today I guess 6 minutes (I would look it up first). I expect 4 minutes, because the marker removes the wrong-gate loop but cannot shorten the walk or the traffic outside so the saving is about a third and not half.
- **Who could be hurt, and the stop number.** A resident who lives alone, whose building gate is shown to strangers because the markers reached a private home. I stop if even one private home appears as a marked visitor entrance, or more than 1 in 100 visitors say the marker pointed to the wrong gate, because one exposed home is a safety harm that no number of saved minutes can pay for, and at 200,000 marker views a day 1 in 100 would send 2,000 people to the wrong gate. I measure it from a review of every new marker against a list of public site types, and from a one-tap “wrong gate” on each marker.
- **The drop number and the wait.** I drop the idea if the saving is under 1 minute, or fewer than 1 visitor in 5 answers the one-tap question, because under a minute is less than the difference between two visits to the same site, and a question that one visitor in five answers will not fill enough sites to matter. I wait 10 weeks, because most visitors go to a given site once or twice a year, so ten weeks is needed to collect enough first visits at each site to compare.
- **Direction check.** “Does focusing on the last stretch to the right gate work for you, or would you rather I look at route choice or traffic in the middle of the trip?”

**Why these were chosen.** *The person:* Indoor guidance needs floor plans and positioning that I do not have for most sites, so I could not test it in weeks. Parking needs live space data from the sites. The gate needs only a one-tap answer, and the failure is plain to the person and to me. *The option:* A is the only option that creates the missing data, and it improves with use. B depends on imagery and a clear camera view at every site, and fails in the dark or at a crowded gate. C needs a host. A also gives B something to point at later, so A comes first. *The metric:* Daily use of Maps would rise or fall for reasons unrelated to gates. Marker views would rise even if the marker were wrong. The time from near the pin to the right gate measures exactly the failure, and it is hard to fake. Its weakness is that it needs location trails, so only people who agreed to share are counted.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why arrival and not route choice, which affects far more trips?” Because route choice is already the most worked part of Maps, so a new idea moves little there. The last 100 metres is where the product stops helping, and I can show a clear change in minutes.
- *Harm.* “Couldn’t crowd data on gates reveal where people live?” Yes, and that is the risk I design against. Only public site types are eligible, a marker needs at least 30 agreeing visits, and every new marker is checked against the site list. If even one private home appears I stop.
- *Cost.* “Your version one skips parking and indoor guidance. Isn’t that where people struggle?” Many do. I accept the cost because parking needs live data I cannot get quickly and indoor guidance needs maps I do not have. Both come after gates prove people will contribute.
- *Number.* “Why a saving of 2 minutes?” Six minutes today is my guess; the marker removes the wrong-gate loop, which is about a third of a first visit, and cannot shorten the walk. I would look up the real number first.
- *Exists.* “Doesn’t Maps already show entrances?” As far as I know it does for some places. If it does for hospitals and tech parks in Bengaluru, then the gap is that most smaller sites have none, and my idea is how those get one.
- *Constraint.* “What if almost nobody answers the tap?” Then option A fails its own test, and I would switch to using the location trail alone, without a question, as the way to infer the gate, with the same site list and the same stop rule.

**What to learn:** When a product has everything, find the one moment where it still lets the person down, and ask where the missing data can come from. Often the answer is one tap from the person who has the knowledge.

### 32. Alarm clock for a person with a visual impairment

**Prompt:** Design an alarm clock for a person with a visual impairment. (Google’s own sample question for the product-insights part of the phone round.)

**Type and clarify:** Design for a user, and it is a device question. Ask “Does the person see nothing at all, or have some sight for large print and bright displays?”, because someone who sees nothing needs sound and touch for everything; someone with low vision can use a large high-contrast display. Two different builds, so it passes. Ask “Do you mean a physical clock, or an alarm feature on a phone?”, because a physical clock means I design hardware and cost it; a phone feature means I improve what exists. The answer changes the whole plan, so it passes. Skip the person’s age: the design is the same for a young or an older person with the same level of sight. Assume a physical bedside clock for a person who cannot see a display, who lives with a smartphone they use through a screen reader, and who is the one who buys it or has it bought by family. Tell me if that is wrong.

**User and why:** Split by how the person wakes and who helps: a blind adult who lives alone and is confident with a phone (needs certainty that the alarm will ring and that it is set); an older person who has lost sight with age and is less sure with technology (needs very few controls and a family member who can help); a student in a hostel who is blind (needs a quiet alarm that does not wake others and a way to set it in seconds). Choose the blind adult who lives alone. I say three reasons aloud: a missed alarm can cost a job or a medicine dose, and nobody else is there to wake them; the gap is sharp, because they cannot glance at a display to check that the alarm is set; and I can measure it by how often the alarm is dismissed on time. The older person and the student come next, and I will say what each gets.

**Goal:** A blind adult living alone wakes at the time they chose, and knows without any doubt that tomorrow’s alarm is set. Google gains trust in its accessibility work, and a device that could later connect to Assistant and Nest for people who want that.

**What exists, and the gap:** \[not checked\] As far as I know, phones have screen readers and voice assistants that can set and read alarms, and smart speakers can set alarms by voice if they are on Wi-Fi. I am not sure how reliably these work when the phone is on silent, the battery is low or the room is noisy, so I will assume the main failures are doubt about whether the alarm is set and a dead or silent phone. Gap test: is the problem already solved for this person? Mostly yes, if the phone is charged, on and not silent. The gap is the night: the person cannot check by looking, and one silent or dead phone costs them the morning. That is a moment gap: the tool exists but fails at exactly the moment the person depends on it.

**Premises and tests:** (1) The worry is certainty, not sound: “is it really set”. Ask eight blind adults what they do the night before an important wake-up. (2) A person will use a separate bedside device even though their phone can set alarms. Show a prototype or a mock to ten people and ask whether they would keep it by the bed. (3) Large tactile buttons and spoken confirmation are enough to set an alarm in under 10 seconds without any app. Time ten people setting an alarm on a cardboard prototype; it passes if at least 8 finish in 10 seconds. The weakest is the second. If people prefer to trust their phone, a second device is clutter. I test it first.

**Options and choice:** (A) a bedside clock with large physical buttons that speaks the time and the set alarm, has a battery backup and needs no phone or internet; (B) a phone feature that reads out tomorrow’s alarms when the phone goes on charge at night; (C) a wristband that wakes the person by vibration. Choose A. It is the only option that works when the phone is dead, silent or on a different surface, and it answers the doubt directly with a spoken “alarm set for 6:30”. B is free and good, and it is a second step because it depends on the phone being charged and on. C is quiet and useful, but it serves a smaller group and is a wearable the person must remember to put on.

**Step 8, version one and what it gives up.** In: a bedside clock about the size of a book, with four large physical buttons (time, set, alarm on or off, snooze), a spoken time and alarm on a button press, a loud alarm with a battery backup for power cuts, and no screen, app or internet. Out for now: Wi-Fi, Assistant voice, a phone app, family remote setting and vibration. It gives up any smart feature and any way for a family member to set it from afar; I accept that because the pain is certainty, and every extra feature is another thing that can fail without anyone seeing it.

**Metric and guardrail:** the share of alarms dismissed within 5 minutes of ringing. The same people serve as their own comparison, and it misses people who wake before the alarm, which is harmless. Guardrail: an alarm that was set but never rang, while the clock said it was set.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of set alarms that the person dismisses within 5 minutes of the ring time, among people given the clock for four weeks, compared with the same people’s phone alarms in the four weeks before; I measure it from a log in the pilot clocks.
- **The number and the reason.** Today I guess 90% (I would look it up first). I expect 96%, because the clock removes the forgot-to-set and phone-on-silent failures but cannot wake someone who sleeps through a loud alarm so the gain is about 6 points and not 10.
- **Who could be hurt, and the stop number.** A blind person who trusts the spoken “alarm set” and then oversleeps for work or misses a morning medicine because the alarm did not ring. I stop if more than 1 in 500 set alarms fail to ring, because at 20,000 clocks each ringing once a day that is 40 people a day oversleeping on a spoken promise, and a clock that is not trusted is worth less than none. I measure it from the pilot log, which records every alarm set and every ring, and from a monthly call to a sample of users.
- **The drop number and the wait.** I drop the idea if the gain over the phone alarm is under 2 points, or fewer than 6 in 10 of the people still use the clock in the fourth week, because under 2 points is inside the normal difference between two months of waking up, and a clock that 4 in 10 people have put away has not earned its place by the bed. I wait 4 weeks, because an alarm is a daily behaviour, so four weeks gives about 28 chances and covers weekdays, weekends and at least one bad night.
- **Direction check.** “Does focusing on a blind adult who lives alone work for you, or should I look at an older person whose family would buy and set up the clock?”

**Why these were chosen.** *The person:* The older person’s need is simplicity, and the buyer is a family member, so success depends on someone else. The student needs a quiet alarm, which is a good second product. The adult living alone has the sharpest cost of a miss and no one to catch it, and the doubt about “is it set” is exactly what a physical, spoken clock fixes. *The option:* A works when the phone does not, which is the failure. B is attractive because it costs nothing, but it fails exactly when the phone is dead or silent, so it cannot be the first answer. C solves waking, not the doubt. A also leaves room for B and C as accessories. *The metric:* Alarms set per day would rise even if the clock were annoying. Dismissed within five minutes measures the person actually waking when they intended to, and each person is their own baseline. Its weakness is that it cannot tell a deep sleeper from a faulty clock, which is why the guardrail counts rings that never happened.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does version one cost?” Often the person, sometimes family or a blind-support group. I guess the parts cost Rs 1,500 to Rs 2,000 for a speaker, four buttons, a battery and a case, so a shelf price near Rs 3,000; I would check the real parts cost with the hardware team before saying more.
- *Exists.* “Why not just a phone alarm?” A phone works if it is charged, on and loud. The clock exists for the night it is not, and for the doubt about whether it is set. If the 10-person test shows people trust the phone, my second premise fails and I switch to option B.
- *Harm.* “What if it fails to ring?” That is the main danger, because the spoken promise makes people stop checking. I stop if more than 1 in 500 alarms fail, and the battery backup is in version one for that reason.
- *Cost.* “You left out Wi-Fi and Assistant. Isn’t that where Google is strong?” Yes, and I accept the cost. A clock that depends on Wi-Fi can fail without the person knowing, so version one has none. Assistant comes second, as an option, once the plain clock is trusted.
- *Number.* “Why 96% and not 99%?” The clock cannot wake a deep sleeper, so about 4 in 100 alarms will still be slept through whatever we build.
- *Person.* “Why not design for all blind people?” The three groups need different builds: certainty, simplicity and quiet. I chose the first and will say what the others get after the first works.

**What to learn:** For a device question, say who uses it and who buys it, what it costs, and what it does that a phone cannot. Then check that a physical product is what the interviewer means.

## Part 7: More Google products, improved

Eight more improve questions on products people use every day: Drive, Calendar, Photos, Chrome, Google Pay for merchants, Maps for delivery riders, Classroom and YouTube. In each, the first job is to find who the product still fails, because as far as I know the obvious features already exist.

### 33. Google Drive, finding the file you know you saved

**Prompt:** How would you improve Google Drive?

**Type and clarify:** Improve an existing product. Ask “Is the person looking for a file they made themselves, or one that someone shared with them?”, because their own files can be recalled by content; shared files are usually remembered by person and time. Different clues, different builds, so it passes. Ask “Does the person remember the file’s name, or only what was in it or who sent it?”, because a remembered name is solved by name search; a remembered sender or date needs another way in. The answer changes the build, so it passes. Skip which device: the problem is the same on a laptop or a phone and I can note differences later. Assume a working professional in India on a laptop with over 2,000 files, most of them shared by colleagues. Tell me if that is wrong.

**User and why:** Split by how the person remembers the file: the name-rememberer (knows the name and wants it in a second); the content-rememberer (remembers something inside the file but not its name); the who-and-when-rememberer (remembers that a colleague sent it around a festival or a deadline). Choose the who-and-when-rememberer. I say three reasons aloud: most work files are shared with a person, and names such as “Copy of final v3” are useless, so this group fails most often; Drive already knows who shared each file and when, so the data exists; and I can measure it as searches that end in an open. Name search is mostly solved, and content search is a harder second step.

**Goal:** A person who remembers who shared a file and roughly when finds it in one search, without opening several wrong files. Google gains more daily use of Drive search and fewer people falling back to scrolling or asking colleagues to resend.

**What exists, and the gap:** \[not checked\] As far as I know, Drive search matches names and words inside files, and lets you filter by owner, type and date through a menu. I am not sure how many people use the filters, so I will assume few do. Gap test: is the problem already solved for this person? The tools exist but hide behind a menu. That is a usage gap: the product can do it, and people do not find or use it at the moment they are stuck.

**Premises and tests:** (1) People remember who and when better than names. Ask eight colleagues how they last found a shared file and what they remembered. (2) People will type a natural phrase such as “budget sheet from Priya last month”. Show ten people a mock search box and collect the phrases they type. (3) Phrases like these can be read correctly from Drive’s owner and date data. Run 30 collected phrases through a prototype; it passes if at least 26 put the right file in the top three results. The weakest is the third. If the reading is often wrong, the person sees confident wrong files and stops trusting search. I test it first.

**Options and choice:** (A) one search box that reads who and when from the typed phrase; (B) a “recently shared with me” view grouped by person; (C) a prompt at upload time that suggests a clearer file name. Choose A. It meets people where they already are, in the search box, and the phrase test checks the weakest premise in a week. B helps only when the person opens that view, so it is a good fallback. C fixes names for the future but does nothing for the 2,000 files already saved.

**Step 8, version one and what it gives up.** In: in the existing search box, phrases with a person’s name and a time word (“from Priya last month”, “sent by Rahul in March”) are read as filters, and up to five results show a line such as “shared by Priya, 12 Nov”. Out for now: search inside file content, voice, renaming and the filter menu redesign. It gives up people who remember only what was inside the file; I accept that because shared files are most of the failures and who and when is the cheapest clue to read correctly.

**Metric and guardrail:** the share of searches that end in an open from the top three with no repeat search soon after. It stands in for “found it”; it misses a person who gave up and left, so I also watch searches with no open. Guardrail: a person who opens or sends a wrong file because the result looked confident.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of searches where the person opens one of the top three results and does not search again within two minutes, among people who use a phrase search, compared with a 10% holdout who see ordinary search; I measure it from search and open logs.
- **The number and the reason.** Today I guess 62% (I would look it up first). I expect 72%, because phrase reading helps the people who remember a sender but cannot help those who remember neither so the gain is about 10 points and not 20.
- **Who could be hurt, and the stop number.** A person who trusts a confident-looking result, opens an older draft and sends it to a client or a manager. I stop if more than 2% of phrase searches are followed by a tap on “this is not the file I wanted”, because at 1,000,000 phrase searches a day that is 20,000 people opening the wrong file every day, and a confident wrong result costs more than a plain list. I measure it from a one-tap “not the file I wanted” under each result and from searches that repeat within a minute.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 3 points, or fewer than 10% of searches use a phrase after 6 weeks, because 3 points is inside the normal week-to-week swing in search logs, and a habit used by fewer than one search in ten has not changed how people look for files. I wait 6 weeks, because a working person searches for files several times a week, so six weeks gives each person dozens of searches to compare.
- **Direction check.** “Does focusing on people who remember who shared the file work for you, or should I look at people who only remember what was inside it?”

**Why these were chosen.** *The person:* The name-rememberer is already served by name search. The content-rememberer is real, but searching inside every file is a larger build with privacy checks. The who-and-when group fails most often, and the data to serve them already exists, so I can test in weeks. *The option:* A tests the weakest premise inside the box people already use. B depends on people choosing to open a new view, which is the same behaviour that already fails. C helps next year’s files only. *The metric:* Number of searches would rise when search is bad, so it is a poor measure. Time to open would fall if people gave up. An open from the top three with no repeat is hard to fake, and its weakness, people who gave up, is covered by watching searches with no open.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why shared files and not the person’s own?” Because the person’s own files are usually remembered by content or name, which search handles better today. Shared files carry names that someone else chose, so the sender and the time are the only reliable clues.
- *Exists.* “Doesn’t Drive already filter by owner and date?” As far as I know it does, through a menu. That is why I call this a usage gap and not a missing feature: I am moving the filter into the place where people already type.
- *Harm.* “What if the phrase is read wrongly?” That is my weakest premise, so I test 30 phrases first and I show the sender and date on every result so the person can see why it matched. I stop if more than 2 in 100 searches end in “not the file I wanted”.
- *Number.* “Why 10 points and not 20?” Phrase reading cannot help a person who remembers neither sender nor time, which I guess is about half of today’s failures. It can help the other half, and I expect to fix about half of those, so about a quarter of all failures, which is 10 points of the 38 that fail today.
- *Constraint.* “What if the data on who shared a file is missing for old files?” Then those files do not match a phrase, and the person falls back to ordinary results. Version one only promises the files where the sender and date are known.

**What to learn:** When people already have a tool and still fail, the gap is usage, not features: move the tool to where the person is stuck.

### 34. Google Calendar, a meeting across time zones

**Prompt:** How would you improve Google Calendar for people who schedule meetings across time zones?

**Type and clarify:** Improve an existing product. Ask “Is the person usually the organiser of the meeting, or an invitee who has to fit it in?”, because the organiser needs a time that works for everyone; the invitee needs to see the clash. Two different pains, so it passes. Ask “How many people and how many time zones, a small team or a large call?”, because three people in two zones can be settled by chat; ten people in four zones cannot. The size changes the design, so it passes. Skip the meeting tool used: the scheduling problem is the same whatever the call link is. Assume a team lead in Bengaluru who organises weekly calls with five to eight people in India, Europe and the US. Tell me if that is wrong.

**User and why:** Split by the role in the meeting: the organiser (needs one time that works for all and wants to stop the chat thread); the invitee in a far zone (sees a call at an odd hour and has to say no or suffer); the person with a packed calendar (has no free slot in common and needs someone to give way). Choose the organiser. I say three reasons aloud: the organiser starts the process, so a fix there changes the outcome for everyone; the organiser pays in a long chat thread, so the pain is clear; and I can measure it as messages before a time is agreed. The far-zone invitee is a fairness problem I can handle as a rule inside the same feature.

**Goal:** A person organising a call across time zones gets a time that works for everyone, in one step, without a chat thread. Google gains more meetings created in Calendar, and a reason for invitees to keep their working hours in it.

**What exists, and the gap:** \[not checked\] As far as I know, Calendar shows each person’s free and busy time if they share it, has a “find a time” view, and lets people set working hours. I am not sure how many people set working hours or how often the view shows people outside the company as free or busy, so I will assume many invitees show no information. Gap test: is the problem already solved for the organiser? Partly, for people inside one company who share calendars. For invitees without shared data it is not. That is a left-out gap: the tool works for people it has data on, and fails for the rest.

**Premises and tests:** (1) Organisers spend more effort on chat than on the call itself. Ask eight organisers how many messages their last cross-zone scheduling took. (2) Invitees will answer a one-tap poll of three proposed times. Send a mock poll to ten invitees and count answers within a day. (3) Working hours in Calendar are set often enough to be used as the default. Check 50 sample calendars; it passes if at least 30 have working hours set. The weakest is the third. If most people have no working hours set, the suggestions fall back on guesses at the 9 to 6 of the organiser’s own zone. I test it first.

**Options and choice:** (A) a suggested-times picker that uses everyone’s known working hours; (B) a three-time poll that invitees answer in one tap; (C) a rotation rule that spreads the inconvenient hour fairly across weeks. Choose B. It works for invitees who share no data, which is the left-out group, and it replaces the chat thread with one tap. A depends on working hours being set, the weakest premise, so it becomes B’s way to pick the three times. C is a fairness feature that needs history to exist first.

**Step 8, version one and what it gives up.** In: when the organiser adds invitees from more than one time zone, Calendar proposes three times, shows each person’s local time next to each one, and sends a one-tap poll; the most agreed time is booked. Out for now: rotation, automatic rescheduling, outside-company availability sharing and a mobile redesign. It gives up any fairness rule across weeks, and fully automatic booking; I accept that because the first job is to end the chat thread, and the poll tests whether people answer at all.

**Metric and guardrail:** the share of cross-zone meetings booked within 24 hours. It stands in for “settled without a thread”, and it misses a meeting booked fast at a bad hour, so I add the number of invitees who decline after booking. Guardrail: a far-zone invitee pushed into a middle-of-the-night slot every week.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of cross-zone meetings that get booked within 24 hours of the first invite, among organisers who used the poll, compared with a 10% holdout who scheduled as before; I measure it from invite and booking logs.
- **The number and the reason.** Today I guess 55% (I would look it up first). I expect 68%, because a poll removes the back and forth but cannot make a late invitee answer so the gain is about 13 points and not 30.
- **Who could be hurt, and the stop number.** An invitee in a far zone who is booked at 11 pm local time every week because the organiser’s hours always win. I stop if more than 15% of booked polls land outside an invitee’s stated working hours, because at 200,000 polls a week that is 30,000 meetings pushed into someone’s night, and a tool that makes bad hours easier will be blamed for them. I measure it from booked times compared with each invitee’s working hours and from declines after booking.
- **The drop number and the wait.** I drop the idea if the gain in meetings booked within 24 hours is under 4 points, or fewer than 20% of invites with a poll get an answer after 5 weeks, because 4 points is inside the normal swing between weeks, and a poll that fewer than one invitee in five answers is not replacing the chat. I wait 5 weeks, because a team call repeats weekly, so five weeks gives each organiser four or five full scheduling cycles to compare.
- **Direction check.** “Does focusing on the organiser who has to settle a time work for you, or should I look at the invitee who keeps getting the late hour?”

**Why these were chosen.** *The person:* The invitee’s pain is real but it depends on the organiser acting, so a fix there waits on someone else. The packed-calendar person needs the organiser’s help anyway. The organiser starts every meeting, so I can change the outcome and measure it in one place. *The option:* B is the only option that works for people with no shared data. A helps inside one company but not across companies. C needs weeks of history, so I could not test it quickly. B also feeds A with real answers later. *The metric:* Number of meetings created would rise even if scheduling got worse. Messages in chat are outside Calendar, so I cannot see them. Booked within 24 hours uses Calendar’s own data and tracks the pain, and the extra decline count covers its weakness.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the organiser and not the person who gets the odd-hour call?” Because the organiser decides the hour, so a good tool changes the outcome for every invitee. I protect the far-zone person with the guardrail, which counts bookings outside their working hours.
- *Cost.* “Your version one has no rotation. Won’t the same people always suffer?” Possibly, and that is why the stop number counts bookings outside working hours. Rotation is my second step, and the poll data will show who always gets the late slot.
- *Number.* “Why 68% and not 90%?” A poll cannot make a busy person answer, so some meetings stay slow whatever we build. At 68% booked fast, 32 meetings in 100 stay slow, against 45 today.
- *Exists.* “Doesn’t ‘find a time’ already do this?” As far as I know it does for people whose calendars are shared. My target is the invitees it cannot see, so the poll is for the left-out group.
- *Business.* “How does this help Google?” Every meeting settled in Calendar is a meeting booked in Calendar, and invitees who answer a poll are exposed to the product even if they use another tool.

**What to learn:** In a group job, find who starts it and who pays for the mess. Fix the starter’s step first and protect the other side with a guardrail.

### 35. Google Photos, sharing event photos with the people in them

**Prompt:** How would you improve how people share photos in Google Photos after a family event?

**Type and clarify:** Improve an existing product. Ask “Is the person who took most of the photos trying to send them, or a guest trying to get theirs?”, because the photographer needs an easy send; the guest needs an easy ask. Two different people, so it passes. Ask “Is the event small, like a family lunch, or large, like a wedding?”, because a lunch has ten photos and four people; a wedding has two thousand and many photographers. The scale changes the design, so it passes. Skip the phone brand: the idea is the same on any phone. Assume a family event of about 30 people in India, where three or four people took photos and the rest want copies. Tell me if that is wrong.

**User and why:** Split by the role after the event: the main photographer (holds 300 photos and spends a day sending them in chat); the guest (wants the photos they are in and does not know who has them); the pooling family (three people took photos and nobody has them all in one place). Choose the guest. I say three reasons aloud: the guest is the one who does not get the photos, so the failure ends with them; the photographer’s effort is a cost, but the guest’s missing photos is the actual result; and I can measure it as guests who receive photos they are in. The photographer’s send is the way to serve the guest, so I design the two together.

**Goal:** A guest at a family event gets the photos they appear in, without asking and without the photographer sorting them. Google gains more albums shared through Photos and more people opening Photos who did not before.

**What exists, and the gap:** \[not checked\] As far as I know, Photos can make shared albums, recognise faces and suggest sharing photos of a person with that person, if both agree. I am not sure how often these suggestions are accepted or whether guests without the app can use them, so I will assume the photographer must still make the album by hand. Gap test: is the problem already solved for the guest? Partly. The pieces exist, but the photographer has to do the work of making and sending the album. That is a job gap: the product helps the person who organises photos, not the person who wants theirs.

**Premises and tests:** (1) Guests want only their own photos, not all 300. Ask eight guests from a recent event what they wanted from the photographer. (2) The photographer will accept one tap to let each guest see their own photos. Show ten photographers a mock of the one-tap prompt and count acceptances. (3) Face matching on family photos is right often enough to send to the right person. Test 200 photos with 20 known faces; it passes if at least 190 are matched to the right person. The weakest is the third, because a photo sent to the wrong person, or a person who did not want to be tagged, is a harm that cannot be taken back. I test it first.

**Options and choice:** (A) an automatic album of “photos of you from this event”, sent only with the photographer’s one tap; (B) a shared album with every photo that guests browse and download from; (C) a request button where a guest asks the photographer for photos of them. Choose A. It serves the guest directly, asks only one tap of the photographer, and keeps each person’s photos private to them. B sends everyone everyone’s photos, which many people will not want. C is a good fallback for guests who are not in the app, but it keeps the photographer doing the work.

**Step 8, version one and what it gives up.** In: after an event album is made, the photographer sees one prompt, “send each guest their photos”, and each guest who is already a contact and whose face is already labelled by the photographer gets a link with only the photos they appear in. Out for now: guests not labelled, strangers’ faces, videos, printing and a public link. It gives up guests whose faces are not labelled, and any shared view of the whole album; I accept that because sending photos of a person only when the photographer already knows them keeps the risk of a wrong send low while the premise is tested.

**Metric and guardrail:** the share of guests who open their photos in 7 days. It stands in for “they got their photos”, and it misses guests who never saw the message, so I also watch the share of messages delivered. Guardrail: a photo sent to the wrong person, or a person who did not want to be sent photos.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of invited guests who open their own photos within 7 days, among events where the prompt was used, compared with events where the photographer shared a normal album link; I measure it from link-open logs.
- **The number and the reason.** Today I guess 35% (I would look it up first). I expect 55%, because sending each guest a link with only their photos removes the search through 300 photos but cannot make every guest open a message so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A guest who is sent a photo of someone else, or a person who did not want photos of themselves shared. I stop if more than 1 in 200 sent links are reported as “wrong person” or “do not send me photos”, because at 100,000 links sent a week that is 500 wrong sends a week, and a wrong send of a private photo cannot be undone. I measure it from a one-tap “this is not me” and “stop sending” on every link, and from reports.
- **The drop number and the wait.** I drop the idea if the gain in opened links is under 5 points, or fewer than 30% of photographers who see the prompt tap it after 6 weeks, because 5 points is inside the normal difference between family events, and a prompt that fewer than three photographers in ten accept is not saving them work. I wait 6 weeks, because family events come a few times a year, so six weeks only yields enough events if I count events across many photographers and not within one person.
- **Direction check.** “Does focusing on the guest who wants their own photos work for you, or should I look at the photographer who spends a day sending them?”

**Why these were chosen.** *The person:* The photographer’s effort is a cost, but fixing only their effort leaves the guest unserved if the photographer still forgets. The pooling family needs one album, which Photos mostly supports. The guest’s missing photos are the actual failure, and I can measure whether they opened them. *The option:* A is the only option that gives each guest only their own photos, which is what they asked for. B shares more than people want. C leaves the work with the photographer. A is limited to labelled faces, so it uses the one data source I can trust. *The metric:* Photos shared would rise even if guests ignored them. Albums created is a photographer metric. Opens by guests is what I want, and I cover its weakness, undelivered messages, with a second number.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the guest and not the photographer?” The photographer’s work is the means, the guest’s photos are the goal. If I only reduce the photographer’s effort I could still fail the guest, so I measure the guest’s opens.
- *Harm.* “What if face matching is wrong?” That is my weakest premise, so I test 200 photos before launch and I send only to faces the photographer has already labelled. If more than 1 in 200 links is reported wrong I stop, because a wrong send of a private photo cannot be taken back.
- *Cost.* “Your version one skips guests who are not labelled. Aren’t they the ones who need it?” Often, yes. I accept that because sending to a wrong person is worse than not sending, and request links in option C are the next step for them.
- *Number.* “Why a rise of 20 points?” Today a guest has to scroll through a full album to find themselves. A personal link removes that, but a message can be ignored, so I expect about a third of the guests who now do not open to start opening.
- *Business.* “Why is this good for Google?” Each link brings a person to Photos who may not use it, and a family that sees its photos arrive without effort is more likely to keep its photos there.

**What to learn:** When the product helps the person who organises, ask whether it helps the person on the other end. Measure the end person.

### 36. Chrome on a shared family laptop

**Prompt:** How would you improve Chrome for a family that shares one laptop?

**Type and clarify:** Improve an existing product. Ask “Who shares the laptop, adults, children or both?”, because adults need to keep banking and mail apart; children need safe browsing. Different needs, so it passes. Ask “Does each person already have a separate sign-in, or does everyone use one?”, because separate sign-ins mean the problem is switching; one sign-in means the problem is privacy. The answer changes the build, so it passes. Skip which operating system: the idea is the same on any laptop. Assume a family of four in India sharing one laptop, with two adults and two school-age children, everyone using one Google sign-in. Tell me if that is wrong.

**User and why:** Split by what the person is protecting: the adult with private accounts (banking, mail and work that must not be seen by others); the child using the laptop for school (needs it kept simple and safe from adult content); the parent managing the setup (wants to keep it working without learning settings). Choose the adult with private accounts. I say three reasons aloud: a leak of a bank or mail page is the costliest failure; it happens silently, since saved passwords and autofill show private pages without any warning; and I can measure it as the share of sessions that use a separate profile. Child safety is a second feature with its own guardrails.

**Goal:** A person on a shared laptop keeps their banking and mail private from the rest of the family, without learning settings. Google gains more people signed in to their own Google accounts, and trust that Chrome is safe for a shared laptop.

**What exists, and the gap:** \[not checked\] As far as I know, Chrome has profiles, guest mode, incognito windows and password autofill that can ask for the device password. I am not sure how many people in a shared family use profiles, so I will assume most do not, because setting one up takes several steps. Gap test: is the problem already solved for this person? The features exist; the setup is hard and the default is the shared one. That is a usage gap: the capability is there and the default works against it.

**Premises and tests:** (1) Families on a shared laptop leave private pages open or saved. Ask eight such adults whether anyone has seen their private pages and how. (2) An adult will tap a single “this is my profile” prompt when they first open Chrome on the laptop. Show a mock prompt to ten adults and count taps. (3) A profile can be set up in under 30 seconds without breaking the passwords and bookmarks the family already uses. Time ten people setting up on a test laptop; it passes if at least 8 finish in 30 seconds. The weakest is the second. If people ignore the prompt, the default stays shared and nothing changes. I test it first.

**Options and choice:** (A) a one-time prompt on a shared laptop that asks “who is using Chrome” and sets up a separate profile in one tap; (B) a private session that forgets everything on close, with one button to start it; (C) a device-password lock on saved passwords and autofill. Choose A. It changes the default for the person at the moment they start Chrome, which is where the failure begins. B helps people who remember to start it each time, which is the habit that already fails. C protects passwords but not the pages left open or the history.

**Step 8, version one and what it gives up.** In: when Chrome sees more than one person signing in on one device, one prompt asks “who is using Chrome” with the names already known on the device, then opens that person’s profile with its own history, bookmarks and saved passwords. Out for now: child profiles, parental controls, a PIN lock and import of old data. It gives up any protection for the child and any lock stronger than the choice of profile; I accept that because the first failure is shared defaults, and choosing a profile fixes that with a single tap.

**Metric and guardrail:** the share of sessions on shared devices that run in a personal profile. It stands in for “kept private”; it misses a person who picks the wrong profile, so I add the rate of “this is not my profile” taps. Guardrail: a person’s private pages shown to another family member because the wrong profile opened.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of sessions on devices used by more than one person that run in a separate profile, among devices that saw the prompt, compared with a 10% holdout that did not; I measure it from Chrome’s own session logs among people who share anonymous usage data.
- **The number and the reason.** Today I guess 20% (I would look it up first). I expect 55%, because a prompt at the start of a session removes the setup step but cannot stop a child tapping the parent’s name so the gain is about 35 points and not 60.
- **Who could be hurt, and the stop number.** A person whose banking or mail opens for the wrong family member because the prompt let anyone tap anyone’s name. I stop if more than 3% of sessions end with a “this is not my profile” tap, because at 500,000 prompted sessions a day that is 15,000 sessions opened under the wrong name, and each is a private page in front of the wrong person. I measure it from a one-tap “not my profile” in the profile menu and from profile switches within the first minute.
- **The drop number and the wait.** I drop the idea if the share in a personal profile rises by less than 10 points, or fewer than 40% of prompted people complete the prompt after 6 weeks, because 10 points is inside the normal difference between households, and a prompt that fewer than four people in ten finish has not changed the default. I wait 6 weeks, because a family laptop is used most days, so six weeks gives dozens of sessions per device and shows whether the choice sticks.
- **Direction check.** “Does focusing on the adult who wants private accounts kept private work for you, or should I look at the child using the laptop for school?”

**Why these were chosen.** *The person:* The child’s safety matters but it is a second feature with its own risks and rules. The parent who manages the setup is served by any option that needs no settings. The adult with private accounts faces the costliest failure and the default is the cause. *The option:* A changes the default at the right moment. B is the same as today’s incognito, which people forget. C is narrower and does not touch history or open pages. A also gives a better base for later child and PIN features. *The metric:* Number of profiles created would rise even if nobody used them. Time in Chrome tells nothing about privacy. The share of sessions in a personal profile is the behaviour I want, and the wrong-profile tap checks that the prompt is not just clicked through.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not start with the child, which parents ask for more?” Because child safety needs rules about content and time that I cannot test in a few weeks, and the adult’s failure is simpler and costlier. It is my second step.
- *Harm.* “Couldn’t a child just tap the parent’s name?” Yes, in version one. That is why I count “not my profile” taps and stop at 3%. A PIN comes next, once the profile choice proves people use it.
- *Cost.* “You leave out a PIN. Isn’t that weak?” It is weaker, and I accept it because a PIN adds a step that people skip, and I first want to test whether people choose a profile at all.
- *Number.* “Why 55% and not 80%?” A prompt helps the people who see it, but some will dismiss it, and some devices are used by one person who never needed it. So I expect about half of the gap to close.
- *Exists.* “Doesn’t Chrome already have profiles?” As far as I know yes. The gap is that the setup takes several steps and the default is shared, so my idea is about the first tap, not a new feature.

**What to learn:** When a feature exists but the default works against it, change the default at the moment the person starts, not the feature.

### 37. Google Pay, a small merchant reconciling the day’s payments

**Prompt:** How would you improve Google Pay for a small shop owner in India who receives payments from customers?

**Type and clarify:** Improve an existing product. Ask “Is the person a one-person shop or a shop with staff who also receive payments?”, because a one-person shop checks one phone; a shop with staff has money arriving on several phones. Different problems, so it passes. Ask “Does the person want to know how much came in, or which customer paid for which item?”, because a total is a different product from a match by customer and item. The answer changes the build, so it passes. Skip the type of shop: the closing-time problem is the same for a tea stall or a stationery shop. Assume a shop owner in a small city with a QR code at the counter, 40 to 80 payments a day, who checks the phone at closing. Tell me if that is wrong.

**User and why:** Split by what the owner needs at closing: the total-checker (wants to know the day’s total matches the cash and notebook); the dispute-handler (has to find one payment a customer says was made); the tax-and-credit-seeker (needs a record for a loan or the tax return). Choose the total-checker. I say three reasons aloud: every owner does this every day, so it is the most frequent need; a mismatch means a lost sale or a fight, so the pain is clear; and it is the first step to the other two, because the day’s total needs the same records. The dispute and the tax record are second steps.

**Goal:** A shop owner closes the day knowing that the payments received match what the customers paid, in under a minute. Google gains more daily use of Google Pay for Business and trust that makes owners ask customers to pay by it.

**What exists, and the gap:** \[not checked\] As far as I know, the merchant side shows a list of received payments, and offers a way to see daily and monthly totals in some versions. I am not sure how clear the totals are or whether owners with several phones can see them together, so I will assume the total is found by scrolling. Gap test: is the problem already solved for this owner? The list is there, the total is not easy. That is a moment gap: the information exists but not in the form the owner needs at closing.

**Premises and tests:** (1) Owners check a total at closing and not item by item. Ask eight owners what they do at closing and how long it takes. (2) A total with a count of payments is enough to settle most mismatches. Look at 20 mismatch cases from owners and see whether a total and a count would have settled them; it passes if at least 14 would. (3) The total in the app agrees with the bank’s credit to the paisa. Compare 30 days of totals for 20 merchants with their bank credits; it passes if at least 19 match exactly. The weakest is the third. A total that disagrees with the bank is worse than no total, because the owner will trust the bank and stop trusting the app. I test it first.

**Options and choice:** (A) a “today” card on the home screen with the total, the number of payments and the time of the last one; (B) a daily message at a set time with the same summary; (C) a monthly statement the owner can share with a lender. Choose A. It is where the owner already looks, and it lets me test the weakest premise, that totals match the bank, with data I already have. B follows once the card is trusted. C serves a different need and a different owner.

**Step 8, version one and what it gives up.** In: on the merchant home screen, one card showing today’s total in rupees, the number of payments, the time of the last one and a line “matches the bank credit” or “pending, will credit tomorrow”, for shops with a single QR code. Out for now: several phones or staff, export, tax records, dispute search and multiple shops. It gives up owners with staff and any record for a loan or tax; I accept that because one phone and one QR code is the simplest case to get right, and the bank match is what builds trust.

**Metric and guardrail:** the share of owners who open the today card at closing time. It stands in for “closed the day with confidence”, and it misses an owner who opens but does not trust it, so I add the rate of “this does not match” taps. Guardrail: an owner who trusts a total that is wrong.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of owners who open the today card at least once between 6 pm and 11 pm on a working day, among owners who saw it, compared with a 10% holdout; I measure it from app open logs.
- **The number and the reason.** Today I guess 25% (I would look it up first). I expect 55%, because a card on the home screen removes the scrolling but cannot reach owners who check on another phone so the gain is about 30 points and not 50.
- **Who could be hurt, and the stop number.** An owner who pays a supplier or closes the shop on a total that is lower or higher than what the bank will credit. I stop if more than 1% of days show a total that differs from the bank credit, because at 200,000 shops a day that is 2,000 shops a day with a wrong total, and a wrong money number loses the owner’s trust in the whole app. I measure it from the bank credit file compared with the card total each morning.
- **The drop number and the wait.** I drop the idea if fewer than 40% of owners who saw the card open it at closing in a week, or the “this does not match” rate is over 5%, because a card that fewer than four owners in ten open at closing is not part of the routine, and 5% mismatch taps means the number is not yet something owners can use. I wait 4 weeks, because an owner closes every day, so four weeks gives about 28 closings, including a weekend and at least one festival day.
- **Direction check.** “Does focusing on the owner who checks the total at closing work for you, or should I look at the owner who needs a record for a loan?”

**Why these were chosen.** *The person:* The dispute-handler needs search, which is a larger build and happens a few times a month. The record-seeker acts once a quarter. The total-checker acts every day and failure is felt at once, so the lessons come quickly. *The option:* A reuses the screen the owner already opens. B depends on a message being read, which is a weaker habit. C is a different job. A also lets me check my weakest premise on data I already hold. *The metric:* Payments received would rise for reasons unrelated to the card. Time in the app says little. An open at closing hour is the behaviour I want, and mismatch taps check that the number is trusted.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the owner and not the customer who pays?” Because the owner decides whether to put the QR code up at all. A customer who sees the shop trusted by its owner pays more easily, so the owner’s trust comes first.
- *Harm.* “What if the total is wrong?” That is my weakest premise, so I compare 30 days of totals with bank credits before launch and stop if more than 1 day in 100 disagrees. The card says “pending” for payments that have not credited, so it never claims more than it knows.
- *Cost.* “You skip shops with staff. Isn’t that most of the money?” By value, maybe. By number of shops, one phone is the majority, and it is the simplest case to get right first.
- *Number.* “Why 25% today?” It is a guess that fewer than a third of owners look at a total at closing now, because it needs scrolling. I would look up the real number first.
- *Exists.* “Doesn’t the app already show totals?” As far as I know in some views. I assume the owner has to find it, so the idea is to put it on the first screen, and if I am wrong the gap is smaller than I think.

**What to learn:** In a money product, the first design question is whether the number can be trusted. Make the check against another record the weakest-premise test.

### 38. Google Maps for delivery riders

**Prompt:** How would you improve Google Maps for delivery riders on two-wheelers?

**Type and clarify:** Improve an existing product. Ask “Does the rider work for one delivery app that gives its own route, or use Maps by themselves?”, because a rider on an app’s route needs fixes inside that route; a rider on their own needs full route help. Different builds, so it passes. Ask “Is the trouble finding the address or choosing the road?”, because finding a door in a lane is a data problem; choosing a road is a routing problem. The answer changes the build, so it passes. Skip the city: the problem is the same in any Indian city and I can note a difference later. Assume a rider in Bengaluru who uses Maps for the last part of each delivery on a phone mounted on the bike, 25 to 35 deliveries a day. Tell me if that is wrong.

**User and why:** Split by what goes wrong on a delivery: the lost-in-the-lane rider (reaches the area and cannot find the building); the blocked-road rider (is routed through a closed road, a one-way or a low-clearance gate); the waiting rider (reaches the door and cannot find the customer or the entrance). Choose the lost-in-the-lane rider. I say three reasons aloud: it happens on many deliveries a day, so the saved time compounds; the failure is plain, since the blue dot is in the right lane and the rider is still looking; and the fix, a marked building entrance, helps every later rider and every other Maps user. Blocked roads and waiting are second steps with different data.

**Goal:** A delivery rider reaches the right building in a lane without stopping to phone the customer. Google gains richer address data that every later visitor benefits from, and more trust from riders, who are heavy daily users.

**What exists, and the gap:** \[not checked\] As far as I know, Maps shows buildings and pins from addresses, lets people suggest edits and has local guides who add places. I am not sure how complete door-level data is in dense Bengaluru lanes, so I will assume many lanes have the building but not its entrance. Gap test: is the problem already solved for this rider? For main roads, yes. For inner lanes, no. That is a left-out gap: the product works on the main map and is thin in the lanes where riders work.

**Premises and tests:** (1) Riders lose most of their time in the last 200 metres. Ride with or interview eight riders and note where each delivery lost time. (2) A rider will answer a one-tap question after a delivery, such as “which gate?”. Show a mock after-delivery question to ten riders at a pickup point and count taps. (3) Taps from several riders for the same building agree often enough to place a marker. Look at 20 buildings with at least 5 taps; it passes if at least 16 have a clear majority for one gate. The weakest is the second. Riders deliver on tight schedules, and a question that makes them stop on a busy road is both ignored and unsafe. I test it first, and the question appears only when the bike has stopped.

**Options and choice:** (A) a one-tap “which gate did you use” after the bike has stopped at the drop point; (B) a voice cue near the building that says which turn to take; (C) asking customers to pin their own entrance when they place an order. Choose A, shown only when stopped. It creates the missing data from the person who has it, once, and every later rider gets the marker. B needs the marker first, so it follows A. C relies on every customer and every app, which I do not control.

**Step 8, version one and what it gives up.** In: after a delivery, once the phone has been still for 10 seconds at the drop point, one tap “which gate did you use” with up to four options from the map; once 5 riders agree, a marker shows on the map for the next rider. Out for now: voice cues, photos, customer pins, blocked road reports and any prompt while moving. It gives up the rider who is not stopped, and any live help for blocked roads; I accept that because asking only when stopped is the safe version, and the marker is the data the other two ideas need.

**Metric and guardrail:** the median time in the last 200 metres. A marker should shorten it; a marker nobody trusts would not. Guardrail: a rider hurt or fined because the prompt or the marker sent them the wrong way.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median time from entering the last 200 metres to the delivery being marked done, among deliveries to buildings with a marker, compared with deliveries to similar buildings without one; I measure it from location trails of riders who agreed to share them.
- **The number and the reason.** Today I guess 5 minutes (I would look it up first). I expect 3 minutes, because the marker removes the search for the entrance but cannot shorten the wait at a locked gate so the saving is about 2 minutes and not 4.
- **Who could be hurt, and the stop number.** A rider who looks at the phone while riding because a prompt appeared, or who is sent to a private gate that is closed to them. I stop if any prompt shown while the bike is moving, or more than 1 in 100 markers reported as the wrong gate, because a prompt on a moving bike is a safety risk that no saved minutes can pay for, and at 50,000 marker uses a day 1 in 100 is 500 riders sent to the wrong gate. I measure it from a check of every prompt against the motion sensor, and from a one-tap “wrong gate” on each marker.
- **The drop number and the wait.** I drop the idea if the saving is under 40 seconds, or fewer than 1 rider in 4 answers the question when stopped, because under 40 seconds a delivery is less than the difference between two similar deliveries, and a question that one rider in four answers will take months to fill the lanes. I wait 8 weeks, because a rider makes about 30 deliveries a day but each building is visited rarely, so eight weeks is needed for enough repeat visits to compare.
- **Direction check.** “Does focusing on the rider who cannot find the building in the lane work for you, or should I look at routes through blocked roads?”

**Why these were chosen.** *The person:* Blocked roads need live data from the city, which I cannot get in weeks. Waiting at the door depends on the customer. The lane problem has a clear fix that comes from riders themselves. *The option:* A is the only option that creates the missing data, and it improves with use. B needs the marker. C needs customers and apps I do not control. A also keeps the rider safe by asking only when stopped. *The metric:* Deliveries per day would rise for reasons outside Maps. Ratings from customers measure the app, not Maps. Time in the last 200 metres is exactly the failure, and its weakness is that it needs location trails, so only people who agreed to share are counted.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why riders and not ordinary drivers?” Riders do the same last 200 metres thirty times a day, so a minute saved is worth far more to them, and they know the lanes. Ordinary drivers benefit from the same markers later.
- *Harm.* “Isn’t a prompt on a phone dangerous for a rider?” Yes, which is why it appears only after the phone has been still for 10 seconds, and I stop if any prompt shows while the bike is moving.
- *Cost.* “Your version one gives no live help. Isn’t a closed road a bigger problem?” For some riders, yes. It needs live data I cannot gather in weeks, so it comes after.
- *Number.* “Why 2 minutes saved and not 4?” A marker removes the search for the gate but not the wait for a locked gate or a slow customer. I guess about half of the time in the last 200 metres is searching.
- *Exists.* “Doesn’t Maps let people add entrances already?” As far as I know people can suggest edits, but few riders do, because it takes several steps. One tap after a stop makes it easy enough that riders actually add data.

**What to learn:** When people use a product for a living, a saved minute multiplies; and when the fix needs a prompt, ask whether the moment is safe before asking whether it is useful.

### 39. Google Classroom, a teacher’s marking workload

**Prompt:** How would you improve Google Classroom for a teacher with 150 students?

**Type and clarify:** Improve an existing product. Ask “Is the teacher’s trouble marking, or setting and collecting the work?”, because marking takes hours after class; setting and collecting takes minutes before it. Different jobs, so it passes. Ask “Is the work short answers and quizzes, or long essays and projects?”, because short answers can be matched or grouped; long essays need a human reading each. The answer changes the build, so it passes. Skip the subject: the marking problem is similar across subjects and I can note exceptions. Assume a school teacher in India with 150 students across four sections, setting weekly written assignments on Classroom and marking them at night. Tell me if that is wrong.

**User and why:** Split by what takes the teacher’s time: the repeat-comment writer (writes the same correction forty times); the chaser (spends time reminding students to submit); the verifier (reads each answer to check it is the student’s own work). Choose the repeat-comment writer. I say three reasons aloud: writing the same comment many times is the largest, clearest waste; the comments are the part that actually reaches students; and I can measure it as minutes per assignment marked. Reminders are already in the product as far as I know, and similarity checking raises fairness and privacy questions I should not rush.

**Goal:** A teacher marks 150 assignments with the same quality of feedback in much less time. Google gains more weekly use of Classroom by teachers, who decide which tool a whole school uses.

**What exists, and the gap:** \[not checked\] As far as I know, Classroom lets teachers grade, leave comments, keep a comment bank and return work with marks. I am not sure how many teachers use the comment bank or whether it groups similar answers, so I will assume each answer is read and commented separately. Gap test: is the problem already solved for this teacher? Partly. A comment bank exists, but the teacher must still read each answer and pick. That is a job gap: the product speeds up writing, not the grouping of work that needs the same comment.

**Premises and tests:** (1) Teachers write a small set of comments over and over. Ask eight teachers to bring one marked set and count the distinct comments; it passes if fewer than 15 comments cover 80% of answers. (2) A teacher will accept a suggested comment if it can be changed in a tap. Show ten teachers a mock suggestion and count acceptances. (3) Similar answers can be grouped correctly often enough to be useful. Test 100 answers to one question; it passes if at least 85 are grouped with the answers a teacher would also group them with. The weakest is the third. If grouping is wrong, a student gets a comment that does not fit their answer, which can mislead them. I test it first, and the teacher still approves each group.

**Options and choice:** (A) a grouping of similar short answers so the teacher writes one comment for each group; (B) a suggested comment for each answer that the teacher accepts, edits or rejects in a tap; (C) automatic marking of objective questions only. Choose A. It cuts the number of times the teacher writes and keeps the teacher in charge of each group. B writes more for the teacher and risks a wrong comment for each student. C is limited to quizzes, which many teachers already auto-mark.

**Step 8, version one and what it gives up.** In: for short written answers to one question, Classroom groups answers that say the same thing, shows the teacher up to six groups, and the teacher writes or picks one comment and mark for each group, which is applied to every answer in it and can be edited per student. Out for now: essays, handwriting, similarity checks, suggested comments and parent messages. It gives up long answers and any automatic comment without the teacher’s approval; I accept that because short answers are where the repetition is greatest and the grouping is easiest to check by eye.

**Metric and guardrail:** the median minutes to mark one set. It stands in for “saved time”, and it misses a teacher who marks faster but gives worse feedback, so I add the share of students who reply “I did not understand the comment”. Guardrail: a student given a comment that does not fit their answer.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median minutes a teacher spends marking one set of 150 short answers, among teachers who used grouping, compared with a 10% holdout of teachers who did not; I measure it from the time between opening the first and returning the last answer.
- **The number and the reason.** Today I guess 180 minutes (I would look it up first). I expect 100 minutes, because grouping removes the repeated writing but not the reading of each answer so the saving is about 80 minutes and not 140.
- **Who could be hurt, and the stop number.** A student who is told they are wrong when they are right, or right when they are wrong, because their answer was grouped with the wrong group. I stop if more than 3% of grouped answers are moved by the teacher to a different group, because at 1 million grouped answers a week that is 30,000 students who would have been given the wrong comment if the teacher had not caught it, and a teacher who has to fix many will stop using grouping. I measure it from the count of answers moved between groups before the teacher returns the work.
- **The drop number and the wait.** I drop the idea if the saving is under 30 minutes a set, or fewer than 30% of teachers who see grouping use it again the next week, because 30 minutes is about what the teacher saves by simply being quicker on the second set, and a feature used again by fewer than three teachers in ten is not worth the extra step. I wait 8 weeks, because a teacher marks a few sets a week, so eight weeks gives enough sets across different assignments to separate the effect of grouping from how easy a set was.
- **Direction check.** “Does focusing on the teacher who writes the same comment forty times work for you, or should I look at the teacher who spends time chasing late work?”

**Why these were chosen.** *The person:* Chasing late work is helped by reminders that exist already as far as I know. Similarity checking is sensitive and could harm students if wrong. The repeated comment is the largest time cost, and the fix is easy for the teacher to check. *The option:* A saves the most time and the teacher approves each group. B risks wrong comments at scale. C helps a smaller part of the work. A also builds the grouping that B would later use. *The metric:* Number of assignments set would rise with no help to marking. Marks given tell nothing about quality. Minutes per set is the pain, and the “did not understand” count protects against faster but worse feedback.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the teacher and not the student?” Because the teacher decides whether Classroom is used and is the one with the time problem. Students benefit if feedback gets faster and better, so I measure both.
- *Harm.* “What if grouping is wrong?” The teacher sees each group and can move any answer. I stop if more than 3 in 100 answers are moved, because that means the grouping is not trustworthy enough to save time.
- *Cost.* “Why only short answers?” Because they repeat most and I can check grouping by eye. Essays need a different kind of help and a more careful test.
- *Number.* “Why 80 minutes saved and not 140?” A teacher still reads each answer, and I guess reading takes about half of the 180 minutes. Grouping cuts the writing, which is the other half, by most but not all.
- *Business.* “How does this help Google?” Teachers choose the tool a whole school uses, so a teacher who gets hours back becomes the reason a school stays in Classroom.

**What to learn:** When the user, the buyer and the person affected differ, design for the user and write the guardrail for the person affected.

### 40. YouTube, a creator with few subscribers

**Prompt:** How would you improve YouTube for creators who have fewer than 1,000 subscribers?

**Type and clarify:** Improve an existing product. Ask “Is the creator trying to get their first viewers, or to keep the few they have?”, because getting viewers is a discovery problem; keeping them is a quality and rhythm problem. Different builds, so it passes. Ask “Is the creator making this for fun, or hoping to earn?”, because fun needs encouragement and feedback; earning needs a route to eligibility. The answer changes the goal, so it passes. Skip the topic of the videos: the discovery problem is similar across topics and I can note exceptions. Assume a creator in a tier-2 Indian city who posts one video a week in Hindi or a regional language, has under 500 subscribers and hopes to earn one day. Tell me if that is wrong.

**User and why:** Split by what the creator lacks: the creator with no first viewers (posts and sees 20 views); the creator with a few viewers who leave (gets 200 views and nobody returns); the creator who stops after the first dozen videos (loses motivation without any signal). Choose the creator who stops after the first dozen videos. I say three reasons aloud: a creator who quits never becomes a creator with an audience, so this is where the pipeline leaks; the signal they lack is cheap to give, because YouTube already knows who watched how much; and I can measure it as creators still posting after twelve weeks. Discovery is a bigger and riskier build that affects viewers.

**Goal:** A new creator keeps posting for the first twelve weeks, because they can see what is working and what to try next. Google gains more creators who stay long enough to find an audience, which gives viewers more to watch later.

**What exists, and the gap:** \[not checked\] As far as I know, YouTube Studio shows views, watch time, retention graphs and basic suggestions, and sets monetisation thresholds. I am not sure how many new creators read these, or whether the numbers are clear to them, so I will assume most do not know what to do with a retention graph. Gap test: is the problem already solved for this creator? The data exists. The meaning does not. That is a usage gap: the tool shows numbers a new creator cannot turn into a next step.

**Premises and tests:** (1) New creators quit because they cannot tell what is working. Ask eight creators who stopped and eight who continued what they could see. (2) A short plain-language note will be read and used. Send a mock weekly note to ten creators and ask what they did next. (3) The note’s advice, such as “viewers leave at 40 seconds”, is right often enough to trust. Check 40 retention graphs by hand; it passes if at least 34 notes describe the real drop correctly. The weakest is the first. If creators quit for other reasons, such as time or money, a note will not change it. I test it first.

**Options and choice:** (A) a weekly plain-language note per creator on what viewers watched, where they left and one thing to try; (B) a first-milestone tracker that shows progress to 100 subscribers and then to the next step; (C) a matching tool that connects new creators with a small group to give each other feedback. Choose A. It uses data YouTube already holds and turns it into a next step, which is the missing piece. B motivates but does not teach. C needs a community that I do not yet have and carries moderation risk.

**Step 8, version one and what it gives up.** In: for channels with under 500 subscribers and at least three videos, one plain-language note a week, in the creator’s language, saying how many people watched, at what point most left in the latest video, and one change to try next time. Out for now: tracker, matching, advice about topics, monetisation help and any change to what viewers see. It gives up encouragement and community, and any help finding first viewers; I accept that because the note tests the weakest premise with no change for viewers, so it is the safest way to learn whether insight helps.

**Metric and guardrail:** the share of new creators still posting in week 12. It stands in for “kept going”; it misses creators who posted low-quality videos to keep a streak, so I add the median watch time of their videos. Guardrail: viewers shown more low-quality content because creators were pushed to post more.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of creators who post a video in week 12, among creators who received the notes, compared with a 10% holdout of similar creators who did not; I measure it from upload logs.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 38%, because a note helps the creators who quit from not knowing what works but cannot help those who quit from lack of time so the gain is about 8 points and not 20.
- **Who could be hurt, and the stop number.** Viewers who see more low-quality or copied videos because the note nudged creators to post for the sake of posting. I stop if the median watch time per video of creators who got notes falls by more than 5% against the holdout, because if the notes reach 1 million creators a week and each has about 200 viewings a week, that is 200 million viewings, and a 5% drop is 10 million viewings of weaker videos, which would mean the note is pushing quantity over quality. I measure it from watch-time logs of the note group compared with the holdout each week.
- **The drop number and the wait.** I drop the idea if the gain in creators still posting at week 12 is under 3 points, or fewer than 25% of creators open the note after 6 weeks, because 3 points is inside the normal difference between cohorts of new creators, and a note opened by fewer than one creator in four is not reaching them. I wait 12 weeks, because the metric is “still posting at week 12”, so the test cannot be read before the first group of creators reaches week 12.
- **Direction check.** “Does focusing on the creator who stops after a dozen videos work for you, or should I look at helping a new creator find the first viewers?”

**Why these were chosen.** *The person:* Discovery changes what viewers see, which is a bigger risk and a longer test. The creator with viewers who leave needs deeper analysis. The creator who quits is where the pipeline leaks and the data to help already exists. *The option:* A uses existing data and changes nothing for viewers. B motivates but does not teach. C needs a community and moderation. A also gives B and C a base: the same data can show a milestone later. *The metric:* Videos uploaded would rise from spam. Subscribers gained depends on discovery, which I am not changing. Still posting at week 12 is the behaviour I want, and the watch-time guardrail checks that it is not spam.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the creator who quits and not the one who cannot get views?” Because getting views needs a change in what viewers are shown, which is a bigger risk and test. Keeping a creator needs only a better note, and a creator who stays is more likely to find views.
- *Harm.* “Won’t this create more bad videos?” It could, and that is why I stop if median watch time falls by more than 5%. The note asks for one change to try, not for more videos.
- *Cost.* “Your version one gives no help finding first viewers. Isn’t that the real problem?” For many it is. I accept it because it needs a change to viewer feeds that I cannot test in weeks. If notes work, discovery becomes the second step.
- *Number.* “Why 8 points?” Some creators quit for reasons a note cannot touch, such as time and money. I guess about 40% of quitters quit from not knowing what works, and a note might keep 30% of them: 70 quitters in 100, times 0.4, times 0.3, is about 8 more creators still posting.
- *Exists.* “Doesn’t YouTube Studio already show this?” As far as I know it shows the numbers. My idea is to say in plain words what they mean, which is the gap for a creator with no experience.

**What to learn:** In a two-sided product, pick the side and name what could hurt the other. Often the safest first move is information, not a change to what the other side sees.

## Part 8: Google products for Indian languages, learning and weak networks

Assistant, Lens, Translate, Play, Android, Meet, Search and News, each with a gap that comes from language, cost, a weak network or a first-time user. Product facts are labelled \[not checked\] or “as far as I know”.

### 41. Google Assistant in a household that mixes languages

**Prompt:** How would you improve Google Assistant for a household where people speak a mix of Hindi, English and a regional language?

**Type and clarify:** Improve an existing product. Ask “Does the person mix languages inside one sentence, or switch language from one sentence to the next?”, because mixing inside a sentence is harder to recognise than switching between sentences. Different fixes, so it passes. Ask “Is the request a question, such as the weather, or an action, such as calling someone?”, because a wrong answer is a nuisance; a wrong call or message is a harm. The answer sets the guardrail, so it passes. Skip the speaker model: the recognition problem is the same on a phone or a speaker. Assume a home in a large Indian city where an adult says things like “mummy ko call karo” and “kal ka alarm set karo”, on a phone or a smart speaker. Tell me if that is wrong.

**User and why:** Split by how the person speaks: the mixer (switches languages inside a sentence); the elder (speaks one regional language, with an accent the system hears less often); the child (speaks quickly, with a high voice and made-up words). Choose the mixer. I say three reasons aloud: mixing is how most urban Indian adults actually speak, so this group is the largest; they issue the actions, such as calls and messages, where a mistake matters; and I can measure it as requests repeated within 30 seconds. The elder’s and child’s cases need new voice data, so they come after.

**Goal:** A person who mixes languages gets what they asked for the first time, and is never sent to the wrong action. Google gains more daily use of Assistant in Indian homes and more trust in using it for calls and messages.

**What exists, and the gap:** \[not checked\] As far as I know, Assistant supports Hindi and English and lets people pick more than one language, and it can ask for confirmation on some actions. I am not sure how it handles a sentence that mixes both, so I will assume it picks one language per request and gets the other part wrong. Gap test: is the problem already solved for the mixer? Partly. Several languages can be set, but one request is read in one language. That is a left-out gap: the product supports the languages, but not the way people combine them.

**Premises and tests:** (1) Mixers repeat or rephrase often. Ask eight mixers to keep a tally of repeats for a week. (2) A short “did you mean” with two guesses is answered faster than a repeat. Test with ten people in a mock and time the answers; it passes if at least 8 answer in under 3 seconds. (3) The two guesses include the right one often enough. Check 200 mixed sentences; it passes if the right action is among the two in at least 180. The weakest is the third. If the right action is often not among the two, the prompt becomes another thing to argue with. I test it first.

**Options and choice:** (A) when unsure, offer two guesses and let the person say “one” or “two”; (B) read each request in both languages and pick the more likely sentence; (C) a household setting that tells Assistant which languages each person speaks. Choose A. It turns a failure into a half-second answer and prevents a wrong call by asking before acting. B is the real fix, but it is a research build I cannot test in weeks. C helps only people who set it up, which most will not.

**Step 8, version one and what it gives up.** In: for calls, messages and alarms only, when the confidence is low, Assistant says “Did you mean call Mummy, or call Mamta?” and acts on the answer. Out for now: questions, music, smart-home commands, child and elder voices, and the household setting. It gives up all requests that are not actions, and a better recognition model; I accept that because actions are where a wrong guess costs most, and the prompt can be shipped without new speech models.

**Metric and guardrail:** the share of action requests completed with no repeat in 30 seconds. It stands in for “got it right first time”; it misses the person who gave up, so I add the share of requests abandoned. Guardrail: a call or message sent to the wrong person.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of calls, messages and alarm requests that are completed without a repeat or rephrase within 30 seconds, among mixed-language users who got the prompt, compared with a 10% holdout; I measure it from request logs.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 78%, because asking removes the wrong guess but cannot fix a request that was heard as noise so the gain is about 8 points and not 20.
- **Who could be hurt, and the stop number.** A person whose message or call goes to the wrong contact, such as a family member or a boss. I stop if more than 1 in 500 confirmed actions is reported as wrong, because at 100,000 calls and messages a day from mixed-language users that is 200 wrong calls or messages a day, and a wrong call to a private contact is hard to undo. I measure it from a “that was wrong” phrase or tap within 30 seconds of the action and from calls ended in under 3 seconds.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 3 points, or fewer than 50% of “did you mean” prompts are answered, because 3 points is inside normal week-to-week variation in request logs, and a prompt that people ignore half the time costs more than it saves. I wait 6 weeks, because a household makes several action requests a day, so six weeks gives each person dozens of requests on each side of the comparison.
- **Direction check.** “Does focusing on adults who mix languages in one sentence work for you, or should I look at an elder who speaks only one regional language?”

**Why these were chosen.** *The person:* The elder and the child need new voice data, which is a large build, and failures there are mostly misrecognition, not confirmation. The mixer is the largest group, and a confirmation prompt can be tested without new models. *The option:* A can ship in weeks and prevents the harm. B is better in the long run but cannot be tested quickly. C relies on a setup step that most people skip, which is the same weakness as in Example 36. *The metric:* Requests per day would rise for reasons unrelated to quality. Satisfaction taps are rare. A repeat within 30 seconds is the natural sign of a failure, and abandoned requests cover the weakness that a silent quit does not show as a repeat.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not start with the elder, who struggles most?” The elder’s problem is the accent and dialect model, which needs new data. The mixer’s problem can be reduced by a prompt, so I can show a result in weeks and reach the elder after.
- *Harm.* “What if the prompt asks too often and annoys people?” That is why I only ask when confidence is low, and why I drop the idea if fewer than half the prompts are answered.
- *Cost.* “Your version one doesn’t improve recognition at all. Isn’t that the point?” It is the long-term point. I accept that version one only manages the failure because it ships in weeks and stops the worst harm, and the answers it collects train the better model.
- *Number.* “Why 78% and not 90%?” Some requests fail because of noise or a missing contact, which no prompt can fix. I guess about a third of today’s failures are of that kind.
- *Exists.* “Doesn’t Assistant already ask for confirmation?” As far as I know on some actions. My idea is to make the two guesses specific and to apply it to the mixed-language case.

**What to learn:** For voice, ask whether a wrong guess is an answer or an action. If it is an action, ask before acting.

### 42. Google Lens for a farmer with a sick crop

**Prompt:** How would you design Google Lens for a farmer who wants to know why a crop looks sick?

**Type and clarify:** Design for a user, adding a use to an existing product. Ask “Does the farmer want to know what the problem is, or what to buy and do about it?”, because naming a disease is a recognition job; saying what to do is advice with liability. Different builds, so it passes. Ask “Does the farmer have a smartphone and signal in the field, or only at home?”, because signal in the field means a live check; signal only at home means a saved photo. The answer changes the flow, so it passes. Skip which crop: the flow is the same for any crop and I will start with one. Assume a smallholder in Maharashtra growing tomatoes on two acres, with a basic smartphone and weak signal in the field. Tell me if that is wrong.

**User and why:** Split by who the farmer asks today: the shop-asker (shows a leaf to the pesticide shop and buys what is recommended); the neighbour-asker (asks a more experienced farmer nearby); the officer-waiter (waits for a visit from an agriculture officer who may come days later). Choose the shop-asker. I say three reasons aloud: the shop sells the remedy, so the advice has a conflict of interest and may cost money for no gain; most farmers do this, so the reach is large; and I can measure it as spend on treatments that were not needed. The neighbour-asker is served by people they trust, and the officer-waiter is a service problem.

**Goal:** A farmer with a sick crop learns what is probably wrong and what low-cost step to try, before paying for a treatment. Google gains a high-trust use of Lens in rural India, and data on crop problems that improves the product.

**What exists, and the gap:** \[not checked\] As far as I know, Lens can identify plants and show similar pictures, and there are separate crop-doctor apps that name diseases from a photo. I am not sure how accurate they are on Indian crops in poor light, so I will assume the accuracy is uneven and that Lens does not offer treatment. Gap test: is the problem already solved for this farmer? Partly. A name may be found, but the farmer still has to decide what to do and whom to trust. That is a job gap: the product identifies, and the farmer needs a decision.

**Premises and tests:** (1) Farmers buy a treatment on the shop’s word without a second opinion. Ask eight farmers what they did the last time a crop looked sick. (2) A photo from a phone in the field is clear enough for a likely diagnosis. Collect 100 farmers’ photos; it passes if at least 70 are good enough for an expert to name the problem. (3) The likely diagnosis agrees with an agriculture expert’s. Compare 100 diagnoses with an expert’s; it passes if at least 85 match in the top two. The weakest is the third. If the product names the wrong disease with confidence, the farmer applies the wrong treatment and loses a season. I test it first.

**Options and choice:** (A) a “most likely problem” screen with symptom photos, two possible causes and a line saying how sure the system is; (B) the same, with a list of treatments and a nearby shop; (C) a button that sends the photo to a local agriculture officer or expert. Choose A. It gives the farmer something to compare with the shop’s advice, which is the conflict I found, and it says how sure it is. B moves to advice with money in it, which needs a stronger test. C is slower, because someone must answer, but it is a good second step when A is unsure.

**Step 8, version one and what it gives up.** In: for tomatoes only, one screen after a photo that shows the two most likely problems with symptom photos and the line “fairly sure” or “not sure, ask an expert”, never a treatment. Out for now: other crops, treatments, shops, expert chat, and any dosage. It gives up any advice on what to buy and any other crop; I accept that because naming the likely problem breaks the shop’s monopoly on the diagnosis without taking on the liability of dosage advice.

**Metric and guardrail:** the share of farmers who avoided or reduced a treatment spend. It stands in for “better decision”, and it misses farmers who did nothing and lost the crop, so I also ask whether the crop recovered. Guardrail: a farmer who followed a wrong diagnosis and lost a crop.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of farmers who, in a call 14 days later, say they did not buy a treatment that the shop first recommended, or bought a cheaper one, among farmers who used the screen, compared with a 10% holdout; I measure it from the follow-up call.
- **The number and the reason.** Today I guess 20% (I would look it up first). I expect 30%, because showing the likely problem gives the farmer a second view but cannot overcome the trust in the shop so the gain is about 10 points and not 25.
- **Who could be hurt, and the stop number.** A farmer who trusts “fairly sure” on a wrong disease and delays the right treatment until the crop is lost. I stop if more than 2% of “fairly sure” diagnoses are judged wrong by an expert on the weekly sample, because at 50,000 scans a week that is 1,000 farmers a week told wrongly they can be fairly sure, and one lost crop is a season’s income. I measure it from a weekly random sample of 200 scans that an agriculture expert labels.
- **The drop number and the wait.** I drop the idea if the gain in farmers who avoid or reduce a treatment is under 4 points, or fewer than 30% of farmers who try the screen use it again in the next fortnight, because 4 points is inside the noise of a follow-up call survey, and a tool farmers use once and drop is not changing the habit. I wait 10 weeks, because a crop cycle runs about three months and problems appear at particular stages, so ten weeks is needed to see problems at more than one stage.
- **Direction check.** “Does focusing on the farmer who relies on the shop’s advice work for you, or should I look at the farmer who waits for an officer?”

**Why these were chosen.** *The person:* The neighbour-asker already has a trusted second opinion. The officer-waiter is a service-capacity problem that a phone cannot fully solve. The shop-asker has the clearest conflict of interest and a measurable spend. *The option:* A tests the weakest premise, the accuracy, without adding dosage risk. B adds liability. C needs people on the other end. A also makes C more useful, since the expert sees the photo and the first guess. *The metric:* Scans per day would rise from curiosity. Diagnosis accuracy is a model measure, not a farmer outcome. Avoided or reduced spend is the decision I am trying to change, and crop recovery guards against farmers who changed and lost.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not the farmer who is waiting for an officer?” Because that is a capacity problem of the department, and a phone would make a poor substitute for a visit. The shop-asker can be helped by information alone.
- *Harm.* “What if the diagnosis is wrong?” That is my weakest premise, so I test 100 diagnoses against an expert first, I say “not sure” when the confidence is low, and I stop if more than 2 in 100 “fairly sure” cases are wrong.
- *Cost.* “Why no treatment advice, which is what the farmer wants?” Treatments need dosage and local rules, which carry liability. Version one names the problem, and treatment comes after the accuracy is proven.
- *Number.* “Why 10 points and not 25?” Trust in the shop is old and strong. I guess the screen differs from the shop’s advice for about 4 farmers in 10, and about a quarter of those change what they buy: 4 in 10 times a quarter is 10 in 100, which is the 10 points.
- *Constraint.* “What if there is no signal in the field?” The photo is saved and sent when the phone finds signal, so the farmer may answer at home that evening. I would measure how long the delay is.

**What to learn:** When advice costs money or a season, ship the recognition before the recommendation, and say how sure you are.

### 43. Google Translate between a doctor and a patient

**Prompt:** How would you design Google Translate for a doctor and a patient who do not share a language?

**Type and clarify:** Design for a user. Ask “Is the conversation in a clinic with a nurse nearby, or in a place with no help, such as a rural visit?”, because a clinic can use a human check; a rural visit cannot. Different guardrails, so it passes. Ask “Is the goal to understand symptoms, or to understand instructions such as doses?”, because symptoms can be asked again; a dose must be right once. The answer changes the risk, so it passes. Skip the language pair: the design is the same for any pair and I will start with Hindi and Kannada. Assume a government clinic in a Karnataka town where a doctor who speaks Kannada and English sees a migrant patient who speaks Hindi, with a phone on the desk. Tell me if that is wrong.

**User and why:** Split by the part of the visit: the symptom story (the patient describes what hurts and since when); the diagnosis and plan (the doctor explains what is wrong and what to do); the dose and warning (the doctor says how to take the medicine and what to avoid). Choose the dose and warning. I say three reasons aloud: a wrong dose or a missed allergy warning can cause real harm, which is the largest cost of the three; it is short and predictable, so it can be done more exactly than free talk; and I can measure it by whether the patient repeats the instruction correctly. The story and the plan come after.

**Goal:** A patient who does not share the doctor’s language leaves knowing exactly how to take their medicine and what to avoid. Google gains trust in Translate as a tool for serious conversations, and a case that shows its limits honestly.

**What exists, and the gap:** \[not checked\] As far as I know, Translate has a conversation mode that translates both ways by voice and text, and offers saved phrases. I am not sure how it treats numbers and units like “twice a day after food”, or whether it shows how sure it is, so I will assume it does neither. Gap test: is the problem already solved for this patient? Partly. Free conversation can be translated, but a dose line that must be exact has no guarantee. That is a moment gap: the product works for talk, and fails at the one moment where the exact words are most important.

**Premises and tests:** (1) Patients leave unsure about doses when no one shares their language. Ask eight patients or nurses about the last time a dose was unclear. (2) A doctor will pick a ready-made instruction from a short list instead of speaking freely. Show ten doctors a mock list of 20 instructions and count whether they would use it. (3) The translations in the list are correct, including numbers and warnings. Have two bilingual clinicians check the 20 instructions in each language; it passes if every one is judged exactly right. The weakest is the third. A single wrong word in a fixed list is repeated for every patient who sees it. I test it first and with two reviewers.

**Options and choice:** (A) a short list of pre-checked dose and warning phrases that the doctor taps and the patient hears and reads; (B) free translation of everything, with a “not sure” warning on numbers; (C) a printed card in the patient’s language, produced from the same list. Choose A. It guarantees the exact words for the most dangerous part, and the review is a one-time job. B repeats today’s risk on the dangerous part. C is useful afterwards, so it is a second step on the same list.

**Step 8, version one and what it gives up.** In: a list of 20 pre-checked instructions in Hindi and Kannada (“take one tablet after food, twice a day”, “do not take if allergic to penicillin”), reviewed by two bilingual clinicians, with the doctor tapping an instruction and the patient hearing it, seeing it and tapping “understood”. Out for now: free conversation, other languages, printing, symptoms and diagnoses. It gives up any free talk and any language beyond one pair; I accept that because the dose and warning are where harm is greatest, and a fixed list can be checked completely.

**Metric and guardrail:** the share of patients who repeat the instruction correctly. It stands in for “understood the dose”; it misses patients who repeat but do not follow, so I add a call-back at one week for a sample. Guardrail: a patient given a wrong instruction.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of patients who repeat the instruction correctly when the nurse asks them to say it back, among visits that used the list, compared with visits in the same clinic that used ordinary translation; I measure it from a nurse’s tick sheet on a sample of visits.
- **The number and the reason.** Today I guess 60% (I would look it up first). I expect 85%, because exact pre-checked phrases remove the wrong-word cases but cannot help a patient who cannot read or hear well so the gain is about 25 points and not 40.
- **Who could be hurt, and the stop number.** A patient who takes a wrong dose or misses an allergy warning because a phrase was wrong or was chosen wrongly. I stop if even one phrase is found wrong after review, or more than 1 in 1,000 uses is reported by a patient or doctor as the wrong phrase, because one wrong fixed phrase is repeated for every patient who sees it, and at 100,000 uses a month 1 in 1,000 is 100 patients a month given a wrong instruction. I measure it from a monthly re-check of every phrase by a bilingual clinician and a one-tap “this is wrong” on every phrase.
- **The drop number and the wait.** I drop the idea if the gain in correct repeat-backs is under 8 points, or fewer than 5 in 10 doctors who try the list use it for the next patient, because 8 points is inside the difference between nurses scoring on a tick sheet, and a list used for fewer than half the patients has not changed the visit. I wait 8 weeks, because a clinic sees dozens of patients a day, but only some do not share the doctor’s language, so eight weeks is needed to collect enough such visits.
- **Direction check.** “Does focusing on the dose and the warning work for you, or should I look at helping the patient describe their symptoms?”

**Why these were chosen.** *The person:* The symptom story is open talk, where a mistake can be corrected by asking again. The plan is explained over time. The dose and warning must be right once, and the list is short enough to check completely. *The option:* A is the only option with an exact guarantee. B keeps today’s risk on the dangerous part. C needs the list. A also makes B safer later, since free talk can sit beside a checked list. *The metric:* Number of translations would rise with no extra safety. Satisfaction is high for a smooth conversation even when the dose is wrong. A correct repeat-back is the nearest thing to proof of understanding, and the one-week call covers its weakness.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not the symptom story, which is more of the visit?” Because a mistake in the story can be repaired by asking again, and a mistake in the dose cannot. I put the effort where an error stays uncorrected.
- *Harm.* “What if a phrase is wrong?” That is my weakest premise, so two clinicians review every phrase before launch, I re-check monthly, and I stop even if one phrase is found wrong.
- *Cost.* “With only 20 phrases, won’t the doctor go back to free translation?” Probably, for the rest of the visit. The list is for the part that must be exact, and I would add phrases based on the ones doctors ask for.
- *Number.* “Why 85% and not 100%?” Some patients cannot read or hear well, and some repeat without understanding. I guess about 15 in 100 will still need a human.
- *Exists.* “Isn’t this what a human interpreter does better?” Yes, where one is available. This is for the clinic that has none, so the comparison is with no help, not with an interpreter.

**What to learn:** In high-stakes talk, find the short part that must be exact, and give it a checked list. Do not try to make everything exact.

### 44. Google Play, a phone that is almost full

**Prompt:** How would you improve Google Play for a user whose phone storage is almost full?

**Type and clarify:** Improve an existing product. Ask “Is the person trying to install something new, or taking a photo or video when the phone says it is full?”, because a blocked install is a Play problem; a blocked photo is a phone problem. Different owners and builds, so it passes. Ask “Does the person know what is using the space?”, because someone who knows can delete; someone who does not needs a breakdown. The answer sets how much to show, so it passes. Skip the phone brand: the problem is the same on any Android phone. Assume a user in India with a 32 GB phone, over 90% full, who wants to install a new app and sees “not enough space”. Tell me if that is wrong.

**User and why:** Split by what the person does when stuck: the deleter (removes apps at random and sometimes loses something they wanted); the quitter (gives up on the new app); the repeater (clears the same things every week). Choose the deleter. I say three reasons aloud: a person who deletes at random is most likely to lose something they wanted, which is the costliest failure; the moment is clear, since the install has just failed; and I can measure it as installs completed after the stop. The quitter and the repeater are served partly by the same screen.

**Goal:** A person whose phone is full completes the install they wanted, without losing anything they care about. Google gains more completed installs, and fewer abandoned downloads, which is a direct gain for Play.

**What exists, and the gap:** \[not checked\] As far as I know, Android and Play show a “not enough space” message, and the phone has a storage manager and a Files app that suggest cleanups. Play also has lighter “Lite” versions of some apps. I am not sure how many people open the storage manager when the install fails, so I will assume most do not. Gap test: is the problem already solved for this person? The tools exist elsewhere on the phone. At the moment of the failure, the message gives no way to fix it. That is a moment gap: help exists but not where the person is stuck.

**Premises and tests:** (1) People who see “not enough space” give up or delete at random. Ask eight people what they did the last time it appeared. (2) A short list of safe things to remove, with sizes, will be used instead of random deletion. Show ten people a mock and see which items they choose. (3) The list can mark “safe to remove” correctly, such as apps unused for 90 days or cached files. Check 100 suggestions with their owners; it passes if at most 2 are items the owner wanted to keep. The weakest is the third. A suggestion that removes something the person wanted is the exact harm I am trying to prevent. I test it first.

**Options and choice:** (A) a screen at the failure that shows what to remove, sorted by size and last use, with the exact space it frees; (B) a lighter version of the app offered as an alternative; (C) an automatic cleanup that runs overnight. Choose A. It meets the person at the failure, shows the cost of each removal and leaves the person in control. B fits only apps that have a light version. C acts without asking, which is the harm I want to avoid.

**Step 8, version one and what it gives up.** In: when an install fails for lack of space, one screen lists up to five items to remove, such as apps unused for 90 days or cached files, with the space each frees and the total needed, and the person taps each one to confirm. Out for now: photos, videos, messages, overnight cleanup, lighter versions and any removal without a tap. It gives up photos and videos, which are the largest users of space; I accept that because apps and caches can be restored by a reinstall, while a deleted photo cannot, so version one stays on what can be recovered.

**Metric and guardrail:** the share of failed installs completed within 10 minutes. It stands in for “got unstuck”; it misses people who solved it by deleting a photo, so I add the share who report deleting something they wanted. Guardrail: a person who loses something they wanted.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of failed installs that complete within 10 minutes, among people who saw the screen, compared with a 10% holdout who saw the usual message; I measure it from install logs.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 50%, because a clear list removes the search for what to delete but cannot free space when everything left is wanted so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A person who removes an app with data that cannot be restored, such as a game with progress stored only on the phone. I stop if more than 1 in 100 completed cleanups is followed within 7 days by a report of “I deleted something I needed”, because at 400,000 cleanups a day that is 4,000 people a day losing something they wanted. I measure it from a one-tap question seven days later and from reinstalls of the same app within three days.
- **The drop number and the wait.** I drop the idea if the gain in installs completed is under 5 points, or fewer than 40% of people who see the screen use it, because 5 points is inside the normal swing in install logs, and a screen used by fewer than four people in ten is not the way they get unstuck. I wait 4 weeks, because a phone nearly full hits this moment repeatedly, so four weeks gives each person several failures to compare.
- **Direction check.** “Does focusing on the person who deletes at random work for you, or should I look at the person who gives up on the new app?”

**Why these were chosen.** *The person:* The quitter is helped by the same screen, since the list frees space. The repeater needs a standing fix, which is a different design. The deleter has the highest cost of a mistake and the clearest trigger. *The option:* A is a screen I can build in the existing flow and test. B depends on the app having a light version. C acts without consent. A also gives the data to design C safely later. *The metric:* Installs per day would rise for reasons outside this screen. Space freed would reward deleting more than needed. Completed installs after a failure is the outcome, and the “I deleted something I needed” report is its guardrail.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the deleter and not the person who needs more space on the phone?” More space needs a different phone. The deleter is who I can help in this moment, and the screen also helps the quitter.
- *Harm.* “What if the list suggests something important?” That is my weakest premise, so I test 100 suggestions first, I keep photos and messages out, and I stop if more than 1 in 100 cleanups leads to a “needed it” report.
- *Cost.* “You leave out photos, which fill most phones. Isn’t that the main thing?” It is often the main thing, and deleting a photo cannot be undone. I leave it for a later version with a cloud backup check.
- *Number.* “Why 50% and not 80%?” When everything left on the phone is wanted, nothing can be freed. I guess about 4 in 10 stuck phones have nothing safe to remove, so at most 60 in 100 can get unstuck, and I expect to reach 50.
- *Business.* “How does this help Google?” A failed install is a lost user for an app developer and a lost download for Play. Each completed install is direct value.

**What to learn:** A moment of failure is the best place to help. Check what the help could destroy, and keep to what can be restored.

### 45. Android for a first-time smartphone user over 55

**Prompt:** How would you design the first week on an Android phone for a person over 55 who has never used a smartphone?

**Type and clarify:** Design for a user. Ask “Who sets the phone up, the person, a family member or a shop?”, because a family member can set it for them; a shop sets it once and leaves. The helper changes the design, so it passes. Ask “Does the person read and type in a regional language, English, or neither?”, because language sets the keyboard, the voice and the instructions. It changes the build, so it passes. Skip the phone price: the first week is the same for a cheap or a mid-range phone. Assume a person of 60 in a small Indian city who reads Marathi, whose son in another city bought the phone and had a shop set it up. Tell me if that is wrong.

**User and why:** Split by what the person wants from the phone: the caller (wants to call and video call children and grandchildren); the payer (wants to pay bills or receive money); the watcher (wants songs, devotional videos and news). Choose the caller. I say three reasons aloud: calling family is why most people in this position get the phone; it is a single task that I can make work in the first hour; and I can measure it as calls made on day 7. Payments and videos matter, but they carry risk (payments) or need more learning (videos).

**Goal:** A person who has never used a smartphone makes a video call to a family member alone by the end of the first week. Google gains a new active Android user and one more person in a family on Google services.

**What exists, and the gap:** \[not checked\] As far as I know, Android has a simple mode on some phones, large text and display size, contact shortcuts and Duo or Meet for video calls, and shops often install apps at purchase. I am not sure how many people use these on day one, so I will assume the shop sets the phone up as for anyone and leaves. Gap test: is the problem already solved for this person? Not for the first week. The features exist and nobody turns them on for this person. That is a usage gap: the capability is there but the default is for a different user.

**Premises and tests:** (1) First-time users want to call family above everything. Ask eight such users or their children what the first thing was. (2) A home screen with four photos of contacts is understood without teaching. Show ten such users a mock and see whether they can start a call in under a minute. (3) A family member can set it up in 10 minutes from a link without being in the same room. Time five children setting up a parent’s phone remotely; it passes if at least 4 finish in 10 minutes. The weakest is the third. If the remote setup is hard, it will not be done and the default stays as today. I test it first.

**Options and choice:** (A) a “family home” mode set by the child, with four large faces that start a video call; (B) a guided first-day lesson on the phone itself; (C) a pack the shop installs, with the mode on by default. Choose A. It gives the person a phone that works for the one task they want and needs no teaching. B depends on the person learning alone. C depends on shops, which I do not control, but it becomes a good channel once A exists.

**Step 8, version one and what it gives up.** In: a link the family member opens that sets up a “family home” screen with up to four contact faces, large text, a one-tap video call and nothing else visible except an “ask for help” button that calls the family member. Out for now: payments, apps and videos, shop packs, voice and lessons. It gives up every use of the phone except calling and any independence for the person to explore; I accept that because a phone that does one thing well in the first week is more likely to be used than one that offers everything and confuses.

**Metric and guardrail:** the share of new users who make a video call alone in week one. It stands in for “using it independently”; it misses users who called only because someone stood by, so I add the share who call again in week four. Guardrail: a person who is cut off from help or exposed to a scam because the mode hides everything.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people who make at least one video call alone on day 7 and day 14, among phones set up with the mode, compared with phones set up in the usual way; I measure it from call logs where both sides agreed to share usage data.
- **The number and the reason.** Today I guess 35% (I would look it up first). I expect 60%, because a simple screen removes the learning cost of the first call but cannot help a person who has no one to call so the gain is about 25 points and not 45.
- **Who could be hurt, and the stop number.** A person who receives a scam call or message in the family home and cannot tell it from a relative’s, because the screen looks the same for everyone who calls. I stop if the group’s reported scam contacts in 30 days are higher than the holdout’s by more than 0.5 percentage points, because at 400,000 setups a month, 0.5 points is 2,000 people more exposed, and an older person who is scammed in week one will never trust the phone. I measure it from a 30-day follow-up question and from reports to the scam-reporting tool.
- **The drop number and the wait.** I drop the idea if the gain in week-one video calls is under 8 points, or fewer than 50% of those who call in week one call again in week four, because 8 points is inside the difference between households, and a feature that half the people stop using within three weeks was a novelty. I wait 4 weeks, because the metric needs day 7, 14 and 28, so the test cannot be read before the first group has been on the phone for four weeks.
- **Direction check.** “Does focusing on the person who wants to call family work for you, or should I look at the person who wants to pay bills?”

**Why these were chosen.** *The person:* The payer faces fraud risk and needs more learning. The watcher needs more apps and a bigger screen. The caller has the clearest goal, the lowest risk and the fastest test. *The option:* A removes the learning, which is the real barrier. B puts the burden on the learner. C relies on shops. A gives shops a pack worth installing later. *The metric:* Phones activated would rise even if nobody used them. Screen time tells nothing about independence. A video call made alone in week one is the behaviour I want, and the week-four repeat shows it is not a one-off.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why design for the person and not the child who buys the phone?” The child is the buyer and the helper, so I serve the child through the setup link, but success is the parent using it alone. I measure the parent.
- *Harm.* “Isn’t a one-thing phone limiting?” Yes, and that is the cost I accept. A person who uses one thing every day will later try a second, and a person who is confused on day one will not try anything.
- *Cost.* “Why no payments, which the parent might need?” Payments are a fraud risk for a person new to the phone. I would add them with checks after the calls work, and with the child’s approval.
- *Number.* “Why 60% and not 90%?” Some people have nobody to call, a poor signal or poor eyesight, which no screen fixes. I guess about 4 in 10 new users will not call alone in week one however we design.
- *Exists.* “Don’t some phones already have a simple mode?” As far as I know yes. The gap is that nobody turns it on for this person, so I make it a link the child sends.

**What to learn:** When the buyer and the user differ, give the buyer a way to set the phone up for the user, and measure the user.

### 46. Google Meet for a rural teacher on a weak network

**Prompt:** How would you improve Google Meet for a school teacher in a village with a weak mobile network?

**Type and clarify:** Improve an existing product. Ask “Does the teacher teach live to students on their own phones, or to a room of students with one shared screen?”, because students on phones need a low load per phone; a room needs one strong stream. Different builds, so it passes. Ask “What must not be lost, the teacher’s voice, the board or the students’ faces?”, because the voice and the board carry teaching; faces do not. The answer sets what to drop first, so it passes. Skip the subject: the network problem is the same for any subject. Assume a teacher in a village school in India teaching 40 students on their own phones, with a signal that drops several times a lesson. Tell me if that is wrong.

**User and why:** Split by what the student loses when the network drops: the voice-loser (cannot hear the teacher and misses the explanation); the board-loser (cannot see the slide or the writing); the dropped student (is thrown out and cannot get back). Choose the voice-loser. I say three reasons aloud: in a lesson the voice carries most of the teaching; audio needs the least data, so it is the most protectable; and I can measure it as minutes of the lesson the student heard. The slide and the rejoin are second steps.

**Goal:** A student on a weak network hears the whole lesson, even when the picture stops. Google gains more lessons completed on Meet and trust among schools in places with poor signal.

**What exists, and the gap:** \[not checked\] As far as I know, Meet lowers video quality when the network is poor, can turn off incoming video and has a phone-dial-in option in some plans. I am not sure how quickly it falls back to audio only, or how it behaves on 2G or 3G, so I will assume it keeps trying video until the call breaks. Gap test: is the problem already solved for this student? Partly. The controls exist, but the student must find them while missing the lesson. That is a moment gap: the fix exists but not at the moment the signal drops.

**Premises and tests:** (1) Students miss lessons because the call drops, and not because they do not attend. Ask eight teachers how many students are lost per lesson and why. (2) Audio-only keeps a student in the lesson through a drop in signal. Test on two weak networks with ten phones; it passes if at least 8 stay connected through a 10-minute lesson. (3) Students will accept an audio-first lesson without seeing the teacher. Ask ten students after a trial lesson whether they followed it; it passes if at least 8 say yes. The weakest is the second. If audio also drops, the change gives nothing. I test it first with a real weak network.

**Options and choice:** (A) when the network is poor, switch the student to audio only and show the last slide; (B) record the lesson so a student who dropped can replay what was missed; (C) let the teacher send the slides in advance. Choose A. It keeps the student in the live lesson, which a recording cannot do, and it works at the moment of failure. B is a good second step for a missed part. C helps only when the teacher prepares slides, which is a habit I cannot assume.

**Step 8, version one and what it gives up.** In: on a student’s phone, when the measured speed falls under a limit for 5 seconds, Meet turns off all incoming video, keeps the audio and the last shared slide on screen, and shows “low data mode: audio and slides”. It returns to video when the speed recovers. Out for now: recordings, advance slides, rejoin help, teacher tools and any change on the teacher’s side. It gives up seeing the teacher’s face and live writing on the board; I accept that because the teacher’s voice and the last slide carry most of the lesson, and they fit the weakest network.

**Metric and guardrail:** the median share of lesson minutes with audio. It stands in for “heard the lesson”; it misses a student who is connected but not listening, so I add a one-question check on lessons for a sample. Guardrail: a student who cannot follow because the slide on screen is out of date.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median share of lesson minutes that a student on a weak network is connected with audio, among students who got low-data mode, compared with similar students on the usual version; I measure it from connection logs.
- **The number and the reason.** Today I guess 65% (I would look it up first). I expect 85%, because audio and a still slide need a small fraction of the data video needs but cannot help a student with no signal at all so the gain is about 20 points and not 35.
- **Who could be hurt, and the stop number.** A student who sees an old slide while the teacher is talking about a new one and cannot follow. I stop if more than 5% of students in low-data mode report that the slide did not match, because at 300,000 students a day in low-data mode that is 15,000 students a day following the wrong slide. I measure it from a one-tap “the slide is old” button and from the teacher’s own mismatch flag.
- **The drop number and the wait.** I drop the idea if the gain in connected minutes is under 5 points, or fewer than 60% of students in low-data mode stay to the end of the lesson, because 5 points is inside the normal difference between networks day to day, and a mode that leaves four students in ten dropping out is not keeping them in the lesson. I wait 6 weeks, because signal quality varies by day and weather, so six weeks gives enough good and bad days to compare.
- **Direction check.** “Does focusing on keeping the teacher’s voice for the student work for you, or should I look at helping a student who has been dropped to get back?”

**Why these were chosen.** *The person:* The board-loser is helped by the same mode since it keeps the slide. The dropped student needs a different flow. The voice-loser has the simplest fix with the largest share of the lesson. *The option:* A keeps the live lesson, which matters for questions and attention. B replaces the lesson with a recording. C needs the teacher to prepare. A also provides the audio that B would later record. *The metric:* Number of lessons held would rise even if the students could not follow. Attendance counts people who joined but may not have heard. Minutes with audio measure what the student actually received.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the student and not the teacher?” The teacher’s problem is the network too, but the student is the person who loses the lesson, and changes on the student’s phone need nothing from the teacher.
- *Harm.* “What if the slide is out of date?” That is why I count “slide is old” taps and stop at 5%. A teacher flag helps catch it earlier.
- *Cost.* “Students lose the teacher’s face. Isn’t that important?” It matters for attention and warmth, and I accept losing it because it takes most of the data. I would bring it back when the speed allows.
- *Number.* “Why 85% and not 100%?” Some students have no signal for minutes at a time, and no mode fixes that. I guess about 15 in 100 lesson minutes are of that kind.
- *Exists.* “Doesn’t Meet already lower quality on a weak network?” As far as I know, yes. It keeps trying video, so my change is to give up video on purpose, early, to protect audio.

**What to learn:** When a constraint cannot be removed, decide in advance what to keep and what to give up, and keep the part that carries the value.

### 47. Google Search for a person who types Hindi in English letters

**Prompt:** How would you improve Google Search for a person who types Hindi in English letters, such as “bukhar ka ilaj”?

**Type and clarify:** Improve an existing product. Ask “Is the person typing a question to learn something, or a name or a product to find?”, because a question needs understanding; a name needs matching. Different builds, so it passes. Ask “Does the person read the results in Hindi, in English or in both?”, because the reading language decides which pages to show. It changes the build, so it passes. Skip the device: the issue is the same on any phone. Assume a person in a small Indian city who types Hindi words in Roman letters on a phone and reads Hindi pages. Tell me if that is wrong.

**User and why:** Split by what the person is searching for: the learner (asks how something works or what to do); the finder (looks for a name, product or place); the health-seeker (asks about symptoms or medicine). Choose the health-seeker. I say three reasons aloud: a health query is the riskiest, since a wrong result can lead to harm; a person who is unsure of spelling in Roman letters is likely to get worse pages; and I can measure it as the share of such queries that end in a result a reviewer rates as good. Learner and finder queries are served better already, as far as I know.

**Goal:** A person who types a health question in Hindi written in English letters gets a clear, safe answer in Hindi. Google gains more trust in Search for health questions in India and more use by people who do not type in the Devanagari script.

**What exists, and the gap:** \[not checked\] As far as I know, Search suggests corrections and transliterates some Roman Hindi into Devanagari, and shows health information panels from trusted sources in some languages. I am not sure how well it does this for Roman Hindi health queries, so I will assume it handles common words but not the many spellings. Gap test: is the problem already solved for this person? Partly. Some queries work and others return thin or English results. That is a left-out gap: the product works for the standard spelling, and fails for the way many people write.

**Premises and tests:** (1) Many people type Hindi in English letters, and spell the same word several ways. Collect 200 real queries from eight people and count the spelling variants. (2) For such queries, the results are often worse than for the same query in Hindi script. Run 50 such queries in both scripts; it passes if the Roman ones are worse in at least 20. (3) A reviewer can tell reliably which health results are safe. Have two doctors rate 50 results; it passes if they agree on at least 40. The weakest is the third. If doctors cannot agree on what is safe, I cannot guard the harm. I test it first.

**Options and choice:** (A) read the Roman text as Hindi and show Hindi results with the trusted health panel; (B) show a small prompt, “did you mean बुखार का इलाज?”, before the results; (C) show English results with a translation. Choose A. It fixes the problem without asking the person to do anything and uses the health panel that exists. B adds a step for the person. C answers in a language the person may not read.

**Step 8, version one and what it gives up.** In: for health queries typed in Roman Hindi, the query is read as Hindi, the top results are Hindi pages from trusted sources, and a short panel says what to do now and when to see a doctor; non-health queries are unchanged. Out for now: non-health queries, other languages and any treatment advice beyond the panel. It gives up all other topics typed in Roman letters; I accept that because health is where a bad result costs most, and a narrow start lets me check every result with doctors.

**Metric and guardrail:** the share of Roman Hindi health queries with top-three results rated good by doctors. It stands in for “got a safe answer”; it misses whether the person understood, so I add click-through on the panel. Guardrail: a person shown unsafe advice for a health query.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of Roman Hindi health queries in which a doctor reviewer rates the top three results as good, among queries from the new version, compared with the old version on the same queries; I measure it from a weekly sample of 200 queries rated by two doctors.
- **The number and the reason.** Today I guess 55% (I would look it up first). I expect 75%, because reading the text as Hindi brings the right pages but cannot fix pages that are poor to begin with so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A person who follows unsafe advice, such as a home remedy for a symptom that needs a doctor. I stop if more than 1 in 200 sampled health queries get a result judged unsafe by the reviewers, because at 100,000 Roman Hindi health queries a day that is 500 people a day shown unsafe advice. I measure it from a weekly sample of 200 queries rated by two doctors and from reports on the panel.
- **The drop number and the wait.** I drop the idea if the gain in good results is under 5 points, or doctors disagree on more than 20% of the sampled ratings, because 5 points is inside the sampling error of 200 queries, and ratings that disagree one time in five mean I cannot tell good from bad. I wait 6 weeks, because a weekly sample of 200 builds to 1,200 rated queries in six weeks, enough to separate a 5-point change from noise.
- **Direction check.** “Does focusing on health queries in Roman Hindi work for you, or should I look at product and shopping queries?”

**Why these were chosen.** *The person:* The finder is helped by spelling matching, which is lower risk and can follow. The learner’s queries need sentence understanding. The health-seeker has the highest cost of a bad result and the clearest way to check it. *The option:* A needs no action from the person, and the panel is already trusted. B adds a step and many will skip it. C does not fit a person who reads Hindi. A also leaves B as a fallback for low confidence. *The metric:* Queries answered would rise for reasons unrelated to safety. Clicks reward any result. Doctor ratings measure safety directly, and click-through on the panel checks that the person used it.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why health and not shopping, which is bigger?” Because a bad shopping result costs a few rupees and a bad health result can cost more. I would start where I can check results with doctors, and extend the spelling fix after.
- *Harm.* “What if doctors disagree on what is safe?” Then I cannot guard the harm, so I would pause. That is why I drop the idea if they disagree on more than one in five.
- *Cost.* “You leave out the other topics. Don’t they have the same spelling problem?” They do, and the spelling work carries over once the health version is proven.
- *Number.* “Why 75% and not 95%?” Some pages on a health topic are poor in any script, which no reading of the query fixes. I guess about a quarter of health queries will still return weak pages.
- *Exists.* “Doesn’t Search already transliterate?” As far as I know for some words. I assume it misses the variant spellings, and the 50-query test would show that, with the gap smaller if I am wrong.

**What to learn:** Find the way people really use the product, even when it is not the way it was designed, and set the guardrail by the cost of the worst result.

### 48. Google News, ten minutes in the morning

**Prompt:** How would you improve Google News for a person who reads news for ten minutes each morning?

**Type and clarify:** Improve an existing product. Ask “Does the person want national news, local news or news about their own field?”, because local news needs place data; field news needs topics. Different builds, so it passes. Ask “Do they want to be told what happened, or to understand why?”, because a digest of facts is shorter than an explainer. The answer changes the length of each item, so it passes. Skip the device: the idea works on any phone. Assume a working person in Bengaluru who opens the app on the way to work and wants to know what matters in the city and the country, and stops when the ten minutes are over. Tell me if that is wrong.

**User and why:** Split by what they want to be able to say afterwards: the informed colleague (wants to follow what others will talk about); the local planner (wants to know what affects the commute, the neighbourhood and prices); the specialist (wants one field, such as finance or tech). Choose the local planner. I say three reasons aloud: local news changes a person’s day in a way national news does not; the information is time-sensitive, so a morning slot fits; and I can measure it as news the person acted on. The national story is already well served, and the field reader is a niche.

**Goal:** A person reads for ten minutes and knows what in their city affects their day, and what the main national story is. Google gains a morning habit for the app and a reason for people to open it before other apps.

**What exists, and the gap:** \[not checked\] As far as I know, Google News has a personalised feed, a local section, a “full coverage” view and a daily briefing in some places. I am not sure how many people use the briefing or whether its length is fixed, so I will assume the feed is endless and the briefing is not ten minutes. Gap test: is the problem already solved for this person? Partly. The pieces exist, but the feed has no end. That is a job gap: the product keeps people reading, and this person wants to be done.

**Premises and tests:** (1) People stop reading after about ten minutes whatever is left. Ask eight such people when they stop and why. (2) A digest of 8 to 10 items, ending with “that’s all for today”, is accepted as enough. Test a mock digest with ten people and see whether they say they feel informed. (3) Local items can be found reliably for a city by the location the person has already chosen. Check 30 digests; it passes if at least 27 have at least three items that a local reader judges to be about the city. The weakest is the second. If people feel they have missed something, they will go back to the endless feed. I test it first.

**Options and choice:** (A) a digest of up to ten items, ordered by what changes the day, with a clear end; (B) an alert sent only when something affects the commute; (C) a weekly summary of local news. Choose A. It matches the time budget and has a clear end. B is useful but covers only one kind of news. C serves a different habit, weekly, and many will not return.

**Step 8, version one and what it gives up.** In: one morning digest of up to ten items, six local and four national, each in two lines, ordered by what changes the day, with a final line “that’s all for today”, and no further scroll. Out for now: alerts, personal topics, video, audio and any ranking by clicks. It gives up the endless feed that some people enjoy; I accept that because the person said they have ten minutes, and a product that stops is the one that fits them.

**Metric and guardrail:** the share who finish the digest on 4 mornings in 5. It stands in for “informed in ten minutes”; it misses a person who finishes but does not learn, so I add a one-question check on a sample. Guardrail: a person shown a one-sided or wrong story.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people who finish the digest on at least 4 mornings in 5, among people who got it, compared with a 10% holdout who saw the usual feed; I measure it from reading logs.
- **The number and the reason.** Today I guess 25% (I would look it up first). I expect 45%, because a digest with an end is easier to finish than a feed but cannot help a person who has less than ten minutes so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A reader who gets a wrong story or the same publisher’s view every day because the digest has only ten slots. I stop if more than 1 in 200 digests carries a story that is later corrected, because at 5 million digests a day that is 25,000 people reading a wrong story, and a short digest has no room for a correction. I measure it from published corrections matched to digest contents each day and a “report a problem” button.
- **The drop number and the wait.** I drop the idea if the gain in people finishing is under 5 points, or fewer than 35% of people open the digest on the second week, because 5 points is inside the difference between busy and quiet weeks, and a digest opened by fewer than one person in three on the second week has not become a habit. I wait 6 weeks, because the habit is a morning habit, so six weeks gives about 30 mornings and covers busy and quiet news weeks.
- **Direction check.** “Does focusing on a short local digest with an end work for you, or should I look at an alert for things that affect the commute?”

**Why these were chosen.** *The person:* The informed colleague is served by every national feed. The specialist is a niche with specialist products. The local planner has information that changes the day and no product that ends. *The option:* A fits the time budget and has an end. B covers one kind of news. C is weekly, not morning. A also gives B something to send alerts about later. *The metric:* Time in the app would rise with an endless feed, which is the opposite of the goal. Items read is an easy number to inflate. Finishing on four mornings in five is the habit that matches the ten-minute budget.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why local and not national?” National news is well served already. Local news changes what the person does on the day and is thinly served, so the same ten minutes deliver more value.
- *Harm.* “What if ten items give a narrow view?” That is the guardrail. I check that no publisher gives more than a set share of items, and I stop if more than 1 in 200 digests carries a story later corrected.
- *Cost.* “Won’t people want more than ten items?” Some will, and the full feed is one tap away. The digest is for the person who said ten minutes.
- *Number.* “Why 45% and not 80%?” A person with no time on a given day will skip it, and some people will still prefer the feed. I guess a quarter of people never finish whatever we do.
- *Business.* “Doesn’t a feed with an end lose time and ads?” In the digest, yes. I accept that for a habit that brings the person back every morning, and the feed is still there.

**What to learn:** When the person has a fixed budget, design for “enough” and put an end on the product.

## Part 9: Devices

Eight device questions. For each, say who uses it and who buys it, what version one costs, and what it does that a phone cannot, and check that a physical product is what the interviewer means. Hardware costs are guesses to be checked with a hardware team.

### 49. A pill reminder for an older parent who lives alone

**Prompt:** Design a device that helps an older person who lives alone take their medicines on time.

**Type and clarify:** Design for a user, and it is a device question. Ask “Does the person take the same medicines at the same times every day, or does the plan change?”, because a fixed plan can be put in a box; a changing plan needs a person or a doctor in the loop. Different builds, so it passes. Ask “Does the person already use a smartphone comfortably?”, because if yes, a phone reminder may be enough; if no, a device must work alone. The answer decides whether a device is needed at all, so it passes. Skip the specific illness: the reminder problem is the same whatever the medicines are, and I will not give medical advice. Assume a 70-year-old widowed parent in a small Indian city who takes four medicines at fixed times, has a basic phone and whose son in Bengaluru buys the device. Tell me if that is wrong.

**User and why:** Split by how doses go wrong: the forgetter (does not take a dose because nothing reminds them); the double-taker (forgets that they took it and takes it again); the runner-out (finds the strip empty with no medicine in the house). Choose the forgetter. I say three reasons aloud: a missed dose is the most common failure; a reminder is the simplest fix, so it can work with no learning; and I can measure it as doses taken within half an hour of the reminder. The double-taker and runner-out need more, a record and a refill link, so they come second.

**Goal:** An older person living alone takes each scheduled dose on time, without having to remember it. Google gains a trusted device in the home that could later link to the family’s phones and to Assistant.

**What exists, and the gap:** \[not checked\] As far as I know, phones can set recurring alarms, there are pill boxes with plain alarms, and some smart pill boxes send alerts to a phone. I am not sure how many are sold in India or at what price, so I will assume they exist but cost more than a family will pay. Gap test: is the problem already solved for this person? Partly, if the person uses a phone alarm. For this parent, with a basic phone, a box that is the reminder is a different thing. That is a job gap: the phone sets an alarm and the person needs the right pills at the right time in front of them.

**Premises and tests:** (1) The parent forgets doses even when told once. Ask eight such parents and their children how many doses were missed last week. (2) The parent will respond to a light and a voice from a box on the table. Leave a mock box with ten households for a week and count responses. (3) The box can sense a dose taken from the lid being opened without many false readings. Test 200 lid openings, including shaking and cleaning; it passes if at least 190 are read correctly. The weakest is the second. If the parent ignores the box as they ignore an alarm, the device is an ornament. I test it first.

**Options and choice:** (A) a four-compartment box with a light and a voice at each dose time and a sensor that notes the lid opening; (B) a phone app that reminds the parent and sends a message to the son; (C) a single alarm clock label with the dose names. Choose A. The parent has a basic phone, and the box puts the reminder where the pills are. B needs a smartphone the parent does not use. C is a label on a thing the person already ignores. A also leaves room for B as a link to the son later.

**Step 8, version one and what it gives up.** In: a bedside box about the size of a lunch box with four lids marked morning, noon, evening and night, a light and a spoken reminder in the parent’s language at the set time, a lid sensor that stops the reminder once opened, a battery backup, and no screen or internet. Out for now: messages to the son, refill alerts, a phone app, a record of doses and any change to the schedule after setup. It gives up the son’s visibility of whether doses are taken; I accept that because the first question is whether the parent responds to the box at all, and a message to the son adds cost and a SIM before that is known.

**Metric and guardrail:** the share of doses with the lid opened within 30 minutes. It stands in for “dose taken”; it misses a lid opened with no pill taken, so I add a weekly call to ask. Guardrail: a dose taken twice, or a wrong compartment taken.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of scheduled doses for which the lid is opened within 30 minutes of the reminder, among households given the box for four weeks, compared with the same parents’ doses in the two weeks before, tracked on a paper chart; I measure it from the box’s log.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 85%, because a light and a voice at the table remove the forgetting but cannot stop a person from ignoring the box so the gain is about 15 points and not 25.
- **Who could be hurt, and the stop number.** An older person who opens the same lid twice within an hour and takes a double dose, or the compartment of a different time. I stop if more than 1 in 1,000 doses is opened twice within an hour, because at 20,000 boxes with four doses a day that is 80,000 doses a day, so 1 in 1,000 is 80 possible double doses a day, and a double dose of some medicines can do harm. I measure it from the box log of lid openings and from a weekly call to a sample of households.
- **The drop number and the wait.** I drop the idea if the gain over the earlier two weeks is under 5 points, or fewer than 7 in 10 households still use the box in week four, because 5 points is inside the normal week-to-week difference in doses taken, and a box that 3 in 10 households have put away is not part of the day. I wait 4 weeks, because doses happen four times a day, so four weeks gives about 112 doses per person and covers good and bad days.
- **Direction check.** “Does focusing on the parent who forgets doses work for you, or should I look at the parent who takes a dose twice?”

**Why these were chosen.** *The person:* The double-taker needs a record, which needs a screen or a connection and a different test. The runner-out needs a refill service. The forgetter is the most common and the simplest to help with one change. *The option:* A reminds at the place of the pills. B depends on a phone skill the parent does not have. C is what already fails. A also leaves a path to B. *The metric:* Reminders sounded would rise with no benefit. Self-reports are unreliable. A lid opened within half an hour is a direct, logged behaviour, and the weekly call checks that a lid opening means a pill taken.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does version one cost?” The son, probably after a call with the parent. I guess the box costs Rs 1,800 to Rs 2,500 to make, so a price near Rs 3,500; I would check the parts and case cost with the hardware team before saying more.
- *Exists.* “Why not a phone alarm?” The parent has a basic phone and ignores alarms on it. The box is the reminder at the place where the pills are. If the test shows the parent responds as well to a phone alarm, my second premise fails and I switch to option B.
- *Harm.* “What if the reminder comes while the person has already taken the dose?” That is the double-dose risk. The reminder stops when the lid is opened, and I stop if more than 1 in 1,000 doses is opened twice within an hour.
- *Cost.* “Without messages to the son, how does he know it works?” He doesn’t in version one, and I accept that. The weekly call to a sample tells me if it works. A message is the second step once the parent responds.
- *Number.* “Why 85% and not 95%?” Some doses are missed because the person is away or unwell, which no box fixes. I guess about 10 in 100 doses are of that kind.

**What to learn:** In a device question, name the buyer, the user and the worrier, and design the first version for the user alone.

### 50. A smart doorbell for a working couple in an apartment

**Prompt:** Design a smart doorbell for a working couple in an Indian apartment.

**Type and clarify:** Design for a user, and it is a device question. Ask “Is it an apartment with a gate guard who calls up, or one where visitors come to the door unannounced?”, because a guard already filters visitors; without one, the door is the first point of contact. Different needs, so it passes. Ask “Is the trouble missed deliveries, unwanted visitors or safety?”, because missed deliveries need a way to answer from work; safety needs recording and alerts. Different builds, so it passes. Skip the brand of lock: the doorbell works with any door. Assume a couple in a gated apartment in Bengaluru, both at work in the day, with two or three deliveries a week to the door. Tell me if that is wrong.

**User and why:** Split by what they need at the door: the delivery-misser (misses parcels while at work and has to reschedule); the visitor-screener (wants to know who is at the door before opening); the parcel-guard (worries that a parcel left outside will be taken). Choose the delivery-misser. I say three reasons aloud: it happens every week, so the pain is frequent; a failed delivery costs a day and sometimes a return; and I can measure it as deliveries completed on the first try. The visitor-screener is a safety case with other needs, and the parcel-guard follows from the first.

**Goal:** A couple at work receives their deliveries on the first attempt, without a neighbour or a gate guard being the go-between. Google gains a home device that sits in a household for years and connects to Assistant and Home later.

**What exists, and the gap:** \[not checked\] As far as I know, there are video doorbells that ring a phone, show a camera feed and let people talk, and Google’s own Nest doorbell is one. I am not sure how they are priced or installed in Indian apartments, or whether the apartment’s rules allow a camera facing a shared corridor, so I will assume they need a society’s permission. Gap test: is the problem already solved for this couple? For a house, yes. For an apartment with shared corridors, partly. That is a left-out gap: the product exists for the setting its makers had in mind, and the apartment’s rules and wiring differ.

**Premises and tests:** (1) Failed first attempts are the main pain, more than safety. Ask eight such couples what went wrong at the door in the last month. (2) A rider will talk to a doorbell and follow a spoken instruction. Test with ten riders at a gate and count how many follow “leave with the guard”; it passes if at least 8 do. (3) A society will allow a camera that records only the door and no corridor. Ask five society committees; it passes if at least 3 accept a door-only view with a visible light. The weakest is the third. If the society refuses, the device cannot be installed in the home it was designed for. I test it first.

**Options and choice:** (A) a doorbell with a camera that sees only the doorstep, rings the phone and offers three spoken replies; (B) a bell that sends a message to the guard’s phone; (C) a parcel box at the door that unlocks with a code. Choose A. It lets the couple answer from work and covers delivery, which is the main pain. B depends on the guard. C needs space and a society’s approval, and the rider must have the code.

**Step 8, version one and what it gives up.** In: a doorbell with a fixed camera that sees only the doorstep, a light that shows when it is recording, a button that rings the couple’s phone, and three spoken replies the couple can tap: “leave it with the guard”, “I am coming in five minutes” and “please come back at 7”. Out for now: recording storage, face recognition, corridor views, voice assistant and a lock. It gives up recorded history, and any view beyond the doorstep; I accept that because a live view only, with no stored video, avoids the main privacy objection and tests the delivery job first.

**Metric and guardrail:** the share of deliveries completed on the first attempt. It stands in for “no missed parcel”; it misses parcels left and stolen, so I add the share reported not received. Guardrail: a neighbour or visitor recorded without notice, or a parcel left unsafe by a spoken reply.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of deliveries completed on the first attempt, among households with the doorbell for six weeks, compared with the same households’ deliveries in the six weeks before; I measure it from a one-tap “delivered” after each delivery.
- **The number and the reason.** Today I guess 80% (I would look it up first). I expect 90%, because a way to answer from work removes the missed bell but cannot help when a rider does not ring so the gain is about 10 points and not 20.
- **Who could be hurt, and the stop number.** A neighbour or guest filmed in the corridor, and a parcel left at the door that is taken. I stop if more than 2% of “leave it with the guard” deliveries are reported not received, because at 20,000 households with one such delivery a day that is 400 parcels a day lost, and a device that causes losses will be returned. I measure it from a one-tap “received” or “not received” on each delivery and from guards’ reports.
- **The drop number and the wait.** I drop the idea if the gain in first-attempt deliveries is under 4 points, or fewer than 6 in 10 households answer the bell from the phone in week three, because 4 points is inside the normal difference between months, and a doorbell the couple does not answer from work has not removed the problem. I wait 6 weeks, because a couple gets two or three deliveries a week, so six weeks gives about 15 deliveries per household.
- **Direction check.** “Does focusing on the couple who misses deliveries work for you, or should I look at a person alone who wants to see a visitor first?”

**Why these were chosen.** *The person:* The visitor-screener needs recording and alerts, and has the highest privacy risk. The parcel-guard needs a place to keep parcels. The delivery-misser has a frequent, plain problem and the simplest hardware. *The option:* A solves the main pain with the least that can offend a neighbour. B depends on one person, the guard. C needs a society’s approval and a code that riders use. A also adds a place for recording later if the society agrees. *The metric:* Rings answered would rise from other visitors. Deliveries made are the courier’s number. First-attempt completion is the pain, and the “not received” count covers the harm of a wrong instruction.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” The couple, and the society only needs to permit it. I guess the parts, a small camera, a speaker and a battery, cost Rs 2,000 to Rs 2,800, so a shelf price near Rs 4,500; I would check with the hardware team.
- *Exists.* “Isn’t Nest’s own doorbell this?” As far as I know it is close, for houses. The gap is the apartment: the society’s rules, the corridor and the guard, which is why version one is door-only and has no stored video.
- *Harm.* “What about privacy for neighbours?” That is my weakest premise. Version one sees only the doorstep, shows a light when active and stores nothing. If the society refuses a door-only view, I do not ship.
- *Cost.* “Why no recording? Isn’t that what people buy a camera for?” Some are, for safety. I accept the cost because recording is the main objection and my first job is delivery.
- *Number.* “Why 90% and not 98%?” Some riders will not ring, or will leave early, and no doorbell fixes that. I guess about 5 in 100 deliveries are of that kind.

**What to learn:** When a device records other people, design the first version so it records as little as possible and test whether the people around will allow it.

### 51. A reading device for a seven-year-old in a village school

**Prompt:** Design a device that helps a seven-year-old in a village school learn to read.

**Type and clarify:** Design for a user, and it is a device question. Ask “Does the child know the letters but not yet read words, or not know the letters at all?”, because a child who knows letters needs practice joining sounds; one who does not needs a different start. Different builds, so it passes. Ask “Is the device used with the teacher in class, or by the child alone at home?”, because in class it supports the teacher; at home it replaces nobody. The answer changes the design and the risk, so it passes. Skip the state: the problem is similar across Hindi-speaking states and I will note differences. Assume a government primary school in a village in Bihar with about 40 children in Class 2, unreliable electricity, and a teacher who has one hour a day for reading. Tell me if that is wrong.

**User and why:** Split by where the child is stuck: the letter-learner (does not yet know all the letters); the word-joiner (knows letters and cannot yet read words); the slow reader (reads words but not fluently, and does not understand). Choose the word-joiner. I say three reasons aloud: a child who knows letters and cannot read words is close to a breakthrough, so the gain per hour is largest; it needs repeated practice with immediate feedback, which a teacher with 40 children cannot give; and I can measure it as children who read a short passage. The letter-learner and slow reader come after.

**Goal:** A child who knows letters learns to read simple words and a short passage in a few weeks, with practice that a teacher cannot give to every child. Google gains a trusted education device in schools, and data on how children learn to read in Indian languages.

**What exists, and the gap:** \[not checked\] As far as I know, there are tablet reading apps in Hindi, talking pens and some government digital programmes. I am not sure how much of them reach village schools or work without power and signal, so I will assume most do not work reliably in this school. Gap test: is the problem already solved for this child? On a tablet with power and signal, partly. In this school, no. That is a left-out gap: the product works where the infrastructure exists.

**Premises and tests:** (1) Word-joiners need repeated practice and feedback that the teacher cannot give. Observe three classes for a day and count the minutes a child gets individual feedback. (2) A child will practise with a device for 10 minutes a day without a teacher at their side. Run a 2-week trial in one class and measure minutes used. (3) The device can tell right from wrong reading aloud in Hindi for a child’s voice. Test 100 words read by 10 children; it passes if at least 85 are judged correctly. The weakest is the third. A device that tells a child the right word is wrong, or the wrong word is right, teaches the child something false. I test it first.

**Options and choice:** (A) a solar-charged device with a set of printed cards; the child reads a card aloud and the device says “yes” or plays the right word; (B) a tablet app that works offline; (C) a talking book that reads when the child touches a word. Choose A. It checks the child’s reading, which is the feedback the teacher cannot give, and it works without signal. B is similar but costs more and breaks more easily. C helps with listening but cannot tell if the child is right.

**Step 8, version one and what it gives up.** In: a rugged device about the size of a book with a solar panel and a battery, a microphone and a speaker, working with 60 printed word cards in Hindi; the child says the word, the device replies “yes, that is right” or says the word and asks again, and logs correct and wrong words. Out for now: sentences, other languages, a screen, any network and a teacher dashboard. It gives up sentences and meaning, and any report to the teacher beyond a printed weekly tally; I accept that because one skill, joining letters into words, is where the feedback is most needed, and a device with no screen costs and breaks less.

**Metric and guardrail:** the share of children who read a 30-word passage in week 8. It stands in for “learned to read”; it misses children who read the passage from memory, so I use a fresh passage for the test. Guardrail: a child told a wrong word is right, or a teacher who stops teaching reading because the device is there.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of children who can read a 30-word passage aloud in week 8, among classes given the device, compared with matched classes in the same school cluster without one; I measure it from a one-minute reading test by a visiting teacher.
- **The number and the reason.** Today I guess 25% (I would look it up first). I expect 40%, because practice with feedback fills the gap a teacher cannot but cannot fix a child who is often absent so the gain is about 15 points and not 30.
- **Who could be hurt, and the stop number.** A child who is told that a wrong word is right, and a class where the teacher gives up reading lessons. I stop if more than 1 in 50 of the device’s judgments are wrong in the audit, or the teacher’s reading time falls by more than a quarter in classes with the device, because at 5,000 devices with 100 judgments a day that is 500,000 judgments a day, so 1 in 50 is 10,000 wrong judgments a day, and a teacher who stops teaching reading removes the main route to learning. I measure it from a weekly audio check of 200 judgments by a person who reads Hindi and from the teacher’s own timetable log.
- **The drop number and the wait.** I drop the idea if the gain in children reading the passage is under 5 points, or fewer than 50% of children use it for 10 minutes on a school day in week four, because 5 points is inside the difference between two classes in the same cluster, and a device that half the class does not use is not a new route to reading. I wait 8 weeks, because learning to read takes weeks, and the test is at week 8, so the test cannot be read earlier.
- **Direction check.** “Does focusing on the child who knows letters but cannot read words work for you, or should I look at the child who is still learning letters?”

**Why these were chosen.** *The person:* The letter-learner needs a different, simpler start and is often helped by the teacher directly. The slow reader needs meaning practice, which needs more content. The word-joiner is closest to the breakthrough and gets least individual feedback. *The option:* A provides feedback, the missing piece, with no signal needed. B costs more, needs more care and charging, and the village has poor power. C gives audio but no checking. A also stays simple enough to be repaired in a village. *The metric:* Minutes used would rise for fun and not learning. Words judged correct is the device’s own number. A fresh passage read aloud is the skill the child needs, and the fresh passage covers memorising.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” Usually the state or an NGO, per school. I guess the parts cost Rs 2,000 to Rs 3,000 for a solar panel, battery, speaker, microphone and case, and a school with 8 devices for 40 children needs Rs 16,000 to Rs 24,000 plus cards; I would check with the hardware team.
- *Exists.* “Why not a tablet app?” A tablet needs power, signal and care, and costs more. If the test shows the village has reliable power, my design moves to option B.
- *Harm.* “What if the device mishears a child’s accent?” That is my weakest premise, so I test 100 words from 10 children first, and I stop if more than 1 in 50 judgments is wrong in the audit.
- *Cost.* “You have no teacher report. Isn’t that how it would be used?” A report is the second step. In version one the device prints a weekly tally, because a teacher with 40 children will not read a screen.
- *Person.* “Why not the child who cannot read at all?” That child needs a teacher beside them first. The device is for practice after the teacher gives the start.

**What to learn:** In a classroom device question, ask what the teacher cannot do for every child, and let the device do only that.

### 52. A smart air-conditioner controller for a family with a high bill

**Prompt:** Design a device that helps an Indian family cut its air-conditioner electricity bill.

**Type and clarify:** Design for a user, and it is a device question. Ask “Is it a split air-conditioner with a remote, or a window unit?”, because a remote-controlled split can be controlled by an infrared blaster; a window unit may not. Different hardware, so it passes. Ask “Who decides the setting at home, one person or several?”, because one person can be taught a habit; several need a rule that keeps peace. The answer changes the design, so it passes. Skip the brand of the air-conditioner: an infrared controller can learn most remotes, and I will check compatibility later. Assume a family of four in Hyderabad with two split air-conditioners used six hours a night in summer, with a monthly summer bill over Rs 4,000. Tell me if that is wrong.

**User and why:** Split by what wastes the electricity: the left-on (leaves the unit running when the room is empty); the cold-setter (sets 18 degrees, which uses more power than needed); the all-night runner (leaves the unit on at full power all night). Choose the all-night runner. I say three reasons aloud: night use is the longest run, so the saving is largest; a small change, such as a step up in temperature after midnight, is hardly noticed by a sleeper; and I can measure it as units used per night. The left-on needs sensors and the cold-setter needs a behaviour change.

**Goal:** A family sleeps comfortably and uses fewer units of electricity on summer nights. Google gains a home device in millions of households and a first step into energy products.

**What exists, and the gap:** \[not checked\] As far as I know, many split air-conditioners have a sleep mode on the remote, there are smart controllers that learn the remote and set schedules from a phone, and some thermostats exist for other markets. I am not sure how many Indian families use sleep mode or how it is set, so I will assume few use it and none knows how many units it saves. Gap test: is the problem already solved for this family? The sleep mode exists, and families do not use it or trust it. That is a usage gap: the capability is on the remote and the family does not know what it saves.

**Premises and tests:** (1) Night use is the biggest part of the bill. Read the meters of eight households for two weeks and split day and night units. (2) A family accepts a rise of 1 degree an hour for the first three hours of sleep without waking. Test with ten households for a week and count the nights they changed it back; it passes if at most 2 do. (3) The saving is large enough to show on a bill. Measure units on 20 nights; it passes if the average saving is at least 10%. The weakest is the second. If the family wakes hot and switches the schedule off, the saving is zero and the comfort cost remains. I test it first.

**Options and choice:** (A) a plug-in controller that raises the set temperature in steps through the night using the air-conditioner’s own remote codes; (B) an app that only shows units used and tips; (C) a controller that turns the unit off when the room is empty. Choose A. It acts at the biggest part of the load and asks nothing of the family after setup. B informs but changes nothing by itself. C is a good second step but needs presence sensing and carries a risk of switching off a room with a sleeping person.

**Step 8, version one and what it gives up.** In: a small plug-in controller with an infrared sender that learns the unit’s remote in a minute, and a sleep schedule of one degree up every hour for the first three hours, with a button on the unit and a phone link to cancel it, and a count of units saved. Out for now: presence sensing, learning from the family, automatic turn-off, and a report to a utility. It gives up any saving outside the night and any learning; I accept that because night use is the biggest part, and a fixed schedule is simple to explain and to test.

**Metric and guardrail:** the median units used per night. It stands in for “saved money”; it misses a family that is too hot and uses a fan or a second unit, so I add a nightly “slept well” tap. Guardrail: a family too hot at night, a baby or an older person especially.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median units of electricity used by the air-conditioner each summer night, among households with the controller for four weeks, compared with the same households in the four weeks before after adjusting for the outside temperature, and with a 10% holdout; I measure it from the controller’s own power reading.
- **The number and the reason.** Today I guess 8 units (I would look it up first). I expect 7 units, because a gentle rise saves in the later part of the night but cannot cut the first hours when the room cools down so the saving is about one unit and not three.
- **Who could be hurt, and the stop number.** An infant or an older person who is too hot because the schedule raised the temperature too far, or because it failed to turn the unit back on. I stop if more than 5% of nights end with a “too hot” tap or a manual cancel before 3 am, because at 50,000 households that is 2,500 households a night sleeping too hot, and a family that is too hot switches the device off for good. I measure it from the nightly one-tap “slept well”, from manual cancels and from room temperature if the controller has a sensor.
- **The drop number and the wait.** I drop the idea if the saving is under half a unit a night, or fewer than 60% of households still have the schedule on in week four, because half a unit a night is about Rs 120 a month, too little to repay a device in reasonable time, and a family that has switched it off by week four is telling me the comfort cost is too high. I wait 4 weeks, because the comparison needs enough hot nights on each side, and four weeks in summer gives about 28 nights.
- **Direction check.** “Does focusing on the all-night run work for you, or should I look at the room that is left empty with the unit on?”

**Why these were chosen.** *The person:* The left-on needs presence sensing, which adds hardware and a safety risk. The cold-setter needs a change in how the family thinks. The all-night runner has the largest load and a fix that asks nothing of the family. *The option:* A acts on the biggest part with a plain rule. B does not change use. C adds sensors and switch-off risk. A also provides the data on night use that C would need. *The metric:* Total bill depends on the weather and on other appliances. Hours of use rises with a hot month. Units per night, adjusted for the outside temperature, measures the schedule itself, and the “slept well” tap covers the comfort cost.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” The head of the household, who pays the bill. I guess the parts, an infrared sender, a power meter, a small board and a case, cost Rs 700 to Rs 1,000, so a shelf price near Rs 1,800; at about Rs 8 a unit, one unit a night saved is about Rs 240 a month, or about Rs 1,200 over five hot months, so it repays itself in about a year and a half, and I would check the real numbers.
- *Exists.* “Doesn’t the remote already have a sleep mode?” As far as I know yes. My premise is that families do not use it, so my device sets it for them, and I show how many units it saved.
- *Harm.* “What about a baby or an older person?” That is the guardrail. The family can cancel in one tap, and I stop if more than 1 night in 20 ends with a “too hot” tap.
- *Number.* “Why 7 units and not 5?” The first three hours are the pull-down of the room, and the schedule cannot cut those. I guess about half the night’s energy is in those hours.
- *Constraint.* “What if the air-conditioner has no infrared remote?” Then the controller cannot work with it, and I would list compatible models first. If more than a third of families have such units, my plan needs a different connection.

**What to learn:** A saving product must show the saving on the person’s own meter, and must protect the comfort that the saving costs.

### 53. Audio navigation for a two-wheeler rider

**Prompt:** Design a device that helps a two-wheeler rider in a new city find the way without looking at the phone.

**Type and clarify:** Design for a user, and it is a device question. Ask “Does the rider keep the phone on a mount, or in a pocket?”, because a mount allows a glance; a pocket allows only sound. Different builds, so it passes. Ask “Is the rider on a commute they know, or new to the roads?”, because a known commute needs little; a new rider needs every turn. The answer sets how much the device must say, so it passes. Skip the bike model: the idea works on any two-wheeler. Assume a young rider who has moved to Bengaluru for work, rides a scooter to an office 12 km away on a route they do not yet know, and keeps the phone on a mount. Tell me if that is wrong.

**User and why:** Split by why the rider looks at the phone: the turn-checker (looks to see which turn comes next); the lane-chooser (looks to know which lane to be in); the re-router (looks after a missed turn to see what to do). Choose the turn-checker. I say three reasons aloud: it is the most frequent glance, as every turn needs one; each glance on a busy road is a risk; and I can measure it as glances at the phone per trip. The lane-chooser and re-router are second steps that use the same audio.

**Goal:** A new rider reaches work without looking at the phone while the bike is moving. Google gains a navigation habit among riders who are the majority of road users, and a device that sells Maps on a rider’s bike.

**What exists, and the gap:** \[not checked\] As far as I know, Maps gives spoken directions through the phone speaker and supports a two-wheeler mode in some cities, and riders use earphones or helmet speakers. I am not sure how many riders hear the phone over traffic and wind, so I will assume most cannot. Gap test: is the problem already solved for this rider? The voice exists. At speed in traffic it cannot be heard, so the rider looks. That is a moment gap: the product speaks, and the rider cannot hear at the moment it speaks.

**Premises and tests:** (1) Riders look at the phone because they cannot hear it. Ask eight riders why they look at the screen on a new route. (2) A small speaker or earpiece inside the helmet can be heard at 50 km an hour. Test a prototype on ten riders at speed on a quiet road; it passes if at least 8 hear every instruction. (3) The rider can still hear a horn or an ambulance with the device on. Play recorded horns at three distances in the test; it passes if at least 9 of 10 riders notice every horn. The weakest is the third. A device that hides the sound of a horn is a safety harm, and no saving of glances makes up for it. I test it first.

**Options and choice:** (A) a small speaker that clips inside the helmet and plays turns at a volume that adjusts to road noise, with a gap that leaves traffic sounds audible; (B) handlebar vibration that buzzes left or right before a turn; (C) a helmet display that shows an arrow. Choose A. It uses the same voice people already trust, at the moment it can be heard, and needs nothing to look at. B needs a rider to learn a code. C puts a display near the eye, which is a distraction risk.

**Step 8, version one and what it gives up.** In: a clip-on speaker that sits against the helmet strap near the ear, pairs with the phone, plays only turn instructions at 200 metres and 50 metres, adjusts volume to wind noise with a cap, and leaves the other ear open. Out for now: calls, music, lane guidance, re-routing prompts, a display and a smart helmet. It gives up everything except turns, including calls and music; I accept that because one job, the next turn, is the least distracting and the easiest to test.

**Metric and guardrail:** the number of screen glances per trip. It stands in for “less distraction”; it misses a rider who stops to look, which is safer, so I count only glances during motion. Guardrail: a rider who does not hear a horn or a siren.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The number of times per trip that the rider looks at the phone while the bike is moving, among riders with the device on a new route, compared with the same riders’ trips on a new route in the week before; I measure it from the phone’s screen-on events during motion.
- **The number and the reason.** Today I guess 6 glances (I would look it up first). I expect 2 glances, because hearing the turn removes most glances but not the check after a missed turn so the drop is about four glances and not six.
- **Who could be hurt, and the stop number.** A rider who does not hear a horn, a bus or an ambulance because the device is too loud or covers an ear. I stop if even one test in which a rider misses a horn, or more than 1 in 50 riders reporting “I could not hear traffic”, because a missed horn is a possible crash, and at 100,000 riders 1 in 50 is 2,000 riders who feel less safe on the road. I measure it from the horn test on every design change and from a monthly survey of riders using the device.
- **The drop number and the wait.** I drop the idea if the glances fall by fewer than 2 per trip, or fewer than 5 in 10 riders use it on their next ten trips, because under 2 glances is inside the difference between trips, and a clip that half the riders stop using has not fitted into the ride. I wait 6 weeks, because a rider makes ten trips a week and a new route needs several rides to settle, so six weeks gives about 60 trips.
- **Direction check.** “Does focusing on the rider who looks to see the next turn work for you, or should I look at the rider who is in the wrong lane?”

**Why these were chosen.** *The person:* The lane-chooser needs more data about the road. The re-router needs a calmer flow. The turn-checker looks most and is helped by one change. *The option:* A uses the voice riders already know, at a level they can hear. B needs learning. C adds a display, which is risky. A also lets me add lane and re-route messages later. *The metric:* Trips completed would rise with no safety gain. Time on the route shows speed, not attention. Glances during motion is the behaviour I want to reduce, and the horn test covers the harm.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” The rider, as an accessory. I guess the speaker, battery, a small board and a clip cost Rs 600 to Rs 900, so a shelf price near Rs 1,500; I would check with the hardware team.
- *Exists.* “Don’t riders already use earphones?” Many do, and earphones in both ears are unsafe and in some places illegal. A clip with an open ear and a volume cap is a different thing, and I would check the local rule.
- *Harm.* “What if the rider cannot hear the horn?” That is my weakest premise, so every design change goes through a horn test, and I stop at one missed horn.
- *Number.* “Why a drop from 6 to 2 glances?” Hearing the turn removes the glance before each turn. I guess a fifth of glances come after a missed turn, and the device does not remove those.
- *Constraint.* “What if the rider’s phone has no mount?” Then the rider is already looking at a phone in a pocket, which is worse. The device helps most there, since it works with no glance at all.

**What to learn:** When the harm is distraction, the best interface is the one that needs no glance, and the guardrail is what the person can still hear and see.

### 54. A night monitor for a parent of a newborn

**Prompt:** Design a monitor that helps the parent of a newborn sleep without constantly checking the baby.

**Type and clarify:** Design for a user, and it is a device question. Ask “Is the parent trying to hear the baby cry, or to see the baby is breathing?”, because hearing a cry is a sound job; checking breathing is a medical claim. Different builds and different risks, so it passes. Ask “Does the parent sleep in the same room or another?”, because same room needs a quiet light; another room needs a stronger alert. The answer changes the build, so it passes. Skip the baby’s age in weeks: the first months have the same pattern and I will say what changes later. Assume a couple in a flat in Pune with a newborn who sleeps in a cot in the same room, where the mother wakes every 20 minutes to check. Tell me if that is wrong.

**User and why:** Split by why the parent wakes: the checker (wakes to see whether the baby is fine, though the baby is asleep); the crier-hearer (wakes at every small sound and cannot tell a whimper from a cry); the breathing-worrier (wakes in fear that the baby has stopped breathing). Choose the crier-hearer. I say three reasons aloud: a baby’s cry is the signal the parent wants to act on, and sounds that are not a cry cost sleep; a sound device needs no medical claim; and I can measure it as night waking that was not needed. Breathing needs a medical device and approval, which I should not promise.

**Goal:** A parent wakes for the baby’s real cry and sleeps through the small sounds that need no action. Google gains a home device that parents keep on every night and connect to Home later.

**What exists, and the gap:** \[not checked\] As far as I know, baby monitors send sound and video to a phone or a parent unit, some detect a cry and some claim to track breathing or sleep, and Nest has cameras for the home. I am not sure how well these separate a cry from other sounds in a small flat, so I will assume many just stream the sound. Gap test: is the problem already solved for this parent? A sound stream exists; a decision does not. That is a job gap: the product carries the sound and the parent still has to judge it.

**Premises and tests:** (1) Parents wake more than needed for sounds that are not a cry. Ask eight parents of newborns how many unneeded wake-ups a night. (2) A cry detector can tell a cry from a whimper and a sleep sound. Test with 200 recorded sounds; it passes if at least 190 are classified as a parent would. (3) A parent will trust the device enough to sleep through the small sounds. Run a one-week trial with ten parents; it passes if at least 7 say they slept through at least one night. The weakest is the second. A detector that misses a cry is the danger, and a parent who knows that cannot trust it. The test is on missed cries in particular. I test it first.

**Options and choice:** (A) a small unit by the cot that detects a cry and wakes the parent with a light and a sound on a second unit; (B) a camera that shows the baby on a phone; (C) a log of the night’s sounds that the parent checks in the morning. Choose A. It acts only on the cry, which is the one signal the parent wants to act on. B keeps the parent checking the screen, which is the habit I want to end. C helps after the night, which is too late.

**Step 8, version one and what it gives up.** In: two small units, one near the cot with a microphone and one beside the parent; the first listens, and wakes the second with a soft light and a sound only when it hears a cry for more than 10 seconds; no camera, no breathing claim and a clear line that it does not replace checking the baby. Out for now: video, breathing, a phone app, a log of sounds and any health claims. It gives up a view of the baby, and any measure of breathing or sleep; I accept that because sound is the one thing I can detect without a medical claim, and a cry is the signal the parent acts on.

**Metric and guardrail:** the median unneeded wake-ups per night. It stands in for “sleeps through the small sounds”; it misses the parent who sleeps through a cry, so I add the count of cries not answered. Guardrail: a cry the parent did not hear.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median number of times per night the parent wakes without a cry, among parents using the monitor for two weeks, compared with the same parents’ nights in the two weeks before, from a one-tap morning count; I measure it from that count and the monitor’s own log of cries.
- **The number and the reason.** Today I guess 6 wake-ups (I would look it up first). I expect 3 wake-ups, because a detector that wakes the parent only for a cry cuts the checks but cannot stop the parent waking from habit so the drop is about three and not six.
- **Who could be hurt, and the stop number.** A baby whose cry is missed because the detector failed, or the parent who trusted it too much. I stop if even one cry in the test set is missed, or more than 1 in 200 real cries in the trial is not announced within 15 seconds, because a missed cry is the worst outcome, and at 10,000 units with six cries a night that is 60,000 cries a night, so 1 in 200 is 300 missed cries a night. I measure it from the unit’s own log compared with the parent’s note, and from a monthly review of 100 night recordings from consenting parents.
- **The drop number and the wait.** I drop the idea if the unneeded wake-ups fall by fewer than 1 a night, or fewer than 6 in 10 parents still use it at night in week three, because under 1 a night is inside the difference between nights, and a device that 4 in 10 parents stop using has not earned their trust. I wait 3 weeks, because newborn sleep is irregular, so three weeks gives about 21 nights, enough to average over bad ones.
- **Direction check.** “Does focusing on the parent who wakes at every small sound work for you, or should I look at the parent who fears the baby has stopped breathing?”

**Why these were chosen.** *The person:* The breathing-worrier needs a medical device, approval and a claim I cannot make. The checker needs reassurance, which a camera gives and which brings back the checking. The crier-hearer can be helped by a sound detector with no health claim. *The option:* A matches the one signal that matters. B keeps the parent watching. C comes too late. A also holds a path to a camera later if parents ask. *The metric:* Hours slept would rise with a baby who sleeps well, and fall with one who does not. Wake-ups without a cry measure the device’s job, and the missed-cry count protects against the worst error.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” The parents, often after the birth, or as a gift. I guess the parts, two small boards, a microphone, a light and a battery, cost Rs 1,200 to Rs 1,800, so a shelf price near Rs 3,000; I would check with the hardware team.
- *Exists.* “Don’t monitors already do this?” Many stream sound, and some detect a cry. As far as I know the accuracy in a small flat with a fan and a television is uneven, which is why I test it first.
- *Harm.* “What if it misses a cry?” That is the worst failure. The device says on the box it does not replace checking, I test for missed cries, and I stop at one missed cry in the test set.
- *Cost.* “Why no camera? Isn’t that what parents want?” Many do. A camera brings the checking back and has privacy risks. I accept the cost for version one.
- *Number.* “Why 3 wake-ups and not 0?” A parent of a newborn also wakes to feed and from habit, and no device removes that. I guess about half of the current wake-ups are of that kind.

**What to learn:** When a device can give false reassurance, test for the worst miss first and refuse to make claims that need a doctor.

### 55. A watch for a child who walks to tuition alone

**Prompt:** Design a device for a parent whose ten-year-old walks to tuition alone.

**Type and clarify:** Design for a user, and it is a device question. Ask “Does the child already have a phone, or none?”, because a child with a phone can be called; one without needs the device to do calls. Different builds, so it passes. Ask “Does the parent want to know where the child is all the time, or only that the child reached?”, because live tracking is a surveillance product; an arrival note is a reassurance product. The answer changes the data and the risk, so it passes. Skip the school: the walk is the same wherever the school is. Assume a ten-year-old in Chennai who walks 1.2 km to tuition each evening, with no phone, and a mother at work who wants to know that the child arrived. Tell me if that is wrong.

**User and why:** Split by what the parent needs: the arrival-checker (needs to know the child got there); the live-tracker (wants to see the child’s position on the way); the caller (wants the child to be able to reach a parent in trouble). Choose the arrival-checker. I say three reasons aloud: the parent’s worry is whether the child got there, and one message answers it; it collects far less data than tracking, so it is safer for the child; and I can measure it as the parent’s calls to check. The call button is part of the same device.

**Goal:** A parent knows that a child who walks alone reached the destination, without tracking the child’s route. Google gains a trusted family device and a base for more family products with a record of safe handling.

**What exists, and the gap:** \[not checked\] As far as I know, there are children’s smartwatches with live location and calls, some phones offer a family sharing mode with location, and some apps send arrival notes. I am not sure how many are used in India for children under 12, or how they handle consent and data, so I will assume most are live-tracking products. Gap test: is the problem already solved for this parent? Partly. Tracking exists and gives more than the parent needs. That is a job gap: the product answers “where is my child”, and the parent needs “did my child arrive”.

**Premises and tests:** (1) Parents worry about arrival more than the route. Ask eight parents of children who walk alone what they check and when. (2) A child will keep a watch on and press the call button in trouble. Trial with ten children for two weeks; it passes if at least 8 wear it every day. (3) The arrival message is right: it never says “reached” when the child has not. Test 100 walks with a known route; it passes if there are at most 2 false “reached” messages. The weakest is the third. A false “reached” is the worst case: the parent stops worrying when the child is lost. I test it first.

**Options and choice:** (A) a simple watch that sends one message when the child reaches the set places, with a call button for three numbers and no location history; (B) a watch with live location for the parent; (C) a family-sharing mode on the child’s school bag tag. Choose A. It answers the question the parent has, with the least data about the child. B answers a bigger question and creates a record that can be misused. C is a tag the child may leave behind.

**Step 8, version one and what it gives up.** In: a watch with a button, a speaker and a SIM, that tells the parent “reached tuition” when the child is within 50 metres of a set place and for two minutes, a call button to three numbers, an alert if the child has not arrived 15 minutes after the usual time, and no stored route. Out for now: live tracking, location history, a screen with apps, games and a camera. It gives up any view of the route, and any play features; I accept that because arrival and a call button answer the worry, and a device that keeps no route cannot leak one.

**Metric and guardrail:** the weekly number of check calls by the parent. It stands in for “peace of mind”; it misses a parent who trusts the watch and is wrong, so I add the count of false “reached” messages. Guardrail: a false “reached” message, or any child location seen by someone who should not see it.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The number of times per week the parent calls or messages the child or the tuition teacher to check arrival, among parents using the watch for four weeks, compared with the same parents’ four weeks before; I measure it from a one-tap weekly count by the parent.
- **The number and the reason.** Today I guess 8 checks (I would look it up first). I expect 2 checks, because an arrival message answers the main worry but cannot remove the habit of a few calls a week so the fall is about six checks and not eight.
- **Who could be hurt, and the stop number.** A child whose parent was told “reached” while the child was not at the place, or whose position was seen by a stranger. I stop if even one case of a child’s location visible to someone other than the parent’s approved numbers, or more than 1 in 500 false “reached” messages, because a location leak for a child is a safety harm that no benefit can pay for, and at 20,000 watches with five messages a week that is 100,000 messages a week, so 1 in 500 is 200 false “reached” messages a week. I measure it from a weekly audit of access logs for every location record and from a one-tap “child was not there” on each message.
- **The drop number and the wait.** I drop the idea if the weekly checks fall by fewer than 2, or fewer than 7 in 10 children still wear the watch in week four, because under 2 fewer checks is inside the normal difference between weeks, and a watch that 3 in 10 children leave at home does not give the parent the message. I wait 4 weeks, because the walk is repeated five or six days a week, so four weeks gives over 20 walks per child.
- **Direction check.** “Does focusing on the parent who wants to know the child arrived work for you, or should I look at the parent who wants to see the route?”

**Why these were chosen.** *The person:* Live tracking collects a child’s location all day and is the product with the most risk. The call button is part of version one. The arrival-checker needs one message and creates the least data. *The option:* A answers the question with the least data. B collects more than is needed. C depends on the bag. A also can add a tracking option later if parents choose it. *The metric:* Watches sold would rise with fear. Messages sent do not show peace of mind. The number of checks by the parent measures the worry, and the false “reached” count covers the worst error.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why design for the parent and not the child?” The child wears it and the parent buys it, so I serve both: the child gets a call button and no route record, and the parent gets one message. I measure the parent’s worry and the child’s wearing.
- *Harm.* “What if the location is leaked?” Version one keeps no route and sends only an arrival message to approved numbers. I audit access weekly and stop at one leak.
- *Cost.* “Why not live tracking, which many parents want?” Some do. It collects a child’s route all day and brings a risk of misuse that I do not want in version one. I can offer it later with consent from the parent and a plain explanation to the child.
- *Number.* “Why 2 checks and not 0?” Parents will still call when the child is late for other reasons, or from habit. I guess about a quarter of today’s checks are of that kind.
- *Device.* “What does it cost?” I guess the parts, a SIM module, a small battery, a speaker and a case, cost Rs 1,800 to Rs 2,500, and with a data plan a shelf price near Rs 4,000 plus a small monthly fee; I would check with the hardware team.

**What to learn:** When the user is a child, design for the least data that answers the buyer’s real question, and make the audit of data access part of the stop rule.

### 56. A kitchen assistant for a person cooking three dishes

**Prompt:** Design a kitchen assistant for a person cooking several dishes at once.

**Type and clarify:** Design for a user, and it is a device question. Ask “Is the cook following a recipe, or cooking from habit?”, because a recipe needs steps read out; habit needs timers and reminders. Different builds, so it passes. Ask “Are the hands busy or wet most of the time?”, because if yes, voice is the only interface. The answer sets the interface, so it passes. Skip the cuisine: the timing problem is the same for any cuisine. Assume a working person in a flat in Mumbai cooking dinner for the family, with dal on the stove, rice in a cooker and a vegetable on a pan, using a smart speaker on the shelf. Tell me if that is wrong.

**User and why:** Split by what goes wrong while cooking: the over-cooker (forgets one dish and it burns); the timer-mixer (sets several timers and cannot tell which is which); the recipe-follower (loses their place in a recipe while their hands are busy). Choose the timer-mixer. I say three reasons aloud: it happens every time a person cooks more than one dish; a wrong guess about a timer burns a dish or leaves it raw; and I can measure it as dishes that came out right. Burning is a result of the timer mix-up, and the recipe is a different job.

**Goal:** A person cooking three dishes at once knows which timer belongs to which dish and is told when each is ready, without touching anything. Google gains more daily use of the speaker in the kitchen, which is a regular, trusted moment.

**What exists, and the gap:** \[not checked\] As far as I know, speakers and Assistant can set several timers and name them if asked, and ask how long is left. I am not sure how often people name timers, so I will assume most say “set a timer for ten minutes” and end up with several unnamed timers that ring the same way. Gap test: is the problem already solved for this person? The capability exists. Most people do not use names. That is a usage gap: the product can name timers, and the way people speak, “ten minutes”, gives it nothing to name.

**Premises and tests:** (1) People set unnamed timers and then cannot tell them apart. Ask eight cooks how often they have confused two timers. (2) Assistant can guess the dish from what the person is cooking or says, and a one-line question gets the name. Test with ten cooks: when they say “ten minutes”, the device asks “for what?” and they answer; it passes if at least 8 answer. (3) The names are read back when the timer rings, and the person knows which dish. Test 30 timer rings; it passes if at least 28 are understood without looking. The weakest is the second. If the question “for what?” annoys people more than it helps, they will stop answering. I test it first.

**Options and choice:** (A) when a second timer is set, the device asks “for what?” once and reads the name when it rings; (B) a screen on the speaker that shows all the timers; (C) automatic detection of the dish from a recipe. Choose A. It adds a name at the moment of need and needs no screen, which suits wet hands. B needs the person to look. C needs a recipe the person is not using.

**Step 8, version one and what it gives up.** In: on a speaker or display, when a second timer is set within 30 minutes, one question “what is it for?” and the name is spoken when the timer rings, such as “the dal timer is done”, plus “what is left?” naming each timer. Out for now: recipes, stove control, automatic names, a screen layout, cooking steps and any control of a stove. It gives up recipes and any control of a stove or cooker; I accept that because a naming question is a small change that tests the weakest premise, and controlling a flame would add a safety risk.

**Metric and guardrail:** the share of multi-timer sessions with nothing overcooked or undercooked. It stands in for “knew which timer was which”; it misses a person who ignored the question, so I add how many named timers were answered. Guardrail: a person who leaves a flame because the device said a dish was done when it was not.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of cooking sessions with two or more timers in which the person says nothing was overcooked or undercooked, among people who got the question, compared with a 10% holdout; I measure it from a one-tap question after the last timer.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 80%, because names remove the mix-up but cannot fix a dish forgotten for other reasons so the gain is about 10 points and not 25.
- **Who could be hurt, and the stop number.** A person who turns off the wrong pan, or leaves a dish on the flame because a name was spoken wrongly. I stop if more than 1 in 100 named timers is rung with the wrong name, because at 500,000 named timers a day that is 5,000 timers a day that name the wrong dish, and in a kitchen a wrong name can burn a pan or leave a flame on. I measure it from a one-tap “wrong name” after a ring and from a check of name against what the person said.
- **The drop number and the wait.** I drop the idea if the gain over the holdout is under 3 points, or fewer than 50% of people answer the question after 4 weeks, because 3 points is inside the noise of a self-reported question, and a question that half the people ignore will not name enough timers. I wait 4 weeks, because people cook most evenings, so four weeks gives about 20 sessions, enough to include several with three dishes.
- **Direction check.** “Does focusing on the person who mixes up timers work for you, or should I look at the person who loses their place in a recipe?”

**Why these were chosen.** *The person:* The over-cooker needs a reminder per dish, which is what named timers give. The recipe-follower needs a larger content build. The timer-mixer has the simplest fix and the most frequent problem. *The option:* A adds the name at the moment of need, by voice. B needs the person to look. C needs a recipe. A also provides names that a screen could show later. *The metric:* Timers set would rise with no benefit. Time in the kitchen says nothing. Nothing overcooked is the outcome, and the answered-name count shows whether the question is used.

**Follow-ups the interviewer could ask, with answers.**

- *Device.* “Who buys it, and what does it cost?” The household; many already own a speaker. If a new device is needed, I guess a speaker costs Rs 3,000 to Rs 5,000 to make and sells near Rs 6,000. I would check with the hardware team, and my idea is software for the device people already have.
- *Exists.* “Can’t Assistant already name a timer?” As far as I know yes, if you say the name. My assumption is people do not, so I ask once, and I would test that first.
- *Harm.* “What if the name is wrong near a flame?” I stop if more than 1 in 100 names is wrong, and the device never controls a stove, so a wrong name cannot turn off or on a flame.
- *Number.* “Why 80% and not 95%?” Some dishes are overcooked because the person was called away, which a timer does not stop. I guess about 15 in 100 sessions are like that.
- *Constraint.* “What if the kitchen is noisy?” The ring has the name spoken twice and louder, and a display, if there is one, shows it. I would measure how often the name is missed.

**What to learn:** When a capability exists and people do not use it, ask why the way people speak or act gives the product nothing to work with, and change the question the product asks.

## Part 10: Accessibility, second set

Eight more problems where the user is not like the designer. The rule is the same as in Part 3: design with the community and not for it, and say what the product must never do.

### 57. A deaf person making a call to the bank

**Prompt:** How would you help a deaf person make a phone call to their bank?

**Type and clarify:** Design for a user. Ask “Does the person use sign language, written Hindi or English, or lip-reading?”, because each calls for a different channel: video, text or captions. The answer sets the build, so it passes. Ask “Is the call to the bank to ask something or to do something, such as stop a card?”, because asking can be repeated; doing may be urgent and costly if wrong. The answer sets the guardrail, so it passes. Skip the bank: the problem is the same for any bank. Assume a deaf adult in a mid-sized city who reads and types Hindi and English on a smartphone, and who needs to stop a lost card. Tell me if that is wrong.

**User and why:** Split by what the call is for: the urgent caller (has lost a card or sees a fraud and must act now); the enquirer (wants a balance, a status or a statement); the long-call person (needs to sort out a dispute that takes many turns). Choose the urgent caller. I say three reasons aloud: a delay here costs money, so the pain is highest; the call is short and follows a script, so it can be done exactly; and I can measure it as urgent calls that end with the card stopped. The enquirer is a second step, and the dispute is a long conversation that needs a human relay.

**Goal:** A deaf person who has lost a card stops it in one call, within minutes, and knows it is done. Google gains trust in Google’s accessibility work and a use of the phone that is not only for hearing people.

**What exists, and the gap:** \[not checked\] As far as I know, Android has Live Caption for audio on the phone and a feature that lets a person type and have the phone speak on a call. I am not sure how well these work in Hindi, on a call with background noise, or with banks’ automated menus, so I will assume captions are uneven and that a menu that asks for key presses is hard to follow. Gap test: is the problem already solved for this person? Partly. The pieces exist, and the person must manage the call, the menu and the typing together. That is a job gap: the tools handle text and speech, and the urgent job is “stop this card now”.

**Premises and tests:** (1) Deaf people avoid calling the bank for urgent things and ask someone to call. Ask eight deaf adults what they did the last time they needed to call a bank. (2) A set of ready phrases such as “I have lost my card, please block it” can start the call in under 15 seconds. Time ten people starting a call with a mock; it passes if at least 8 start in 15 seconds. (3) The captions of the bank’s replies are right for the numbers and the words that matter, such as the last four digits. Test 50 recorded bank calls; it passes if at least 48 have every number correct. The weakest is the third. A wrong digit in a caption could stop the wrong card or confirm a wrong action. I test it first.

**Options and choice:** (A) a call screen with typed quick phrases spoken aloud and live captions of the bank’s replies with the key numbers highlighted; (B) a text chat the bank offers; (C) a sign-language video relay. Choose A. It works with any bank and any phone call today. B depends on every bank. C is the best experience and needs trained interpreters, which I cannot supply at scale. A can also call a relay later.

**Step 8, version one and what it gives up.** In: for outgoing calls to a bank, a screen with five quick phrases (block my card, check my balance, I am deaf and will type, please repeat, please spell it), typed text spoken in a clear voice, live captions of what the bank says in Hindi or English, and numbers shown large and read back for the person to confirm before any action. Out for now: other kinds of calls, sign-language relay, long disputes and calls in other languages. It gives up any call that is not about a card or a balance; I accept that because urgent card calls follow a script, so the phrases can be tested for exactness.

**Metric and guardrail:** the share of urgent calls that end with the card blocked. It stands in for “got it done alone”; it misses calls that blocked the wrong card, so I add the count of confirmations that did not match the card. Guardrail: a wrong card blocked, or a wrong amount confirmed from a wrong caption.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of urgent card-block calls that end with the card confirmed blocked, among people who used the call screen, compared with the same people’s earlier attempts with a helper, from a one-tap “card blocked” at the end; I measure it from that tap and the bank’s confirmation SMS.
- **The number and the reason.** Today I guess 50% (I would look it up first). I expect 75%, because typed phrases and captions remove the need for a helper but cannot get past a menu that needs a spoken answer so the gain is about 25 points and not 45.
- **Who could be hurt, and the stop number.** A person who blocks the wrong card, or who confirms a transaction from a caption with a wrong digit. I stop if more than 1 in 1,000 calls ends with a card that does not match the one the person meant, because at 50,000 calls a day that is 50 people a day with a wrong action at their bank, and money can move on a wrong action. I measure it from the bank’s confirmation message compared with the last four digits the person read back, and from a one-tap “this was wrong” after the call.
- **The drop number and the wait.** I drop the idea if the gain over earlier attempts is under 8 points, or fewer than 60% of people finish the call without asking a helper, because 8 points is inside the difference between two banks’ phone menus, and a screen that 4 in 10 people still need help with has not removed the helper. I wait 8 weeks, because an urgent card call is rare for one person, so eight weeks is needed to collect enough calls across many people.
- **Direction check.** “Does focusing on the urgent card call work for you, or should I look at routine enquiries such as a balance?”

**Why these were chosen.** *The person:* The enquirer’s call is easy to do by app, so the call itself matters less. The long dispute needs a human relay. The urgent caller has the largest cost of failure and a script that can be checked. *The option:* A works today with any bank. B waits for banks. C needs people I do not have. A also supports a relay later by adding a button. *The metric:* Calls made would rise from curiosity. Call length says little. A confirmed block is the outcome, and the mismatch count covers the wrong action.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not all calls, not just the bank?” Because the standard of accuracy differs. A card block is short and checkable, while open calls need a larger system. I start where I can promise exactness.
- *Harm.* “What if a caption has a wrong digit?” That is my weakest premise, so I test 50 calls first, I show every number large and read it back for the person to confirm before any action, and I stop at 1 wrong action in 1,000.
- *Cost.* “Why not sign-language video, which is more natural for many?” It is, and it needs interpreters I cannot supply at scale. I would offer it as a button once A is proven.
- *Number.* “Why 75% and not 95%?” Some bank menus need a spoken answer that no typed phrase can give, and I guess about a fifth of urgent calls hit such a menu.
- *Exists.* “Doesn’t Live Caption already do this?” As far as I know it captions what the bank says. My idea adds the typed side, the quick phrases and the number check, which is the part that keeps the money safe.

**What to learn:** When a task assumes a sense, question the task: find the short, scripted part that must be exact and design that part first.

### 58. A student with dyslexia reading a textbook on a phone

**Prompt:** How would you help a student with dyslexia read a textbook on a phone?

**Type and clarify:** Design for a user. Ask “Is the trouble with reading the letters and words, or with keeping the place on a long page?”, because letters and words need a different font or spacing; keeping place needs a guide. Different builds, so it passes. Ask “Is the book a PDF scan, or a text file the phone can reflow?”, because a scan has no text to change; a text file can be reshaped. The answer sets what is possible, so it passes. Skip the subject: the reading problem is the same across subjects. Assume a Class 9 student in India with dyslexia, who reads a science PDF on a phone for homework and takes about twice as long as classmates. Tell me if that is wrong.

**User and why:** Split by where the reading breaks: the letter-mixer (confuses similar letters and words); the place-loser (loses the line after a few lines); the slow-decoder (reads each word with effort and forgets the sentence). Choose the slow-decoder. I say three reasons aloud: effort spent on decoding leaves nothing for understanding, so the loss is largest; reading aloud with the word highlighted helps decoding without changing the words; and I can measure it as comprehension after a fixed time. The letter-mixer and place-loser are helped by settings that can follow.

**Goal:** A student with dyslexia reads a textbook page in the usual time and understands it. Google gains a reading tool for all students that makes Google’s reading products trusted in schools.

**What exists, and the gap:** \[not checked\] As far as I know, Android has Select to Speak, Chrome has a reading mode on some pages, and Books and Docs have text options. I am not sure how well they handle Indian-language PDFs or scanned pages, so I will assume they work on text that can be selected and not on scans. Gap test: is the problem already solved for this student? For text pages, partly. For scanned textbooks, no. That is a left-out gap: the tools work where the text is real text and the student’s book is a picture of a page.

**Premises and tests:** (1) Decoding effort is the main reason for slow reading and weak understanding. Ask eight students and their teachers where time goes on a page. (2) Highlighted read-aloud helps a student understand a page and does not make them rely on it. Test with ten students: read a page with and without; it passes if at least 7 answer more comprehension questions right with it. (3) A scanned page can be read aloud in the right order, with the right word highlighted. Test 50 scanned pages; it passes if at least 45 have the right order and highlight. The weakest is the third. If the order is wrong, a diagram caption is read in the middle of a sentence, and the student is more confused than before. I test it first.

**Options and choice:** (A) read-aloud with the current word highlighted, over text or scanned pages, with the page unchanged; (B) a reading mode that changes fonts, spacing and colours; (C) a summary of each page in simpler words. Choose A. It helps decoding and leaves the text as the author wrote it. B helps some students and is a setting; it can follow. C changes the content, which can teach the wrong thing, and the student still has to read the exam.

**Step 8, version one and what it gives up.** In: on a textbook page shown on the phone, a “read this page” button that reads each paragraph in order at a chosen speed with the current word highlighted, and a button to skip a figure; scanned pages are read after the page is recognised, and the page itself is not changed. Out for now: summaries, font changes, a line guide, translation and any rewriting. It gives up the settings that help the letter-mixer and the place-loser; I accept that because read-aloud is the biggest help for decoding, and keeping the page unchanged guards against teaching the wrong thing.

**Metric and guardrail:** the share who answer three of four questions after 10 minutes. It stands in for “reads with understanding”; it misses a student who relies on the voice for ever, so I add a monthly reading-aloud test without help. Guardrail: a page read in the wrong order or a wrong word, which teaches something false.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of students who answer at least three of four comprehension questions correctly after reading two pages in 10 minutes, among students who used read-aloud, compared with the same students without it on a similar passage; I measure it from a short quiz in a trial class.
- **The number and the reason.** Today I guess 45% (I would look it up first). I expect 62%, because hearing and seeing each word removes the effort of decoding but cannot give the student the subject knowledge so the gain is about 17 points and not 35.
- **Who could be hurt, and the stop number.** A student who learns a wrong sentence because the order of reading was wrong, or who stops practising decoding. I stop if more than 3% of pages read aloud have the highlight out of step with the voice or the paragraphs in the wrong order, because at 1,000,000 pages a day that is 30,000 pages a day read wrongly to students who cannot easily tell. I measure it from a daily check of a random 500 pages by a reviewer and a one-tap “this is wrong” on the page.
- **The drop number and the wait.** I drop the idea if the gain in correct answers is under 6 points, or fewer than 50% of students use read-aloud again in week two, because 6 points is inside the difference between two similar passages, and a tool that half the students do not use again has not fitted their study. I wait 6 weeks, because homework reading happens most days, so six weeks gives dozens of pages per student and shows whether the benefit holds.
- **Direction check.** “Does focusing on the student who works hard to decode each word work for you, or should I look at the student who loses their place on the line?”

**Why these were chosen.** *The person:* The letter-mixer and the place-loser are helped by settings, which are cheap but need the student to find them. The slow-decoder loses the most understanding to effort, and read-aloud addresses it. *The option:* A changes nothing in the book. B is a good second step. C risks teaching the wrong thing. A also gives the timing data that a line guide would use. *The metric:* Pages read would rise with a tool that reads for them. Time on a page falls when the voice speeds up. Comprehension after a fixed time measures the goal, and the aloud-reading test checks the student is still learning to decode.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why decoding and not understanding?” For this student the two are tied: the effort of decoding takes the attention that understanding needs. I fix the first so the second can happen.
- *Harm.* “Doesn’t read-aloud make the student lazy?” It can, and that is why I add a monthly test of reading aloud without help, and I do not use the tool to replace practice.
- *Cost.* “Your version one gives no summary. Won’t students want that?” Some will. A summary changes the content, and the exam will not be a summary, so I leave it out.
- *Number.* “Why 62% and not 90%?” Understanding also needs the subject knowledge, which a voice cannot supply. I guess half of the students who fail do so for that reason.
- *Exists.* “Doesn’t Select to Speak already do this?” As far as I know it reads selected text, without the highlight in order and not for scanned pages. If it already handles scans, then my gap is smaller and the highlight is the new part.

**What to learn:** When you help a person read, leave the content as the author wrote it and change only the way it reaches the person.

### 59. A wheelchair user finding a step-free route

**Prompt:** How would you improve Google Maps for a wheelchair user in an Indian city?

**Type and clarify:** Improve an existing product. Ask “Is the person travelling on foot and by wheelchair, or using a bus or a cab as well?”, because walking routes need pavement data; a bus or cab needs vehicle access. Different data, so it passes. Ask “Is the trouble the route, or the entrance of the place?”, because the route needs kerbs and ramps; the entrance needs steps and doors. Different data, so it passes. Skip which city: the method is the same in any city and I will start with Bengaluru. Assume a manual wheelchair user in Bengaluru who goes to a clinic or office about 1.5 km away on foot, and who does not know whether the route has steps or broken pavement. Tell me if that is wrong.

**User and why:** Split by what blocks the person: the kerb-blocked (a missing ramp at a crossing); the pavement-blocked (a pavement with a parked vehicle, a hole or a stall); the entrance-blocked (steps at the door of the destination). Choose the entrance-blocked. I say three reasons aloud: a person who reaches the door and cannot enter has lost the whole trip; the entrance is a fixed fact, so it holds still and can be recorded once; and I can measure it as trips that end at an enterable door. Kerbs and pavements change and need live data.

**Goal:** A wheelchair user knows before leaving whether the destination has a step-free entrance. Google gains richer place data for accessibility that every later user benefits from and trust from a group that is often left out.

**What exists, and the gap:** \[not checked\] As far as I know, Maps has a wheelchair-accessible label for some places, which owners or contributors can add, and it shows accessible entrances in some malls and stations. I am not sure how many clinics and offices in Bengaluru have it, so I will assume most do not. Gap test: is the problem already solved for this user? For a few big places, yes. For most, no. That is a left-out gap: the label exists and almost nobody has filled it in.

**Premises and tests:** (1) Wheelchair users avoid trips because they cannot know about the entrance. Ask eight wheelchair users which trips they skipped last month and why. (2) Visitors will add the entrance fact with one tap after a visit. Show a mock question to ten people who used a ramp or a lift and count answers. (3) The answers are right: a place marked step-free has no steps. Check 40 marked places by visit; it passes if at least 38 are truly step-free. The weakest is the third. A wrong “step-free” label strands a person at a flight of steps far from home. I test it first.

**Options and choice:** (A) a one-tap question after a visit, “was there a step at the entrance?”, with a label once several people agree and a photo confirms; (B) a request to owners to fill in the label; (C) a survey by volunteers across a neighbourhood. Choose A. It reaches the places people actually visit, and each answer is cheap. B depends on owners, who often do not respond. C is accurate but slow and expensive. A can start from the places that already have a photo of the door.

**Step 8, version one and what it gives up.** In: for clinics, offices and banks in one city, one tap after a visit asking “was the entrance step-free?”; a label “step-free (4 people)” appears once at least 4 people agree and one photo of the entrance exists, with a note “last checked” and a one-tap “this is wrong”. Out for now: kerbs, pavements, interiors, buses and any other city. It gives up the route to the door and the inside of the building; I accept that because the entrance is a fixed fact that holds still, and the label tests whether people will add data.

**Metric and guardrail:** the share of trips to a labelled place that end with the person entering. It stands in for “arrived and could enter”; it misses people who did not make the trip because the label said no, so I add the count of trips planned. Guardrail: a person sent to a place whose label was wrong.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of wheelchair users’ trips to labelled places that end with the person entering the building, among trips with the label, compared with trips to similar unlabelled places; I measure it from a follow-up tap of people who agreed to share their trip.
- **The number and the reason.** Today I guess 60% (I would look it up first). I expect 80%, because knowing the entrance in advance avoids the wasted trip but cannot help when the lift is out of order so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A wheelchair user who travels 1.5 km on a “step-free” label and finds steps at the door. I stop if more than 2% of labelled places are reported wrong by the next visitor, because at 20,000 labelled-place trips a day, 2% is 400 people a day arriving at a wrong label, and each is a wasted journey for a person for whom a journey is hard. I measure it from a one-tap “this is wrong” and from a review of every label that has no photo.
- **The drop number and the wait.** I drop the idea if the gain in people who enter is under 6 points, or fewer than 1 visitor in 10 answers the tap, because 6 points is inside the difference between two sets of places, and a question that one visitor in ten answers will take too long to label enough places. I wait 12 weeks, because only a few wheelchair users visit any one clinic in a month, so twelve weeks are needed for enough labelled visits.
- **Direction check.** “Does focusing on whether the entrance is step-free work for you, or should I look at the route and kerbs on the way?”

**Why these were chosen.** *The person:* Kerbs and pavements change daily, so labels go stale. The entrance does not. The person who cannot enter has lost the whole trip, so the entrance is the first fact to get right. *The option:* A uses people who are already there. B needs owners to act. C is slow. A also finds out which places need a volunteer visit. *The metric:* Labels added would rise with careless taps. Searches for “accessible” say demand, not outcome. Entering the building is the outcome, and the planned-trips count guards against a label that discourages trips.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not the route, which matters on every trip?” It does. A route label needs live data, which goes stale in days. The entrance is one fact that I can verify, so I start there and add routes when the data loop works.
- *Harm.* “What if the label is wrong?” That is my weakest premise. I show “4 people” and “last checked”, require a photo, and stop if more than 2 in 100 labelled places are reported wrong.
- *Cost.* “You leave out interiors. Aren’t lifts a problem too?” They are, and a broken lift is common. I accept the cost for version one, and the same tap can ask about a lift later.
- *Number.* “Why 80% and not 95%?” A working entrance can still have a broken lift or a locked ramp. I guess about 1 in 6 trips fail for such reasons.
- *Business.* “Why would Google do this?” Accessibility data is a product for everyone, parents with prams and older people too, and it makes Maps the place people check before they go.

**What to learn:** When the data does not exist, ask who already has the knowledge and how to get it in one tap, and prove the label before you show it.

### 60. An older person with low vision reading a printed bill

**Prompt:** How would you help an older person with low vision read and pay a printed electricity bill?

**Type and clarify:** Design for a user. Ask “Does the person see large print, or almost nothing?”, because large print can be helped by a bigger view; almost nothing needs voice. Different builds, so it passes. Ask “Does the person pay by themselves, or have someone pay?”, because if they pay themselves, the read-aloud must lead to a payment; if someone pays, the read-aloud only needs to inform. The answer changes the build, so it passes. Skip the electricity board: the layout differs by board and I will start with one. Assume a 72-year-old in Pune with low vision who lives with a spouse, has a smartphone and pays the bill through a payment app with help. Tell me if that is wrong.

**User and why:** Split by what the person needs from the bill: the amount-reader (needs the amount and the due date); the checker (wants to know the bill is right and not a mistake); the payer (wants to pay without help). Choose the amount-reader. I say three reasons aloud: reading the amount and the date is the first step of every other job; it is two short facts, so I can make it exact; and I can measure it as bills read correctly. Checking and paying come after the facts are right.

**Goal:** An older person with low vision hears the amount and the due date of a printed bill, correctly, in a few seconds. Google gains a trusted use of Lens for older people, and a path to payment inside Google’s apps.

**What exists, and the gap:** \[not checked\] As far as I know, Lens can read text aloud and translate it, and Assistant can read what the camera sees in some modes. I am not sure how reliably it picks the amount from a long bill with several numbers, so I will assume it reads everything and the person must find the amount. Gap test: is the problem already solved for this person? Partly. The text can be read, and the right numbers are not picked out. That is a job gap: the product reads a page and the person needs two facts from it.

**Premises and tests:** (1) People with low vision cannot find the amount among the other numbers on a bill. Ask eight such people how they find the amount today. (2) A spoken “amount due 1,840 rupees, due 15 March” is enough to start. Test with ten people and see how many say they could act on it; it passes if at least 8 do. (3) The amount and the date are read correctly from a photo taken by a person with poor sight. Test 100 photos from low-vision people; it passes if at least 97 have the right amount and date. The weakest is the third. A wrong amount read with confidence leads to a wrong payment. I test it first.

**Options and choice:** (A) a camera button that reads “amount due” and “due date” aloud, then repeats the amount digit by digit and asks “is that right?”; (B) a large-print copy of the whole bill on the phone; (C) a link that sends the bill to a family member. Choose A. It does the one job the person needs and checks itself by reading the amount twice. B still needs the person to find the amount. C depends on someone being free.

**Step 8, version one and what it gives up.** In: for the bills of one electricity board, a camera button that speaks the amount due and the due date, repeats the amount digit by digit, asks “is that right?”, and says “not sure, please check” when the picture is unclear. Out for now: other bills, payment, history, comparison and sending to family. It gives up payment and any other bill; I accept that because the amount and the date are the two facts needed, and the read-back is the check.

**Metric and guardrail:** the share of bills with the amount and date stated correctly. It stands in for “knows what to pay”; it misses the person who is told correctly and still pays late, so I add the share paid on time. Guardrail: a person told a wrong amount or date.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of bills for which the person correctly states the amount and the due date after using the button, among people given it for four weeks, compared with their own statements before when they tried unaided, from a monthly check with the family; I measure it from that check.
- **The number and the reason.** Today I guess 50% (I would look it up first). I expect 80%, because picking out the two facts removes the search through a long bill but cannot help when the photo is blurred so the gain is about 30 points and not 45.
- **Who could be hurt, and the stop number.** A person who pays a wrong amount or misses the date and has the connection cut. I stop if more than 1 in 1,000 bills is read with a wrong amount or date, because at 100,000 bills read a day that is 100 people a day told a wrong figure, and a wrong figure said confidently is believed. I measure it from a daily sample of 500 photos checked by hand and from a one-tap “that was wrong” after the read-back.
- **The drop number and the wait.** I drop the idea if the gain in correct statements is under 10 points, or fewer than 5 in 10 people use the button for the next bill, because 10 points is inside the difference between bills of different layouts, and a button that half the people do not use again has not become part of paying the bill. I wait 6 weeks, because an electricity bill comes monthly, so six weeks gives only one or two bills per person, so I count bills across many people and not within one.
- **Direction check.** “Does focusing on reading the amount and the date work for you, or should I look at helping the person pay the bill alone?”

**Why these were chosen.** *The person:* Paying needs a safe flow and is a later step. Checking against earlier bills needs history and an account. Reading two facts exactly is the base for both. *The option:* A is the one job, with a check built in. B gives more to read. C relies on another person. A also lets payment be added when the read is trusted. *The metric:* Photos taken would rise from curiosity. Time to read says nothing about accuracy. A correct statement of two facts is the goal, and on-time payment shows it led to action.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the amount and not the whole bill?” The whole bill is the problem: too many numbers to find the two that matter. I read two facts exactly rather than everything roughly.
- *Harm.* “What if the amount is wrong?” That is my weakest premise, so I test 100 photos first, repeat the digits for the person to confirm and say “not sure” when the picture is unclear. I stop if more than 1 bill in 1,000 is wrong.
- *Cost.* “You leave out payment, which is what they need.” Payment adds a fraud risk and a flow. I would add it once the reading is trusted, with the family’s approval for the first few.
- *Number.* “Why 80% and not 95%?” Blurred photos and unusual layouts will still fail, and the person may not hear the read-back well. I guess about 1 in 6 bills fall into those cases.
- *Exists.* “Doesn’t Lens already read text aloud?” As far as I know it does. It reads everything, and I add the choice of the two facts and the check.

**What to learn:** When a misread number costs money, read the few facts that matter and read them back.

### 61. Typing on a phone with a hand tremor

**Prompt:** How would you improve typing on a phone for an older person whose hands shake?

**Type and clarify:** Improve an existing product. Ask “Does the person miss keys, or touch the right key twice?”, because missing needs bigger or smarter targets; doubles need a delay. Different builds, so it passes. Ask “Does the person type in English, in Hindi or in a mix?”, because a mix makes predictions harder and corrections riskier. The answer sets what the keyboard can guess, so it passes. Skip the phone brand: the problem is the same on any phone. Assume a 68-year-old in Kochi with an essential tremor who messages family in Malayalam and English on a smartphone and makes about one error in eight touches. Tell me if that is wrong.

**User and why:** Split by how the tremor affects typing: the key-misser (lands on a neighbouring key); the double-toucher (registers one touch as two); the slide-slipper (drags a finger and triggers a wrong action). Choose the key-misser. I say three reasons aloud: neighbouring-key errors are the most common; they can be reduced by using the person’s own touch pattern; and I can measure it as errors per hundred characters. The double-toucher is helped by an existing setting, as far as I know.

**Goal:** A person with a hand tremor types a message with few errors and never has a word changed that they did not mean. Google gains Gboard use among older people and more messages written in their own language.

**What exists, and the gap:** \[not checked\] As far as I know, Gboard has auto-correct, suggestions, a one-handed mode, size options and glide typing, and Android has touch delay settings. I am not sure how it adapts to a person who consistently misses to one side, so I will assume the keyboard is the same for everyone. Gap test: is the problem already solved for this person? Partly. Settings exist and the keyboard does not learn from the person. That is a usage gap: a setting is a thing the person must find, and the pattern is something the product could learn.

**Premises and tests:** (1) A person’s misses follow a pattern, such as landing a little left and below the key. Record the touches of eight people with tremor on a test sentence and map the misses. (2) A touch correction based on this pattern reduces errors without changing correct touches. Test on those recordings; it passes if errors fall by at least a third and correct touches change in at most 1 in 100. (3) The person does not notice or mind a keyboard that quietly adapts. Ask ten people after a week; it passes if at least 8 say it felt normal or better. The weakest is the second. A correction that changes a correct touch makes the keyboard feel wrong and erodes trust. I test it first.

**Options and choice:** (A) a keyboard that learns a person’s touch offset and shifts the key targets accordingly, with no change to what is shown; (B) a larger keyboard; (C) a “tremor mode” the person sets up with a test sentence. Choose A. It adapts without asking the person to do anything, and it preserves what the person typed. B helps, and many keep the same misses. C needs setup that older users skip.

**Step 8, version one and what it gives up.** In: after the first 200 touches, the keyboard shifts its key targets by the person’s average offset, shows nothing different, and offers a one-tap “this typed the wrong key” that tells it to learn more. Out for now: tremor mode, hold-time settings, new layouts and auto-correct changes. It gives up people who need a bigger layout or a delay; I accept that because adapting targets is the least visible change and is easy to undo, and it tests the weakest premise with no new screen.

**Metric and guardrail:** the characters retyped per hundred. It stands in for “errors”; it misses an error the person never noticed, so I add the share of messages with an undo after sending. Guardrail: a word the person did not mean, sent in a message.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The number of characters that the person deletes and retypes per hundred typed, among people with the adaptive keyboard for four weeks, compared with the same people in the two weeks before, with a 10% holdout; I measure it from keyboard logs of consenting users.
- **The number and the reason.** Today I guess 12 per hundred (I would look it up first). I expect 7 per hundred, because shifting the targets cuts the sideways misses but cannot help the double touches and slips so the drop is about five and not eight.
- **Who could be hurt, and the stop number.** A person whose message to a family member contains a word they did not mean because the keyboard shifted a target wrongly. I stop if more than 1 in 100 sent messages is followed by a “that was not what I typed” tap, because at 2,000,000 messages a day from adaptive users that is 20,000 messages a day with a wrong word. I measure it from a one-tap “not what I typed” after sending and from edits made to a message within a minute of sending.
- **The drop number and the wait.** I drop the idea if the fall is under 2 per hundred, or fewer than 60% of people keep the adaptive keyboard on after 4 weeks, because 2 per hundred is inside the day-to-day swing of a person’s own typing, and a feature that 4 in 10 turn off is not helping. I wait 4 weeks, because a person types every day, so four weeks gives thousands of touches, enough to learn a pattern and test it.
- **Direction check.** “Does focusing on the person who misses the key work for you, or should I look at the person whose touch registers twice?”

**Why these were chosen.** *The person:* The double-toucher is helped by a setting that exists. The slide-slipper needs a different gesture fix. The key-misser’s pattern is learnable and the change is invisible. *The option:* A needs no action from the person and changes nothing that the person sees. B helps less. C relies on setup that older users skip. A also provides the data to set up C automatically. *The metric:* Messages sent would rise with no benefit. Typing speed rises with a keyboard that guesses too much. Retyped characters per hundred is the pain, and the “not what I typed” tap guards the silent error.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not make the keys bigger for everyone?” A bigger keyboard helps some, and it takes space and leaves the pattern in place. Adapting the target uses the person’s own pattern and changes nothing they see.
- *Harm.* “What if the shift types a wrong letter?” That is my weakest premise, so I test on recorded touches first, I keep the shift small, and I stop if more than 1 sent message in 100 gets a “not what I typed” tap.
- *Cost.* “You leave out tremor mode. Isn’t that the obvious feature?” It is the obvious one, and it asks the person to set it up. Many older users will not, so I begin with what needs no action.
- *Number.* “Why 7 and not 3?” Doubles and slips remain, and I guess about half the errors are of that kind.
- *Exists.* “Doesn’t Gboard already learn?” As far as I know it learns words, not the offset of touches. If it already adapts targets, my gap is smaller and I would look for the setting people do not find.

**What to learn:** When correction can change what a person meant, make the adaptation invisible and measure the errors the person did not catch.

### 62. A colour-blind colleague reading a status chart

**Prompt:** How would you help a colour-blind person read a red, amber and green status chart in Google Sheets?

**Type and clarify:** Improve an existing product. Ask “Does the person confuse red and green, or blue and yellow?”, because red and green is the common type and needs shape or label; blue and yellow is rare and needs a different palette. Different builds, so it passes. Ask “Is the chart viewed on screen, or printed in black and white?”, because a printed grey chart loses colour for everyone. The answer sets what the fix must survive, so it passes. Skip the data: the chart reading problem is the same whatever the numbers are. Assume a colleague with red-green colour blindness who reads a weekly project status chart with red, amber and green cells in a Sheet, mostly on screen. Tell me if that is wrong.

**User and why:** Split by how the chart is read: the status-reader (needs to know if a task is on track); the trend-reader (reads a line chart with several coloured lines); the printer (prints the chart in grey). Choose the status-reader. I say three reasons aloud: status cells are the most common use of red, amber and green, so the group is large; a wrong reading, “green” for “red”, is a plain failure; and I can measure it as correct readings in a test. Line charts and print are second steps with the same idea.

**Goal:** A colour-blind person reads every status cell correctly at a glance, and no one else sees a worse chart. Google gains a default in Sheets that works for everyone, which is a product Google can point to.

**What exists, and the gap:** \[not checked\] As far as I know, Sheets lets people set colours and add text or icons through conditional formatting, and Google charts have a few palettes. I am not sure whether any default is colour-blind safe, so I will assume the default red, amber and green rules use colour alone. Gap test: is the problem already solved for this person? Possible, if the author adds text or icons. The default does not. That is a usage gap: the capability exists and the default does not use it.

**Premises and tests:** (1) A meaningful share of readers cannot tell the cells apart. Run a test of 10 status cells with 20 colleagues, 4 of them known to be colour blind; it passes if the colour-blind ones get at least 3 wrong while others get none wrong. (2) A small symbol in the cell, such as a check, a dash or a cross, is understood without a key. Show ten people the symbols and ask for the meanings; it passes if at least 9 agree. (3) The symbols do not make the chart look worse to other people. Ask 20 people to rate the two versions; it passes if at least 15 say the new one is as good or better. The weakest is the third. If most people dislike it, authors will turn it off and the default fails. I test it first.

**Options and choice:** (A) add a small symbol to each cell when a rule uses red, amber or green, on by default and easy to turn off; (B) a colour-blind-safe palette in place of red, amber and green; (C) a checkbox “colour-blind friendly” that the author must tick. Choose A. It works for the person without asking the author to remember, and keeps the colours people expect. B changes the look for everyone. C is a setting that authors skip, which is what happens today.

**Step 8, version one and what it gives up.** In: in Sheets conditional formatting, when a rule uses red, amber or green fills, a small symbol (check, dash, cross) appears in the corner of the cell by default, with a switch to turn it off for the sheet. Out for now: line charts, printing, other palettes, and any change to existing sheets without notice. It gives up existing sheets, and the clean look some authors want; I accept that because new rules are where the default can change with no harm to the old sheets, and the switch avoids a battle with authors.

**Metric and guardrail:** the share of cells read correctly by colour-blind volunteers. It stands in for “can read it”; it misses sheets where authors switched it off, so I add the share of sheets with the symbols on. Guardrail: authors who turn the symbols off in large numbers because they dislike the look.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of status cells that a colour-blind reader labels correctly in a test, among sheets using the new default, compared with sheets using the old one, from a monthly test with volunteer colour-blind readers; I measure it from the test results.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 97%, because a symbol removes the need to tell the colours apart but cannot help a sheet where the author turned it off so the gain is about 27 points and not 30.
- **Who could be hurt, and the stop number.** Authors and other readers who find the sheet cluttered, and who turn the symbols off, so the default fails for the people it was meant for. I stop if more than 30% of new sheets with status rules turn the symbols off in the first week, because at 200,000 new sheets a day with status rules, 30% is 60,000 sheets a day that opt out, and an opt-out that large means the default is disliked. I measure it from the switch state of every new sheet and a one-tap “why did you turn this off” the first time.
- **The drop number and the wait.** I drop the idea if the gain in correct readings is under 10 points, or more than 40% of sheets turn the symbols off after 4 weeks, because under 10 points is inside the difference between volunteer panels, and a default that 4 in 10 authors turn off will not reach the readers. I wait 4 weeks, because authors build new sheets daily, so four weeks gives hundreds of thousands of new sheets to compare.
- **Direction check.** “Does focusing on the status cell with a symbol work for you, or should I look at charts that use several colours?”

**Why these were chosen.** *The person:* Line charts need patterns that suit data and take longer to design. Print needs a separate test. The status cell is the commonest case, and the fix is the smallest. *The option:* A is the smallest change with the biggest effect, and the switch protects authors. B changes the look for everyone. C repeats the setting that is skipped today. A also leaves B open for charts. *The metric:* Number of sheets with symbols rises from defaults alone. Complaints are rare. A volunteer test measures reading directly, and the opt-out rate is the check on the cost to others.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not just change the palette?” A different palette still fails some colour-blind readers and changes the look that everyone knows. A symbol works for all types, and costs a small mark.
- *Harm.* “What if authors hate the symbols?” Then the default fails, so I measure opt-outs and stop at 30%. The switch is there for that reason.
- *Cost.* “You leave existing sheets as they are. Aren’t those the ones people read?” Yes, and changing them without notice would break sheets people rely on. I would offer a one-click “make this sheet colour-blind friendly” for old sheets.
- *Number.* “Why 97% and not 100%?” Some sheets will be switched off or use other colours. I guess about 3 in 100 cells will still be read from colour alone.
- *Exists.* “Doesn’t conditional formatting already allow icons?” As far as I know yes. The gap is the default, so I make the safe choice the one authors get without doing anything.

**What to learn:** When a default excludes a group, change the default at no cost to everyone else, and give the others a switch.

### 63. Maps for an autistic adult who avoids loud and crowded places

**Prompt:** How would you improve Google Maps for an autistic adult who finds loud and crowded places hard?

**Type and clarify:** Improve an existing product. Ask “Is the person choosing a place to visit, or planning a time of day?”, because choosing a place uses a place label; choosing a time uses busyness over the day. Different builds, so it passes. Ask “Is the trouble noise, crowd or bright light?”, because each is measured differently. The answer sets what to show, so it passes. Skip the city: the idea works in any city and I will start with Bengaluru. Assume an adult in Bengaluru who wants to meet a friend at a cafe and is stressed by noise and crowds. Tell me if that is wrong.

**User and why:** Split by what the person needs to know: the crowd-avoider (needs to know when the place is empty); the noise-avoider (needs to know if it is loud); the planner (needs to know the layout and where to sit). Choose the crowd-avoider. I say three reasons aloud: Maps already shows how busy a place is by hour, so the data exists; a person can use it today with a small change; and I can measure it as visits that last as long as planned. Noise needs new data and the planner needs descriptions.

**Goal:** A person who avoids crowds picks a place and a time that is quiet, and stays for as long as they planned. Google gains more trust in Maps for personal needs and a feature that helps many others, such as parents with young children.

**What exists, and the gap:** \[not checked\] As far as I know, Maps shows popular times for many places, with a bar for each hour and a live busy-ness note. I am not sure how many cafes in Bengaluru have this information or how accurate it is, so I will assume it exists for busy places and is thin for small ones. Gap test: is the problem already solved for this person? Partly. The data exists, and it is built for a different question: “when is it popular”, not “when is it calm”. That is a job gap: the product shows crowds as a feature of a place, and this person needs them as a reason to choose a time.

**Premises and tests:** (1) People who avoid crowds would plan by hour if it were easy. Ask eight such people how they choose when to go. (2) A single line “quiet before 11 am and after 4 pm” is understood and trusted. Show a mock to ten people and ask if they would plan around it; it passes if at least 8 would. (3) The popular-times data predicts a quiet hour correctly. Check 30 cafes on three visits each; it passes if at least 25 are quiet in the hours labelled quiet. The weakest is the third. A place labelled quiet that is crowded can cause real distress. I test it first.

**Options and choice:** (A) a “quiet hours” line on a place, drawn from popular-times data, with a note on how sure it is; (B) a filter that shows only places that are quiet now; (C) a noise rating that visitors add. Choose A. It uses data that exists and answers the person’s question. B follows once the line is trusted. C needs new data and a different kind of question.

**Step 8, version one and what it gives up.** In: on cafes and restaurants with enough popular-times data, one line in the place card, “usually quiet before 11 am and after 4 pm”, with “not sure” shown for places with thin data, and a one-tap “was it quiet?” after a visit. Out for now: noise ratings, a quiet-now filter, layout and lighting, and any claim for places with thin data. It gives up noise, the second biggest need, and small places; I accept that because the crowd line uses data that exists and has a clear way to check it, and noise needs a new kind of data.

**Metric and guardrail:** the share of visits in the labelled quiet hours that are rated quiet. It stands in for “the label is right”; it misses people who left early without answering, so I add the share of visits shorter than planned. Guardrail: a person sent to a place labelled quiet that was crowded.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of visits to labelled places in the “quiet” hours after which the person answers “yes, it was quiet”, among people who used the line, compared with visits to similar places at other times; I measure it from the one-tap answer.
- **The number and the reason.** Today I guess 55% (I would look it up first). I expect 75%, because choosing the hour from the label removes the guesswork but cannot predict a private party or an event so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A person who goes to a place labelled quiet and finds it crowded or loud, and who may leave in distress. I stop if more than 5% of visits in labelled quiet hours are rated “not quiet”, because at 40,000 visits a day to labelled places that is 2,000 people a day let down by a label, and a person who was let down once will not trust it again. I measure it from the one-tap answer after a visit and from visits shorter than 15 minutes.
- **The drop number and the wait.** I drop the idea if the share rated quiet rises by under 8 points, or fewer than 15% of people who view the line later answer the question, because 8 points is inside the difference between two sets of cafes, and a question answered by under one viewer in seven will not check the label. I wait 8 weeks, because a cafe’s hours follow a weekly pattern, so eight weeks gives eight repeats of each hour to see whether the label holds.
- **Direction check.** “Does focusing on quiet hours from the popular-times data work for you, or should I look at noise levels, which need new data?”

**Why these were chosen.** *The person:* Noise needs a way to measure sound and ratings from visitors, which is new data. The layout planner needs descriptions that few places have. The crowd-avoider can be served from data Maps already holds. *The option:* A uses data that exists and answers the question. B comes after A is trusted. C needs new data and is subjective. A also yields the ratings that C would need. *The metric:* Views of the line would rise with curiosity. Time spent at the place says little. A visit rated quiet in the labelled hours is the promise, and short visits catch people who left.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why crowds and not noise, which many find harder?” Because the crowd data exists, and I can check it by visit. Noise needs a new measurement and subjective ratings. I would add noise next.
- *Harm.* “What if the label is wrong?” That is my weakest premise, so I check 30 places on three visits each and show “not sure” where data is thin. I stop if more than 5 in 100 labelled visits are rated not quiet.
- *Cost.* “Isn’t it a niche need?” It is a sharp need for some, and the same line helps parents with young children, older people and anyone who dislikes crowds.
- *Number.* “Why 75% and not 95%?” Events and private bookings break the pattern, and I guess about 1 in 5 visits meets one.
- *Exists.* “Doesn’t Maps already show busy times?” As far as I know it does, by hour. My change is to say in words when a place is quiet, which is the question this person asks.

**What to learn:** Start from signals the product already holds and re-ask the question they answer, before you build new data.

### 64. Voice typing for a person who cannot use a keyboard

**Prompt:** How would you help a person with limited hand movement write a long document in Google Docs?

**Type and clarify:** Design for a user. Ask “Does the person have no use of their hands, or limited use?”, because with no use of hands, everything must be voice; with limited use, a mix can work. Different builds, so it passes. Ask “Is the writing short messages or long documents?”, because a message can be redone; a long document needs navigation and editing by voice. The answer sets the build, so it passes. Skip the topic of the document: the problem is the same for any text. Assume a graduate student in Delhi with limited hand movement from a spinal injury who writes essays in English and Hindi in Docs by voice and takes about three times as long as classmates. Tell me if that is wrong.

**User and why:** Split by where the time goes: the dictator (speaks the words, and corrects errors afterwards); the editor (moves around the document to fix a paragraph by voice); the formatter (sets headings, lists and references by voice). Choose the editor. I say three reasons aloud: dictating is mostly solved as far as I know and editing by voice is where the time goes; every correction needs several commands; and I can measure it as seconds per correction. Formatting is a second step.

**Goal:** A person who writes by voice corrects an error in a long document in a few seconds, without a mouse. Google gains Docs as a tool a person with limited movement can use alone, and a use of voice that helps everyone who dictates.

**What exists, and the gap:** \[not checked\] As far as I know, Docs has voice typing with commands for some editing and formatting, and Android has Voice Access with numbered controls. I am not sure how it handles “go to the second paragraph and replace this word” in Hindi, so I will assume English commands are richer than Hindi ones. Gap test: is the problem already solved for this person? Partly. Dictation works, and navigation by voice takes many steps. That is a job gap: the product converts speech to text, and the person needs to edit text with speech.

**Premises and tests:** (1) Editing by voice takes the largest share of the person’s time. Time eight people writing 500 words by voice and split the time. (2) A command that names the word and the place, “replace ‘their’ in paragraph two”, is something people will say. Show ten people a list of ten commands and ask which they would use; it passes if at least 7 pick at least 5. (3) The command is understood correctly in English and in Hindi. Test 100 spoken commands in each; it passes if at least 90 are carried out as intended. The weakest is the third. A command that edits the wrong place in a long essay is worse than no command, because the person may not notice. I test it first.

**Options and choice:** (A) a spoken edit command that names the word and the paragraph, and shows the change for the person to confirm; (B) a numbered grid over the paragraphs for selection by number; (C) a “fix this sentence” command that rewrites it with a suggestion. Choose A. It cuts the steps of a correction and shows the change before it is made. B is a good fallback for navigation. C changes the person’s words, which they may not want.

**Step 8, version one and what it gives up.** In: in Docs voice typing, English and Hindi commands of the form “replace X with Y in paragraph N” and “delete the last sentence”, each shown as a highlighted change with “say yes to keep, no to undo”, with undo always available. Out for now: formatting, references, rewriting suggestions and tables. It gives up formatting by voice, and any rewrite of the person’s words; I accept that because correction is the largest cost, and a confirmed change is safe to test.

**Metric and guardrail:** the median seconds per correction. It stands in for “can edit by voice”; it misses a person who made fewer corrections because it was hard, so I add the number of corrections per document. Guardrail: a wrong place edited without the person noticing.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median seconds per correction in a 500-word document, among people using the edit commands for four weeks, compared with the same people’s median in the two weeks before; I measure it from the timing of each correction in the editing log.
- **The number and the reason.** Today I guess 45 seconds (I would look it up first). I expect 20 seconds, because one command replaces several steps of moving and selecting but cannot make recognition perfect so the saving is about 25 seconds and not 35.
- **Who could be hurt, and the stop number.** A student who submits an essay with a word changed in the wrong paragraph because a command was misheard. I stop if more than 1 in 20 confirmed commands is reversed with “no” or undo, because at 500,000 commands a day that is 25,000 commands a day that were wrong, and a person who has to undo one command in 20 will stop using them. I measure it from the count of “no” and undo after each command.
- **The drop number and the wait.** I drop the idea if the saving is under 8 seconds a correction, or fewer than 50% of people use the commands in week four, because under 8 seconds is inside the variation between sessions, and a tool that half the people have dropped by week four is not saving them effort. I wait 4 weeks, because a student writes several documents in a month, so four weeks gives dozens of corrections per person.
- **Direction check.** “Does focusing on correcting text by voice work for you, or should I look at formatting by voice?”

**Why these were chosen.** *The person:* The dictator is served by recognition that exists. The formatter needs commands for structure, which come after the edits. The editor spends the most time and has the biggest gap. *The option:* A reduces steps and keeps control with the person. B helps navigation but not the correction. C rewrites the person’s words. A also sets up the commands that B would number. *The metric:* Words written per hour would rise with a lot of dictation and little editing. Number of commands used rises with curiosity. Seconds per correction is the cost I am cutting, and the count of corrections per document covers avoidance.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why edit and not dictate?” Because dictation is mostly solved as far as I know, and the person’s time goes on correcting. I put the effort where the time is.
- *Harm.* “What if a command edits the wrong place?” That is my weakest premise, so every change is shown and confirmed, undo is always on, and I stop if more than 1 in 20 commands is reversed.
- *Cost.* “You leave out formatting. Isn’t it needed for an essay?” It is, and it comes next. Formatting errors are visible, and an edit in the wrong place is not, which is why I start with edits.
- *Number.* “Why 20 seconds and not 10?” Recognition will not be perfect, and each confirmation takes a few seconds. I guess a third of the time left is confirmation.
- *Exists.* “Doesn’t Docs already have voice commands?” As far as I know for some edits and in English. If it covers my examples already in Hindi, then the gap is how well people know and use them, and I would look at discovery.

**What to learn:** For a voice user, the heavy cost is correction. Make each correction a single, confirmed command.

## Part 11: Everyday India problems where being wrong has a cost

Eight problems where a wrong status, a wrong date or a wrong warning costs money, a year or safety. In each, the guardrail is as important as the idea, and the stop number is counted in people.

### 65. A train ticket payment that went through and no ticket

**Prompt:** How would you improve the experience of a person whose payment for a train ticket succeeded but who has no ticket?

**Type and clarify:** Improve an existing product. Ask “Is the person booking days ahead, or in the last hour before travel?”, because days ahead leaves time for a refund; the last hour leaves none. The answer sets how urgent the message must be, so it passes. Ask “Does the person pay through a payment app, or on the booking site?”, because a payment app can show a status itself; a site cannot. The answer decides what Google can build, so it passes. Skip which train: the failure is the same for any train. Assume a person in India paying for a train ticket through a Google Pay payment 3 hours before travel, where the payment shows as successful and the ticket status is unclear for several minutes. Tell me if that is wrong.

**User and why:** Split by what the person needs to know: the status-seeker (wants to know whether the ticket is booked); the money-worrier (wants to know the money is safe if it is not); the traveller-with-no-time (needs to choose another way if it fails). Choose the status-seeker. I say three reasons aloud: the first question of every person in this moment is “is my ticket booked”; a clear answer calms the other two worries; and I can measure it as the share who know their status within two minutes. The refund and the fallback follow from the status.

**Goal:** A person who has paid for a ticket knows within two minutes whether it is booked, pending or failed, and what happens to the money. Google gains more trust in paying through Google Pay for travel and fewer people phoning support.

**What exists, and the gap:** \[not checked\] As far as I know, the payment app shows “payment successful” and the booking site shows its own status, and a mismatch is explained in emails or on a help page. I am not sure how the payment app learns the booking status, so I will assume it does not and shows only the payment. Gap test: is the problem already solved for this person? No. The payment is shown and the booking is not. That is a moment gap: two systems each tell half of the story, and the person is left to join them at a worried time.

**Premises and tests:** (1) People in this moment do not know whether to pay again. Ask eight people who had this problem what they did in the first ten minutes. (2) A status line in the payment app is read and believed. Show ten people a mock with “payment received, ticket pending” and see how many say they would wait; it passes if at least 8 would. (3) The payment app can receive the booking status in under a minute from the booking site. Test 50 live bookings; it passes if at least 47 return a status in a minute. The weakest is the third. If the status arrives late or wrong, the card says something false at the most worried time. I test it first.

**Options and choice:** (A) a status card on the payment with three states, booked, pending and failed, each with one line on the money; (B) an automatic retry of the booking; (C) a one-tap link to cancel and refund at once. Choose A. It answers the question the person has, and it uses the status data that I test first. B can double-book. C can refund a ticket that was in fact booked.

**Step 8, version one and what it gives up.** In: for train payments made in the app, one card on the payment that says “ticket booked, PNR shown”, “payment received, ticket pending, we will tell you in minutes” or “booking failed, your money returns by the date shown”, updated from the booking site, with “not sure yet” if the status has not arrived. Out for now: retry, cancel, other kinds of tickets and chat support. It gives up any action the person can take from the card; I accept that because a true status is the first need, and an action on a wrong status could make things worse.

**Metric and guardrail:** the share who know their true status within two minutes. It stands in for “not anxious”; it misses people who know and are still worried, so I add the share who contact support. Guardrail: a card that says “booked” when it is not, or “failed” when it is booked.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people with a pending payment who state the correct status of their ticket within 2 minutes in a one-tap question, among people who saw the card, compared with a 10% holdout; I measure it from that question and the booking record.
- **The number and the reason.** Today I guess 40% (I would look it up first). I expect 80%, because a status on the payment removes the guesswork but cannot help when the booking site itself is slow so the gain is about 40 points and not 55.
- **Who could be hurt, and the stop number.** A person who believes a ticket is booked and arrives at the station without one, or who pays again for a ticket that was booked. I stop if more than 1 in 1,000 status cards says something different from the final booking record, because at 300,000 cards a day that is 300 people a day told the wrong thing about a ticket they are about to use. I measure it from a daily comparison of the card state with the final booking record.
- **The drop number and the wait.** I drop the idea if the gain in people who know their status is under 10 points, or fewer than 60% of people with a pending payment open the card, because 10 points is inside the difference between busy and quiet days, and a card that 4 in 10 do not open is not where the person looks. I wait 6 weeks, because a pending status is uncommon on any day, so six weeks of bookings, including a festival rush, are needed for enough cases.
- **Direction check.** “Does focusing on telling the person the true status work for you, or should I look at giving them a way to cancel and refund at once?”

**Why these were chosen.** *The person:* The money-worrier is helped by the same card, as it carries the refund line. The traveller with no time needs a fallback, which depends on the status being right first. The status-seeker’s question comes first for everyone. *The option:* A tests the weakest premise, the status feed, without any action that could do harm. B and C act on a status I may not yet trust. A also sets up either action later. *The metric:* Calls to support would fall for reasons outside this card. Payments made would rise with trust and festival season. A correct status known in two minutes is the specific gain, and the support-contact count covers the worry that stays.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not the traveller who has no time?” That person needs a fallback such as another train or a cab, which depends on the status. I give the true status first and add the fallback when the status feed is trusted.
- *Harm.* “What if the card says booked when it is not?” That is my weakest premise, so I test 50 live bookings first and compare every card with the final record. I stop at more than 1 in 1,000 differences.
- *Cost.* “Your card has no action. Isn’t it just information?” Yes. It is the part I can make true. An action on a wrong status could double-book or cancel a booked ticket.
- *Number.* “Why 80% and not 95%?” Sometimes the booking site itself does not know for several minutes. I guess about 15 in 100 cases are like that, and the card says “not sure yet” for those, and a few more people never open the card.
- *Exists.* “Doesn’t the booking site already tell the status?” As far as I know it does, on its own page. The person is in the payment app, and the two do not talk, so the card brings the status to where the person looks.

**What to learn:** At a moment of money anxiety, say only what you know, say it plainly, and say what happens to the money.

### 66. A scam text about a power cut for an older person

**Prompt:** How would you help older people avoid scam messages that say their electricity will be cut tonight?

**Type and clarify:** Design for a user. Ask “Does the message ask the person to call a number, to click a link or to install an app?”, because a call needs a different warning from a link, and an app install is the most harmful. Different builds, so it passes. Ask “Does the person read messages alone, or with family nearby?”, because a person alone needs a warning on the phone; a person with family can be told by family. The answer sets who the warning is for, so it passes. Skip the state: the scam is the same in every state. Assume a 66-year-old in a small city who reads text messages alone, receives a message “your electricity will be cut tonight, call this number” and has a real bill due in a week. Tell me if that is wrong.

**User and why:** Split by how the person responds to the message: the believer (calls the number and gives details); the doubter (is unsure and asks someone); the ignorer (ignores all such messages, including real ones). Choose the believer. I say three reasons aloud: the believer loses money, which is the costliest outcome; the warning is needed at the moment of reading, before the call; and I can measure it as people who act on a flagged message. The doubter is helped by the same check.

**Goal:** An older person who gets a message threatening a power cut checks it against their real bill before acting. Google gains a safer messaging experience in India and trust in Google’s messaging and payment apps.

**What exists, and the gap:** \[not checked\] As far as I know, Google Messages labels some messages as spam or suspicious and Google Pay shows bill due dates for linked bills. I am not sure how it treats a message that mimics a utility, or whether the two products talk, so I will assume a scam message looks like any other and the real due date is in a different app. Gap test: is the problem already solved for this person? Partly. Spam is flagged and a utility-style scam may not be. That is a moment gap: the true information, the due date, exists in another app at the moment the person reads the message.

**Premises and tests:** (1) Believers act within minutes and before asking anyone. Ask eight people who fell for such a message how long they took to call. (2) A label “this may be a scam, check your real bill” is read and changes what the person does. Show a mock to ten older people; it passes if at least 7 say they would check first. (3) The label appears on scam messages and not on real notices from the board. Test 200 messages, 100 real and 100 scam; it passes if at most 2 real ones are flagged and at least 90 scams are flagged. The weakest is the third. A label on a real notice teaches the person to ignore labels, and a missed scam brings the harm. I test it first, in both directions.

**Options and choice:** (A) a label on messages that threaten a cut, with a button “see my real due date” that opens the linked bill; (B) block all messages that mention disconnection; (C) a call from the bank or the board to confirm. Choose A. It warns at the moment of reading and offers the true date, which breaks the fear. B would block real notices. C depends on others calling and is the scam itself.

**Step 8, version one and what it gives up.** In: in Google Messages, a label “this may be a scam: real notices do not ask you to call a new number” on messages that threaten a cut and give an unknown number, with a button “see my real bill” that opens the due date in the linked bill, or says “no bill linked”. Out for now: blocking, reports, other utilities, calls and any message from a verified sender. It gives up messages from verified senders, and any block; I accept that because a label with a check keeps the person in control and avoids blocking real notices.

**Metric and guardrail:** the share who click or call after reading a flagged message. It stands in for “fell for it”; it misses a person who acted without clicking, such as by calling later, so I add the number of fraud reports. Guardrail: a real notice flagged as a scam.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people who click the link or call the number in a flagged message, among people who saw the label, compared with a 10% holdout who saw the usual spam signal; I measure it from clicks and call attempts on flagged messages among users who opted in to the measurement.
- **The number and the reason.** Today I guess 25% (I would look it up first). I expect 10%, because a label at the moment of reading removes the surprise for most but cannot stop a person who has already decided to call so the fall is about 15 points and not 25.
- **Who could be hurt, and the stop number.** A person who misses a real notice because it was labelled a scam, and has the connection cut for non-payment. I stop if more than 0.5% of real notices from the board are labelled as a scam, because at 2,000,000 real notices a day, 0.5% is 10,000 people a day told a real notice is a scam, and labels that cry wolf are soon ignored. I measure it from the list of real senders compared with flagged messages each day and from a one-tap “this is real” on the label.
- **The drop number and the wait.** I drop the idea if the fall in clicks is under 5 points, or fewer than 30% of people who see the label open “see my real bill”, because 5 points is inside the normal variation in click rates, and a check that fewer than 3 in 10 use is not breaking the fear. I wait 8 weeks, because scam waves come in bursts, so eight weeks is needed to include at least one burst on each side of the comparison.
- **Direction check.** “Does focusing on the person who believes the message work for you, or should I look at the person who ignores every message, including real ones?”

**Why these were chosen.** *The person:* The ignorer is a trust problem that takes longer. The doubter is helped by the same label. The believer loses money and acts within minutes, so the label must be there at that moment. *The option:* A is a label with a check, and each part can be tested. B would block real notices. C is the pattern of the scam. A also gives the data to improve blocking later. *The metric:* Labels shown would rise with no benefit. Spam reports measure awareness. Clicks and calls after a flagged message are the harm, and fraud reports cover the person who acted later.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the believer and not everyone?” Because the believer loses money and acts in minutes. Everyone else is helped by the same label, and I measure the believer’s click.
- *Harm.* “What if a real notice is labelled?” That is my weakest premise. I test 100 real notices first, use a list of real senders, and stop if more than 0.5 in 100 real notices are labelled.
- *Cost.* “Why not just block them?” A block hides real notices, and a person who misses a real one is cut off. A label with a check keeps the person in control.
- *Number.* “Why a fall from 25% to 10%?” A label stops the people who just needed a second look. A person who has already decided will call anyway, and I guess about 4 in 10 of today’s clickers are like that, so the click rate falls from 25% to about 10%.
- *Exists.* “Doesn’t Messages already flag spam?” As far as I know yes, by pattern. This label is specific to power-cut threats and offers the real date, which is what the person needs to feel safe.

**What to learn:** For a warning, count two errors: the harm of the scam that gets through, and the harm of the real notice that is blocked.

### 67. A parent searching for a school and its admission dates

**Prompt:** How would you improve how a parent finds a school for their child and its admission process in an Indian city?

**Type and clarify:** Improve an existing product. Ask “Is the parent looking for a private school, a government school or both?”, because private schools list fees and seats; government schools have quotas and catchments. Different data, so it passes. Ask “Is the trouble finding schools, or knowing when and how to apply?”, because finding is a search problem; applying is a date and document problem. The answer sets the build, so it passes. Skip the board of education: the problem is the same for any board. Assume a parent in Bengaluru with a child turning three, looking for a nursery within 3 km of home, who finds schools on Maps and cannot find the admission dates. Tell me if that is wrong.

**User and why:** Split by what the parent needs first: the finder (wants a list of schools nearby that suit the child); the date-seeker (wants to know when forms open and close); the document-gatherer (wants to know which documents to bring). Choose the date-seeker. I say three reasons aloud: a missed window means a lost year, which is the largest cost; the dates are a few facts per school that can be checked; and I can measure it as parents who find the dates in one search. The list is largely available, and the documents follow the date.

**Goal:** A parent who has found a school learns its admission window and the documents needed in one place, correctly. Google gains more use of Search and Maps for school decisions and richer place data.

**What exists, and the gap:** \[not checked\] As far as I know, Maps shows schools with address, phone and reviews, and some schools list admission information on their own sites, and owners can add updates to their profile. I am not sure how many schools add the dates, so I will assume few do. Gap test: is the problem already solved for this parent? The school can be found. The dates are on a different page that is hard to find. That is a left-out gap: the place card lacks the one fact that decides the year.

**Premises and tests:** (1) Parents miss windows because the dates are hard to find. Ask eight parents what they found when they looked for dates. (2) A school or an official source can be asked to give the dates, in a simple form, once a year. Call 30 schools; it passes if at least 15 send the dates in a week. (3) The dates shown are correct. Check 30 cards against the school’s notice; it passes if at least 29 are exact. The weakest is the third. A wrong date makes the parent miss a window or turn up too late. I test it first, and cards show “as told by the school on \[date\]”.

**Options and choice:** (A) a school-owned “admissions” line on the place card, filled by the school in a short form and checked against its notice; (B) a calendar of all school windows in the city; (C) a reminder for the parent a month before a window. Choose A. It puts the date where the parent looks and comes from the school, which is the source of truth. B depends on A. C helps the parent who has already chosen a school.

**Step 8, version one and what it gives up.** In: for schools in one city that claim their profile, a form with the opening and closing dates, the age cut-off and the documents, shown on the place card as “Admissions, as told by the school on 12 Nov”, with a link to the school’s notice. Out for now: the calendar, reminders, applying through Google and government schools. It gives up schools that do not claim their profile; I accept that because the school is the only source that can be exact, and claiming a profile is a step many already take.

**Metric and guardrail:** the share of parents who found the dates in one search. It stands in for “will not miss the window”; it misses a parent who found a wrong date, so I add the count of “this date is wrong” taps. Guardrail: a parent who misses a window because a date was wrong.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of parents who, in a one-question follow-up, say they found the admission dates in one search, among parents who viewed cards with the line, compared with parents who viewed similar schools without it; I measure it from that follow-up question.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 60%, because dates on the card remove the hunt but cannot cover schools that do not post them so the gain is about 30 points and not 50.
- **Who could be hurt, and the stop number.** A parent who relies on a wrong date and misses the window, losing a year. I stop if more than 2% of cards with a date are reported wrong, because at 50,000 card views a day that is 1,000 parents a day shown a wrong date, and a missed window cannot be redone. I measure it from a one-tap “this is wrong” and from a monthly check of 100 cards against the school’s notice.
- **The drop number and the wait.** I drop the idea if the gain in parents who found the dates is under 8 points, or fewer than 15% of claiming schools fill in the form in 6 weeks, because 8 points is inside the difference between two sets of schools, and a form that fewer than one school in seven fills will not cover enough of the city. I wait 8 weeks, because admission windows open once a year, so eight weeks should include the peak window for most schools in the city.
- **Direction check.** “Does focusing on the dates work for you, or should I look at the list of schools near the home?”

**Why these were chosen.** *The person:* The finder has a list from Maps already. The document-gatherer needs the school’s own list, which follows from the date. The date-seeker has the facts that decide the year and that only the school can give. *The option:* A uses the source of truth. B needs many schools to cooperate and depends on A. C helps only after the parent has chosen. A also builds the data for B and C. *The metric:* Views of the card would rise from curiosity. Number of schools with dates measures supply. Found in one search is what the parent wants, and “wrong” taps check what they found.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the date and not the choice of school?” The choice of school is helped by the list that exists. The date is the one fact that, if missed, loses a year.
- *Harm.* “What if a school gives a wrong date?” The card says “as told by the school on \[date\]” and links the notice, I check 100 cards a month, and I stop if more than 2 in 100 are reported wrong.
- *Cost.* “Why only schools that claim a profile?” They are the ones that can be asked and checked. Others show “dates not listed”, and I would reach them by phone calls.
- *Number.* “Why 60% and not 90%?” Many schools will not fill the form in the first year. I guess about 4 in 10 parents will still be looking at a school with no date.
- *Business.* “How does this help Google?” Schools are local businesses with a strong reason to claim a profile, and a parent who finds the dates on Maps comes back for the next decision.

**What to learn:** When a decision has a deadline, find the one fact that decides the year and get it from the source that cannot be wrong.

### 68. Maps for a woman travelling alone at night

**Prompt:** How would you improve Google Maps for a woman travelling alone at night in an Indian city?

**Type and clarify:** Improve an existing product. Ask “Is she travelling by cab or auto, by public transport or on foot?”, because a cab has a driver and a record; transit and walking have neither. Different needs, so it passes. Ask “Does she want to be reachable by someone, or to avoid certain places?”, because being reachable is a sharing feature; avoiding places is a route feature. Different builds, so it passes. Skip the city: the idea works in any city and I will start with Bengaluru. Assume a woman in Bengaluru going home by app cab around 10 pm, with a family member who worries until she is home. Tell me if that is wrong.

**User and why:** Split by what she needs on the trip: the one who wants someone to know (wants a trusted person to follow the trip); the one who wants help when something is wrong (needs a quick way to call for help); the one who wants a safer route (wants to avoid dark, empty roads). Choose the one who wants someone to know. I say three reasons aloud: it is the most common wish, and it is what family members ask for; it uses a feature that exists, so I can improve its use; and I can measure it as trips shared with a contact. Route safety needs data I cannot verify and I should not promise it.

**Goal:** A woman travelling alone at night has a trusted person who follows the trip and is told if something goes wrong, without her having to remember to do it. Google gains more trust in Maps as a companion on trips and a use that families ask for.

**What exists, and the gap:** \[not checked\] As far as I know, Maps can share a live location and trip progress with a contact, and ride apps have their own trip share and an SOS button. I am not sure how many women start sharing at the start of a trip, so I will assume most do not remember to. Gap test: is the problem already solved for this person? The feature exists, and it must be started by hand on every trip. That is a usage gap: the capability is there and the moment of need is when she is busy.

**Premises and tests:** (1) Women forget to share or feel awkward asking each time. Ask eight women how often they share a trip at night and why not. (2) A prompt at the start of a night trip, with a saved contact, will be accepted. Show a mock to ten women; it passes if at least 7 would tap it. (3) The system can tell a trip that has stopped for an unusual reason from a normal stop. Test on 100 recorded trips; it passes if at most 3 normal stops are flagged and all 5 staged unusual stops are flagged. The weakest is the third. A false alarm scares a family, and a missed one gives false comfort. I test it first, in both directions.

**Options and choice:** (A) a prompt at the start of a night trip to share it with one saved contact, and a check-in “are you OK?” if the trip stops for more than 10 minutes off the route; (B) an SOS button that calls the police; (C) a safe-route score for each road. Choose A. It uses a feature that exists, removes the effort and adds one check. B is an emergency tool the ride apps already offer. C is a claim of safety that I cannot back.

**Step 8, version one and what it gives up.** In: for trips between 9 pm and 5 am, one prompt “share this trip with Mum?” using a contact the woman chose once, live sharing until arrival, an automatic “arrived” message, and a check-in on her phone if the trip stops for 10 minutes off the route, which goes to the contact if she does not answer in 2 minutes. Out for now: SOS, route scores, sharing with several people and any claim that a route is safe. It gives up any promise about the route, and any emergency call; I accept that because sharing is what the family asks for and can be made honest, while a safety score cannot.

**Metric and guardrail:** the share of night trips shared with a contact. It stands in for “someone knew”; it misses a shared trip that nobody watched, so I add the share of shared trips where the contact opened the link. Guardrail: sharing started without her knowledge, or a false alarm that frightens the contact.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of night trips that are shared with a trusted contact, among women who saw the prompt, compared with a 10% holdout; I measure it from trip-share logs among users who agreed to share usage data.
- **The number and the reason.** Today I guess 15% (I would look it up first). I expect 40%, because a prompt at the start removes the effort of remembering but cannot reach women who do not want to share so the gain is about 25 points and not 50.
- **Who could be hurt, and the stop number.** A woman whose location is shared by another person without her knowledge, or whose contact is alarmed by a false check-in. I stop if even one reported case of sharing started without her consent, or more than 3% of check-ins that are false alarms, because sharing that she did not start is a safety harm that no benefit can outweigh, and at 10,000 check-ins a day 3% is 300 frightened contacts a day. I measure it from a review of every report of unwanted sharing and from a one-tap “I was fine” after each check-in.
- **The drop number and the wait.** I drop the idea if the gain in shared trips is under 8 points, or fewer than 50% of check-ins are answered by her within 2 minutes, because 8 points is inside the difference between months, and a check-in that half the women do not answer will call the contact too often. I wait 8 weeks, because night trips are a few a week for most women, so eight weeks gives enough trips per person to compare.
- **Direction check.** “Does focusing on a prompt that shares the trip work for you, or should I look at route safety?”

**Why these were chosen.** *The person:* The SOS is offered by ride apps already. A route score is a promise I cannot verify. Sharing is what families ask for, and I can make it honest and easy. *The option:* A uses a feature that exists and adds a single check. B duplicates what ride apps do. C is a claim without data. A also gives me the data on stops that a route score would need. *The metric:* Trips taken would rise for unrelated reasons. Safety reports are too few to measure. A shared trip is the behaviour that gives a person someone who knows, and the opened-link rate checks that it is watched.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not make the route safer?” I cannot verify that a road is safe, and a score that is wrong is a false promise. I choose what I can do honestly, which is to let someone follow the trip.
- *Harm.* “Couldn’t sharing be misused by someone who wants to track her?” Yes, and that is the guardrail. Sharing starts only from her phone, shows a notice while active, and I stop at one case of sharing she did not start.
- *Cost.* “Isn’t an SOS more useful in danger?” It may be. Ride apps already offer it, and a call for help is a different design with different risks. I would add it with partners.
- *Number.* “Why 40% and not 80%?” Many women will not want to share every trip, or do not have a contact to share with. I guess about 6 in 10 women will not share on a given night.
- *Exists.* “Doesn’t Maps already share trips?” As far as I know yes, by hand. My change is that the prompt starts it at the time she is leaving, with a person she has already chosen.

**What to learn:** In a safety product, promise only what you can do honestly, and put the risk of misuse in the stop rule.

### 69. Keeping a child’s vaccination record

**Prompt:** How would you help a parent keep track of a child’s vaccinations in India?

**Type and clarify:** Design for a user. Ask “Does the parent have a paper card from the clinic, or a record in an app?”, because a paper card needs scanning; an app record needs a link. Different builds, so it passes. Ask “Does the parent want to know what is due next, or to prove what was given?”, because due next is a reminder; proof is a record for school or travel. Different builds, so it passes. Skip the state: the national schedule is the same, and I will note local variations. Assume a parent in a small city whose child is 8 months old, who keeps a paper card from a government clinic and who often forgets the next date. Tell me if that is wrong.

**User and why:** Split by what the parent loses: the forgetter (forgets the next date); the card-loser (loses the paper card and cannot prove what was given); the confused (does not know which vaccines are required and which are optional). Choose the forgetter. I say three reasons aloud: a missed date delays protection, which is the clearest harm; a reminder is simple if the schedule is known; and I can measure it as doses given within two weeks of the due date. The card-loser is solved by the same scan.

**Goal:** A parent knows which vaccine is due next and when, and gives it within two weeks of the date. Google gains a trusted health use of the phone and a base for family records.

**What exists, and the gap:** \[not checked\] As far as I know, there is a government vaccination record and a national app, health workers send reminders in some places, and Google has no vaccine reminder of its own. I am not sure how many parents in small cities are in those systems, so I will assume many are not. Gap test: is the problem already solved for this parent? Partly. A system exists, and many parents are not in it. That is a usage gap: the record exists but the parent lives with the paper card.

**Premises and tests:** (1) Parents miss dates because the card lives in a drawer. Ask eight parents when they last missed a due date and why. (2) A parent will photograph the card once to set the dates. Show ten parents a mock; it passes if at least 8 would take the photo. (3) The photo can be read correctly: the vaccine names and the dates. Test 100 card photos; it passes if at least 95 are read with every date and name correct. The weakest is the third. A wrongly read date sets the wrong reminder, or marks a dose as given when it was not. I test it first, and the parent confirms every line.

**Options and choice:** (A) scan the card once, show each line for the parent to confirm, and set reminders from the national schedule; (B) a reminder service run through clinics; (C) a printed chart for the wall. Choose A. It works with the card the parent already has, and the parent confirms each line. B needs clinics. C is what the card already is.

**Step 8, version one and what it gives up.** In: a scan of the paper card, with each vaccine and date shown as text for the parent to confirm or fix, a next-due list from the national schedule, and one message a week before each date, with the line “check with your clinic, this is a reminder and not medical advice”. Out for now: private vaccines, travel records, a shared record with the clinic and any “up to date” certificate. It gives up a certificate and any link to a clinic; I accept that because the reminder is the clear need, and a certificate would raise the cost of any error.

**Metric and guardrail:** the share of due doses given within 14 days. It stands in for “protected on time”; it misses families who did not reply, so I add the reply rate. Guardrail: a wrong due date or a wrong “all done”.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of due doses that are given within 14 days of the due date, among children whose parents used the reminders, compared with similar children whose parents did not, from a follow-up message after each due date; I measure it from that reply.
- **The number and the reason.** Today I guess 70% (I would look it up first). I expect 80%, because a reminder removes the forgetting but cannot reach a family that cannot get to the clinic so the gain is about 10 points and not 20.
- **Who could be hurt, and the stop number.** A child whose dose is delayed because a reminder date was wrong, or whose parent thinks a dose was given when it was not. I stop if more than 1 in 200 reminders carries a due date that differs from the schedule for that child, because at 100,000 reminders a day that is 500 children a day with a wrong date, and a delay in a dose can leave a child unprotected. I measure it from a daily check of 500 reminders against the schedule, and a one-tap “this date is wrong” on each message.
- **The drop number and the wait.** I drop the idea if the gain in doses on time is under 4 points, or fewer than 50% of parents who scan the card are still getting reminders after 12 weeks, because 4 points is inside the difference between months, and a service that half the parents have dropped within three months has not become part of the routine. I wait 12 weeks, because due dates for a baby are spaced by weeks and months, so twelve weeks are needed to see at least one dose due for most children.
- **Direction check.** “Does focusing on the parent who forgets the next date work for you, or should I look at the parent who has lost the card?”

**Why these were chosen.** *The person:* The card-loser is helped by the same scan. The confused parent needs explanation, which is content and needs medical review. The forgetter has the plainest failure and a fix that is simple if the dates are right. *The option:* A starts from the card the parent has and shows every line for a check. B depends on clinics. C is the status quo. A also gives a record that could link to a clinic later. *The metric:* Reminders sent would rise with no effect. Scans made measure interest. A dose given within 14 days is the point, and the reply rate shows how much of it I can see.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the forgetter and not the card-loser?” Both are helped by the scan. The forgetter’s harm is a missed dose, and that is what I measure.
- *Harm.* “What if the date is wrong?” That is my weakest premise, so the parent confirms every line, I test 100 photos and compare reminders with the schedule daily, and I stop if more than 1 in 200 differs.
- *Cost.* “Why no certificate?” A certificate is proof, and an error there matters for school or travel. I would add it with clinic data, not from a photo.
- *Number.* “Why 80% and not 95%?” Some families cannot reach a clinic on a given day, and no reminder fixes that. I guess about 1 in 5 due doses are late for that reason.
- *Exists.* “Isn’t there a national app already?” As far as I know yes. If many parents use it, the gap is smaller. I assume many in small cities do not, and I would check the share first.

**What to learn:** When a reminder carries a health date, have the person confirm each line and test the dates against the official schedule every day.

### 70. A first-time renter checking if a flat listing is real

**Prompt:** How would you help a person who has moved to a new city to rent a flat without being cheated?

**Type and clarify:** Design for a user. Ask “Is the person searching on a listing site, in a broker’s chat or in a local group?”, because a site can carry a badge; a chat and a group cannot. The answer sets where the check goes, so it passes. Ask “When is the loss, before a visit, at the advance payment or after moving in?”, because before a visit is a listing check; at payment is an owner check. Different builds, so it passes. Skip the city: the fraud pattern is similar in any large city. Assume a young professional new to Bengaluru who finds a flat on a listing page, is asked for an advance of Rs 20,000 to “hold” it before seeing it, and has no one to ask. Tell me if that is wrong.

**User and why:** Split by where the fraud happens: the fake-listing victim (pays for a flat that is not the owner’s); the deposit victim (is refused the deposit back at the end); the broker-fee victim (pays a fee and is shown nothing real). Choose the fake-listing victim. I say three reasons aloud: the loss is immediate and large, which is the strongest pain; the moment of the loss is clear, before a visit, so a check can come first; and I can measure it as payments made before a visit. The deposit and the broker are later steps.

**Goal:** A new renter does not pay for a flat before checking that the person offering it can show it and is who they say. Google gains richer place data on Maps and a trusted check that listings and Maps can both use.

**What exists, and the gap:** \[not checked\] As far as I know, listing sites have verified badges of various strengths, Maps has place data and Google Pay warns about some suspicious payment requests. I am not sure how strong the checks are or whether the badges are right, so I will assume the weakest is a phone check. Gap test: is the problem already solved for this person? Partly, on some sites. A person in a broker’s chat has no check at all. That is a left-out gap: the product works where the listing is on a site and fails where it is shared in a chat.

**Premises and tests:** (1) Renters pay an advance before seeing a flat because they fear losing it. Ask eight renters whether they paid before a visit and why. (2) A reminder at the moment of payment “this person has not shown the flat yet” changes the choice. Show ten renters a mock at the payment screen; it passes if at least 6 say they would visit first. (3) A warning at the payment does not stop renters of real flats from paying after a visit. Follow 30 renters of real flats who saw the screen; it passes if at least 27 paid within two days of the visit. The weakest is the third. If real owners lose tenants to the warning, owners and renters will both reject the screen. I test it first.

**Options and choice:** (A) at the payment screen, when the payee is new and the person has not marked “visited”, a warning with a three-point checklist; (B) a verified-owner badge on listings; (C) a chat bot that asks the lister to prove ownership. Choose A. It acts at the moment of the loss, in the payment, and needs no change by listing sites. B depends on sites and can be wrong. C asks the lister, who is the fraudster.

**Step 8, version one and what it gives up.** In: in Google Pay, when a person sends Rs 5,000 or more to a person they have not paid before, and the message mentions rent or a flat, a screen “Have you seen the flat and met the owner? Never pay before a visit; check the owner’s name on an electricity bill; ask for a rent agreement” with “I have visited” and “I want to pay anyway”. Out for now: badges, owner checks, deposits, brokers, and any block. It gives up any check of the lister, and any block of a payment; I accept that because a warning at the payment is the last point before the loss, and it needs no data about the flat.

**Metric and guardrail:** the share of flat payments made before a visit. It stands in for “lost money before seeing the flat”; it misses fraud that happens after a visit, so I add the share of renters who report being cheated. Guardrail: a real owner’s advance refused because the screen frightened the renter, or an honest payment blocked.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of payments for a flat that are made before a visit, among payments that showed the screen, compared with a 10% holdout that did not; I measure it from the choice on the screen and a follow-up question.
- **The number and the reason.** Today I guess 40% (I would look it up first). I expect 25%, because a clear warning at the moment of payment stops those who just needed a nudge but cannot stop a person who is in a hurry so the fall is about 15 points and not 30.
- **Who could be hurt, and the stop number.** A renter who loses a flat that was real because the warning made them delay, or an owner who loses a tenant for a wrong reason. I stop if more than 5% of payments that showed the screen are abandoned and later reported as real rent, because at 20,000 screens a day that is 1,000 renters a day who gave up a real flat because of a warning. I measure it from a follow-up question to people who left the screen and from rent payments to the same payee within a week.
- **The drop number and the wait.** I drop the idea if the fall in payments before a visit is under 5 points, or more than 30% of people tap “pay anyway” without reading, because 5 points is inside the normal variation from week to week, and a screen that 3 in 10 tap past in under two seconds has become noise. I wait 8 weeks, because rent payments cluster at the start of each month, so eight weeks gives two full cycles.
- **Direction check.** “Does focusing on the warning at the moment of the advance work for you, or should I look at checking the owner’s identity?”

**Why these were chosen.** *The person:* The deposit loss comes at the end and needs an agreement. The broker’s fee is a smaller loss. The fake listing is the largest and the earliest, and the payment is the point I can reach. *The option:* A works at the payment and needs no partners. B needs sites and could be wrong. C asks the person who is cheating. A also gives data on which payees are reported. *The metric:* Warnings shown would rise with no effect. Payments blocked would be a harm. Payments before a visit measure the behaviour, and the follow-up on cheating covers what I cannot see.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the payer and not the listing site?” Because I can reach the payer at the payment. Sites are many, and I cannot make them check.
- *Harm.* “What if the warning loses a real flat?” Some renters will delay. I count abandoned payments later reported as real, and I stop at 5 in 100. The screen lets the person pay anyway.
- *Cost.* “You don’t check the lister at all. Isn’t that the real fix?” It is a fix, and it is harder and can give false confidence. A warning is something I can say honestly.
- *Number.* “Why a fall to 25% and not 5%?” A renter in a hurry or with no other choice will pay anyway. I guess about 1 in 4 payments are like that.
- *Exists.* “Doesn’t Google Pay already warn about suspicious payees?” As far as I know it warns for known fraud. This screen is for the case that the payee is not known as a fraud, and the loss is the order of events.

**What to learn:** Place the warning at the last moment before the loss, and let the person go on, because the cost of a wrong warning is also real.

### 71. Visiting a government office to get a document

**Prompt:** How would you improve how a person finds out what to bring and when to go to a government office?

**Type and clarify:** Improve an existing product. Ask “Is the document a birth certificate, a ration card, a licence or something else?”, because each office has its own list and hours. The answer sets which office to start with, so it passes. Ask “Does the person know which office to go to?”, because if not, the first problem is finding the office. The answer sets whether I start there, so it passes. Skip the state: the method is the same and I will start with Karnataka. Assume a daily-wage worker in Bengaluru who needs a certificate from a ward office and can take one half-day off, with no one to ask. Tell me if that is wrong.

**User and why:** Split by what goes wrong before a visit: the wrong-office goer (goes to an office that does not issue the document); the wrong-document bringer (brings documents that are not accepted); the wrong-time goer (arrives when the counter is closed or the queue is too long). Choose the wrong-document bringer. I say three reasons aloud: it is the most common reason for a wasted visit as far as I know, since lists change and are posted in different places; the fix is one page, the list, which I can check against the notice; and I can measure it as visits completed in one trip.

**Goal:** A person goes to the right office with the right documents and gets the document in one visit. Google gains a trusted use of Search and Maps for civic tasks and richer place data for offices.

**What exists, and the gap:** \[not checked\] As far as I know, Maps lists government offices with address, hours and some phone numbers, and the state’s portals post document lists on pages that are hard to find. I am not sure how many lists are current or whether offices post updates, so I will assume the lists are spread across sites and notice boards. Gap test: is the problem already solved for this person? Partly. The office can be found. The list is in another place. That is a job gap: the product answers “where is the office” and the person needs “what do I bring”.

**Premises and tests:** (1) People lose visits to a wrong list. Ask eight people about their last visit to such an office and whether they made a second trip. (2) The list can be taken from the official notice and kept current. Take 20 offices; it passes if at least 15 have a list I can match to an official source dated in the last year. (3) The list on the card matches what the office really accepts. Call 20 offices; it passes if at least 18 confirm the list. The weakest is the third. If the office accepts different documents in practice, the card sends people with a list the office rejects. I test it first.

**Options and choice:** (A) a card for the office with the document list from the official notice, the date of the notice and the hours, with a “this is wrong” tap; (B) a chat that asks what the person needs and tells them; (C) a booking of a time slot at the office. Choose A. It puts the list where the person already looks, and the date of the notice tells how current it is. B depends on A being right. C depends on the office.

**Step 8, version one and what it gives up.** In: for one document type at one kind of office in Bengaluru, a card in Search and Maps with “documents to bring” taken from the official notice, “notice dated 5 June”, the hours, and a “this was not accepted” tap. Out for now: other documents, booking, queue times and any other city. It gives up all other documents, and any booking; I accept that because one document type lets me check every list by phone, which is the weakest premise.

**Metric and guardrail:** the share of visits completed in one trip. It stands in for “did not waste a day”; it misses people who gave up and did not reply, so I add the reply rate. Guardrail: a person who loses a day because the card was wrong.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of visits that end with the document issued in one trip, among people who viewed the card, compared with a follow-up of people with the same need who did not see it; I measure it from a follow-up message after the visit.
- **The number and the reason.** Today I guess 45% (I would look it up first). I expect 65%, because a checked list removes the commonest cause of a second trip but cannot change an office that asks for something unlisted so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A person who loses a day’s wages because the list on the card was wrong. I stop if more than 3% of cards are reported with a list the office did not accept, because at 100,000 card views a day that is 3,000 people a day sent with a wrong list, and each loses a day’s pay. I measure it from the one-tap “this was not accepted” and from a monthly phone check of 20 offices.
- **The drop number and the wait.** I drop the idea if the gain in one-trip visits is under 6 points, or fewer than 25% of people who view the card report back, because 6 points is inside the difference between two follow-up samples, and a follow-up answered by fewer than one person in four will not tell me whether it worked. I wait 10 weeks, because a person needs such a document rarely, so ten weeks is needed to collect enough visits across many people.
- **Direction check.** “Does focusing on the document list work for you, or should I look at finding the right office first?”

**Why these were chosen.** *The person:* Finding the office is partly solved by Maps. Queue times need new data from the office. The document list is a page I can check against the notice. *The option:* A is a page the person already looks for. B needs A to be right. C needs the office to adopt a system. A also gives the data for B. *The metric:* Card views would rise when the document is common. Visits made are a count of effort. One trip with the document is the point, and the reply rate shows how much I can see.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the document list and not the queue time?” Queue times need data the office does not publish. A list can be taken from the notice and checked by phone.
- *Harm.* “What if the list is out of date?” The card shows the date of the notice, I check 20 offices by phone monthly, and I stop if more than 3 in 100 cards are reported wrong.
- *Cost.* “Only one document? Aren’t there hundreds?” Yes. One lets me prove the check works before I scale.
- *Number.* “Why 65% and not 90%?” Some visits fail for reasons like a closed counter or a clerk’s request I cannot predict. I guess about a third of visits are like that.
- *Exists.* “Doesn’t the state portal have this?” As far as I know it has lists on pages that are hard to find, so my idea is to put the checked list in Search and Maps.

**What to learn:** In a civic product, the first question is whether the information can be checked against an official source and a person who has tried it.

### 72. Agreeing an auto-rickshaw fare

**Prompt:** How would you help a rider and an auto-rickshaw driver agree on a fair fare in an Indian city?

**Type and clarify:** Design for a user. Ask “Is the meter used, or is the fare negotiated?”, because a meter has a rule; a negotiated fare needs a reference. The answer sets what to build, so it passes. Ask “Is the trouble the price, or the driver refusing the ride?”, because a price argument needs a reference; a refusal needs a different incentive. Different builds, so it passes. Skip the city: the problem is the same in most cities, and I will start with Bengaluru. Assume a rider in Bengaluru hailing an auto on the street at 9 pm who is quoted 1.5 times the meter and does not know what is fair. Tell me if that is wrong.

**User and why:** Split by whose problem it is: the rider who does not know (has no reference and is afraid of overpaying); the driver who is refused or cheated (loses a fare when a rider walks away or underpays); the repeat rider (argues every day on the same route). Choose the rider who does not know. I say three reasons aloud: the rider has no information, and a reference fixes that; the same reference helps an honest driver, as it ends the argument; and I can measure it as rides where the fare is agreed in under 30 seconds. The driver is protected by the guardrail.

**Goal:** A rider and a driver agree on a fare in under half a minute, with neither feeling cheated. Google gains more use of Maps for a daily need and a trusted fare reference that other products can use.

**What exists, and the gap:** \[not checked\] As far as I know, Maps shows time and distance for a route and ride apps show their own prices, and the state sets meter rates, including a night charge. I am not sure whether Maps shows an estimate for an auto on the meter, so I will assume it does not. Gap test: is the problem already solved for this rider? Partly, with ride apps, for those who use them. For a hail on the street, no. That is a left-out gap: the fare is known to the app and not to the person on the road.

**Premises and tests:** (1) Riders overpay because they have no reference. Ask eight riders what they paid on a route and what the meter would have shown. (2) A driver will accept a reference range shown on the rider’s phone as long as it includes the night charge. Show the range to ten drivers; it passes if at least 7 say it is fair. (3) The range is right for the route and the time of day. Compare 100 meter fares with the range; it passes if at least 90 fall inside. The weakest is the second. If drivers reject the range, riders get into more arguments, not fewer. I test it first.

**Options and choice:** (A) a “fare range” on the route, “about Rs 140 to Rs 170 by meter, including the night charge”, visible to the rider and shareable to the driver; (B) pay in the app at a fixed price; (C) a complaint line for overcharging. Choose A. It gives the rider a reference and the driver the same one, and needs no payment system. B needs both sides in the app. C comes after the argument.

**Step 8, version one and what it gives up.** In: in Maps, for an auto route, a line “auto fare by meter about Rs 140 to Rs 170 including night charge” with a “show to driver” screen in the local language showing the same line and the rule it uses. Out for now: payment, booking, complaints and ride-sharing. It gives up any way to pay, and any way to book; I accept that because the reference is the missing piece for the rider, and the same screen lets the driver see it is fair.

**Metric and guardrail:** the share of rides with a fare agreed in 30 seconds. It stands in for “no argument”; it misses riders who walked away, so I add the share of rides that were refused. Guardrail: a driver who earns less because the range anchors a fare below what the meter and night charge allow.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of street-hail rides where the fare is agreed within 30 seconds, among riders who used the range, compared with a 10% holdout; I measure it from a one-tap “how long did it take to agree” among users who consented.
- **The number and the reason.** Today I guess 50% (I would look it up first). I expect 70%, because a shared reference ends most arguments but cannot help when the driver refuses the ride so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A driver who is paid less than the meter because the rider shows a range and bargains to the bottom. I stop if the average fare paid in rides that used the range is more than 5% below the average meter fare for the same routes, because at 100,000 rides a day, a 5% fall on an average fare of Rs 150 is Rs 7.50 a ride, or about Rs 750,000 a day taken from drivers. I measure it from the paid fare reported after the ride compared with the average meter fare for the route.
- **The drop number and the wait.** I drop the idea if the gain in fares agreed quickly is under 5 points, or more than 10% of drivers in a sample say they dislike the range, because 5 points is inside the difference between busy and quiet evenings, and a range that one driver in ten rejects will start arguments. I wait 6 weeks, because a rider takes autos a few times a week, so six weeks gives dozens of rides per rider and covers evenings and rain.
- **Direction check.** “Does focusing on the rider who has no reference work for you, or should I look at the driver who is refused or underpaid?”

**Why these were chosen.** *The person:* The driver’s loss is handled by the guardrail and by the same range, which shows the meter. The repeat rider is helped by the same reference. The new rider has no information and the most to lose from not knowing. *The option:* A gives both sides the same fact. B needs both in an app. C comes after the dispute. A also provides data that could later feed an app payment. *The metric:* Rides taken would rise with use of the app. Complaints are rare. A fare agreed fast is the end of the argument, and the fall in average paid fare protects the driver.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the rider and not the driver?” The rider lacks information, and the same screen shows the driver that the range includes the night charge. I protect the driver with the stop number on the average fare.
- *Harm.* “Won’t the range push fares down?” It could, and that is why I measure the paid fare against the meter and stop if it is more than 5% below.
- *Cost.* “Isn’t it easier to make people pay by app?” It is cleaner, and it needs both sides to install and trust the app, which takes years. The reference works on the street today.
- *Number.* “Why 70% and not 90%?” Some drivers refuse short rides at night whatever the fare, and I guess about 3 rides in 10 are like that.
- *Exists.* “Doesn’t Maps already estimate fares?” As far as I know for some ride services. For a street hail, I assume not, and I would check which fares it already shows.

**What to learn:** When two sides must agree, give them the same fact and protect the side that would lose if the fact were used against it.

## Part 12: New AI products

Eight AI products. In each, the question is what the AI must never do, how every output shows its source, and where a person’s tap stays between the AI and the action.

### 73. An AI helper for a parent who cannot follow the child’s maths

**Prompt:** Design an AI product that helps a parent support a child’s maths homework when the parent did not study the subject.

**Type and clarify:** Design for a user, a new AI product. Ask “Does the parent want the answer, or to understand the method well enough to explain it?”, because an answer is a lookup; understanding is a different product with a different test. The answer sets the goal, so it passes. Ask “Which language does the parent read, and in which language does the child study?”, because a gap between the two is the main trouble in many homes. The answer changes the build, so it passes. Skip the subject: I will start with maths for Class 7 and extend later. Assume a parent in Pune who reads Marathi, whose child studies maths in English in Class 7, who works late and has 15 minutes in the evening to help. Tell me if that is wrong.

**User and why:** Split by what the parent wants to do: the method-seeker (wants to understand the method well enough to explain it); the answer-checker (wants to check the child’s answer); the weakness-finder (wants to know where the child is weak). Choose the method-seeker. I say three reasons aloud: the parent who cannot follow the method cannot help at all, which is the root problem; an explanation in the parent’s language bridges the language gap; and I can measure it as parents who can explain the method after. The checker and finder come after.

**Goal:** A parent who did not study the subject understands one maths method in their own language well enough to explain it to the child. Google gains a trusted education use of AI in Indian homes, which brings the parent in as a helper.

**What exists, and the gap:** \[not checked\] As far as I know, there are AI tools that solve a photographed problem and explain it in several languages, and Lens can solve some maths. I am not sure how well they explain in Marathi, or whether they explain the school’s method, so I will assume they give the answer first and the explanation in a method the child’s teacher does not use. Gap test: is the problem already solved for this parent? Partly. The answer can be got. The explanation in the school’s method and in the parent’s language is the weak part. That is a job gap: the product solves the problem and the parent’s job is to teach a method.

**Premises and tests:** (1) Parents want to understand the method and not just the answer. Ask eight parents what they do when they cannot help. (2) A short explanation in the parent’s language, in four steps, is readable in 15 minutes. Show ten parents a mock and time them; it passes if at least 8 finish and say they could explain it. (3) The explanation is mathematically right and uses the method in the textbook. Check 100 explanations against the textbook; it passes if at least 98 are right. The weakest is the third. A wrong explanation teaches the parent and then the child something false, and a parent trusts it. I test it first.

**Options and choice:** (A) photograph the problem, get a four-step explanation in the parent’s language using the textbook’s method, and a similar problem to try; (B) photograph the problem and get the answer; (C) a video lesson in the parent’s language for each chapter. Choose A. It helps the parent teach, in the language they read and with the method the child’s book uses. B gives the answer and no understanding. C is fixed content and slow to build.

**Step 8, version one and what it gives up.** In: for Class 7 maths in the state board’s textbook, a photograph of a problem gives a four-step explanation in Marathi or English, using the textbook’s method, with the answer last, and a similar problem for the parent to try with the child. Out for now: other classes, other subjects, checking the child’s answer and tracking progress. It gives up the answer-checker, and any subject other than one class of maths; I accept that because one textbook means every explanation can be checked against the book, which is the weakest premise.

**Metric and guardrail:** the share of parents who can explain the method. It stands in for “helped the child”; it misses a parent who says yes and cannot, so I add a child’s one-line check on a sample. Guardrail: a wrong explanation taught as right.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of parents who say they could explain the method to the child after using the helper, in a one-question check an hour later, among parents who used the helper, compared with a 10% holdout who got only the answer; I measure it from that check.
- **The number and the reason.** Today I guess 35% (I would look it up first). I expect 60%, because a step-by-step explanation in the parent’s language removes the language and method gap but cannot give a parent time or confidence so the gain is about 25 points and not 45.
- **Who could be hurt, and the stop number.** A child who learns a wrong method from a parent who trusted a wrong explanation. I stop if more than 1 in 100 explanations is wrong in the daily audit, because at 100,000 explanations a day that is 1,000 children a day who may be taught wrongly, and a parent trusts what the phone says. I measure it from a daily random audit of 300 explanations against the textbook by a maths teacher and a one-tap “this looks wrong” on each explanation.
- **The drop number and the wait.** I drop the idea if the gain in parents who can explain is under 8 points, or fewer than 40% of parents use it again in the next week, because 8 points is inside the difference between two groups of parents, and a helper used by fewer than four parents in ten again has not become part of homework. I wait 6 weeks, because homework is daily and a chapter takes about two weeks, so six weeks covers three chapters.
- **Direction check.** “Does focusing on the parent who wants to understand the method work for you, or should I look at the parent who wants to check the child’s answers?”

**Why these were chosen.** *The person:* The answer-checker needs a different test, right or wrong, and is already served by answer tools. The weakness-finder needs history over many problems. The method-seeker is blocked at the first step. *The option:* A helps the parent teach. B is already available and gives no understanding. C is fixed and slow. A also builds the explanation base that a checker could use. *The metric:* Problems solved would rise with an answer machine. Time in the app says little. A parent who says they can explain is the goal, and the child’s check covers over-claiming.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the parent and not the child?” The child has a teacher and a book. The parent is the missing helper, and a parent who can explain gives the child a person to ask at night.
- *Harm.* “What if the explanation is wrong?” That is my weakest premise, so I check 100 against the textbook first, audit 300 a day by a teacher and stop at more than 1 in 100 wrong.
- *Cost.* “You leave out the answer-checker. Isn’t that what parents want?” Many do, and it is already offered. My gap is understanding.
- *Number.* “Why 60% and not 85%?” A parent may have no time, or may not trust themselves, and a few explanations will still be unclear. I guess about 1 in 3 parents will not reach it in one session.
- *Exists.* “Don’t AI tools already explain maths?” As far as I know yes, and they give the answer first and may use a different method. My difference is the textbook’s method, the parent’s language and the answer last.

**What to learn:** For an AI product, name the human job the AI supports, and keep the AI from doing the part the person must learn.

### 74. An AI helper for a shop owner answering customer messages

**Prompt:** Design an AI product that helps a small shop owner answer customers’ messages.

**Type and clarify:** Design for a user, a new AI product. Ask “Are the messages about prices and stock, about orders, or about complaints?”, because prices and stock can be answered from a list; orders need a record; complaints need a person. Different builds, so it passes. Ask “Does the owner keep a price list in any form, a notebook, a sheet or a catalogue?”, because a list in a sheet can be used by the AI; a notebook cannot. The answer sets what is possible, so it passes. Skip the type of shop: the message problem is the same for a clothes shop or a sweet shop and I will start with one. Assume a shop owner in Jaipur who sells clothes, gets about 40 messages a day on a messaging app asking for price, size and delivery, and keeps a catalogue in a sheet. Tell me if that is wrong.

**User and why:** Split by what the owner spends time on: the repeat-answerer (types the same price and size answers all day); the order-taker (turns messages into orders and records); the complaint-handler (handles a customer who is unhappy). Choose the repeat-answerer. I say three reasons aloud: most messages are the same few questions, so the time is wasted on repetition; the answers are in the owner’s own sheet, so the AI need not guess; and I can measure it as minutes spent on replies. Orders and complaints need more care.

**Goal:** A shop owner answers routine customer messages in seconds with a correct price and size, without typing each one. Google gains a business use of AI that makes Google’s tools part of a small shop’s day.

**What exists, and the gap:** \[not checked\] As far as I know, messaging apps for business offer quick replies and away messages, and there are chatbots that answer from a catalogue. I am not sure how many small shops use them or how well they handle sizes and variants, so I will assume most owners type each reply. Gap test: is the problem already solved for this owner? Quick replies exist, and the owner must find and edit one for each message. That is a usage gap: the capability is there, and the owner’s catalogue is not connected to it.

**Premises and tests:** (1) Owners spend a large part of the day on repeated questions. Ask eight owners to count their messages and repeats for a day. (2) An owner will tap a suggested reply that cites the catalogue and send it. Show ten owners a mock with five messages; it passes if at least 8 would send at least 4. (3) The suggested reply has the right price and size from the catalogue. Test 200 messages; it passes if at least 196 have the right price, size and stock line. The weakest is the third. A wrong price in a reply is a promise the shop has to honour or break. I test it first.

**Options and choice:** (A) a suggested reply, built from the owner’s sheet and shown with the source line, that the owner taps to send; (B) an automatic reply with no tap; (C) a list of quick replies the owner writes. Choose A. The owner stays in control and the source line makes a wrong reply easy to see. B sends a wrong promise with nobody watching. C is the status quo.

**Step 8, version one and what it gives up.** In: for messages that ask a price, a size or a delivery time, one suggested reply built from the owner’s sheet, such as “Cotton kurta, size M, Rs 899, 2 in stock, delivery in 3 days”, with the sheet row shown and a tap to send or edit. Out for now: automatic replies, orders, payments, complaints and photos. It gives up any automatic reply and any message that is not a simple question; I accept that because a person who taps is protected from a wrong reply, and the taps tell me the catalogue is right.

**Metric and guardrail:** the median minutes spent replying per day. It stands in for “time given back”; it misses an owner who replied faster and worse, so I add the share of replies edited after the tap. Guardrail: a reply with a wrong price, size or stock that the customer holds the shop to.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median minutes the owner spends on replying to messages in a day, among owners using suggested replies for four weeks, compared with the same owners in the two weeks before; I measure it from the time between opening and closing the message screen.
- **The number and the reason.** Today I guess 120 minutes (I would look it up first). I expect 70 minutes, because a suggested reply removes the typing and lookup but cannot remove the reading and the judgment so the saving is about 50 minutes and not 90.
- **Who could be hurt, and the stop number.** A shop that sells at a wrong price or promises stock it does not have, because a suggested reply was wrong and the owner did not notice. I stop if more than 1 in 200 suggested replies that the owner sends has a wrong price or stock line, because at 500,000 sent suggestions a day that is 2,500 wrong promises a day to customers. I measure it from a daily check of 300 sent replies against the sheet and from owners’ “this was wrong” taps.
- **The drop number and the wait.** I drop the idea if the saving is under 20 minutes a day, or fewer than 50% of owners still use suggestions in week four, because 20 minutes a day is under what an owner gets by simply typing faster, and a tool that half the owners have dropped by week four is not worth the setup. I wait 4 weeks, because an owner gets messages every day, so four weeks gives about 1,000 messages per owner.
- **Direction check.** “Does focusing on the owner who types the same answers all day work for you, or should I look at the owner who takes orders from messages?”

**Why these were chosen.** *The person:* The order-taker needs a record and a payment step, with more risk. The complaint-handler needs a person. The repeat-answerer has the most time lost and a catalogue that already holds the answer. *The option:* A keeps the owner in control, and shows the source. B removes the owner, which removes the check. C is today. A also gives the data to judge whether B could ever be safe. *The metric:* Messages answered would rise with a fast and wrong tool. Customer ratings are slow and rare. Minutes spent on replies is the cost I am cutting, and the edit rate covers the owner who sent worse replies.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the owner and not the customer?” The owner decides whether to use it, and a faster owner gives the customer a faster answer. I protect the customer by a source line and the stop rule.
- *Harm.* “What if the price is wrong?” That is my weakest premise, so I test 200 messages first, show the sheet row with every reply, and stop at more than 1 in 200 wrong.
- *Cost.* “Why not automatic replies?” A wrong automatic reply goes out with nobody to catch it. After the taps show it is right nearly every time, I could offer it for the simplest cases.
- *Number.* “Why 70 minutes and not 30?” The owner still reads each message and decides, and I guess about half of the 120 minutes is reading and judgment.
- *Constraint.* “What if the owner has no sheet?” Then the AI has nothing to build on, and the first step is a simple form to make one. If most owners have no sheet, my plan is wrong.

**What to learn:** For an AI that speaks for a person, begin with suggestions the person approves, and show the source of every fact.

### 75. Meeting notes that name who will do what

**Prompt:** How would you design an AI that turns a meeting in Google Meet into action items?

**Type and clarify:** Design for a user, a new AI product. Ask “Is the person who needs the notes the organiser, a participant or someone who missed the meeting?”, because the organiser needs a list of tasks; a participant needs a reminder; someone who missed it needs context. Different builds, so it passes. Ask “Is the meeting a decision meeting, a status update or a brainstorm?”, because decisions and tasks can be listed; a brainstorm cannot. The answer sets what the AI can do reliably, so it passes. Skip the meeting size: the design is the same for 4 or 10 people and I will note limits later. Assume a team lead who runs a weekly 30-minute meeting with six people, ends with several tasks said aloud and then spends 20 minutes writing them up. Tell me if that is wrong.

**User and why:** Split by what the person does with the meeting afterwards: the organiser (writes up tasks and follows up); the participant (needs to remember what they promised); the absentee (needs to know what was decided). Choose the organiser. I say three reasons aloud: the organiser spends the time and holds the accountability; a correct task list serves the other two, because the participant’s tasks and the decisions come from the same list; and I can measure it as time to send the follow-up. Others are helped by the same list.

**Goal:** A team lead sends a correct list of who will do what by when, within minutes of the meeting ending. Google gains more use of Meet’s AI features and a reason for teams to keep their meetings in Meet.

**What exists, and the gap:** \[not checked\] As far as I know, Meet can record, transcribe and summarise a meeting for some plans, and Gemini can write notes. I am not sure how accurately it assigns an owner to a task or reads dates, so I will assume summaries are good and assignment is uneven. Gap test: is the problem already solved for this lead? Partly. A summary exists, and tasks with owners need checking. That is a job gap: the product writes about the meeting, and the lead needs a list that can be sent as it stands.

**Premises and tests:** (1) Leads spend a large share of the time on writing tasks with owners. Ask eight leads to time the write-up after a meeting. (2) A lead will check and send a list if each item shows the words it came from. Show ten leads a mock with the source line for each item; it passes if at least 8 would send it after a check. (3) Owners and dates are assigned correctly from what was said. Test 100 action items from recorded meetings; it passes if at least 90 have the right owner and date. The weakest is the third. An item assigned to the wrong person sends a task to someone who never agreed, or leaves the real owner uninformed. I test it first.

**Options and choice:** (A) a list of tasks, each with the owner and the date and the exact words and time in the recording, which the lead edits and sends; (B) a short summary of the meeting; (C) a reminder to each person for what they said they would do. Choose A. It does the lead’s expensive job, and the source line makes errors easy to see. B is the usual summary that leads do not act on. C depends on A.

**Step 8, version one and what it gives up.** In: at the end of a meeting with a transcript, a list of up to ten action items, each with a name, a date if stated, “said by Priya at 12:40: I will send the draft on Friday”, and a tick to include, an edit and a send to everyone. Out for now: summaries, reminders, tracking across meetings and any task created without the lead’s tick. It gives up reminders and any automatic assignment; I accept that because a list the lead ticks is the safe form, and the source line lets me test accuracy.

**Metric and guardrail:** the median minutes to send the follow-up. It stands in for “write-up time saved”; it misses a lead who sent a wrong list faster, so I add the share of items that the lead edited or removed. Guardrail: a task assigned to the wrong person, or a promise said to have been made by someone who did not make it.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The median minutes between the end of the meeting and the lead sending the follow-up, among leads using the list, compared with the same leads’ meetings in the four weeks before; I measure it from meeting-end and send times.
- **The number and the reason.** Today I guess 25 minutes (I would look it up first). I expect 8 minutes, because a ready list removes the writing but cannot remove the check so the saving is about 17 minutes and not 25.
- **Who could be hurt, and the stop number.** A colleague who is told they own a task they never agreed to, or a decision attributed to the wrong person. I stop if more than 5% of items that leads send have the wrong owner, because at 1,000,000 sent items a week that is 50,000 wrong owners a week, each a task with nobody who knows they own it. I measure it from owners’ “this is not mine” taps and from items corrected after sending.
- **The drop number and the wait.** I drop the idea if the saving is under 5 minutes, or fewer than 50% of leads use the list again the next week, because 5 minutes is inside the usual difference between meetings, and a list that half the leads do not use again has not changed their habit. I wait 4 weeks, because a weekly meeting gives four meetings in four weeks, so I need many leads to get enough meetings on each side.
- **Direction check.** “Does focusing on the lead who writes up the tasks work for you, or should I look at the colleague who missed the meeting?”

**Why these were chosen.** *The person:* The participant is helped by the same list and a reminder, which depends on a correct list. The absentee needs context, which is a longer summary. The lead spends the time and holds the accountability. *The option:* A saves the expensive step and shows its sources. B is not acted on. C needs A. A also gives corrected data for improving owner assignment. *The metric:* Number of summaries would rise with a default. Time spent reading says little. Time to send the follow-up is the lead’s cost, and the edit share covers faster but wrong.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the lead and not the team?” The lead writes the list and sends it, so the team gets the benefit. I measure the lead’s time and the team’s “not mine” taps.
- *Harm.* “What if the AI assigns a task to the wrong person?” That is my weakest premise, so I test 100 items first, require the lead’s tick, show the source words, and stop if more than 5 in 100 sent items have the wrong owner.
- *Cost.* “Why no reminders?” Reminders multiply errors if the list is wrong. They come after the list is trusted.
- *Number.* “Why 8 minutes and not 2?” The lead must still read and tick each item. I guess about 6 minutes of checking at ten items.
- *Business.* “How does this help Google?” A team that sends its follow-up from Meet keeps its meetings and tasks in Google’s tools.

**What to learn:** For an AI output that people act on, make every item show its source, and keep the person’s tick between the AI and the action.

### 76. An AI trip plan for a family with an elder and two children

**Prompt:** How would you design an AI trip planner for a family of five visiting Jaipur for three days?

**Type and clarify:** Design for a user, a new AI product. Ask “Who decides the plan, one person or the whole family?”, because one planner needs a draft to approve; a family needs options to vote on. The answer sets the flow, so it passes. Ask “What limits the trip, the elder’s walking, the children’s energy or the budget?”, because each limit changes which stops fit. The answer sets what the plan must respect, so it passes. Skip the season: I will assume winter and note changes later. Assume a family of five, two parents, a grandmother who tires after 30 minutes of walking, and children aged 6 and 9, who have three days in Jaipur and one planner, the father. Tell me if that is wrong.

**User and why:** Split by what the planner struggles with: the fitter (cannot fit all the family’s limits into one day); the checker (does not know if a place is open or how long it takes to reach); the chooser (has too many things to pick from). Choose the fitter. I say three reasons aloud: a plan that ignores a limit is useless for this family; the limits are few and can be asked in one minute; and I can measure it as stops completed. Checking and choosing are parts of building the plan.

**Goal:** A family plans three days with stops that suit each member and that are open when they arrive, and carries out the plan without changes. Google gains more use of Search, Maps and Gemini in one flow, and a trip habit that brings people back.

**What exists, and the gap:** \[not checked\] As far as I know, AI assistants can draft a trip plan, Maps shows opening hours and travel times, and Search shows crowds. I am not sure how well a draft checks hours and travel time, so I will assume the plan is written fluently and the hours and times are not checked. Gap test: is the problem already solved for this planner? Partly. A plan can be drafted. It is not checked against the real world. That is a job gap: the product writes a plan and the planner needs one that works.

**Premises and tests:** (1) Planners cannot fit everyone’s limits into one plan. Ask eight family planners what went wrong on the last trip. (2) A plan with 3 stops a day and a rest break fits families like this one. Show a mock to ten families and ask whether they would follow it; it passes if at least 7 would. (3) Each stop is open on the day and reachable in the time shown. Check 100 stops from generated plans against Maps; it passes if at least 98 are open and the times are right within 10 minutes. The weakest is the third. A closed fort or a wrong travel time costs the family half a day with an elder who is tired. I test it first.

**Options and choice:** (A) a plan built from the family’s limits, with each stop checked against Maps for hours and travel, shown with “checked on 12 Dec”; (B) a list of top places to choose from; (C) a plan that a travel agent reviews. Choose A. It does the fitting, and the check against Maps gives the plan a quality that a draft lacks. B leaves the work with the planner. C is slow and costly.

**Step 8, version one and what it gives up.** In: the planner enters the days, the number of people, the walking limit and the children’s ages; the plan gives three stops a day with a rest break, each with the opening hours and the travel time from the previous stop, a “checked on” date, and a swap button that proposes two other stops that fit. Out for now: bookings, hotels, food, live changes and other cities. It gives up any booking and any real-time change on the day; I accept that because a plan that is right when made is the first need, and live changes are a second product.

**Metric and guardrail:** the share of planned stops completed. It stands in for “the plan worked”; it misses a family that did the stops and hated them, so I add a one-tap “was the day right for us”. Guardrail: a stop that was closed or too far, found on arrival.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of planned stops that the family reaches and enjoys, reported in an end-of-day tap, among families who used the plan, compared with a 10% holdout who used an unchecked draft; I measure it from the tap and the location log among consenting users.
- **The number and the reason.** Today I guess 60% (I would look it up first). I expect 80%, because checked hours and limits remove the commonest failures but cannot predict a queue or a tired child so the gain is about 20 points and not 35.
- **Who could be hurt, and the stop number.** A family with a tired elder who arrives at a stop that is closed or at a distance that was wrongly shown. I stop if more than 2% of stops are found closed or wrongly timed on arrival, because at 200,000 plans a day with nine stops each (three a day for three days) that is 1,800,000 stops, so 2% is 36,000 stops a day that fail on arrival. I measure it from a one-tap “closed” or “far” on each stop and from a daily check of 300 stops against Maps.
- **The drop number and the wait.** I drop the idea if the gain in stops completed is under 5 points, or fewer than 40% of families use the swap button, because 5 points is inside the difference between families and days, and a swap that fewer than four families in ten use is not how they adapt. I wait 8 weeks, because trips are taken at weekends and holidays, so eight weeks should include at least two holiday periods.
- **Direction check.** “Does focusing on a plan that fits the family’s limits work for you, or should I look at checking live conditions on the day?”

**Why these were chosen.** *The person:* The checker is a subset of building the plan. The chooser is helped by a short list, which a plan provides. The fitter’s problem is the central one. *The option:* A does the work and checks it. B leaves the work with the planner. C is too slow. A also gives data on which stops families swap. *The metric:* Plans created would rise with novelty. Time spent planning says little. Stops completed is the plan working, and “right for us” covers a plan that was followed and was wrong.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the planner and not the grandmother?” The father decides and carries the plan, and the grandmother’s limit is an input. I measure whether her limit was respected by the stops completed.
- *Harm.* “What if a stop is closed?” That is my weakest premise, so I check 100 stops first, show “checked on”, and stop if more than 2 in 100 are wrong on arrival.
- *Cost.* “No bookings?” Bookings add payments and partners. The plan is the first value, and bookings follow.
- *Number.* “Why 80% and not 95%?” Queues, weather and a tired child will still break some stops, and I guess about 1 in 5 are lost that way.
- *Exists.* “Don’t AI assistants already plan trips?” As far as I know yes, and they do not check each stop. My difference is the check against Maps and the limits.

**What to learn:** For an AI plan, every item must be checked against a source before it is shown, and the date of the check must show.

### 77. Summarising a long email thread for a manager

**Prompt:** How would you improve Gmail for a manager who is added to a long email thread and has two minutes to catch up?

**Type and clarify:** Improve an existing product. Ask “Is the manager added to decide something, to approve something or to be informed?”, because deciding needs the options; approving needs the request; being informed needs the outcome. Different builds, so it passes. Ask “How long is the thread, 10 messages or 100?”, because a long thread has more places to hide a deadline. The answer sets the risk, so it passes. Skip the topic: the catching-up problem is the same on any topic. Assume a manager at a company in Bengaluru, added to a 60-message thread about a vendor contract, who must say yes or no by the end of the day. Tell me if that is wrong.

**User and why:** Split by what the manager must get from the thread: the decider (needs the question and the options); the approver (needs the request and the amount); the informed (needs only what is now settled). Choose the decider. I say three reasons aloud: a manager who must decide has the highest cost of a wrong or missed detail; the deadline and the ask are specific items that can be found and checked; and I can measure it as decisions made on time. Approving and being informed are special cases.

**Goal:** A manager added to a long thread knows the question, the options and the deadline within two minutes, and answers on time. Google gains a high-value use of AI in Gmail that managers will pay for, and more trust in summaries.

**What exists, and the gap:** \[not checked\] As far as I know, Gmail can summarise a thread for some plans, with a short text at the top. I am not sure whether it names the question, the options and the deadline, or links each point to the message, so I will assume it gives a general summary without sources. Gap test: is the problem already solved for this manager? Partly. A summary exists, and the decision and the deadline are not marked. That is a job gap: the product says what was discussed, and the manager needs what must be decided.

**Premises and tests:** (1) Managers added to threads fail by missing the ask or the deadline. Ask eight managers about the last time they were late or wrong on a thread. (2) A card with the question, the options and the date is enough to act on. Show ten managers a mock card and ask what they would do; it passes if at least 8 can act without opening the thread. (3) The card finds the question and the deadline correctly. Test 100 threads; it passes if at least 96 have the right question and the right deadline. The weakest is the third. A wrong or missing deadline on the card is trusted over the thread and the manager is late. I test it first.

**Options and choice:** (A) a card on top of the thread with “the question”, “the options”, “the deadline” and a link under each to the message it came from; (B) a general summary of the thread; (C) an alert for any deadline in a thread. Choose A. It is the specific thing the decider needs, and the links let the manager check in a tap. B is what exists. C alerts but does not give the question.

**Step 8, version one and what it gives up.** In: for threads of 10 messages or more where the manager was added or tagged, a card at the top: “Decision needed: renew the vendor contract? Options: renew for 1 year at Rs 12 lakh, or switch. Deadline: today 6 pm (Rahul, message 52)”, each line linked to its message, and “not found” if the thread has no clear ask. Out for now: informed-only threads, approvals with amounts, other languages and reminders. It gives up threads without a clear ask, and any summary of the rest; I accept that because a card that says “not found” is honest, and the deadline is the item I can check by eye.

**Metric and guardrail:** the share of threads answered before the deadline. It stands in for “decided on time”; it misses a manager who replied on time with a wrong answer, so I add the count of “I missed something” taps. Guardrail: a manager who acts on a card with a wrong or missing deadline.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of threads with a stated deadline where the manager replies before the deadline, among managers who saw the card, compared with a 10% holdout; I measure it from thread and reply times.
- **The number and the reason.** Today I guess 75% (I would look it up first). I expect 85%, because a card removes the reading but cannot remove the waiting for a busy manager so the gain is about 10 points and not 20.
- **Who could be hurt, and the stop number.** A manager who relies on a wrong deadline and misses it, or who approves something from a wrong option. I stop if more than 2% of cards show a deadline or question that a reviewer finds wrong, because at 1,000,000 cards a day that is 20,000 cards a day with a wrong key fact, and a manager trusts a card on top of a thread. I measure it from a daily review of 500 cards against their threads and a one-tap “this is wrong” on the card.
- **The drop number and the wait.** I drop the idea if the gain in on-time replies is under 3 points, or fewer than 40% of managers open the links under the card in week two, because 3 points is inside the week-to-week variation, and links that fewer than four managers in ten open mean the card is trusted blindly or not used. I wait 4 weeks, because a manager is added to such threads a few times a week, so four weeks gives about a dozen threads per manager.
- **Direction check.** “Does focusing on the manager who has to decide work for you, or should I look at the person who only needs to be informed?”

**Why these were chosen.** *The person:* The approver is a case of the decider with an amount. The informed person needs the least and is served by any summary. The decider has the most to lose from a missed detail. *The option:* A gives the one thing that matters, with proof. B exists and does not help the decision. C does not say what the decision is. A also builds a base for alerts. *The metric:* Threads opened would rise with a summary card. Time to read says little. A reply before the deadline is the result, and the “I missed something” taps cover the cases of speed without accuracy.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why a decider and not any reader of a long thread?” Because a missed detail has the highest cost for the person who must decide. The other readers can use the same card.
- *Harm.* “What if the card has the wrong deadline?” That is my weakest premise, so I test 100 threads first, link every line to its message, and stop if more than 2 cards in 100 are wrong.
- *Cost.* “Why show ‘not found’ and no summary?” A made-up question is worse than none. “Not found” tells the manager to open the thread.
- *Number.* “Why 85% and not 98%?” Some managers are late because they are busy, and no card changes that. I guess about 10 in 100 threads are answered late for that reason alone, so 98% is out of reach.
- *Exists.* “Doesn’t Gmail summarise already?” As far as I know it summarises. My difference is that it names the decision and deadline and proves each line.

**What to learn:** For a summary that people act on, pick the one or two facts that decide the action, and link each to its source.

### 78. An AI partner for a job seeker practising spoken English

**Prompt:** Design an AI product that helps a job seeker in a small Indian city speak English with confidence.

**Type and clarify:** Design for a user, a new AI product. Ask “Does the person understand English but freeze when speaking, or lack the words?”, because freezing needs low-pressure practice; lacking words needs vocabulary. Different builds, so it passes. Ask “Does the person have a job interview soon, or want a general improvement?”, because an interview has a script of questions; general practice is open. The answer sets the content, so it passes. Skip the accent: the product should help with clarity, not with an accent. Assume a 24-year-old in a small city in Madhya Pradesh who studied in Hindi medium, understands English well, freezes when speaking, and has 15 minutes a day on a phone. Tell me if that is wrong.

**User and why:** Split by why the person does not speak: the freezer (knows the words and stops from fear); the word-seeker (lacks the vocabulary); the grammar-worrier (fears mistakes and says nothing). Choose the freezer. I say three reasons aloud: this is the largest group among people who studied in a regional medium; the cure is speaking aloud many times, which a phone can supply without a person judging; and I can measure it as seconds spoken without a stop. The others need more content.

**Goal:** A job seeker speaks English aloud for a full minute without freezing, in a test at the end of six weeks. Google gains a trusted learning product in India and a use of voice AI that serves a large need.

**What exists, and the gap:** \[not checked\] As far as I know, there are language apps, voice assistants that can chat and Google’s own speaking practice in Search for English learners. I am not sure how they handle a person who pauses for several seconds, or how often their corrections are wrong for Indian English, so I will assume they correct often and wait little. Gap test: is the problem already solved for this person? Partly. Practice products exist, and they correct too often and wait too little for a person who freezes. That is a usage gap: the person tries them and stops after a few days.

**Premises and tests:** (1) Freezing, not vocabulary, is the barrier for this person. Ask eight such job seekers to describe their last attempt to speak. (2) A patient voice partner that waits eight seconds before prompting is used for 10 minutes a day. Run a 2-week trial with ten people; it passes if at least 7 average 8 minutes or more a day. (3) The corrections are right. Have an English teacher review 200 corrections; it passes if at least 194 are right and not about Indian English style. The weakest is the third. A wrong correction teaches the learner something false and kills trust. I test it first.

**Options and choice:** (A) a ten-minute daily spoken conversation on topics from job interviews, with a patient wait and one gentle correction at the end; (B) a course of lessons with vocabulary; (C) a human tutor session each week. Choose A. It is the practice the freezer needs, in private and daily. B teaches words they have. C is better and costly, and cannot be daily.

**Step 8, version one and what it gives up.** In: a phone conversation in voice, ten minutes a day, with common interview topics, a wait of eight seconds before any prompt, no correction during the talk and at the end one correction chosen from what was said, with the correct sentence repeated for the person to say. Out for now: grammar lessons, vocabulary lists, scoring, accents and interview scoring. It gives up all teaching of words and rules; I accept that because the freezer needs to speak, and the least helpful thing is to correct often.

**Metric and guardrail:** the share who speak for a minute without a long stop. It stands in for “confident speaking”; it misses a person who speaks fluently from a memorised answer, so the test uses a new topic. Guardrail: a wrong correction taught as right.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people who speak for 60 seconds without a stop longer than 5 seconds in a test at week 6, among people who used the partner, compared with a 10% holdout given a waiting list; I measure it from a recorded test judged by two teachers.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 50%, because daily private practice builds the habit of speaking but cannot give the words the person lacks so the gain is about 20 points and not 40.
- **Who could be hurt, and the stop number.** A learner who is told a correct sentence is wrong, or a wrong one is right. I stop if more than 3% of corrections are judged wrong by the teacher sample, because at 2,000,000 corrections a day that is 60,000 learners a day taught a wrong correction. I measure it from a weekly review of 300 corrections by an English teacher and a one-tap “I think this is wrong” on each correction.
- **The drop number and the wait.** I drop the idea if the gain in people who speak for a minute is under 6 points, or fewer than 50% of people practise 4 days a week in week four, because 6 points is inside the difference between two groups of judges, and a habit that half the people do not keep is not working. I wait 6 weeks, because the test is at week 6, so the result cannot be read earlier.
- **Direction check.** “Does focusing on the person who freezes work for you, or should I look at the person who lacks the words?”

**Why these were chosen.** *The person:* The word-seeker needs content and a course, which exist. The grammar-worrier is helped by gentle correction, the same as the freezer. The freezer needs only speaking time. *The option:* A is the practice. B teaches what the freezer knows. C costs too much for daily. A also gives the audio to give a teacher later. *The metric:* Minutes practised would rise with a daily nudge. Scores on a test of grammar do not show speaking. A minute spoken without a stop is the goal, and the new topic covers memorising.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the freezer and not the beginner?” The freezer already knows enough, so the gain from practice is quick. A beginner needs lessons, which are available.
- *Harm.* “What if a correction is wrong?” That is my weakest premise, so a teacher checks 200 corrections first, one correction per session lowers the number, and I stop at more than 3 in 100 wrong.
- *Cost.* “No grammar teaching?” The freezer’s problem is speaking. Teaching comes after the person speaks at all.
- *Number.* “Why 50% and not 80%?” Some will not keep the habit, and some lack words that practice cannot supply. I guess about half of the people will not reach a minute in six weeks.
- *Constraint.* “What if the phone is shared at home?” Then there is no privacy, which the freezer needs. I would suggest headphones and short sessions, and I would count the drop-off for people who share.

**What to learn:** In a practice product, do less correction, and make each correction certain.

### 79. Explaining a blood test report in plain words

**Prompt:** Design an AI that helps a person understand their blood test report before they see the doctor.

**Type and clarify:** Design for a user, a new AI product. Ask “Does the person want to know what the numbers mean, or whether they are ill?”, because meaning is an explanation; “am I ill” is a diagnosis. The answer sets what the AI may say, so it passes. Ask “Does the person have an appointment, or is waiting for results with no date?”, because with an appointment the AI can prepare questions; without one it must be careful about advice. The answer sets the guardrail, so it passes. Skip the type of test: I will start with a basic blood count and a few common values. Assume a 40-year-old in Hyderabad who has received a blood report on a phone, has a doctor’s appointment in three days and is anxious. Tell me if that is wrong.

**User and why:** Split by what the person wants from the report: the meaning-seeker (wants to know what each line means); the worrier (wants to know if something is wrong); the preparer (wants to know what to ask the doctor). Choose the preparer. I say three reasons aloud: a prepared patient has a better visit, which is a clear gain; the AI can do this without claiming anything about illness; and I can measure it as questions asked at the visit. Meaning follows, and the worrier needs a person.

**Goal:** A person with a blood report and an appointment understands which values are outside the usual range and arrives with the right questions. Google gains a trusted health use of AI that sends people to doctors prepared and not worried by guesses.

**What exists, and the gap:** \[not checked\] As far as I know, labs send reports as PDFs with reference ranges, AI assistants can explain a report if the text is pasted, and Search has health panels. I am not sure how well they avoid saying whether a person is ill, so I will assume they sometimes say too much. Gap test: is the problem already solved for this person? Partly. An explanation can be got. The care in saying what it does not know is the weak part. That is a moment gap: the person is most anxious before the visit, and the answers are least careful.

**Premises and tests:** (1) People are anxious about the report and arrive unprepared. Ask eight people what they did between the report and the visit. (2) A list of “ask the doctor” questions is read and used. Give a mock list to ten people; it passes if at least 8 take it to the visit. (3) The explanation never says or suggests a diagnosis, and gets each range right. Have two doctors review 100 explanations; it passes if at least 98 have no diagnosis and the ranges are correct. The weakest is the third. An explanation that says “this could be diabetes” frightens a person, and one that says “all is well” falsely comforts. I test it first.

**Options and choice:** (A) for each value, the plain meaning, whether it is inside or outside the lab’s range and a question for the doctor, with a line “I cannot say whether you are ill”; (B) a plain explanation of the whole report; (C) a score of how healthy the person is. Choose A. It is useful without a diagnosis, and every part can be checked against the lab’s range. B invites interpretation. C is a claim the AI cannot make.

**Step 8, version one and what it gives up.** In: for a basic blood count and six common values, upload of the report, then each value shown as “your value, the lab’s range, what this measures in one line”, the ones outside the range marked “ask your doctor about this”, a list of up to five questions, and “I cannot say whether you are ill or what caused it”. Out for now: any diagnosis, scores, advice on medicine or diet, other tests and any trend. It gives up any answer to “am I ill”; I accept that because the AI that does not say what it cannot know is the one doctors and patients can trust.

**Metric and guardrail:** the share of people who ask a prepared question at the visit. It stands in for “arrived prepared”; it misses people who were frightened by the explanation, so I add a one-tap “I felt more worried afterwards”. Guardrail: a person frightened or falsely comforted by the explanation.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of people who ask at least one question from the list at the visit, among people who used the explanation, compared with a 10% holdout given only the report, from a one-question follow-up after the visit; I measure it from that follow-up.
- **The number and the reason.** Today I guess 30% (I would look it up first). I expect 55%, because a question list gives the person something to say but cannot make a nervous person speak up so the gain is about 25 points and not 45.
- **Who could be hurt, and the stop number.** A person who believes they are ill, or well, from the AI’s words and delays the visit or skips it. I stop if more than 1 in 500 explanations is rated misleading by the doctor sample, because at 50,000 explanations a day that is 100 people a day misled about their own health. I measure it from a weekly review of 300 explanations by two doctors and a one-tap “this worried me” on each.
- **The drop number and the wait.** I drop the idea if the gain in prepared questions is under 8 points, or more than 10% of people tap “I felt more worried”, because 8 points is inside the difference between two groups of patients, and one person in ten made more worried is too many for a tool meant to prepare. I wait 8 weeks, because people have a blood report a few times a year, so eight weeks across many people is needed for enough visits.
- **Direction check.** “Does focusing on helping a person prepare for the visit work for you, or should I look at telling them what the values mean?”

**Why these were chosen.** *The person:* The worrier needs a person and a diagnosis the AI cannot give. The meaning-seeker is helped by the same explanation. The preparer’s goal can be reached without a claim about illness. *The option:* A is a plain explanation with a range check and questions. B invites guesses. C is a claim. A also gives a base for a later, doctor-reviewed trend. *The metric:* Reports uploaded would rise with anxiety. Satisfaction is high when the AI reassures, which is the harm. A prepared question at the visit is the gain, and “more worried” protects against fear.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why not tell the person what the values mean for their health?” Because that is a diagnosis, and the AI does not know the person’s history. It can say what a value measures and where it sits against the range.
- *Harm.* “What if the explanation frightens someone?” That is the harm I watch with the “more worried” tap, and I stop at one in 500 misleading explanations.
- *Cost.* “Isn’t ‘I cannot say whether you are ill’ unhelpful?” It can disappoint. It is honest, and the questions give the person a way to find out from the right person.
- *Number.* “Why 55% and not 80%?” Many patients do not speak up, whatever they have prepared. I guess about 45 in 100 will not ask.
- *Exists.* “Don’t AI assistants already explain reports?” As far as I know yes. My difference is the strict limit on what it says, the range check and the question list.

**What to learn:** In health, decide what the AI must never say, and design the useful part around that.

### 80. Explaining a tax notice to a small business owner

**Prompt:** Design an AI that helps a small business owner understand a tax notice they have received.

**Type and clarify:** Design for a user, a new AI product. Ask “Does the owner want to know what the notice says, or what to do about it?”, because reading is a plain explanation; deciding is advice with liability. The answer sets what the AI may do, so it passes. Ask “Does the owner have an accountant, or handle the tax alone?”, because with an accountant, the AI prepares the owner to talk; alone, the AI must be careful about advice. The answer sets the guardrail, so it passes. Skip the type of tax: I will start with one common notice and extend later. Assume a shop owner in Surat with a tax notice about a mismatch in a return, who has a part-time accountant and is afraid of a penalty. Tell me if that is wrong.

**User and why:** Split by what the owner is afraid of: the deadline-fearer (does not know when to reply); the amount-fearer (does not know what is claimed); the process-fearer (does not know what to do next). Choose the deadline-fearer. I say three reasons aloud: missing the date adds a penalty, which is the costliest error; the date is one fact printed on the notice, so it can be read and checked; and I can measure it as notices answered by the date. The amount and the process come after.

**Goal:** A small business owner knows within minutes what the notice says, when the reply is due and whom to call, and replies on time. Google gains a trusted use of AI for citizens and small businesses and a place in the work of small accountants.

**What exists, and the gap:** \[not checked\] As far as I know, notices arrive as PDFs or messages, and AI assistants can summarise a PDF. I am not sure how well they read the due date from notices of different formats, so I will assume they read the text and sometimes confuse the issue date with the due date. Gap test: is the problem already solved for this owner? Partly. A summary can be got, and the date is not guaranteed. That is a job gap: the product explains and the owner needs a date they can trust.

**Premises and tests:** (1) Owners miss replies because they cannot read the notice. Ask eight owners what happened with their last notice. (2) An owner will upload the notice and read a summary that is five lines long. Show ten owners a mock; it passes if at least 8 finish and understand the date. (3) The due date and the amount are read correctly from notices of different layouts. Test 100 notices; it passes if at least 98 have the right date and the right amount. The weakest is the third. A wrong due date is the harm the owner is afraid of, and it is worse because the AI looked sure. I test it first.

**Options and choice:** (A) upload the notice, get five lines in plain words with the due date, the amount and “what the notice asks”, with the date highlighted on the notice itself; (B) a chat where the owner asks questions about the notice; (C) a service that drafts the reply. Choose A. It gives the facts the owner fears missing, and the highlight lets the owner check the date. B invites advice. C is a legal service and carries more risk.

**Step 8, version one and what it gives up.** In: for one common notice type, upload of the PDF or a photo, then five lines: what the notice is, what it says is wrong, the amount, the reply date shown on the page with the line highlighted, and “ask your accountant or a professional what to do”, with a button that sends the notice to the accountant. Out for now: drafting a reply, advice on what to do, other notices and reminders. It gives up any advice on what to do; I accept that because a reading is something I can check against the page, and advice carries liability that I should not take.

**Metric and guardrail:** the share of owners who reply by the date. It stands in for “not penalised”; it misses an owner who replied wrongly, so I add the share who contacted a professional. Guardrail: a wrong date or a wrong amount read from the notice.

**Step 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of owners who reply to the notice by the due date, among owners who used the summary, compared with a 10% holdout who got only the notice, from a follow-up message after the date; I measure it from that follow-up.
- **The number and the reason.** Today I guess 65% (I would look it up first). I expect 80%, because a clear date and a button to the accountant remove the confusion but cannot make a frightened owner act so the gain is about 15 points and not 30.
- **Who could be hurt, and the stop number.** An owner who misses a reply date, or pays a wrong amount, because the summary was wrong. I stop if more than 1 in 500 summaries carries a wrong date or amount, because at 20,000 notices a day that is 40 owners a day told a wrong date or amount about a penalty. I measure it from a daily check of 300 summaries against the notice and a one-tap “this is wrong” with the page highlighted.
- **The drop number and the wait.** I drop the idea if the gain in on-time replies is under 4 points, or fewer than 50% of owners tap the accountant button or read the highlight, because 4 points is inside the difference between months, and a check that half the owners do not look at means the summary is trusted blindly. I wait 8 weeks, because notices arrive rarely for one owner, so eight weeks across many owners is needed for enough notices.
- **Direction check.** “Does focusing on telling the owner the date and what the notice says work for you, or should I look at helping them write the reply?”

**Why these were chosen.** *The person:* The amount-fearer is helped by the same five lines. The process-fearer needs advice, which I do not give. The deadline-fearer has a cost that can be checked on the page. *The option:* A is facts that can be checked on the page. B invites advice. C is a service that creates liability. A also leads into a later drafting service with professionals. *The metric:* Notices uploaded would rise with fear. Satisfaction rises when the AI reassures. A reply by the date is what the owner needs, and contact with a professional shows the owner knew to seek advice.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why the date and not the reply?” The date can be read and checked. The reply is advice, which depends on facts the AI does not hold, and an error costs the owner.
- *Harm.* “What if the date is wrong?” That is my weakest premise, so I test 100 notices first, highlight the date on the page, and stop at more than 1 in 500 wrong.
- *Cost.* “Isn’t ‘ask a professional’ unhelpful?” It is the honest answer. The button sends the notice to the accountant, which makes it easy to follow.
- *Number.* “Why 80% and not 95%?” Some owners will not act even with the date, and some notices need documents that take time. I guess about 1 in 5 replies will be late whatever we do.
- *Exists.* “Don’t AI assistants already summarise PDFs?” As far as I know yes, and they do not guarantee the date. My difference is the highlight on the page and the limit on advice.

**What to learn:** For an AI that reads official documents, read the facts that can be checked on the page, and send the decision to a professional.

## Patterns across the 80 examples

Eight decisions repeat across the first 28 examples, and four more repeat across the rest. Learn these and any new prompt starts to look familiar.

1. **The moment beats the feature.** Pick the exact moment the user fails: the gate countdown (1), the 6pm dinner decision (2), walking into the gym (6).
2. **After you check what exists, the gap moves.** It becomes who is left out or how people use it, not a missing feature: roommates’ recurring bills (4), the evening reminder for reading (11), the teen argument (17), the skipper’s question (18), weak versus no network (22), students with no credit file (28).
3. **One premise often breaks the first idea.** Counter time (7), a free hand (14), standing on a crowded bus (19). Test it before you design.
4. **Make actions reversible and use defaults with an undo.** Photos clean-up goes to Trash (20), newsletters move out of the inbox with an undo (21).
5. **Name the error that costs more.** A false “nothing for you” (18), a wrong specialist (5), a wrong booking or medical advice (26).
6. **Two users, two jobs.** Child and parent (15), the one who sets up and the one who uses daily (16), adult child and parent (27).
7. **Where does the data come from?** Ask this before drawing the screen: parking (3), cash-in for remittances (12), shelf photos for stock (7).
8. **Say the ethical limit aloud.** Do not push debt to students (28), no diagnosis (5), consent and privacy (13, 27).
9. **Count two errors, not one.** A scam label that hides a real notice (66), a status that says booked when it is not (65), a digest that says nothing for you (18), a diet tag that is wrong (29), a health explanation that frightens or falsely comforts (79).
10. **Put the warning at the last moment before the loss, and let the person go on.** The payment screen for a flat advance (70), the label on a power-cut message (66). A block would also stop the real owner and the real notice.
11. **Name the second person who could be hurt, and give them a stop number.** The driver whose fare is pushed down (72), the woman whose trip is shared without her consent and the contact frightened by a false check-in (68).
12. **Show the source of every fact an AI gives, and keep the person’s tap before the action.** The sheet row behind a suggested reply (74), the words and time in the recording behind an action item (75), the line in the thread behind a deadline (77), the highlight on the notice (80).

### Facts to re-verify before the interview

These were true on the pages checked on Dec 5, 2026, or came from earlier research, and products change. You will not have internet, so refresh the Product Atlas the day before.

- Google Meet “Take notes for me”: languages, plans and mobile availability (18).
- Live bus times in Bengaluru and any crowding data in Maps (19).
- Google Pay India: bill split, credit report and any Gemini features (4, 28).
- Translate offline: pack size and language list (22).
- Live Transcribe: offline mode, and speaker labels (13).
- Read Along: age range and languages (11).
- Ask Photos: countries and any bulk clean-up announcement (20).
- YouTube Premium Lite terms in India, and the status of YouTube Courses (10, 23).
- Family Link controls (17).
- Google Wallet partner list in India (1).

These are the product facts in Examples 29 to 80. Each is labelled \[not checked\] or “as far as I know” in the example, because no page was opened for them. Check them the day before.

- Search: filters, Roman Hindi transliteration, health panels, speaking practice for English learners (29, 30, 47, 78).
- Maps: place lists and sharing, door-level data, wheelchair labels, popular times, school and office profiles, trip sharing, two-wheeler mode, opening hours and fares (31, 38, 53, 59, 63, 67, 68, 71, 72, 76).
- Drive search filters (33). Calendar free and busy, working hours (34). Photos sharing suggestions (35). Chrome profiles and guest mode (36).
- Google Pay: merchant daily totals, bill due dates, warnings on suspicious payments (37, 66, 70).
- Classroom comment bank (39). YouTube Studio retention and thresholds (40).
- Assistant: languages in one request and timers (41, 56). Lens: crop identification and reading text aloud (42, 60). Translate conversation mode (43).
- Android and Play: storage manager, Lite apps, simple mode (44, 45). Meet: network fallback, summaries (46, 75). News briefing (48).
- Accessibility: Live Caption, Select to Speak, Gboard options, Sheets colour rules, Docs voice typing and Voice Access (57, 58, 61, 62, 64).
- Messages spam labels (66). Gmail thread summaries (77).
- Nest cameras and doorbells (50, 54).
- Prices and costs of devices and hardware in Examples 49 to 56 are guesses to check with a hardware team.

### Sources

Examples 29 to 80 use no new sources: no page was opened for them. Every product fact in them is labelled \[not checked\] or “as far as I know”.

The sources below are support and blog pages from Google, seen on Dec 5, 2026, for Examples 1 to 28. Two were opened in full (Meet and Google Pay credit report); the rest were read as search excerpts.

- Meet: https://support.google.com/meet/answer/14754931 and https://blog.google/products-and-platforms/products/workspace/take-notes-for-me/
- Google Pay credit report: https://support.google.com/pay/india/answer/13017211
- Google Pay bill split: https://support.google.com/googlepay/answer/10195325
- Translate offline: https://support.google.com/translate/answer/6142473 and https://blog.google/products-and-platforms/products/translate/offline-translation/
- Live Transcribe: https://www.android.com/intl/en_in/accessibility/live-transcribe
- Read Along: https://g.co/bolo and https://blog.google/products-and-platforms/products/education/read-along-web/
- Google Wallet India: https://blog.google/intl/en-in/products/platforms/google-wallet-comes-to-india-with-localized-experiences/
- Family Link: https://support.google.com/families/answer/7101025 and https://blog.google/innovation-and-ai/technology/safety-security/safer-internet-day-2026-kids-teens/
- Guided Learning in Gemini: https://blog.google/intl/en-in/company-news/technology/our-approach-to-ai-in-learning-and-how-students-in-india-are-embracing-the-future/
- Google Photos: https://blog.google/products-and-platforms/products/photos/google-photos-organization-updates-november-2023/ and https://support.google.com/photos/answer/15318661
- Maps parking: https://blog.google/products-and-platforms/products/maps/put-it-park-new-features-google-maps/
- Lookout: https://blog.google/outreach-initiatives/accessibility/lookout-app-help-blind-and-visually-impaired-people-learn-about-their-surroundings/
