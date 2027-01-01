# Estimation: 80 Solved Examples

Created Dec 22, 2026 · Last updated Dec 28, 2026, 15:02 IST (extended from 25 to 80 examples and rebuilt; the audit log is file 15 in the project) · @Abhinav

## What changed on Dec 28

- **From 25 to 80 examples.** Examples 26 to 80 are new. Example 26 is the one estimation question in Google’s own 2023 prep guide, in Google’s wording, and Example 79 is the estimation side of Google’s third sample question (received email down 15% over a weekend).
- **Every example now teaches more than the answer.** Each one has what it tests, why the route, the inputs and the checks were chosen, and six follow-up questions an interviewer could ask, by kind, with answers. Examples 1 to 25 were given the same parts.
- **New sections before the examples.** Google’s advice matched to the six steps; each step in detail (what to say, how to decide, what the interviewer is checking, what to do when it goes wrong); follow-up questions by kind; and what to do when you are stuck, lost, interrupted or redirected.
- **Corrections.** Five anchors were out of date or wrong and are fixed: daily search volume (about 14 billion a day, from Google’s 2025 statement of more than 5 trillion a year), UPI payments (about 23 billion a month, not 15 to 20 billion), fuel outlets and cash machines (current counts; the cash-machine count is falling, not rising), and the share logic in Example 8, where the old check used the wrong share of the world. The break-even in Example 22 is about 0.3% of users, not 0.2%. Examples 3, 6, 8, 10, 11, 12 and 22 changed because of these.
- **Anchor table.** The last section gives each anchor with the date I checked it and what to verify. Where sources disagree, such as the words translated per day, the example shows the conflict and says which figure it used and why.
- **Older version.** The 25-example version is kept as the last tab, marked Superseded. It was not changed.

## Read this first

An estimation question asks for a number you cannot look up, such as “how many people take an auto-rickshaw in Bengaluru on a weekday?”. The interviewer does not want the exact number. They want to see that you split the problem into small pieces, pick sensible guesses, keep your units straight, do clean arithmetic, and check the result against something outside your own head. This document teaches that in six steps, then shows it 80 times. Anchor numbers (like India’s population) are approximate; the last section lists each one with the date I checked it and says which to verify. In an interview, you state them as assumptions anyway.

### Words used in this document

| Word | Plain meaning |
| --- | --- |
| Assumption | A number you choose and say aloud, with its unit, for example “15% of people, per weekday”. |
| Route | One way of getting to the answer. Demand route: start from people. Supply route: start from the things that serve them. |
| Anchor | A number you remember that is roughly right, such as the population of a city. Say it is approximate. |
| Limit check | A ceiling or floor the answer cannot pass, for example “more than the number of people in the city”. |
| Order of magnitude | How many zeros the answer has. Getting the zeros right matters more than the last digit. |
| Peak | The busiest moment. Servers must handle the peak, not the average. |

### Powers of ten you must know

| Name | Number | Written |
| --- | --- | --- |
| Thousand | 1,000 | 10^3 |
| Lakh | 100,000 | 10^5 |
| Million | 1,000,000 (10 lakh) | 10^6 |
| Crore | 10,000,000 (100 lakh) | 10^7 |
| Billion | 1,000,000,000 (100 crore) | 10^9 |

Other facts: a day has 86,400 seconds, which is about 10^5. 1 byte = 8 bits. Storage steps up by 1,000 each time: KB, MB, GB, TB (terabyte), PB (petabyte), EB (exabyte). Write big numbers as powers of ten and check the exponent at the end.

### The six steps, in the order you say them

1. **Clarify what is counted.** People or trips? Per day or per week? Which city? Weekday or weekend? Ask only what would change the answer. Why: the same question can have answers ten times apart.
2. **Pick a route and say why.** Demand route: people × share who do it × how often. Supply route: units × use per unit. Money route: revenue ÷ price. Why: it shows structure before arithmetic.
3. **State each assumption with its unit.** Round to one or two significant figures. Why: round numbers keep the arithmetic clean and the argument visible.
4. **Compute in written steps, carrying the units through each line.** Why: most mistakes are unit mistakes and show up when you write the unit.
5. **Check at least two ways aloud, and all three when you can.** The three kinds: a second route; an anchor you remember (said as approximate); a limit the answer cannot pass. A decision question (examples 21 to 25) is checked against the cheaper alternative and the threshold. Why: this is what the interviewer is waiting for.
6. **Say which one assumption moves the answer most,** and how you would test it. Why: it shows you know where the answer is fragile.

**Unit traps.** A per-day figure is not divided by 7. People are not trips (one person makes several). A share of households is not a share of people. Bits are not bytes. Lakh is not crore.

### A tiny example with every step

**Question.** How many haircuts happen in a city of 1 million people in a week?

1. **Clarify.** Haircuts in salons and barber shops, one ordinary week, adults and children together.
2. **Route.** Demand: people × how often they cut hair.
3. **Assumptions.** Half men, half women: 500,000 each. Men cut every 4 weeks. Women cut every 12 weeks (guess).
4. **Compute.** Men: 500,000 ÷ 4 = 125,000 a week. Women: 500,000 ÷ 12 = about 42,000 a week. Total about 167,000 haircuts a week.
5. **Check.** Second route, supply: say 2,000 salons and barber shops, each with 2 working barbers or stylists, each doing 40 haircuts a week (guess). 2,000 × 2 × 40 = 160,000. The two routes differ by about 4%. Limit: 167,000 haircuts a week for 1 million people is about 1 haircut per 6 people per week, plausible. The routes share my guesses about frequency, so they are not fully independent. I would say so.
6. **Moves it most.** How often women cut hair. If it were every 6 weeks the answer would be about 208,000.

### How to use this document

1. Read “How Google’s own advice maps onto the six steps” and the six steps once.
2. Cover the answer to each example and do it yourself on paper, writing units on every line.
3. Read the numbered steps and compare. Look at your units first.
4. Read the interviewer’s push and say your reply before reading mine.
5. Read “Why these were chosen”, then answer each of the six follow-ups aloud before reading my reply. Each follow-up has a kind from the table “Follow-up questions by kind”; learn to recognise the kind.
6. Start with Example 26, which is Google’s own question in Google’s wording, and Example 79, which is the estimation side of Google’s third sample question. Then take the parts in order.
7. Do five examples a sitting. When you can do an example from the question alone and answer its follow-ups, ask for practice on it.

## How Google’s own advice maps onto the six steps

**What Google itself says.** This section paraphrases Google’s own Associate Product Manager interview prep guide (the 2023 edition that recruiters attach). The phone interview is one 45-minute call with a Product Manager. It focuses on three components: product insights, strategic insights and analytical. A few questions may be about your background. Most of the call is about how you think, communicate, approach problems and solve them creatively.

For the analytical component, the guide says a Google Product Manager shows that they understand the challenges facing a product, take in the relevant information and form an opinionated view. That includes the product’s market or industry, its competitors, and what the product space can and cannot do underneath. They can explain solutions at more than one level of detail. The guide then gives three sample questions:

1. How many messages per second does Gmail receive?
2. You notice a 30% change in usage of your product. What would you do?
3. You are a PM on Gmail. On Monday you see received emails dropped 15% over the weekend compared with the weekends before. What do you do?

Only the first is an estimation question. It is Example 26 in this document, with the exact wording. The other two are root-cause questions, taught in the metrics document.

**What Google does not say, and how this document handles it.** Google does not publish an estimation method. Its description of the analytical component does not mention estimation or numbers at all. So the six steps below are the coach’s structure, built to carry out Google’s general tips; they are not a Google framework. The rule to check at least two ways aloud is the coach’s rigour standard, not something Google states. Most of the other 79 questions come from candidate reports and prep sites (third-party material) and from the coach’s own variations. They are here because they train the one skill Google’s tips ask for: break a number you cannot look up into parts you can reason about, say your assumptions, and show how you would check them.

**Google’s tips, matched to what you do in an estimation answer.**

| Google’s tip (paraphrased from the guide) | What it means in an estimation answer | Step | What you can say |
| --- | --- | --- | --- |
| Explain: describe your thought process and decisions throughout; state your assumptions and check them with the interviewer. | Narrate each line. After your assumptions, ask whether they sound reasonable. | 3 and 4 | “These are my assumptions. Do they sound reasonable, or would you change one?” |
| Clarify: many questions are open on purpose; ask specific questions. | Ask what is counted, over what period, and where. Ask only what would change the answer. | 1 | “Do you mean people or trips, and one weekday or an average day?” |
| Improve: start with the brute-force solution if you must, and tell the interviewer you are doing so and why. | A rough first pass with one route and round numbers, then a better pass with peaks, a second route, or a correction. | 2 and 5 | “First a rough pass so we have a number, then I will refine it.” |
| Aim to find multiple solutions before choosing the best one. | Two routes that do not share a guess; say which one you trust more and why. | 2 and 5 | “I will get there from the people side and from the things side, then compare.” |
| Check or validate assumptions. | The three checks: a second route, an anchor, a limit. | 5 | “As a check: … As a limit: …” |
| Seek out hints if needed. | If an input is out of reach, ask for the scale, and say you are asking. | 3 | “Is the figure closer to thousands or millions? That would help me pick.” |
| Apply a user-centric approach. | Count the people the product serves, not only the machines. For decisions, count people kept or helped. | 1 and decision questions | “I will count people first, then what they do.” |
| Use a structured approach (from the preparation overview): it keeps answers clear, concise and easy to follow. | Say the six steps in order, and say the structure at the start. | all | “Three parts: what I count, how I get there, how I check it.” |
| Delivering results: use data to move a decision forward. | End with what you would do with the number and which assumption you would test first. | 6 | “The number is about X. I would act on it by Y, and I would test Z first.” |
| Navigating complexity and ambiguity: you often have no view of the whole picture. | Use the guess method in the next section and give a range, not false precision. | 3 | “My range is A to B; I will carry the middle.” |
| Be yourself. | Use your own words. The spoken answers in this document are models, not scripts to memorise. | all |  |

**Where the phone round sits.** Analytical is one of the three components Google names for the phone interview, so estimation is worth practising for that call. It comes after product design in the order we work in (product insights, then analytical, then strategic insights), because that is the order Google lists them.

## How to approach each step, in detail

The six steps are the same ones listed in “Read this first”. This section takes them one at a time. For each: what to say, how to decide, why it works (tied to Google’s tips where one applies), what the interviewer is checking, the follow-ups you can expect, and what to do if it goes wrong.

### Step 1 in detail: clarify what is counted

**Say it like this.** “I will count \[people, trips, items, bytes or rupees\], per \[day, week or year\], in \[place\], for \[whom\]. Does that match what you mean?” One sentence, then wait for a nod or a correction.

**How to decide what to ask.** Check four things, in this order, and stop as soon as the answer would not change.

1. The unit: people, trips, items, bytes, rupees. People and trips can differ by 2 or more (one person makes several trips).
2. The period: a day, a weekday, a year, or a rate such as per second at the peak. A per-day figure and a peak per-second figure differ by a factor of 2 to 10.
3. The place and the people: a city or a country; all users or one product’s users; adults or everyone.
4. Stock or flow: the number that exists now (petrol pumps, installed phones) or the number added in a period (phones sold this year). These are different questions with different routes.

The test for each question: if the interviewer gave the other answer, would my result change by 2 times or more? If yes, ask. If no, say your choice and move on. Ask at most two or three questions; for everything else, say your choice aloud.

**Why this approach.** Google says many questions are intentionally open-ended and asks you to ask specific questions. The same question can have answers ten times apart, so a wrong definition ruins every later step.

**What the interviewer is checking.** That you ask only questions that change the answer, and that you commit to a definition instead of asking for everything.

**Follow-ups, with replies.**

- “What if I want trips instead of people?” Stop at the passenger-trips line and do not divide by the number of trips per person.
- “Why did you not ask about weekends?” Weekday versus weekend would move the answer by less than my guesses do, so I stated weekday and moved on. If you say weekend, I redo one line.
- “Why only two questions?” Each question must be able to change the answer by 2 times. The rest I state as assumptions, which you can correct.

**If it goes wrong.** You realise halfway that you counted the wrong thing. Say so in one sentence (“I counted people; you wanted trips; trips are people times trips per person”) and fix the last lines. Do not start again.

### Step 2 in detail: pick a route and say why

**Say it like this.** “I will start from \[the people / the things that serve them / a figure I know / the money\] because \[I know those inputs best\]. Then I will check it with a second route.” This is also Google’s tip to say that you are starting with a rough first pass and will improve it.

**The routes.** Six patterns cover almost every question here.

| Route | Form | Use it when |
| --- | --- | --- |
| Demand | people × share who do it × how often | the question is about people or their actions |
| Supply | things × use per thing | the question is about shops, machines, servers, vehicles |
| Anchor and ratio | a figure you recall × a ratio | a larger known figure contains the one you want (a country figure for a city) |
| Money | users × share who pay × price, or cost / price | the answer is in rupees |
| Effort | pieces × effort per piece / people / efficiency | the question is how long or how many people |
| Rate | rate × time, with a peak factor | the question is per second or about capacity |

**How to decide.** Ask: which three numbers could I defend to a friend? Take the route with the numbers you know best as the first route. Then pick a second route that does not share a guess with the first. A demand route and a supply route usually do not share guesses. Two routes that both use “how often people pay” are weaker than they look.

**Why this approach.** Google says to look for multiple solutions before choosing one, and to start with a simple version and improve it. A route stated before the numbers shows structure, which is what Google means by a structured approach.

**What the interviewer is checking.** That you choose a structure first and not a number first; that the second route is really different.

**Follow-ups, with replies.**

- “Why start there?” Because I know those inputs best; the other route needs more guesses.
- “Could you have started from the other side?” Yes, and that is my second route.
- “What if you cannot think of a second route?” Use an anchor, or a limit the answer cannot pass. Google’s tips accept a rough first pass; say that is what you are doing.

**If it goes wrong.** You cannot see a route at all. Say “I will start with the simplest possible version”, ask whether it helps to begin with people or with things (Google says hints are allowed), and build from there.

### Step 3 in detail: state each assumption with its unit

**Say it like this.** “I will assume 15% of people, on a weekday. Does that sound reasonable?” Every number has a unit and a time period. After the set of assumptions, check them with the interviewer, as Google’s guide asks.

**The guess method, for a number you know nothing about.**

1. Anchor on something you know directly: your street, your office, your family, a shop you use.
2. Set a low value and a high value you would be surprised to go below or above.
3. Take the middle on a multiplying scale: the square root of low times high. Low 1 and high 16 give 4. Low 5% and high 40% give about 14%.
4. Round to one or two significant figures (4, not 4.03).
5. Say it with its unit, and say it is a guess.

**Why the middle on a multiplying scale.** A guess that could be 10 times too low or 10 times too high is best centred where it is equally likely to be off by the same factor either way; that is the square root of low times high, not the plain average (which sits too close to the high value).

**Why this approach.** Google asks you to state assumptions explicitly and check them with the interviewer, and it lists navigating ambiguity as something it looks for. Round numbers keep the arithmetic readable and the argument visible.

**What the interviewer is checking.** A unit on every number; a reason for the guess where you have one; honesty about the ones you do not know; whether you accept a correction without argument.

**Follow-ups, with replies.**

- “Where did 15% come from?” A guess: low 5%, high 40%, middle about 14%. I would check it against a count or a report.
- “What if I tell you it is 30%?” Then I change that one line and carry on; my formula does not change.
- “Is that a fact or a guess?” Say which. Facts I recall are said as approximate; the rest are guesses.

**If it goes wrong.** You said a number without a unit. Restate it: “that is 15% of people, per weekday.” If the interviewer says a number is far off, accept it, change the line, and say which result moves.

### Step 4 in detail: compute in written steps, with units on every line

**Say it like this.** “13 million people times 15% is about 2 million people. That is people per weekday.” One operation per line, with the unit said aloud.

**How to compute cleanly.**

- Carry big numbers as a number times a power of ten: 13 million is 1.3 × 10^7. Multiply the numbers, add the exponents.
- Per day to per second: divide by 86,400. For a quick feel divide by 100,000 and add about 15%.
- Lakh and crore: 1 lakh is 10^5, 1 crore is 10^7. A crore is 100 lakh.
- Bits and bytes: 8 bits to a byte. A line speed is in bits; a file size is in bytes.
- Say the intermediate result after each line, so the interviewer can follow and correct.

**Why this approach.** Most estimation errors are unit errors, and they show up only when the unit is written. Google asks you to describe your thought process throughout; a line-by-line calculation is that.

**What the interviewer is checking.** No hidden jumps; correct arithmetic; units carried; rounding that does not move the exponent.

**Follow-ups, with replies.**

- “Can you redo it with 20% instead?” Change one line and recompute the lines after it. This is why one operation per line matters.
- “How exact must the arithmetic be?” One or two significant figures is enough, but the exponent must be right. A wrong exponent is a 10 times error.
- “Why divide by 86,400?” That is the seconds in a day: 24 × 60 × 60.

**If it goes wrong.** You made an arithmetic slip. Say “I slipped on that line; the correct figure is X” and continue. Fixing it in front of the interviewer costs less than hiding it.

### Step 5 in detail: check at least two ways, aloud

**Say it like this.** “As a second route, … As an anchor I recall, approximately, … As a limit, …” Use these phrases. They tell the interviewer which kind of check you are doing.

**The three checks.**

1. **A second route** that does not share a guess with the first. If it shares one, say so.
2. **An anchor**: a figure you recall that is roughly right. Say that it is approximate and that you would verify it.
3. **A limit**: a ceiling or floor the answer cannot pass (more than the number of people in the city; less than what one machine can do).

**What to do when the checks disagree.**

- Within 30%: say so, and carry the middle.
- Within 2 times: say they are close enough for a first pass, and give the range.
- 3 times or more apart: one assumption is wrong. Put the two routes side by side, find the line where they diverge, and say which input you trust least. Adjusting that input to match the anchor is allowed if you say you calibrated it, and you say that the number is now supported by only one independent check.

**Decision questions.** For a build-or-not question, the check is against the cheaper alternative and a threshold fixed in advance.

**Why this approach.** Google asks you to check or validate assumptions and to find multiple solutions before choosing. The coach’s standard asks for at least two checks aloud because an answer with no check cannot be told from a lucky guess.

**What the interviewer is checking.** That the check is independent; that you act on a mismatch instead of ignoring it; that you are honest about a weak check.

**Follow-ups, with replies.**

- “Are the two routes independent?” Say what they share. If they share one guess, agreement tells you less than it seems, and the anchor is the better check.
- “What if your anchor is wrong?” Then the check loses force. I called it approximate; I would treat it as a sanity bound.
- “Your routes differ by 5 times. Now what?” Find the line where they diverge; fix the input I trust least; say that I did.

**If it goes wrong.** Both checks pass but you suspect the answer. Say what you still doubt (“both routes share my guess about frequency”) and give the range.

### Step 6 in detail: say which assumption moves the answer most

**Say it like this.** “The number is about X. The assumption that moves it most is Y, because if it doubled the answer would \[double / change by Z\]. I would test it by W.”

**How to decide.** Change each input by 2 times, one at a time, and see how much the result moves. In a product of factors, every factor moves the answer in proportion to its own change. In a sum, the largest term dominates. Choose the input that moves the result the most among the ones you know least. Then name a cheap, real test: count at a junction, ask ten people, read one month of registrations, look up a company statement.

**Why this approach.** Google lists delivering results, using data to move a decision forward, as something it looks for. Knowing where an answer is fragile, and how to firm it up, is that skill in a small form.

**What the interviewer is checking.** That the input you name really swings the answer; that your test is cheap and real.

**Follow-ups, with replies.**

- “How would you test it in one day?” Name one count, one survey of a few people, or one lookup.
- “What if it is double what you assumed?” Recompute that one line and say the new answer.
- “Which would you look up first?” The one that is both uncertain and large.

**If it goes wrong.** You named an input with a narrow range. Say “the range of that is small; the one that really swings the answer is Z.”

### Decision estimates in detail (Part 5 and the last examples)

A decision question asks whether to build, test or keep something. The number is only the input.

1. **Turn the benefit into people.** Who benefits, what share, how many are kept or helped. This is the user-centric step.
2. **Turn the cost into one unit.** Engineer-weeks, rupees, or weeks of waiting.
3. **Divide.** People kept per engineer-week, or payback in months.
4. **Compare with the cheaper alternative**, not with doing nothing.
5. **Say the rule before you say the answer.** “I would build it if it keeps more than about 5,000 people per engineer-week.” The rule is set before looking at the result, so you cannot bend it.
6. **Say the number that would change your mind**, and how to get it.

## Follow-up questions by kind

Interviewers ask short follow-ups. Each has a kind. Learn to recognise the kind, then answer in the same shape.

| Kind | Typical question | Shape of a good reply |
| --- | --- | --- |
| Route | Why start there? | Name the inputs you know best, then name the other route. |
| Assumption | Where did that number come from? | Say it is a guess, give the low and high, say how you would check it. |
| Unit | People or trips? Per day or per week? | Restate the unit and fix the line. |
| Independence | Are your two routes independent? | Say what they share. |
| Anchor | What if your recalled figure is wrong? | Say it was approximate; it is a sanity bound, not a proof. |
| Disagreement | Your routes differ by 5 times. | Find the diverging line; fix the least certain input; say that you did. |
| Sensitivity | What if that doubles? | Recompute one line; say the new answer. |
| Test | How would you test it? | One cheap real check. |
| Change | What if the product changes? | Say which input changes and by how much. |
| Peak | Average or peak? | Give both; size capacity for the peak. |
| Business | What would you do with this? | A decision and the number that would change it. |
| Scope | Is that all users or one product? | State the scope you used and what it would be for the other. |

### When you are stuck, lost, interrupted or redirected

- **Stuck.** “I will start with the simplest version and improve it. Can I check one scale with you: is this closer to thousands or millions?” This is the brute-force tip and the hint tip from Google’s guide.
- **Lost your place.** “Let me restate: I am counting X per Y; I have Z so far; the next step is W.” One sentence, then continue.
- **Interrupted with a correction.** Accept it, change the one line, recompute, and say what changed.
- **Redirected to another approach.** “Happy to switch. That would be a \[supply\] route; my inputs would be A and B.” Then do that route; the first one becomes the check.
- **The number looks wrong to you.** Say so before they do: “that looks high to me; let me check it against the limit.”

### How each example below is built

After the introduction, each example has the same parts: the question; what it tests; the steps to think it through; the answer said aloud; one push from the interviewer and a reply; **Why these were chosen** (why this route, why these inputs, why these checks, and what the alternative would cost); and **Follow-ups the interviewer could ask, with answers** (six, by kind). The “answer said aloud” is a model to learn the shape from, not words to memorise.

## Examples 1 to 5: people and users in India

### 1. People taking an auto-rickshaw in Bengaluru on a weekday (your baseline question, solved)

**Question.** How many people take an auto-rickshaw in Bengaluru on a weekday?

**What this tests.** People against trips, per-day against per-week, and inputs close to real figures.

**Think it through.**

1. Clarify: people, not trips; one ordinary weekday; the city, not the wider region. Anyone who takes at least one auto counts once.
2. Route 1, supply: registered autos are about 3.5 lakh (a reported figure, approximate). Only some work on a given day: guess 50%, so 175,000 autos.
3. Paid trips per auto per day: 10 working hours, about 50 minutes per trip including waiting, so about 12 trips. Passengers per trip: 1.7 (guess).
4. 175,000 × 12 = 2.1 million trips. 2.1 million × 1.7 = about 3.6 million passenger-trips a day.
5. A person who uses autos usually makes 2 trips (out and back). People = 3.6 million ÷ 2 = 1.8 million.
6. Route 2, demand: population about 13 million. Share who take an auto on a weekday: guess 15%. 13 million × 0.15 = 1.95 million.
7. Check: the routes differ by about 8%. Limit: 1.8 million is 14% of the city, plausible because buses, the metro and two-wheelers carry most trips.
8. Answer: about 1.8 to 2 million people. Moves it most: the share of registered autos working that day. If it were 30%, route 1 falls to about 1.1 million, and I would then ask which route to trust.

**The answer, said aloud.** “I am counting people, not trips, on one weekday, in the city. From the supply side: about 3.5 lakh registered autos, half working, so 175,000. Twelve paid trips each is 2.1 million trips, and 1.7 passengers each is 3.6 million passenger-trips. People make two trips, out and back, so about 1.8 million people. From the demand side: 13 million people and 15% taking an auto is 1.95 million. The two routes are within 8%. 1.8 million is 14% of the city, plausible. I would say about 1.8 to 2 million, and the assumption that moves it most is the share of autos working.”

**If the interviewer pushes:** “How would you test the 50% of autos working?” Reply: “Count autos passing one junction in an hour at a busy time and a quiet time, or ask a driver union; and compare the registered figure with licences renewed this year.”

**Fixes from your baseline.** Per-day figures are not divided by 7; people and trips are separated; inputs are close to the reported figures.

**Why these were chosen.** Route 1 is supply because the registered-auto count is the one input I can tie to a reported figure; everything else on that route is a per-auto guess. Route 2 is demand because it shares no input with supply: it uses the population and a share of people who ride. I count people, not trips, because the product question behind this is almost always about users, and trips would double the answer. The two inputs that carry most of the risk are the share of autos working and the trips per auto, so the interviewer’s pushes land there. Starting from demand alone would rest on one guess (the 15%) with nothing to check it against.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from supply and not from the population?** The registered-auto count is the nearest thing to a known figure; the share of people who ride autos is a pure guess. Starting from the firmer input gives the demand route something to be checked against.
- *Number.* **You said 12 trips per auto a day. How do you know?** 10 working hours is 600 minutes, and at about 50 minutes per paid trip including waiting that is 600 ÷ 50 = 12. If waiting doubled to 100 minutes per trip it would be 6 trips, and the supply route would fall to about 0.9 million.
- *Unit.* **Why divide by 2 at the end?** Passenger-trips count every ride, and a person usually makes two (out and back). Without the division I would report 3.6 million people, which is double.
- *Independence.* **Are your two routes independent?** They share no input: supply uses autos and trips, demand uses population and a share. So an 8% agreement is real evidence. Both could still be high together if my population figure is too high.
- *Change.* **What if the question were about a Sunday?** Fewer commuters, so I would lower the share of autos working from 50% to about 40% (a guess) and get 140,000 autos × 12 × 1.7 ÷ 2 = about 1.4 million people.
- *Business.* **Someone building a ride app asks you for this number. What do you tell them?** That it is today’s pool of auto riders, about 1.8 to 2 million people on a weekday. A new product has to win a share of them, so I would ask what share, and at what price per trip, before saying anything about revenue.

### 2. Daily map-app users in Bengaluru

**Question.** How many people use a map app in Bengaluru on a weekday?

**What this tests.** Splitting a population into layers (adults, phone owners, daily users) and checking against a different count (commuters).

**Think it through.**

1. Clarify: people who open a navigation or map app on a weekday, on any app.
2. Route 1, demand: population 13 million. Adults 70%: 9.1 million. Smartphone owners among adults, 80%: 7.3 million.
3. Of these, use a map app on a given weekday, 40%: 2.9 million. If one app has 80% of that use: 2.3 million.
4. Route 2, from commuters: daily commuters (work and school), guess 5 million. If half navigate with an app on a given day, 2.5 million. Close to 2.9.
5. Limit: 2.9 million is below the smartphone-owner count of 7.3 million, so it can hold.
6. Moves it most: the 40% daily use, because people who know their route do not open the app.

**The answer, said aloud.** “I count people who open any map or navigation app on a weekday. 13 million people, 70% adults is 9.1 million, 80% with smartphones is 7.3 million, and 40% use a map app on a given weekday, so about 2.9 million. If one app holds 80% of that, 2.3 million. As a check, about 5 million people commute daily, and if half use an app that is 2.5 million, close to 2.9. As a limit, 2.9 million is below the 7.3 million smartphone owners, so it can hold. The assumption that moves it most is the 40% daily use.”

**If the interviewer pushes:** “What if it is a weekend?” Reply: “Commuters drop, but leisure trips and tourists use maps more, so I would expect it lower by maybe a quarter and say that is a guess.”

**Why these were chosen.** The demand route is a chain of shares, each easy to guess: adults, smartphone owners, daily users. I chose commuters as the second route because the commuter count does not use the phone-ownership guess, so the two routes are close to independent. The question names a city and a weekday, so I fixed both in step 1 instead of leaving them open. The share who use a map app on a given weekday (40%) is the input I know least, because people who know their route do not open the app; the second route tests exactly that.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why split into adults and then phone owners?** Children and people without a smartphone cannot be daily map-app users, so removing them early keeps the daily-use share a share of a sensible group.
- *Number.* **Where does 40% daily use come from?** A guess. Low 15% (people who know their route), high 70% (heavy drivers and delivery riders); the middle on a multiplying scale is about 32%. I used 40% because phone owners in a big city drive or ride more than the average, and said so.
- *Independence.* **Is the commuter route independent of the first?** Partly. It uses 5 million commuters and half navigating, which does not use the phone-ownership guess. Both use the idea that about half of daily travellers open a map.
- *Scope.* **Does this count one app or all apps?** All apps first (2.9 million). If one app has 80% of that use, it is 2.3 million. I said which I meant at the start.
- *Sensitivity.* **What if the daily share were 25% instead of 40%?** 7.3 million × 0.25 = 1.8 million, a drop of about 37%. That is why it is the input that moves the answer most.
- *Test.* **How would you test the daily share quickly?** Ask 20 people who drive or ride daily whether they opened a map app today, and count, or look at a public estimate of daily active users of a map app in the city.

### 3. Payments by UPI in India per day

**Question.** How many UPI payments happen in India per day?

**What this tests.** Counting events rather than people; using a recalled figure as the independent check; seeing that two routes can share one wrong guess.

**Think it through.**

1. Clarify: count of payments, not people; one day; India.
2. Route 1, users: active users per month, guess 400 million. Payments per active user per month, guess 40. 400 million × 40 = 16 billion a month. 16 billion ÷ 30 = about 530 million a day.
3. Route 2, phones: smartphones in India, guess 750 million. Share that pays by UPI in a given month: 50%, so 375 million. Payments per such person per day: 1.3. 375 million × 1.3 = about 490 million a day.
4. The two routes agree within 10%. Anchor from memory: the body that runs the system (NPCI) published about 23 billion payments in a month in 2026 (approximate; verify the exact figure). That is about 750 million a day.
5. The anchor is about 1.5 times my two routes. The routes agree with each other because they share one guess: payments per active user. At about 55 a month instead of 40, route 1 gives 400 million × 55 = 22 billion a month, about 730 million a day, which matches. I calibrated one input to the anchor and I say so; the answer now rests on one independent check.
6. Limit: 750 million a day over 1.4 billion people is about 0.5 payments per person per day, believable because children and people without phones do not pay.
7. Moves it most: payments per active user per month. Many users pay once a day, a few pay ten times.

**The answer, said aloud.** “I count payments, not people, per day. From users: about 400 million active users making about 40 payments a month is 16 billion a month, so about 530 million a day. From phones: 750 million smartphones, half paying by UPI, 1.3 payments a day, about 490 million. The routes agree within 10%, but they share my guess about how often people pay. As an anchor, I recall the payments body reporting about 23 billion a month this year, approximate, so about 750 million a day. Both my routes are about a third low, so I raise payments per user from 40 to about 55 a month, which gives about 730 million, and I say that I calibrated that one input. As a limit, 750 million is about 0.5 payments per person per day, plausible because children and people without phones do not pay. The assumption that moves it most is payments per user.”

**If the interviewer pushes:** “Are the two routes independent?” Reply: “No, not fully. Both use my guess about how often people pay, which is why they agreed with each other and were both low. The anchor is the independent check.”

**Why these were chosen.** The question asks for payments, not people, so both routes are built from payments per person. They differ in the headcount (active users, smartphones) but share my guess about how often people pay. That is why they agree with each other, and why they can be wrong together. The recalled monthly figure does not use that guess, so it is the check that exposes the error. I said the anchor is approximate and that I would verify it with the body that publishes it.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why two routes if they share a guess?** They differ in the headcount, an uncertain input, and agreeing on it is still a check. The shared guess is how often people pay, so I add an anchor that does not use it.
- *Disagreement.* **Both routes are about a third below your anchor. What do you change?** The one input they share, payments per active user: from 40 to about 55 a month. I say that I calibrated it, and that the answer now rests on one independent check.
- *Anchor.* **What if your recalled monthly figure is wrong?** Then the check loses force. I said approximate, so I would look up the exact monthly figure from the body that publishes it before relying on it. If it were 15 billion a month, my routes would have been right and I would not have calibrated.
- *Unit.* **How many payments per second is that?** 750 million ÷ 86,400 is about 8,700 a second on average.
- *Peak.* **How many per second at the busiest moment?** Payments cluster in the evening and around the start of the month. I would guess a peak of about 3 times, so about 26,000 a second, and size the system for that.
- *Sensitivity.* **What if the average user made 20 payments a month, not 40?** 400 million × 20 ÷ 30 is about 270 million a day, which is why payments per user moves the answer most.

### 4. Students taking the class 10 board exams in India each year

**Question.** How many students take the class 10 board exams in India each year?

**What this tests.** Starting from a birth cohort instead of the population; saying a weak check is weak.

**Think it through.**

1. Births per year about 25 million (approximate). Class 10 students were born about 15 or 16 years ago, so start from 25 million.
2. Share who reach class 10: guess 80%, so 20 million.
3. Share who sit the board exam: 90%, so 18 million.
4. Check: one national board, from memory, has about 2.4 million class 10 students (approximate, verify). If it covers about 13% of all students, total = 2.4 million ÷ 0.13 = about 18 million. Good agreement, but the 13% is also a guess, so the check is weak. Say so.
5. Moves it most: the dropout between birth cohort and class 10.

**The answer, said aloud.** “I start from births, about 25 million a year, since class 10 students were born 15 or 16 years ago. 80% reach class 10, so 20 million, and 90% sit the board, so about 18 million. As a check, one national board has about 2.4 million students; if it covers about 13% of all students, that gives about 18 million. The 13% is itself a guess, so this is a weak check. As a limit, 18 million sitting a year is about 1.3% of 1.4 billion people, a little below the birth cohort of 25 million, which is about 1.8%, and that fits because some never reach class 10. The assumption that moves it most is the share who reach class 10.”

**If the interviewer pushes:** “Why use births and not the population?” Reply: “A grade is one birth year, so births are the natural start. Population would need an age split, which adds a guess.”

**Why these were chosen.** A school grade is one birth year, so births are the natural start and avoid an age split of the whole population. The check is another board’s student count scaled by a share I do not know, so I labelled it weak. I chose to name the dropout between birth and class 10 as the input that moves the answer, because it is the only step that is a large share I know little about, and it is a number someone could look up.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why not start from the population and take 1 in 15?** A grade is one year of births, so using births avoids a guess about the age spread. Using population would add that guess.
- *Number.* **Where does 80% reaching class 10 come from?** A guess based on enrolment falling through school years; low 65%, high 95%, middle about 79%. I would check it against an enrolment report.
- *Check.* **Your check is weak. How would you make it stronger?** Use an independent anchor: the number of students enrolled in class 9 and 10 in India from an education survey, or the state board counts added up. I would say which one I looked up.
- *Unit.* **Is 18 million students or exam seats?** Students who sit the exam in one year. Repeat candidates would add to the seats but not to the students; I assumed none.
- *Sensitivity.* **What if only 70% reached class 10?** 25 million × 0.70 × 0.90 = 15.75 million, about 16 million. That is a drop of 2 million.
- *Business.* **Why would a PM care about this number?** It sizes the audience for a product aimed at exam preparation: about 18 million students a year, which becomes a market once I multiply by the share who would pay.

### 5. Food-delivery orders in Bengaluru on a weekday

**Question.** How many food-delivery orders are placed in Bengaluru on a weekday?

**What this tests.** Two routes from opposite sides (households and riders), and noticing double counting.

**Think it through.**

1. Clarify: orders, not people; weekday; all apps combined.
2. Demand down: 13 million ÷ 4 people per household = 3.25 million households. Share ordering on a given weekday: guess 12%, so 390,000 households. Orders per ordering household: 1.3. 390,000 × 1.3 = about 510,000 orders.
3. Supply up: active delivery riders on a weekday, across apps, guess 50,000. Orders per rider per day: 12. 50,000 × 12 = 600,000 orders.
4. Check: routes differ by 15%. I would say about 5 to 6 lakh orders a day, range 3 to 6 lakh. Limit: 5 lakh orders is about 1 order per 6 households a day, believable.
5. Moves it most: the number of riders, since a rider also carries orders for more than one app. If riders were double-counted across apps, supply is lower.

**The answer, said aloud.** “Orders, not people, weekday, all apps. Demand: 3.25 million households, 12% ordering on a weekday, 1.3 orders each, about 510,000 orders. Supply: 50,000 riders at 12 orders a day is 600,000. The two are within 15%, so I would say about 5 to 6 lakh orders a day. As a limit, 510,000 orders over 13 million people is one order for every 25 people on a weekday, plausible. The number I trust least is the rider count, because riders work for several apps and I may be double-counting.”

**If the interviewer pushes:** “What would you look up first?” Reply: “The rider count from a company statement or a news report, because it is the least certain input and it moves the supply route most.”

**Why these were chosen.** Orders are placed by households and carried by riders, so the two routes start from different ends and do not share an input. The rider count is the input I trust least, because one rider can work for several apps, which could double count; I said that in the spoken answer so the interviewer sees that I know the weak point. I used households because the first guess about who orders is simpler for a home than for an individual.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why households and not people?** A food order is usually placed for a household, and counting people would need a guess about how many in each home order. Households make the share of ordering homes the single guess.
- *Number.* **Where does 12% of households ordering on a weekday come from?** A guess. Low 4%, high 35%; the middle on a multiplying scale is about 12%. I would test it against a company’s published order count if I could find one.
- *Independence.* **Are the two routes independent?** Yes. One uses households and a share; the other uses riders and orders per rider. They share only the city, so a 15% agreement means something.
- *Disagreement.* **What if the supply route gave 1.2 million?** That is about 2.4 times the demand figure. I would suspect the rider count: if each rider works for two apps and I counted both, the real number of riders is half, giving 600,000 orders. I would say I corrected one input.
- *Peak.* **When is the peak, and how big is it?** Lunch and dinner. If about 60% of orders fall in a 4-hour window, that is 510,000 × 0.6 ÷ 4 = about 77,000 an hour, against an average of about 21,000 an hour over 24 hours.
- *Test.* **What would you look up first?** The rider count, from a company statement or a news report, because it is the least certain input.

## Examples 6 to 10: Google-scale volumes

These carry big numbers, so the discipline is units and powers of ten. Write 1 billion as 10^9 and check the exponent at the end. The anchors are approximate; the last section lists each one with the date I checked it and says which to verify. Examples 3, 6, 8 and 10 were corrected on Dec 28 because the anchors they used had gone stale (search volume, payment volume, the share of a webmail service).

### 6. Web searches per day from India

**Question.** How many web searches are made from India per day?

**What this tests.** Units and powers of ten at large scale; an anchor from the company that runs the product, and a limit against the population.

**Think it through.**

1. Clarify: count of searches, not users; on all search engines unless told otherwise; one day.
2. Internet users in India: about 950 million active users (a survey figure I recall, approximate; verify). Search on a given day: 70% = 665 million.
3. Searches per such person per day: 4 (guess). 665 million × 4 = 2.66 billion per day.
4. Check: Google said in 2025 that it sees more than 5 trillion searches a year, about 14 billion a day (approximate; verify). If India is about 17% of the world’s internet users (950 million of roughly 5.5 billion, approximate) and searches like the average user, that is 17% × 14 billion = about 2.4 billion. Mine is 2.7 billion: about 10% higher. The anchor covers the largest engine only and mine counts all engines, so a small gap in that direction is expected.
5. Limit: 2.7 billion ÷ 1.4 billion people is about 1.9 searches per person per day, including infants, so the heavy users must do many more. Fine.
6. Moves it most: searches per user per day.

**The answer, said aloud.** “Searches, not users, one day, all engines. About 950 million active internet users in India, approximate; 70% search on a given day, so 665 million, at 4 searches each: about 2.7 billion a day. As an anchor, Google said in 2025 it sees more than 5 trillion searches a year, about 14 billion a day, approximate. If India is about 17% of the world’s internet users and searches like the average user, that is about 2.4 billion, within about 10% of mine. As a limit, 2.7 billion over 1.4 billion people is about 1.9 searches a person a day, plausible because many people do not search. The assumption that moves it most is searches per user per day.”

**If the interviewer pushes:** “Why 4 searches?” Reply: “A guess. I would test it by asking ten people to count their searches today and see the spread, because a few heavy users move the average.”

**Why these were chosen.** Searches are counted per search, not per user, so the route multiplies internet users by a share who search on a day and by searches per person. I chose Google’s own published yearly figure for the check because it comes from the company and I can state its date; I scale it by India’s share of the world’s internet users, which is a second guess and I say so. The limit (searches per person across the whole population) costs one division. Searches per user is the input that moves the answer most, so the test I propose is a short count.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from internet users and not from the population?** Search needs a connection, so internet users are the group that can do it. Starting from 1.4 billion people would add a share-online guess.
- *Number.* **Why 4 searches per person per day?** A guess: low 1, high 15; the middle on a multiplying scale is about 4. The distribution is skewed, so a few heavy users move the average.
- *Anchor.* **What if you do not remember the worldwide figure?** I would say so and use the limit only: 2.7 billion a day is about 1.9 per person, which is plausible. I would not invent an anchor.
- *Disagreement.* **What if India’s share of searches were a tenth, not 17%?** A tenth of 14 billion is 1.4 billion, about half of mine. I would test searches per user first: at 2 a day, 665 million × 2 = 1.33 billion, which would match.
- *Unit.* **Are these searches or sessions?** Searches. A session holds several searches, so sessions would be a smaller figure.
- *Business.* **What would a PM do with this?** Check that a feature for India has enough traffic to measure. 2.7 billion a day means even 0.01% of searches is about 270,000 a day, a measurable sample.

### 7. Storage for video uploaded in one day

**Question.** How much storage does one day of video uploads need?

**What this tests.** Chaining units (hours per minute to gigabytes per day) and a powers-of-ten check.

**Think it through.**

1. Clarify: new uploads only; storing the original plus encoded copies; per day.
2. Anchor (recalled from a company statement some years ago, approximate; verify): over 500 hours of video uploaded every minute.
3. 500 hours/min × 60 min = 30,000 hours per hour. × 24 hours = 720,000 hours per day.
4. Storage per hour: original about 2 GB (guess), plus encoded copies at roughly 1.5 times that, so about 5 GB per hour in total.
5. 720,000 hours × 5 GB = 3.6 million GB = 3.6 petabytes per day. Per year: 3.6 × 365 = about 1,300 PB = 1.3 exabytes.
6. Check exponents: 7.2 × 10^5 × 5 = 3.6 × 10^6 GB; 10^6 GB = 1 PB, so 3.6 PB. Correct.
7. Limit: a few petabytes a day is large for one company but in the range of the biggest storage operators.
8. Moves it most: GB per hour. Resolution mix shifts it by 3 to 5 times.

**The answer, said aloud.** “New uploads only, originals plus encoded copies, per day. I recall over 500 hours uploaded per minute, approximate. 500 times 60 is 30,000 hours per hour, times 24 is 720,000 hours a day. At about 5 GB per hour including copies, that is 3.6 million GB, or 3.6 petabytes a day, about 1.3 exabytes a year. As a check on the exponent, 7.2 times 10 to the 5, times 5, is 3.6 times 10 to the 6 GB, which is 3.6 PB. As a limit, 3.6 petabytes a day is large but within the range of the biggest storage operators. The number that moves it most is GB per hour, which depends on resolution.”

**If the interviewer pushes:** “Do you need to store every copy?” Reply: “Possibly not. If copies are made on demand I would cut it to the original plus popular ones, so I would ask what the product does.”

**Why these were chosen.** The anchor is a recalled company statement, so the route is a chain of conversions, and the chain is where errors hide, which is why I wrote the exponent check as a separate line. Gigabytes per hour is the input that moves the answer most because it depends on resolution; I included copies in it because the question says storage, not upload size. The limit (a few petabytes a day is large but plausible) is a check on the exponent.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **Why does 500 hours per minute become 30,000 hours per hour?** 500 hours of video arrive every minute, and an hour has 60 minutes: 500 × 60 = 30,000 hours of video per clock hour.
- *Number.* **Why 2 GB per hour for the original?** A guess for a mix of resolutions: low 0.5 GB for low-quality phone video, high 8 GB for high quality; the middle is 2 GB. Resolution mix shifts the answer by 3 to 5 times.
- *Change.* **What if copies are made only when someone watches?** Storage per day falls toward the original only: 720,000 hours × 2 GB = 1.44 PB. The answer depends on the product choice, so I would ask.
- *Check.* **How else could you check the storage per year?** At 3.6 PB a day for 365 days is about 1,300 PB, 1.3 exabytes a year. If a large storage operator holds tens of exabytes in total, one year of video is a few percent of that, which is plausible. I would say the tens of exabytes is a guess.
- *Peak.* **Does the peak matter for storage?** Not for how much is stored, but it matters for upload bandwidth at the busiest hour, which could be 1.5 to 2 times the average.
- *Test.* **What would you verify first?** The recalled 500 hours per minute, since the whole chain scales with it.

### 8. Emails received per day in a webmail service

**Question.** How many emails does a large webmail service receive per day?

**What this tests.** A skewed average (a few heavy users) and a top-down check from a worldwide figure and a share.

**Think it through.**

1. Clarify: messages delivered to inboxes, including spam, per day; the service’s users only.
2. Users: about 1.8 billion monthly active accounts (a widely reported figure, approximate). Active on a given day: 50%, so 900 million.
3. Messages received per active account per day: 100, including promotions and spam (guess; a business user is often said to receive over 100 a day, approximate). 900 million × 100 = 90 billion per day.
4. Check: industry estimates put all email worldwide at about 330 to 375 billion messages a day (approximate; verify, and I am not sure whether the estimate counts each message once or once per recipient). If this service carries about 30% of it (a third-party estimate of its share, approximate), that is about 100 to 110 billion. Mine is 90 billion, about 10 to 20% lower.
5. Limit: 90 billion is about a quarter of 350 billion, believable for the largest service.
6. Moves it most: messages per account per day. Most accounts are quiet and a few receive hundreds.

**The answer, said aloud.** “Messages delivered, including spam, per day. About 1.8 billion monthly active accounts, approximate; half active on a day, 900 million; 100 messages each, a guess: 90 billion a day. As an anchor, I recall industry estimates of 330 to 375 billion emails a day worldwide, approximate, and I am not sure how they count recipients. If the service carries about 30% of that, a third-party figure, that is 100 to 110 billion, within 20% of mine. As a limit, 90 billion is about a quarter of the world total, which the largest service could reach. The assumption that moves it most is messages per account per day.”

**If the interviewer pushes:** “Isn’t the average misleading?” Reply: “Yes. A few accounts get hundreds and most get few. For a total the average is fine, but for server design I would look at the heavy accounts.”

**Why these were chosen.** Email is received per account, so the route is accounts × share active × messages. I included spam on purpose because the service receives it and the question asks what it receives. The anchor is the worldwide daily email count times the service’s share of it, and both of those are recalled estimates, so I say approximate and say I am unsure how the worldwide figure counts recipients. I say that the average is fine for a total but misleading for design, which is the follow-up an interviewer is most likely to ask.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from accounts and not from the world total?** Accounts is the direct count of this service’s inboxes. The world total times a share is my second route.
- *Number.* **Why 100 messages per active account?** A guess that includes promotions and spam: low 20, high 500; the middle on a multiplying scale is 100. Most accounts receive fewer; a few receive hundreds.
- *Unit.* **Is this emails or inbox deliveries?** Deliveries to inboxes, including spam that is delivered. Mail blocked before delivery is not counted. Say which you mean.
- *Business.* **Which number does a spam team care about?** The share of the 90 billion that is spam. If about half, that is 45 billion a day, about 520,000 a second on average.
- *Sensitivity.* **What if it were 50 per account?** Half: 45 billion a day, which would be well under the 100 billion the share route gives.
- *Check.* **How else would you express the total?** Per second: 90 billion ÷ 86,400 is about 1.04 million a second on average, which is the figure Example 26 builds on.

### 9. Photos and videos backed up per day

**Question.** How many photos and videos are backed up to a photo service per day?

**What this tests.** A limit check that rejects your own answer.

**Think it through.**

1. Clarify: items added to a photo service per day; one service; including videos.
2. Users with backup on: 1 billion (guess). Active on a given day: 40%, so 400 million. Items added per active user: 2.5. 400 million × 2.5 = 1 billion per day.
3. Check (the limit route): an industry estimate I recall puts photos taken worldwide at 1.5 to 2 trillion a year (approximate; verify). That is 4 to 5 billion a day. My 1 billion is 20 to 25% of that: possible for the largest service, not for a small one.
4. If I had said 3 billion a day, one service would hold 60 to 70% of all photos taken on earth, and I would reject my own answer. That is what a limit check does.

**The answer, said aloud.** “One service, photos and videos, per day. A billion users with backup on, 40% active on a day, 2.5 items each: about a billion a day. As a limit check, I recall about 1.5 to 2 trillion photos taken worldwide a year, so 4 to 5 billion a day. A billion is 20 to 25% of that, possible for the largest service. If I had gotten 3 billion, I would reject my answer, because one service would hold most of the world’s photos. As a second check, a billion a day over a billion users is about one item per user per day, believable for phones that photograph often. The assumption that moves it most is the share of users active on a given day.”

**If the interviewer pushes:** “What if your limit number is wrong?” Reply: “Then the check loses force, so I would say it is approximate and I would treat it as a sanity bound, not a proof.”

**Why these were chosen.** The limit check does the work here: a worldwide photo count tells me that 3 billion a day would be most of the world’s photos, so I reject my own number. I chose users with backup on, because a photo service counts items added, not photos taken. The input that moves the answer is the share of users active on a given day, which I do not know and which falls between a few percent and most.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from users with backup on?** They are the group whose photos reach the service; photos taken but not backed up do not count.
- *Number.* **Why 2.5 items per active user?** A guess: low 1 on quiet days, high 10 on trip days; the middle is about 3, and I used 2.5. The distribution is skewed by trips and events.
- *Limit.* **What if your limit figure is wrong by half?** If worldwide photos are 1 trillion a year, that is 2.7 billion a day and 1 billion is 37%, which is still possible for the largest service. The limit loses some force but does not flip.
- *Storage.* **How much storage is a billion items a day?** At about 3 MB per item (guess; videos are much larger) that is 3 petabytes a day. Video would raise it a lot, so I would split photos and video.
- *Change.* **What changes if the service adds free storage limits?** Fewer users would keep backup on; I would lower the share with backup on and say it is a guess.
- *Test.* **How would you test the share active?** Ask for a company statement on daily active users, or ask 20 people whether they uploaded anything yesterday.

### 10. Directions requests per day in a maps app

**Question.** How many directions requests does a maps app handle per day, and per second?

**What this tests.** Average against peak, and per second against per day.

**Think it through.**

1. Clarify: requests, average and peak.
2. Monthly users: 1 billion (guess). Using navigation on a given day: 30%, so 300 million. Requests per such user: 1.2. 300 million × 1.2 = 360 million per day.
3. Per second on average: 360,000,000 ÷ 86,400 = about 4,200.
4. Peak: traffic clusters at commute times, so peak is about 3 times average: about 12,500 per second.
5. Servers must be sized for the peak, not the average: 12,500 per second.
6. Limit: if each request needed 0.2 CPU-seconds (guess), I would need 12,500 × 0.2 = 2,500 CPU cores busy at peak, which is a modest fleet, so the number is believable.
7. Moves it most: the peak-to-average ratio.

**The answer, said aloud.** “Requests per day, then per second at peak. A billion monthly users, 30% using navigation on a day, 1.2 requests each: 360 million a day. Divided by 86,400 seconds, about 4,200 a second on average. Traffic clusters at commutes, so peak is about 3 times: 12,500 a second, which is what servers are sized for. As a limit, if each request used 0.2 CPU-seconds, that is 2,500 cores at peak, a modest fleet, so the number is believable. As an outside check, Google’s 2025 statement of more than 5 trillion searches a year is about 160,000 searches a second on average, approximate, so 12,500 a second for directions is under a tenth of that, believable. The assumption that moves it most is the peak-to-average ratio.”

**If the interviewer pushes:** “Why 3 times?” Reply: “A guess. Commutes bunch two or three hours into one morning and one evening peak. I would check by looking at one day of real hourly traffic.”

**Why these were chosen.** The question asks per day and per second, so the answer has two numbers and a peak factor, because capacity is sized for the peak. The CPU-core line is a limit check: if the answer implied a very large fleet it would be suspect. The search comparison is an anchor from Google’s own published yearly figure, with its date said. The peak-to-average ratio is a guess that moves everything downstream, so I name it.

**Follow-ups the interviewer could ask, with answers.**

- *Peak.* **Why is the peak 3 times the average?** A guess. Navigation clusters in two commute windows. If 60% of daily requests fall in two 3-hour windows, each window has 30% in 3 hours, or 10% an hour, against 4.2% an hour for the average: about 2.4 times. I rounded to 3 to cover busier days.
- *Unit.* **Why divide by 86,400?** Seconds in a day: 24 × 60 × 60. 360 million ÷ 86,400 is about 4,200 a second.
- *Number.* **Why 30% of users on a given day?** A guess for a navigation tool that people open for trips they are unsure of. Low 10%, high 60%; the middle is about 25%, and I used 30%.
- *Check.* **How else could you check 12,500 a second?** Compare with a larger service: Google’s statement of more than 5 trillion searches a year is about 158,000 a second on average, so 12,500 is about 8% of that. Directions are a narrower use than search, so under a tenth is plausible.
- *Change.* **What changes if each request is heavier?** The core count scales: at 1 CPU-second per request, 12,500 requests a second need 12,500 cores, five times more.
- *Test.* **How would you test the peak factor?** Look at one day of hourly traffic for a similar product and divide the busiest hour by the average hour.

## Examples 11 to 15: physical things and markets

Here the route is usually supply (count the things and what each does) against demand (count the people and what each needs). Using both is the best check. Examples 11 and 12 were corrected on Dec 28 with the current counts of fuel outlets and cash machines.

### 11. Petrol pumps in India

**Question.** How many petrol pumps (fuel outlets) are there in India?

**What this tests.** Demand against supply for physical things, and calibrating one input with a recalled anchor while saying so.

**Think it through.**

1. Clarify: retail outlets selling petrol or diesel to the public; the count at one point in time.
2. Demand route: vehicles. Two-wheelers about 200 million (approximate), cars and light vehicles about 40 million, others (trucks, buses, tractors) about 10 million. Total roughly 250 million vehicles.
3. How often does a vehicle refuel? Two-wheelers every 10 days (36 a year), cars every 7 days (52 a year). Weighted, call it about 40 refuels a year per vehicle. 250 million × 40 = 10 billion refuels a year.
4. One outlet serves: 2 dispensers working about 12 hours a day, 1 vehicle every 3 minutes at each dispenser = 20 vehicles an hour per dispenser. 20 × 12 × 2 = 480 refuels a day if busy all day. Realistically utilisation is about 25%, so about 120 a day, 44,000 a year.
5. Outlets = 10 billion ÷ 44,000 = about 227,000. That is high.
6. Route 2, supply anchor from memory: about 100,000 fuel outlets (the oil ministry’s planning cell reported 100,266 at the end of November 2025; approximate, verify). My demand route is about 2.3 times too high. Why? Likely the share of vehicles that refuel often is too high (many two-wheelers only add a litre or two) and utilisation per outlet is higher than 25%. If utilisation is 60%, one outlet serves about 105,000 a year and outlets = 10 billion ÷ 105,000 = about 95,000.
7. Moves it most: utilisation of an outlet. I would say that is the thing I cannot get from first principles and I would call it out.

**The answer, said aloud.** “Retail outlets, now. Demand: roughly 250 million vehicles, about 40 refuels a year each, 10 billion refuels a year. One outlet with two dispensers could serve about 480 vehicles a day if busy, so at 25% utilisation about 44,000 a year, giving about 230,000 outlets, which is too high. As an anchor I recall about 100,000 outlets, approximate. The gap tells me my utilisation is too low; at about 60% I get about 95,000, which fits. I say openly that I calibrated one input to the anchor, so the answer rests on one independent check. As a limit, 100,000 outlets for 250 million vehicles is 2,500 vehicles an outlet, believable. So my answer is about 100,000, and the assumption that moves it most is utilisation.”

**If the interviewer pushes:** “Isn’t it cheating to adjust after seeing the anchor?” Reply: “I would say openly that I used the anchor to calibrate one assumption. It is fine as long as I say it, and I would flag the number as supported by only one independent check.”

**Why these were chosen.** Both routes are needed here: the demand route (vehicles × refuels) gives a number far above the recalled count, and the size of that gap is itself the finding. I chose utilisation as the input to adjust because it is the one I cannot get from first principles, and adjusting it is honest only if I say so aloud. I count outlets, which is a stock, so the period is one point in time and not a year.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from vehicles and not from people?** Vehicles are what consume fuel; one person may own several or none, so people would add a guess about vehicles per person.
- *Number.* **Where do 40 refuels a year per vehicle come from?** Two-wheelers refuel about every 10 days (about 36 a year) and cars about every 7 days (about 52 a year). Two-wheelers dominate the count, so the weighted figure is near the low end: about 40.
- *Disagreement.* **Your first answer was more than twice the recalled count. Why trust your fix?** I do not fully. The fix changed one input, utilisation from 25% to 60%, and lands on the anchor. Fewer refuels per vehicle (many two-wheeler fills are small) would work the same way. So two guesses could be off, and I say the answer rests on the anchor.
- *Anchor.* **What if the real count were 60,000 outlets?** Then each outlet serves 10 billion ÷ 60,000 = about 167,000 refuels a year, or 457 a day, against a busy-all-day capacity of 480. That is 95% utilisation, which is implausible, so I would conclude my refuel frequency is too high and cut it first.
- *Change.* **What if 20% of two-wheelers became electric?** 20% of 200 million is 40 million vehicles, each refuelling about 36 times a year: 1.44 billion fewer refuels, about 14% of 10 billion. Outlets needed fall by about 14%, from 95,000 to about 82,000.
- *Business.* **A charging company asks if fuel outlets can host chargers. What do you say?** About 100,000 sites is the upper bound of that plan. I would ask what share have space and a power connection before using the number.

### 12. Cash machines in Bengaluru

**Question.** How many cash machines are there in Bengaluru?

**What this tests.** Scaling a national figure to a city, and reasoning about a density multiple.

**Think it through.**

1. Clarify: machines installed in the city, at one point in time; not the number of banks.
2. Anchor: India has about 2.1 lakh cash machines (RBI data show about 2.09 lakh in March 2026, down from about 2.19 lakh in March 2024; approximate, verify), for about 1.4 billion people: about 1 per 6,700 people.
3. Bengaluru is richer and more urban than average, so maybe twice the density: 1 per 3,350 people.
4. 13 million ÷ 3,350 = about 3,900.
5. Route 2, usage: cash withdrawals have dropped as UPI grew. Say 1 in 3 people withdraw cash once a week: 13 million ÷ 3 = 4.3 million withdrawals a week. One machine serves about 150 withdrawals a day = 1,050 a week at moderate use. 4.3 million ÷ 1,050 = about 4,100.
6. The routes agree (3,900 and 4,100). The range is 3,000 to 5,000 and I would say about 4,000, with a wide range because the density multiple is a guess.
7. Moves it most: the density multiple, whether Bengaluru is 1.5 or 3 times the national average.

**The answer, said aloud.** “Machines in the city now. As an anchor, I recall about 2.1 lakh in India, approximate, for 1.4 billion people, about 1 per 6,700. Bengaluru is richer and more urban, so say twice the density, 1 per 3,350. 13 million divided by 3,350 is about 3,900. As a second route, a third of people withdraw cash weekly, 4.3 million withdrawals a week, and one machine serves about 1,050 a week, giving about 4,100. So about 4,000, with a range of 3,000 to 5,000. The density multiple moves it most.”

**If the interviewer pushes:** “Is UPI shrinking this number?” Reply: “Yes. As I recall, the national count has been falling, from about 2.19 lakh in March 2024 to about 2.09 lakh in March 2026, approximate. So my number may be a little high for the future, and I would watch withdrawals per machine.”

**Why these were chosen.** I start from the ratio route because I recall a national count and that is the firmest input available. The density multiple (Bengaluru against the national average) is a guess and I flagged it. The usage route is the second route because it does not use the national figure at all. I give a wide range because the multiple could be 1.5 or 3.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why scale down from India’s figure?** It is the only count I recall. Building the city number from scratch would need a guess for every input.
- *Number.* **Why twice the national density?** A guess. Low 1.2 times (a richer, more urban city by a little), high 4 times (banks cluster in business districts); the middle on a multiplying scale is about 2.2, and I used 2.
- *Number.* **Where do 150 withdrawals a day per machine come from?** A guess for moderate use: a machine open about 16 hours serves about 9 or 10 people an hour.
- *Sensitivity.* **What if the density were 3 times the national average, or 1.5 times?** At 3 times, 1 machine per 6,700 ÷ 3 = about 2,230 people gives 13 million ÷ 2,230 = about 5,800. At 1.5 times, 1 per about 4,470 gives about 2,900. So the range is about 3,000 to 6,000, which is why the multiple moves the answer most.
- *Change.* **Cash use is falling. What does that do to your usage route?** If only a quarter of people withdraw weekly, 13 million ÷ 4 = 3.25 million withdrawals a week ÷ 1,050 = about 3,100 machines. So the second route falls, and I would say that my number is likely a little high for the future.
- *Scope.* **Machines or locations?** Machines. A location such as a branch lobby may hold more than one; at about 1.3 machines per location, 4,000 machines would be about 3,100 locations.

### 13. Electric two-wheelers sold in India per year

**Question.** How many electric two-wheelers are sold in India in a year?

**What this tests.** A flow (units sold in a year) against a stock, a share calibrated with a recalled registration figure, and a range from one uncertain share.

**Think it through.**

1. Clarify: new units sold (registered), one calendar year, electric two-wheelers (scooters and motorbikes).
2. Anchor: total two-wheelers sold in India about 18 to 20 million a year (approximate; verify). Take 19 million.
3. Share that is electric: guess 5% (it has been rising). 19 million × 0.05 = 950,000, about 1 million.
4. Route 2, replacement: about 200 million two-wheelers on the road, replaced every 10 years = 20 million a year, matching sales. This confirms the total, not the electric share.
5. Anchor for the electric part: registration data (the government’s Vahan system) show about 1.3 million electric two-wheelers in calendar 2025, about 6% of about 20 million two-wheelers, and about 2 million in the first eleven months of 2026, with the share near 8% early that year (approximate; verify). My 950,000 is about 30% below the 2025 figure, so my 5% was a little low. At 6.5% I get 19 million × 0.065 = about 1.2 million, within 10% of 1.3 million. I calibrated the share to the anchor and I say so.
6. Sensitivity: at 3% it is 570,000; at 8%, 1.5 million. So the range before calibration is 0.6 to 1.5 million.
7. Moves it most: the electric share, which is rising fast. I would look up one recent month of registrations to calibrate.

**The answer, said aloud.** “New units, one year. Total two-wheeler sales are about 19 million a year, approximate. If electric is about 5%, that is about 950,000. As a second route, replacement logic gives the same total: about 200 million on the road, replaced every 10 years, about 20 million a year, though that checks the total and not the electric share. As an anchor, I recall registration data showing about 1.3 million electric two-wheelers in 2025, about 6% of sales, approximate, so my 5% was a little low; at 6.5% I get about 1.2 million, within 10%, and I say that I calibrated the share. The range at 3% to 8% is 0.6 to 1.5 million, so the electric share, which has been rising, moves it most, and I would look up recent registrations to pin it.”

**If the interviewer pushes:** “Is it cheating to adjust the share after seeing the anchor?” Reply: “It is fine if I say so. I used the anchor to calibrate one input, and I would still call the answer a range, because the share has been moving from year to year.”

**Why these were chosen.** This is a flow question, so I start from total sales and a share. The replacement route confirms the total, not the share, so the electric share would stay a single guess; that is why I add a recalled registration figure, which does not use my share at all. It shows my 5% was a little low, so I raise the share and say so. I named a concrete test (one month of registrations) because it is cheap and it pins the one uncertain input.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from total two-wheeler sales?** Sales is a flow of units, and the total is a figure I recall. Households would need a guess for how often a household buys a two-wheeler.
- *Independence.* **Is the replacement route independent?** It checks the total of about 20 million, not the electric share. The share stays one guess, so the registration figure is the check that supports the share.
- *Number.* **Why 5% to begin with?** A guess for a share that has been rising: low 2%, high 10%, middle about 4.5%; I used 5%. The recalled figure for 2025 is about 6%, so I moved to 6.5% and said that I calibrated.
- *Sensitivity.* **What if the share were 8%?** 19 million × 0.08 = 1.52 million. That is about the share reported in early 2026, so it is the right case for the current year, not for 2025.
- *Business.* **A battery supplier wants demand in energy. What would you give?** At about 3 kWh per vehicle (a guess), 1.2 million vehicles need about 3.6 million kWh, or about 3.6 GWh a year.
- *Change.* **What if a subsidy ended?** The price gap to a petrol scooter widens, so I would lower the share to 3% and get 570,000. I would call that a scenario, not a forecast.

### 14. Market size for a tutoring app in India

**Question.** How big is the market for an online tutoring app for school students in India, in rupees per year?

**What this tests.** Market size in rupees, and the lakh and crore unit trap.

**Think it through.**

1. Clarify: paid spend per year on online tutoring, school students, classes 6 to 12. Rupees per year.
2. Students in classes 6 to 12: about 150 million (guess; verify).
3. Share with a smartphone or internet at home: 50% = 75 million.
4. Share who would pay for tutoring: 15% = 11.3 million.
5. Spend per paying student per year: ₹10,000 (guess). 11.3 million × ₹10,000 = ₹113 billion = ₹11,300 crore. (1 crore = 10 million, so ₹113 billion ÷ 10 million = 11,300 crore.)
6. Unit check: 113 billion rupees is 11,300 crore, not 113 crore.
7. An entrant that wins 5% of the paying students: 5% × ₹11,300 crore = ₹565 crore a year.
8. Check: ₹565 crore for a new product is a large number, so I would hold the 5% as an aspiration and show a range of 1% to 5%: ₹113 to 565 crore.
9. Moves it most: share who would pay for tutoring; it multiplies everything.

**The answer, said aloud.** “Paid spend per year, classes 6 to 12. About 150 million students, half with a device and internet, 75 million, 15% willing to pay, 11.3 million, at about ₹10,000 a year: about ₹11,300 crore. A new entrant capturing 1% to 5% gets ₹113 to 565 crore. I would be careful with units, so: 11.3 million times 10,000 is 113 billion rupees, which is 11,300 crore. As an outside check, one market report puts online tutoring revenue in India at about 550 million dollars for 2024, about ₹4,600 crore, approximate; verify. Mine is about 2.5 times that, so my 15% willing to pay is probably high; at 6% I would get about ₹4,500 crore. As a limit, spread over all 150 million students my figure is about ₹750 a student a year. The willingness to pay moves it most, and I would test it with a price survey.”

**If the interviewer pushes:** “Is this market or revenue?” Reply: “Market spend. A single company’s revenue would be its share of it, and early on that share is small.”

**Why these were chosen.** A market-size answer is a chain of shares ending with a price, so every share is a separate guess and I list them all. I write the entrant’s share separately because market and revenue are different things. The recalled market report is the anchor; when my number is 2.5 times higher I lower the willingness-to-pay share and say that I calibrated it. I wrote the unit check in a line of its own because lakh and crore mistakes are the usual way to lose points here.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **How many lakh crore is ₹11,300 crore?** 1 lakh crore is 100,000 crore, so 11,300 crore is 0.113 lakh crore.
- *Number.* **Where does ₹10,000 a year per paying student come from?** A guess: about ₹800 a month for a year is ₹9,600, which I rounded to ₹10,000.
- *Disagreement.* **Your market is about 2.5 times the report. Which input gives?** Willingness to pay, because 15% is a high share. At about 6% the market falls to about ₹4,500 crore, close to the report. The price could also be lower than ₹10,000, and I would say which input I changed.
- *Scope.* **Is this the market or the part your product could serve?** It is the whole spend. The serviceable part is what my product could reach in language, device and city. I would multiply by that share, a guess, and say so.
- *Business.* **What would an entrant earn at 1%?** 1% of 11.3 million paying students is 113,000 students, at ₹10,000 each that is about ₹113 crore a year.
- *Change.* **What if the price per student halves to ₹5,000?** With the same number of payers the market halves to about ₹5,650 crore. More students may pay at a lower price, but how many more is a guess, so I would test it with a price experiment.

### 15. Cups of tea and coffee in Bengaluru per day

**Question.** How many cups of tea or coffee are drunk in Bengaluru in a day?

**What this tests.** Splitting one figure into where it is consumed, and choosing which part the product cares about.

**Think it through.**

1. Clarify: cups, from any source (home, cafe, office), one day.
2. People who drink tea or coffee: 13 million × 0.6 = 7.8 million (60% of all people, kids included).
3. Cups per drinker per day: 2.5. 7.8 million × 2.5 = 19.5 million cups a day.
4. Not all of these are bought outside the home. If the average drinker buys 0.9 cups a day outside: 7.8 million × 0.9 = about 7 million. So about a third of the 19.5 million cups are bought outside the home.
5. Route 2, from supply: cafes, tea stalls and offices serving drinks, say 40,000 outlets × 175 cups a day = 7 million. Matches the bought-outside figure.
6. Moves it most: cups per drinker per day.

**The answer, said aloud.** “Cups from any source, one day. 13 million people, 60% drink tea or coffee, 7.8 million, 2.5 cups each: about 19.5 million. A third of them, about 7 million, are bought outside the home. As a check, about 40,000 tea stalls, cafes and office canteens serving about 175 cups each also gives about 7 million. As a limit, 19.5 million cups over 13 million people is 1.5 cups a person a day, plausible. The assumption that moves it most is cups per drinker per day.”

**If the interviewer pushes:** “Which number would your product care about?” Reply: “If the product is a cafe app, the 7 million bought outside; if it is a home-brewing product, the full 19.5 million. I would ask which before computing.”

**Why these were chosen.** The question says drunk, not sold, so the total includes home cups, and I split off the bought-outside part in step 4 because that is the part a supply route can check. I ask which part the product needs because a cafe app and a home-brewing product need different numbers. I use outlets × cups as the second route because it is the only route that does not use my guess about cups per drinker.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why include cups made at home?** The question says drunk, and most of the 19.5 million cups are made at home.
- *Number.* **Why 60% of people drink tea or coffee?** A guess across all ages: children drink less. Low 40%, high 80%; the middle is about 57%; I used 60%.
- *Check.* **Where do 175 cups per outlet come from?** A guess: a busy stall sells about 300 a day and a small cafe or office pantry about 100. Weighted 40% busy and 60% small, that is 180, so about 175.
- *Sensitivity.* **What if drinkers had 2 cups and not 2.5?** 7.8 million × 2 = 15.6 million cups a day, 20% fewer.
- *Business.* **A cafe app wants to know its ceiling. What do you give?** The 7 million cups bought outside. If an app could reach 10% of those, that is 700,000 cups a day.
- *Change.* **What happens on a weekend?** Cups at home rise and cups bought at offices fall. I would lower the bought-outside figure by about 20% (a guess) to about 5.6 million.

## Examples 16 to 20: time, money and capacity

These are the estimates you do on the job: how long, how much, how many people or servers. The same six steps apply; the units are weeks, rupees and machines.

### 16. How long to build an expense-tracking app

**Question.** How long would a team of 3 engineers take to build a simple expense-tracking app for phones, first version?

**What this tests.** Splitting a build into pieces, dividing by people, and allowing for friction.

**Think it through.**

1. Clarify: first version means add expense, categories, monthly summary, sign-in; one platform; design is done.
2. Split into pieces and give each an engineer-week count (one engineer working one week):
   - Sign-in and accounts: 3
   - Add and edit expense screens: 4
   - Categories and storage: 3
   - Monthly summary and charts: 4
   - Testing and fixes: 6
   - Release set-up and store review: 2
   - Slack for what I forgot: 2
3. Total: 3 + 4 + 3 + 4 + 6 + 2 + 2 = 24 engineer-weeks.
4. Three engineers: 24 ÷ 3 = 8 calendar weeks if they work fully in parallel.
5. Parallel work is never perfect (waiting on each other, meetings). Say 80% efficient: 8 ÷ 0.8 = 10 weeks.
6. Check against a second route: similar small apps I have seen take about 2 to 3 months for a small team. 10 weeks is in that range.
7. Moves it most: testing and fixes, because it is the piece I know least about. I would say “8 to 10 weeks”.

**The answer, said aloud.** “First version means add expense, categories, monthly summary and sign-in, design done. I split it: sign-in 3 engineer-weeks, add-expense 4, categories and storage 3, summary 4, testing 6, release 2, slack 2. That is 24 engineer-weeks. Three engineers is 8 weeks in perfect parallel, and about 10 with real-world friction. As a second route from experience, small apps like this usually take 2 to 3 months, so it fits. As a floor, three engineers cannot do 24 engineer-weeks in under 8 weeks, so 10 is that floor plus friction. Testing is the piece I am least sure of, and it moves the answer most.”

**If the interviewer pushes:** “What if one engineer leaves?” Reply: “24 engineer-weeks across two people is 12 weeks, or 15 with friction. Two people is not 2/3 of three people, because some work is hard to split, so I would add a buffer.”

**Why these were chosen.** This is the effort route: pieces, each with an engineer-week count, a total, a division by the team, then friction. I list testing as the largest piece because it is what first-time estimators forget. The check is a range from similar small apps, which is an anchor from experience, not a calculation, and I say so. Testing is also the piece I know least, so it is the input I name.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why engineer-weeks and not days?** An engineer-week lets me divide by the team size directly: 24 engineer-weeks ÷ 3 engineers = 8 weeks.
- *Number.* **Why 80% efficiency?** A guess for a small team: meetings, waiting for reviews, hand-offs. Low 65%, high 90%; the middle is about 76%; I used 80%.
- *Sensitivity.* **What if testing took 10 engineer-weeks and not 6?** The total becomes 28, so 28 ÷ 3 = 9.3 weeks, and ÷ 0.8 = about 11.7 weeks. That is 1.7 weeks later from one piece.
- *Change.* **What if you add a second platform?** I would say the second platform costs about 60% of the first (a guess, since design is shared but screens and tests repeat): 24 × 1.6 = 38.4 engineer-weeks, ÷ 3 = 12.8 weeks, ÷ 0.8 = 16 weeks.
- *Business.* **What would you cut if the date mattered most?** The monthly summary and charts (4 engineer-weeks): 20 ÷ 3 = 6.7 weeks, ÷ 0.8 = about 8.3 weeks.
- *Check.* **Is the range from similar apps a real check?** It is an anchor from memory of other projects, not a calculation. It would be a stronger check if I could name a specific project and its length.

### 17. Servers for a service

**Question.** A service must handle 2,000 requests per second at peak. How many servers do you need?

**What this tests.** A rate and a capacity, with headroom and spares.

**Think it through.**

1. Clarify: requests per second at the peak; each request does a similar amount of work.
2. One server: say it has 8 cores. One request takes 0.05 seconds of one core. One core does 1 ÷ 0.05 = 20 requests per second. 8 cores do 160 per second.
3. Do not run a server at 100%. Keep 50% headroom: 80 requests per second per server.
4. 2,000 ÷ 80 = 25 servers.
5. Spare for failures: add 1 or 2 so one can fail without trouble: 27 or 28.
6. Check: 25 servers × 160 = 4,000 requests per second at full load, double the peak. That matches the 50% headroom.
7. Moves it most: time per request. If it were 0.1 seconds, you need double.

**The answer, said aloud.** “Peak 2,000 per second. One 8-core server at 0.05 core-seconds per request does 160 a second. I would run at 50% for headroom, so 80 per server. 2,000 divided by 80 is 25, and I would add a couple for failures, so about 28. As a floor, 2,000 divided by 160 is 12.5 servers at full load, so 25 is the same with 50 percent headroom. As a second check, 28 servers at 160 each is about 4,500 a second, a little over twice the peak, which matches the headroom. The assumption that moves it most is time per request; I would measure it before buying anything.”

**If the interviewer pushes:** “What if traffic doubles at one hour a day?” Reply: “Then I would add servers that scale automatically for the peak hour, so I pay for them only then, and keep a baseline for normal traffic.”

**Why these were chosen.** The route is a rate: what one server can do, then divide the peak by it. I run servers at half capacity because bursts exceed averages, and I add spares because one server will fail. The independent check is a floor (the number of servers at full load), because the second check, full-load capacity equal to twice the peak, is only the headroom said backwards, and I say so.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Why 0.05 seconds per request?** A guess for a light request. I would measure it, because it is the input that moves everything.
- *Check.* **Why 50% headroom and not 80%?** Near full load queues grow and delays rise sharply. At 80% I would need 2,000 ÷ (160 × 0.8) = about 16 servers, but any burst would overload them.
- *Peak.* **What if traffic doubles for one hour a day?** 4,000 a second ÷ 80 per server is 50 servers for that hour. I would add servers that start automatically for that hour and keep 28 as the baseline.
- *Change.* **What if each request takes 0.1 second?** One core does 10 a second, a server 80, and at 50% load 40. 2,000 ÷ 40 = 50 servers, double.
- *Independence.* **Is your full-load check independent?** No, it is the same arithmetic restated. The floor of 12.5 servers at full load is the real limit: it is the fewest that could ever carry the peak.
- *Business.* **What does that cost?** At about ₹3 lakh per server per year (a guess), 28 servers cost about ₹84 lakh a year. I would test the guess against a cloud price list.

### 18. Revenue from a premium tier

**Question.** A free app has 20 million monthly users. If you add a premium tier at ₹100 a month, what could it earn per year?

**What this tests.** Conversion as the key input, with the unit check in crore.

**Think it through.**

1. Clarify: revenue before costs and store fees; ₹100 per month; users counted monthly.
2. Conversion: of free users, 2% to 5% convert for a tool people use daily. Take 3%. 20 million × 0.03 = 600,000 paying users.
3. Revenue per month: 600,000 × ₹100 = ₹6 crore. Check: 600,000 × 100 = 60,000,000 = 6 crore.
4. Per year: ₹6 crore × 12 = ₹72 crore. (Some churn: assume the average paying user stays 11 of 12 months: about ₹71 crore.)
5. Range: 2% gives ₹48 crore; 5% gives ₹120 crore.
6. Limit: premium revenue of ₹70 crore from a 20-million-user app is about ₹35 per free user per year (70 crore is 700 million rupees, divided by 20 million users), plausible for a utility app.
7. Moves it most: the conversion rate. It sets the range from 48 to 120.

**The answer, said aloud.** “Revenue before fees, ₹100 a month. 20 million users at 3% conversion is 600,000 paying. At ₹100 that is ₹6 crore a month and about ₹72 crore a year, or about ₹71 crore after some churn. The range is ₹48 crore at 2% to ₹120 crore at 5%. As an outside check, 2 to 5 percent is the usual conversion range for a daily-use tool, approximate. As a limit, ₹71 crore is about ₹35 per free user a year, plausible. Conversion moves it most, and I would test it with a small experiment on one market first.”

**If the interviewer pushes:** “Would adding premium hurt the free product?” Reply: “It might, if I take features away from free users. I would keep the free tier useful and add something premium users value, and watch retention of the free users.”

**Why these were chosen.** This is the money route, and conversion is the guess that sets the range. I use 2% to 5% because daily-use tools typically convert in low single digits (an approximate rule of thumb, not a Google number). I give the spread because the interviewer cares more about the range than about the point. I compute revenue per free user as a limit because it is a plausibility test that costs one division.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Why 3% conversion?** It is about the middle of a 2% to 5% range on a multiplying scale (the square root of 2 × 5 is about 3.2).
- *Unit.* **Write the yearly revenue in rupees.** 600,000 payers × ₹100 × 12 = ₹720,000,000, which is 72 crore (1 crore is 10 million).
- *Business.* **What if an app store takes 30%?** Net revenue is 70% of ₹72 crore, about ₹50 crore.
- *Change.* **What if the price were ₹150 and conversion fell to 2%?** 400,000 payers × ₹150 × 12 = ₹72 crore: the same revenue. A price rise of half is offset by a fall of a third in payers, which is why I would test price.
- *Sensitivity.* **What conversion do you need for ₹100 crore?** ₹100 crore is ₹1,000 million, divided by ₹1,200 a payer a year is about 833,000 payers, which is 4.2% of 20 million.
- *Check.* **What if payers stay only 8 months of the year?** 600,000 × ₹100 × 8 = ₹48 crore.

### 19. Support staff for a product

**Question.** How many support agents does a consumer app with 5 million monthly users need?

**What this tests.** A large spread from one input, and saying so.

**Think it through.**

1. Clarify: agents on chat and email; normal days, then a launch day.
2. Contact rate: 2% of users contact support in a month. 5 million × 0.02 = 100,000 contacts a month.
3. Time per contact: 10 minutes, including notes. 100,000 × 10 = 1 million minutes = 16,667 hours a month.
4. One agent works about 140 productive hours a month (about 160 hours at work, 85 to 90% productive). 16,667 ÷ 140 = about 119 agents. That is a lot, so test it: with a 0.5% contact rate and 6 minutes per contact, 5 million × 0.005 = 25,000 contacts × 6 min = 150,000 min = 2,500 hours ÷ 140 = 18 agents. So the answer is very sensitive: 18 to 119 across reasonable guesses.
5. This itself is the useful result. Contact rate swings the answer by 4 times. I would take 1% as a middle: 50,000 contacts × 8 min = 400,000 min = 6,667 hours ÷ 140 = about 48 agents. Check: the geometric middle of 18 and 119 is √(18 × 119) = about 46, close to 48.
6. Launch day: contacts triple for a week. Peak staffing = 3 × 48 = 144 for that week, which I would cover with temporary staff, a help page and a bot for simple questions.
7. Moves it most: contact rate. I would ask for the real rate from a similar product.

**The answer, said aloud.** “Agents for 5 million monthly users. I need the contact rate, and I would say 1% of users a month, 50,000 contacts. At about 8 minutes each that is 400,000 minutes, about 6,700 hours. An agent gives about 140 productive hours a month, so about 48 agents on a normal month. As a check, my low and high guesses give 18 and 119 agents, and their geometric middle, about 46, is close to 48. For a launch week contacts could triple, so I would cover that with temporary staff, a help page, and a bot for simple questions. As a limit, 48 agents for 5 million monthly users is about one agent per 100,000 users, and I would compare that ratio with a similar product. If the contact rate were half or double my guess, the answer would be 24 or 96, so contact rate is the assumption that moves it most and I would get a real number.”

**If the interviewer pushes:** “How would you lower the number of contacts?” Reply: “I would read the top ten reasons people contact support and fix the product causes first; each fix cuts contacts without hiring.”

**Why these were chosen.** I chose this example to show that one input (contact rate) can move the answer by 4 to 6 times, and that the right move is to say so and ask for a real rate. I build the range first (18 to 119 agents) and then the middle (48), so the interviewer sees the spread before the point. The launch-week step is separate because staffing for a peak is a different decision from staffing for the average.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Why 140 productive hours a month?** About 160 hours at work, at about 87% productive: 160 × 0.875 = 140.
- *Sensitivity.* **What if the contact rate were 2%?** 5 million × 0.02 = 100,000 contacts × 8 minutes = 800,000 minutes = 13,333 hours ÷ 140 = about 95 agents.
- *Change.* **What if a bot resolved 30% of contacts?** Agents fall by 30%: 48 × 0.7 = about 34.
- *Peak.* **How many agents for the launch week?** Contacts triple, so about 144 agents, which I would cover with temporary staff, a help page and a bot, not 144 permanent hires.
- *Check.* **What does one agent per 100,000 users tell you?** It is a ratio I can compare with a similar product. 5 million ÷ 48 is about 104,000 monthly users per agent.
- *Business.* **What would 48 agents cost a month?** At about ₹4 lakh a month each (a guess for pay and overhead), about ₹1.92 crore a month.

### 20. Time to move 5 terabytes of data

**Question.** How long does it take to copy 5 terabytes over a 1 gigabit per second link?

**What this tests.** Bits against bytes, and a floor the answer cannot beat.

**Think it through.**

1. Units: gigabit per second (Gb/s) is bits. 1 byte = 8 bits. So 1 Gb/s = 1 ÷ 8 = 0.125 GB/s = 125 MB/s.
2. 5 TB = 5,000 GB. Time = 5,000 GB ÷ 0.125 GB/s = 40,000 seconds.
3. 40,000 seconds ÷ 3,600 = 11.1 hours at full speed.
4. Real links do not run at full speed: protocol overhead takes about 5 to 10% and the disk and CPU may limit. Say the link gives 60% of its rate in practice: 11.1 ÷ 0.6 = 18.5 hours. If the link is shared with other traffic and you get half of that, 37 hours.
5. So the answer is 11 hours at best, about 18 hours in practice, up to 1.5 days on a busy shared link.
6. Check: 40,000 seconds is 11 hours. 11 hours × 60 min = 660 min × 60 s = 39,600 s. Good.
7. Moves it most: the share of the link you really get. Bits against bytes is the unit trap that makes people answer 8 times too fast.

**The answer, said aloud.** “A gigabit a second is bits, and bytes are 8 bits, so it is 125 megabytes a second. 5 terabytes is 5,000 gigabytes. 5,000 divided by 0.125 is 40,000 seconds, about 11 hours at full speed. Links rarely run at full speed, so at 60% it is about 18 hours, and on a busy shared link up to a day and a half. The unit trap is bits against bytes, which would make the answer 8 times too fast. As a second route, 125 megabytes a second is 450 gigabytes an hour, and 5,000 divided by 450 is about 11 hours. As a floor, 11 hours is the minimum, since the link cannot go faster. The share of the link I actually get moves it most.”

**If the interviewer pushes:** “How would you do it faster?” Reply: “Compress before sending, send in parallel over several links if I have them, or ship disks if the time matters more than the cost.”

**Why these were chosen.** The question has one unit trap, so I make the unit conversion the first line. The full-speed time is a floor: no link can be faster. The share of the link I actually get is a guess, so I give a range from the floor up. I check the same sum a second way, in bits, because the unit conversion is the only place this answer can fail.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **Why is 1 gigabit per second 125 megabytes per second?** A gigabit is 1,000 megabits, and 8 bits make a byte, so 1,000 ÷ 8 = 125 megabytes.
- *Change.* **What if the link were 10 gigabits per second?** 5,000 GB ÷ 1.25 GB/s = 4,000 seconds, about 1.1 hours at full speed and about 1.9 hours at 60%.
- *Sensitivity.* **What if you only get 30% of the link?** 11.1 hours ÷ 0.3 = about 37 hours.
- *Check.* **Give me a second route.** 5 TB is 5,000 GB × 8 = 40,000 gigabits, and 40,000 ÷ 1 gigabit per second is 40,000 seconds. It is the same arithmetic in bits, so it checks the conversion only.
- *Business.* **When does shipping disks beat the link?** At about 75 MB/s (60% of the link), one day moves about 6.5 TB. So for a transfer above about 6.5 TB, a courier that arrives within a day wins on time.
- *Independence.* **Is the disk route a check on the answer?** No, it is a decision rule. The check on the answer is the floor of 11 hours.

## Examples 21 to 25: estimating for a decision

In these, the number is not the goal. The goal is a decision: build or not, test or not, keep or kill. So each ends with a rule that says what you would do and what number would change your mind. Example 22 was corrected on Dec 28: the break-even share of affected users is about 0.3%, not 0.2%.

### 21. Is an offline mode worth building?

**Question.** A video-notes app has 6 million monthly users. Should the team build an offline mode that costs 48 engineer-weeks?

**What this tests.** Turning a vague benefit into a count of people, then dividing by cost.

**Think it through.**

1. Who benefits? Only users with poor connectivity. Guess 30% of 6 million = 1.8 million.
2. How many of them leave today because of connectivity? Guess 25%: 1.8 million × 0.25 = 450,000.
3. Offline mode fixes about half of those cases (some problems are other things): 225,000 users kept.
4. Cost: 48 engineer-weeks. Users kept per engineer-week = 225,000 ÷ 48 = about 4,700.
5. Compare with another option: a search improvement that keeps 60,000 users for 8 engineer-weeks gives 7,500 per engineer-week. It is better per unit of effort, so I would do it first.
6. Rule: build offline mode if it keeps more than about 5,000 users per engineer-week, or after the cheaper options are done.
7. Moves it most: the share who leave because of connectivity. I would check this with a survey of users who stopped, or with data on sessions that fail to load.

**The answer, said aloud.** “I turn the benefit into users kept. 30% of 6 million have poor connectivity, 1.8 million. A quarter of them leave today for that reason, 450,000, and offline mode fixes about half, 225,000. Divided by 48 engineer-weeks, that is about 4,700 users kept per engineer-week. As a comparison with a cheaper alternative, a search fix keeping 60,000 users for 8 weeks gives 7,500, so I would do that first. As a threshold check, 4,700 is just under my line of about 5,000 per engineer-week, so I would build offline mode when it clears that line or when the cheaper options are done. The share leaving because of connectivity moves it most, and I would check it from logs of failed loads.”

**If the interviewer pushes:** “What if offline mode also attracts new users?” Reply: “Then the benefit is higher, and I would estimate it separately and not mix it with retention, because the evidence for each is different.”

**Why these were chosen.** I chose users kept per engineer-week because it puts a vague benefit and a vague cost on one scale, and because it lets me compare with a cheaper option. The 5,000 is a rule I set before computing, so that I cannot bend it after seeing the result. I ask where the connectivity share comes from because that is the input the whole result stands on.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Why 30% with poor connectivity?** A guess. Low 10%, high 60%; the middle on a multiplying scale is about 25%, and I used 30% because many users are on mobile networks.
- *Sensitivity.* **What if only 10% of those users leave because of connectivity?** 1.8 million × 0.1 × 0.5 = 90,000 users kept, ÷ 48 = about 1,900 per engineer-week, well below the search fix at 7,500.
- *Change.* **What if the cost fell to 24 engineer-weeks?** 225,000 ÷ 24 = 9,375 per engineer-week, above the search fix at 7,500, so I would build offline mode first.
- *Rule.* **Where does the 5,000 threshold come from?** I set it before computing, from the cheaper options on the list. Its job is to stop me from bending the rule after I see the number.
- *Business.* **Are there benefits besides retention?** New users in places with poor networks. I would estimate them separately because the evidence for them differs.
- *Test.* **How would you check the share who leave because of connectivity?** Count sessions that fail to load and compare the users who then leave with those who do not.

### 22. Is it worth fixing a crash that hits 1% of users?

**Question.** An app with 30 million monthly users has a crash that hits 1% of them and makes them leave. Revenue is about ₹110 per user per year. Fixing it takes 4 engineers for 6 weeks. Is it worth it?

**What this tests.** Revenue at stake against the cost of a fix, with a haircut for recovery.

**Think it through.**

1. Revenue at stake: 1% of 30 million = 300,000 users. 300,000 × ₹110 = ₹3.3 crore a year. (30 million × 110 = 3,300,000,000 = 330 crore; 1% is 3.3 crore.)
2. Cost: 4 engineers × 6 weeks = 24 engineer-weeks. At ₹2 lakh per engineer-week (salary plus overhead; a guess), that is ₹48 lakh.
3. Payback: ₹48 lakh ÷ ₹3.3 crore a year = 48 ÷ 330 = 0.145 years, about 1.7 months, so about 2 months.
4. Is the 1% real? Crash reports can overcount if one user crashes many times. I would check unique users, not crashes.
5. Not all those users would stay for the full year even if fixed. Say half of the loss is recovered: ₹1.65 crore a year, payback about 3.5 months. Still clearly worth it. At a quarter recovered: ₹3.3 crore × 0.25 = ₹82.5 lakh a year, so payback is ₹48 lakh ÷ ₹82.5 lakh = 0.58 years, about 7 months, still under a year.
6. Rule: fix it unless unique affected users are below about 0.3%. At 0.3% of 30 million, 90,000 users × ₹110 = ₹99 lakh a year; with half recovered that is about ₹49.5 lakh, so payback is about a year.
7. Moves it most: whether the crashed users actually leave or come back.

**The answer, said aloud.** “A crash hitting 1% of 30 million users is 300,000 people. At ₹110 a year each, that is ₹3.3 crore a year at stake. The fix costs 24 engineer-weeks, about ₹48 lakh at ₹2 lakh a week. Payback is about two months, and even if only half of the lost users come back, about three and a half months. As a limit, even if only a quarter of them come back, the gain is about ₹82 lakh a year and payback is about 7 months, still under a year. As a threshold check, I would fix it unless unique affected users are below about 0.3%, where, with half recovered, payback is about a year. I would first check that the 1% is unique users, not repeated crashes, because that overcounts, and whether the crashed users really leave moves it most.”

**If the interviewer pushes:** “What if the crash affects the free users who earn nothing?” Reply: “Then the revenue is lower, but they may share the app and bring paying users. I would estimate the value of free users separately and say it is a guess.”

**Why these were chosen.** Payback in months is the clearest way to compare a fix to its cost. I take half of the lost users as recoverable because crashed users do not all come back, and I say it is a guess. The first check is whether the 1% is unique users, because crash counts overstate it. The threshold is stated so that the decision does not depend on my mood.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **Show the rupees. 30 million users at ₹110 is how much?** 30,000,000 × 110 = ₹3,300,000,000, which is 330 crore; 1% of that is ₹3.3 crore.
- *Number.* **Where does ₹2 lakh per engineer-week come from?** A guess for salary plus overhead. I would replace it with the number from finance, because it sets the cost.
- *Sensitivity.* **At what share does the fix stop paying back within a year?** At 0.3% of users: 90,000 × ₹110 = ₹99 lakh a year, half recovered is about ₹49.5 lakh, against a cost of ₹48 lakh. So payback is about a year at 0.3%.
- *Check.* **How would you check the 1%?** Count unique users who crashed, not crashes. One user who crashes ten times is ten crashes.
- *Change.* **What if the fix took 2 engineers for 12 weeks?** The same 24 engineer-weeks and cost, but it arrives later. At full loss, each month of delay costs about ₹27.5 lakh.
- *Business.* **What if the crashing users are free users who earn nothing?** The revenue is lower, but they may bring in paying users. I would estimate the value of free users separately and say it is a guess.

### 23. How long to test whether a change reduces churn?

**Question.** About 20% of new users stop using the app within a month. You test a new onboarding that you hope cuts this by 2 points. About 2,500 new users arrive each week. How long does the test take?

**What this tests.** A sample-size rule of thumb, and the waiting time for a result.

**Think it through.**

1. A rule of thumb for how many people per group you need: n ≈ 16 × p(1 − p) ÷ d², where p is the baseline rate and d is the difference to detect. (It is approximate, for about 80% chance of detecting a real difference with a 5% false-alarm rate.)
2. p = 0.2, so p(1 − p) = 0.16. d = 0.02, so d² = 0.0004.
3. n = 16 × 0.16 ÷ 0.0004 = 2.56 ÷ 0.0004 = 6,400 per group.
4. Two groups: 12,800 users.
5. Enrolment time: 12,800 ÷ 2,500 a week = 5.1 weeks.
6. Observation: churn is measured over a month, so the last enrolled users need 4 more weeks. Total about 9 to 10 weeks.
7. Options to cut the time: accept detecting a bigger difference (d = 3 points needs n = 2.56 ÷ 0.0009 = 2,844 per group, 5,700 in total, 2.3 weeks to enrol and about 6 to 7 weeks in all); or measure a faster early signal such as week-1 activity.
8. Limit: with only 500 users per group, the smallest detectable difference is d = √(16 × 0.16 ÷ 500) = √0.00512 = 0.072, 7.2 points, over a third of the 20% baseline.
9. Moves it most: the size of the difference I want to detect. Halving d quadruples n.

**The answer, said aloud.** “I use a rule of thumb: people per group is about 16 times p times one minus p, divided by the difference squared. Baseline churn 20%, difference 2 points: 16 times 0.16 divided by 0.0004 is 6,400 per group, 12,800 total. At 2,500 new users a week that is about 5 weeks to enrol, and churn is a month-long measure, so about 9 to 10 weeks in all. If I only need to detect 3 points, it is about 2,800 per group and 6 to 7 weeks. As a check, 3 points is 1.5 times bigger than 2, so it needs 2.25 times fewer people: 6,400 divided by 2.25 is about 2,840, which matches. As a limit, with only 500 users per group the smallest change I could see is about 7 points, over a third of the baseline, so a small test could not detect this effect. The size of difference I care about moves it most, since halving it quadruples the users I need.”

**If the interviewer pushes:** “What if you cannot wait 10 weeks?” Reply: “I would pick an early signal that predicts churn, like activity in week one, test on that, and keep watching churn after launch.”

**Why these were chosen.** This is not a guess, it is a formula with a stated rule of thumb: people per group is about 16 × p(1 − p) ÷ d². I chose it because it is the one quick formula worth knowing for this question. The result has two time parts, enrolment and the month of follow-up, and I show both because people forget the second. Halving the difference to detect quadruples the users needed, so I name that as the input that moves the answer.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Where does the 16 come from?** For about 80% chance of detecting a real difference with a 5% false-alarm rate, the number per group is 2 × (1.96 + 0.84)² × p(1 − p) ÷ d², and 2 × 2.8² is about 16.
- *Unit.* **Why add four more weeks?** Churn is measured within a month of joining, so the last user enrolled has to be followed for a month.
- *Change.* **What if you want 90% power instead of 80%?** The factor rises to 2 × (1.96 + 1.28)² = about 21, so 21 × 0.16 ÷ 0.0004 = 8,400 per group.
- *Sensitivity.* **What if baseline churn were 10%?** p(1 − p) = 0.09, so n = 16 × 0.09 ÷ 0.0004 = 3,600 per group.
- *Test.* **How would you split the users?** At random into two equal groups, one old onboarding and one new, so the groups differ only in the onboarding.
- *Business.* **What if you cannot wait 9 to 10 weeks?** I would use an early signal such as activity in week one, and keep watching churn after launch.

### 24. Break-even for a paid plan

**Question.** A product has fixed running costs of ₹16.8 lakh a month. A paid plan costs ₹100 a month. How many paying users do you need to break even, and how many monthly users is that if 3% pay?

**What this tests.** Break-even from fixed cost and price, with the store fee and conversion as sensitivities.

**Think it through.**

1. Revenue per paying user per month: ₹100. Ignore store fees here and say so (with a 30% fee it would be ₹70 net).
2. Break-even paying users = cost ÷ price = ₹16,80,000 ÷ ₹100 = 16,800.
3. If 3% of monthly users pay: monthly users = 16,800 ÷ 0.03 = 560,000.
4. With a 30% store fee: net ₹70, paying users = 16,80,000 ÷ 70 = 24,000, monthly users = 800,000.
5. Sensitivity: at 2% conversion it is 840,000 monthly users (no fee); at 5% it is 336,000. Worst case in this range, 2% conversion with the 30% fee: 24,000 ÷ 0.02 = 1.2 million monthly users. Check: 16,800 × ₹100 = ₹16.8 lakh, the cost.
6. Rule: if the product has more than about 560,000 monthly users and converts 3% or better, it breaks even. Below that, cut cost or raise price.
7. Moves it most: conversion rate, as in example 18.

**The answer, said aloud.** “Break-even paying users are the monthly cost divided by price: 16.8 lakh divided by 100 rupees is 16,800. At 3% conversion that needs 560,000 monthly users. If store fees take 30%, net revenue per user is ₹70, so 24,000 paying users and 800,000 monthly users. At 2% conversion it is about 840,000, at 5% about 340,000. As a check, 16,800 paying users at ₹100 is ₹16.8 lakh, exactly the cost. As a limit, at 2% conversion with the 30% store fee together I need 24,000 divided by 0.02, 1.2 million monthly users, the hardest case in this range. Conversion moves it most, so I would measure it before committing.”

**If the interviewer pushes:** “Does the cost stay fixed as users grow?” Reply: “Not all of it. Servers and support grow with users, so I would split cost into fixed and per-user and use only the margin per user above the per-user cost.”

**Why these were chosen.** Break-even is the fixed cost divided by what each payer contributes. I show the store fee separately because it changes the contribution. Conversion is the input that moves the answer, and I put it as a rule at the end: above about 560,000 monthly users and 3% conversion the product breaks even. The check is arithmetic done forwards: 16,800 payers × ₹100 equals the cost.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **Write 16.8 lakh in rupees.** 16.8 lakh = 1,680,000 rupees.
- *Change.* **What if the price were ₹150?** 1,680,000 ÷ 150 = 11,200 payers, and at 3% that needs about 373,000 monthly users.
- *Business.* **What if each payer also costs ₹10 a month to serve?** The contribution is ₹90, so 1,680,000 ÷ 90 = about 18,700 payers.
- *Sensitivity.* **What if conversion were 1%?** 16,800 ÷ 0.01 = 1.68 million monthly users.
- *Scope.* **Does the fixed cost include salaries?** I would ask. If not, break-even is lower, and I would say which one I computed.
- *Check.* **How do you check the break-even?** Forwards: 16,800 payers × ₹100 = ₹16.8 lakh, exactly the cost.

### 25. Should a maps app keep an EV-charger layer?

**Question.** A maps app added an EV-charger layer. Estimate its weekly users. Then say what you would watch to decide if it should stay.

**What this tests.** Estimating a small feature’s use, then setting a keep-or-kill rule in advance.

**Think it through.**

1. Users: electric cars on the road about 400,000 (guess); share who search for chargers in a week: 30% = 120,000. Electric two-wheelers about 2 million (guess); share who search weekly: 3% = 60,000. Total 180,000 weekly users.
2. Searches: 3 per user a week × 180,000 = 540,000 searches a week.
3. Compare with the whole app: if the app has 1 billion monthly users and is used a lot, 180,000 is tiny. So the case for keeping it is not about size; it is about growth and about value to a few people.
4. Growth: electric vehicles are growing, say 40% a year, so six months out the weekly users could be about 215,000 if share stays the same.
5. Decision rule: set the line before looking. For example, keep the layer if weekly users after six months stay above 100,000 and users who search come back the next week at least 50%. If it drops below 100,000 weekly users after six months, redesign or fold it into search.
6. Guardrail: the layer must not slow down the main map (load time), and the data must be accurate; wrong charger status makes people lose trust.
7. Moves it most: the share of two-wheeler owners searching, because that is the guess I know least about.

**The answer, said aloud.** “About 400,000 electric cars, 30% searching weekly is 120,000, plus about 2 million electric two-wheelers at 3%, 60,000. Total about 180,000 weekly users, about 540,000 searches at 3 each. As a check against the whole app, 180,000 is tiny next to a billion monthly users, so the case is growth and value, not size. As a growth check, at 40% a year electric vehicles would give about 215,000 weekly users in six months if the share stays the same. I would set the rule in advance: keep it if weekly users stay above 100,000 after six months and half of the users come back the next week. A guardrail is map load time and charger-data accuracy. The two-wheeler share is the guess I know least, and moves it most.”

**If the interviewer pushes:** “Isn’t 180,000 too small to matter?” Reply: “For the whole app yes, but it may be the most loyal and highest-value group and the segment that grows fastest, so I would judge it on retention and growth, not size.”

**Why these were chosen.** I estimate first, then decide with a rule fixed before looking, because a small number on a big app can be read as a reason to cut or a reason to keep depending on the mood. The rule uses growth and return rate, not size. The guardrail is named because a wrong charger status costs a driver real time, so accuracy must not drop.

**Follow-ups the interviewer could ask, with answers.**

- *Number.* **Where do 400,000 electric cars come from?** A guess. Low 150,000, high 1 million; the middle on a multiplying scale is about 390,000.
- *Sensitivity.* **What if 6% of two-wheeler owners searched weekly?** 2 million × 0.06 = 120,000, so the total would be 240,000.
- *Growth.* **Why does growth of 40% a year give about 215,000 in six months?** Six months is half a year, so growth is about 1.4 to the power 0.5, which is 1.18, and 180,000 × 1.18 = about 213,000.
- *Rule.* **Why 100,000 as the line?** It is below today’s 180,000 so a layer that holds its users passes, and I set it before looking. What matters is that it is fixed in advance.
- *Business.* **Who would you ask first?** Two-wheeler owners, since that is the guess I know least and the group that moves the total.
- *Check.* **Is 180,000 plausible against the whole app?** Against 1 billion monthly users it is 0.018%, small, which is why I judge it on growth and return rate and not on size.

## Examples 26 to 35: Google’s own sample question and the Gmail and Search family

Example 26 is the one estimation question in Google’s own 2023 guide, in Google’s wording: how many messages per second does Gmail receive? The next nine examples reuse its numbers from different sides, so you see how one set of anchors answers many questions: messages sent (27), storage for a day of mail (28), autocomplete requests (29), video hours (30), navigation trips (31), photo storage (32), video calls (33), payments at the evening peak (34) and worldwide searches at peak (35). The skill in all ten is the same chain: users, times the share active, times the amount per active user, giving a per-day figure; divide by 86,400 for the average per second; multiply by a peak factor for the number a system must be built for. Say after each answer what you would do with it, because Google’s guide asks for results that move a decision forward.

### 26. How many messages per second does Gmail receive? (Google’s own sample question)

**Question.** How many messages per second does Gmail receive?

**What this tests.** Google’s own estimation sample from its prep guide: a per-second rate built from a daily count, average against peak, and two checks that do not share a guess with the first pass.

**Think it through.**

1. Clarify: messages delivered to Gmail inboxes, spam included, counted once per receiving inbox (a message to three Gmail users counts three times). Per second on average over a day, then the peak.
2. First pass, the brute-force version Google’s guide allows (say that it is a first pass): about 1.8 billion monthly active accounts (widely reported, approximate); 50% receive mail on a given day, 900 million; about 100 messages each, including spam and promotions (guess). 900 million × 100 = 90 billion a day.
3. Per second: 90 billion ÷ 86,400 = about 1.04 million a second on average.
4. Improve it, the peak: the service spans every time zone, so business hours roll around the clock and the peak is gentler than one city’s. Guess 1.5 times the average: about 1.6 million a second.
5. Check 1, a second route from the top: industry estimates put all email at about 330 to 375 billion a day (approximate; I am not sure how they count recipients). If this service carries about 30% of it (a third-party share, approximate), that is about 100 to 110 billion a day, about 1.2 to 1.3 million a second. That is within 20% of mine.
6. Check 2, a limit: the whole world’s email at 375 billion a day is about 4.3 million a second. Mine, 1.04 million, is about a quarter of everything, believable for the largest service.
7. Say the answer: about 1 million a second on average, about 1.5 million at peak. Moves it most: messages per active account per day (the share active is second).

**The answer, said aloud.** “I will count messages delivered to Gmail inboxes, spam included, one per receiving inbox, as an average per second over a day, then the peak. A first pass: about 1.8 billion monthly active accounts, approximate; half receive mail on a day, 900 million; about 100 messages each, a guess: 90 billion a day. Divided by 86,400 seconds, that is about 1.04 million a second on average. To improve it: the service spans every time zone, so the peak is gentler than a city’s, and I would say 1.5 times, about 1.6 million a second. As a second route from the top, I recall estimates of 330 to 375 billion emails a day worldwide, approximate, and I am not sure how they count recipients. If this service carries about 30% of that, a third-party share, it is about 100 to 110 billion a day, or 1.2 to 1.3 million a second, within 20% of mine. As a limit, the whole world’s email is about 4.3 million a second, so 1 million is about a quarter of all of it, believable for the largest service. My answer: about a million a second on average and about one and a half million at peak. The assumption that moves it most is messages per active account per day. Do those assumptions sound reasonable to you?”

**If the interviewer pushes:** “Received or sent?” Reply: “Received, as you asked: each message to three Gmail users is three received. Sent would be a smaller figure and I would build it separately, because most of what Gmail receives is spam and bulk mail written by other systems.”

**Why these were chosen.** This is Google’s own sample, so I model it as fully as any answer: a quick first pass (the brute-force version Google’s guide allows, said aloud), a visible improvement (the peak), and two checks that do not use my per-account guess. Accounts × share × messages is the route I can defend piece by piece. World total × share is the natural second route because it shares none of those guesses. I define ‘receive’ as one per receiving inbox because the word is ambiguous and the unit changes the answer. The recalled third-party share is a weak input, so I give it as a range and say that I am unsure how the world figure counts recipients.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from accounts and not from the world total?** Accounts is the direct count of Gmail inboxes, and each part of it is a guess I can defend. The world total times a share is my second route.
- *Unit.* **Messages or deliveries?** Deliveries, one per receiving inbox. If you want distinct messages, divide by the average number of Gmail recipients per message; at about 1.3 (a guess) that is 69 billion a day, about 800,000 a second.
- *Peak.* **Why 1.5 times for the peak?** A guess. Because the service spans every time zone, the busiest hour is not as sharp as in one city. At 2 times the peak would be about 2.1 million a second. I would check it from one day of hourly traffic.
- *Business.* **How many of those messages are spam?** If about half (a commonly cited share, approximate), that is 45 billion a day, about 520,000 spam messages a second that must be judged one by one.
- *Disagreement.* **What if the top-down route gave 3 million a second?** That is about 3 times mine, or about 260 billion a day, which is 70% of the world’s email and not believable. So I would trust my bottom-up route and look for the error in the share I recalled.
- *Change.* **What does this number tell the team that filters spam?** It sets the budget for anything done per message: at 1 million messages a second, one extra millisecond of work per message is 1,000 cores busy all the time.

### 27. How many messages per second does Gmail send?

**Question.** How many messages per second do Gmail users send?

**What this tests.** The other direction of the same question, a check that makes two flows balance, and finding the line where two routes differ.

**Think it through.**

1. Clarify: messages written and sent by Gmail accounts, counted once per message whatever the number of recipients; average per second over a day.
2. Route 1, accounts: 900 million of the 1.8 billion monthly active accounts are active on a given day. Share who send at least one message that day: 60% = 540 million. Messages per sender per day: 5 (guess). 540 million × 5 = 2.7 billion a day.
3. Per second: 2.7 billion ÷ 86,400 = about 31,000 a second.
4. Check, balance of flows (it reuses the 90 billion received from Example 26, so it is not fully independent): of those 90 billion, about half is spam (45 billion) and about 40% is bulk mail and notifications from companies (36 billion). The rest, about 10%, is mail written by people, 9 billion deliveries. A person’s message reaches about 1.3 inboxes on average (guess), and people roughly receive as many as they send, so people send about 9 billion ÷ 1.3 = 6.9 billion messages. That is about 80,000 a second.
5. The two routes differ by about 2.6 times. I look for the line where they diverge. Route 1 has 5 messages per sender; route 2 implies 6.9 billion ÷ 540 million = about 13 per sender. A blend of personal accounts (a few a day) and work accounts (dozens a day) averages nearer 10 than 5. At 10 per sender route 1 gives 5.4 billion a day, 62,500 a second.
6. Answer: about 60,000 a second on average, range 30,000 to 80,000; peak about 2 times, 120,000. I say that I raised one input after seeing the check.
7. Limit: sent is a small fraction of received: 62,500 against about 1.04 million is about 6%, which fits the fact that most mail received is spam and bulk.
8. Moves it most: messages per sender per day, because work and personal use differ by ten times.

**The answer, said aloud.** “I count messages written and sent by Gmail users, once per message, as a per-second average. About 900 million accounts are active on a day; 60% send something, 540 million; at about 5 each, a guess, that is 2.7 billion a day, about 31,000 a second. As a check I balance the flows. Of the 90 billion messages Gmail receives a day, about half is spam and about 40% is company bulk mail, both guesses, so about 10%, 9 billion deliveries, is written by people. At about 1.3 inboxes per message, people send about 7 billion messages, around 80,000 a second. This check reuses my received figure, so it is not fully independent. The two differ by about 2.6 times. The line that diverges is messages per sender: route 1 used 5 and the balance implies about 13. Personal and work accounts average nearer 10, which gives 5.4 billion a day, about 62,500 a second. So about 60,000 a second on average, range 30,000 to 80,000, and I say I raised one input after the check. As a limit, that is about 6% of what Gmail receives, which fits because most received mail is spam and bulk. The assumption that moves it most is messages per sender per day.”

**If the interviewer pushes:** “Why not just use the third-party figure of 121 billion a day?” Reply: “I recall it, but I do not know whether it counts sent or received, or which year, so I would use it only as a rough upper bound. If it meant sent, it would be about 1.4 million a second, over 20 times my figure, and I would not believe that for messages written by people.”

**Why these were chosen.** I chose this example to teach that two flows must balance: what Gmail receives was written by someone, and a count of what its users send should be consistent with it. The balance check shares my received figure, so I say it is only partly independent. Showing the first disagreement (2.6 times) and finding the line where the routes diverge is the skill the interviewer is looking for: a mismatch is information, not a failure. I raise only the one input I trust least and I say that I did.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why count senders and not use the received figure directly?** Because the question is about messages written. Starting from what is received would force me to guess how much of it is written by people.
- *Number.* **Why 60% of active accounts send something on a day?** A guess. Many accounts are read-only for a day; low 30%, high 85%; the middle on a multiplying scale is about 50%, and I used 60% because active accounts are the ones in use.
- *Independence.* **Is the balance check independent?** No. It reuses the 90 billion received, so it shares my per-account guess from the first example. It does use a different set of guesses (spam share, bulk share, recipients per message), so it is still a useful cross-check.
- *Disagreement.* **Which input would you raise if the check were 10 times higher?** I would stop and distrust the check, not adjust. A 10-times gap means a wrong premise, for example that people send as many as they receive, which fails if most received mail is one-way.
- *Peak.* **What is the peak?** Sending follows working hours more than receiving does, so I would guess about 2 times the average, about 120,000 a second.
- *Business.* **What would a PM use this for?** To size anything on the sending path, such as spam checks on outgoing mail and the ‘undo send’ delay: 60,000 messages a second means a 5-second delay holds about 300,000 messages in memory at any time.

### 28. Storage for one day of incoming mail

**Question.** How much storage does one day of Gmail’s incoming mail need?

**What this tests.** Items times size per item, a skewed average, and a check against a quota people actually know.

**Think it through.**

1. Clarify: mail kept for users (not spam deleted at once), one day, one copy; replication is a separate step.
2. Messages kept per day: about 90 billion delivered, about half spam and dropped or held briefly, so about 45 billion kept.
3. Average size per message: 75 KB (guess; most messages are 10 to 50 KB of text and images, a few have attachments of megabytes, so the average is pulled up). Low 20 KB, high 300 KB; the middle on a multiplying scale is about 77 KB.
4. 45 billion × 75 KB = 3,375,000,000,000 KB = 3.4 petabytes a day. Per year: 3.4 × 365 = about 1,230 PB = 1.2 exabytes.
5. Check 1, per account: 3.4 PB ÷ 900 million active accounts = about 3.75 MB per account per day, about 1.4 GB a year. Google gives each account 15 GB free, shared across mail, photos and Drive (as far as I know). At 1.4 GB a year, mail alone would take about 11 years to fill it, which matches the experience that few people fill a quota with mail alone.
6. Check 2, a limit: if the average were 1 MB, that is 45 PB a day, 50 MB per account a day, 18 GB a year, filling a free account in under a year, which is not what happens. So the average must be well below 1 MB.
7. Copies: the data is stored more than once for safety; at 3 copies (a guess) the raw capacity is about 10 PB a day.
8. Moves it most: the average message size, because attachments skew it.

**The answer, said aloud.** “I count storage for mail kept for users, one day, one copy; replication separately. About 90 billion messages arrive; about half is spam and not kept, so 45 billion. I guess 75 KB per message on average: low 20, high 300, middle about 77, pulled up by attachments. 45 billion times 75 KB is 3.4 petabytes a day, about 1.2 exabytes a year. As a check per account, 3.4 PB over 900 million active accounts is about 3.75 MB a day, 1.4 GB a year. As far as I know a free account has 15 GB shared across services, so mail alone would take about 11 years to fill it, which matches experience. As a limit, at 1 MB average it would be 18 GB a year per account and fill the free quota within a year, so the average must be well under 1 MB. With three copies the raw capacity is about 10 PB a day. The average message size moves it most.”

**If the interviewer pushes:** “Do you store the same attachment once or every time it is sent?” Reply: “Possibly once and referenced, which cuts the average a lot for forwarded attachments. I would ask whether the product does that, and say my number is for naive storage.”

**Why these were chosen.** Storage is items times size, and size is the skewed input, so I give it as a range and take the middle on a multiplying scale. I check it against a quota people know (15 GB) because it turns an abstract petabyte into a figure per person that I can judge. The second check is a ceiling at 1 MB, which shows that the answer cannot be large without contradicting what people see. I keep replication as a separate step because the question asked about the data, not the disks.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why take only non-spam?** Spam is dropped or held briefly, so it does not accumulate. If spam were kept for 30 days it would add about 45 billion × 75 KB × 30 = 100 PB at any time, a standing amount and not a daily one.
- *Number.* **Why 75 KB?** A guess from a range: low 20 KB, high 300 KB. The middle on a multiplying scale is about 77 KB. The average is higher than the typical message because a few large attachments dominate.
- *Unit.* **How many TB per day is it?** 3.4 PB is about 3,400 TB a day, or about 39 GB a second (3,375 TB ÷ 86,400 = 0.039 TB a second).
- *Change.* **What if there were no attachments over 25 MB?** The tail is cut, so the average falls; I would estimate it at 50 KB, giving 45 billion × 50 KB = 2.25 PB a day.
- *Check.* **How would you check the 1.4 GB per account per year?** Against my own inbox: if I receive 50 kept messages a day at 75 KB that is 3.75 MB a day, which is the same figure.
- *Business.* **Why would a PM care about this?** Storage cost sets how much free quota a product can afford. At 3.4 PB a day, one year of mail is about 1.2 EB, so cutting the average size by a third saves about 0.4 EB a year.

### 29. Search autocomplete requests per second

**Question.** How many autocomplete suggestion requests per second does a large search engine handle?

**What this tests.** Counting what the server sees (requests) rather than what the user does (searches), and a ceiling check from typing.

**Think it through.**

1. Clarify: suggestion requests made while people type in the search box, per second, average over a day. Not the searches themselves.
2. Searches per day: Google’s own 2025 statement of more than 5 trillion a year is about 14 billion a day (approximate).
3. Share that are typed, not spoken or tapped from a suggestion: 70% (guess) = 9.8 billion typed searches.
4. Suggestion requests per typed search: the browser asks for suggestions after most keystrokes, but not for the first one or two characters and not while typing fast. For a query of about 20 characters, about 8 requests (guess). 9.8 billion × 8 = 78 billion a day.
5. Per second: 78 billion ÷ 86,400 = about 910,000 a second. That is about 5.6 times the search rate (14 billion ÷ 86,400 = 162,000 a second).
6. Check 1, a ceiling: at most one request per character: 14 billion × 20 characters = 280 billion a day, 3.2 million a second. Mine is about 28% of that ceiling.
7. Check 2, per person: a person who searches 4 times a day sends about 22 suggestion requests a day (4 × 5.6), about one per waking 45 minutes. Plausible for a feature people only see when they type.
8. Peak: 2 times average (global service), about 1.8 million a second.
9. Moves it most: requests per typed search (the debounce behaviour), because it is a design choice and can be 3 or 15.

**The answer, said aloud.** “I count suggestion requests the server receives, not searches, per second on average. Google said in 2025 it sees over 5 trillion searches a year, about 14 billion a day, approximate. 70% typed, a guess, is 9.8 billion typed searches. For a 20-character query the browser asks for suggestions after most keystrokes after the first couple, so I say about 8 requests per typed search, a guess. 9.8 billion times 8 is about 78 billion a day, or about 910,000 a second, about 5.6 times the search rate. As a ceiling, one request per character would be 280 billion a day, 3.2 million a second, so mine is about 28% of the maximum. As a per-person check, someone who searches four times a day sends about 22 requests a day, plausible. Peak is about twice the average, 1.8 million a second. The assumption that moves it most is requests per typed search, because it is a design choice.”

**If the interviewer pushes:** “What would you do to cut that load?” Reply: “Wait a short pause before asking, ask only after three characters, and cache popular prefixes. Each of those lowers requests per typed search and I would measure its effect on how quickly people reach a result.”

**Why these were chosen.** The main point is the unit: users see a search, the server sees a stream of small requests, and for a back-end capacity question the second is what counts. I anchor on a company-published figure and keep every other input a guess with a reason. The ceiling (one request per character) is a limit that costs one multiplication and shows that my number is a fraction of the maximum. The per-person check turns a global figure back into a human behaviour.

**Follow-ups the interviewer could ask, with answers.**

- *Unit.* **Why is this bigger than the search rate?** Every typed search produces several suggestion requests, so requests exceed searches. If I had answered 14 billion ÷ 86,400 I would have counted the wrong thing.
- *Number.* **Where does 8 requests per typed search come from?** A guess. A 20-character query with a request after most keystrokes from the third on would be up to 18; with pauses and fast typing about half of those. So 8 to 9.
- *Sensitivity.* **What if it were 4 requests?** Half: about 455,000 a second.
- *Change.* **What if voice search grew to 50% of searches?** Typed share falls from 70% to 50%, so requests fall by 5/7, to about 650,000 a second.
- *Check.* **How else would you check the order of magnitude?** Compare with Gmail receiving about 1 million messages a second (Example 26). Suggestion requests are a smaller unit of work, so a similar number of events is believable.
- *Business.* **What does the PM watch?** Latency of each suggestion, because a suggestion that arrives after the user has typed the next letter is wasted. At about 910,000 requests a second, a slow response also wastes capacity.

### 30. Hours of video watched on a video site per day

**Question.** How many hours of video are watched per day on a large video site?

**What this tests.** Users × share × time, and treating an old recalled figure as a floor, not as the answer.

**Think it through.**

1. Clarify: hours of video watched worldwide per day on one site, from all devices.
2. Monthly users: about 2.5 billion (reported figures are around this; approximate). Share who watch on a given day: 35% (guess), so about 875 million.
3. Minutes watched per daily user: 50 (guess). 875 million × 50 ÷ 60 = about 730 million hours a day.
4. Anchor: the company said in 2017 that people watch over 1 billion hours a day (approximate; it is a public statement from several years ago). Mine is below it. A product that has grown for years should be above its old figure, so the anchor is a floor and my route is low.
5. Calibrate one input and say so: minutes per daily user from 50 to 70. 875 million × 70 ÷ 60 = about 1.02 billion hours. Since the figure is a floor, my answer should sit above it: I would say about 1 to 1.5 billion hours a day, and I am not sure of the top.
6. Limit: 5.5 billion internet users awake about 16 hours a day is 88 billion hours; 1 billion is about 1% of that, plausible for one site.
7. Moves it most: minutes per daily user.

**The answer, said aloud.** “Hours watched worldwide on one video site, per day. About 2.5 billion monthly users, approximate; 35% watch on a day, a guess, 875 million; 50 minutes each, a guess: about 730 million hours a day. As an anchor, I recall the company saying in 2017 that people watch over a billion hours a day, approximate and old. Mine is below it, and a product that has grown since should be above, so I treat the old figure as a floor. I calibrate one input, minutes per daily user, to 70, which gives about 1.02 billion hours, and I would say about 1 to 1.5 billion hours a day, unsure of the top. As a limit, 5.5 billion internet users awake 16 hours is 88 billion hours, so a billion is about 1% of all online waking time, plausible for one site. The assumption that moves it most is minutes per daily user.”

**If the interviewer pushes:** “How do you know the old figure is a floor and not a peak?” Reply: “I do not know. It is a reasonable guess because users and watch time per user have been rising, but if the site had shrunk it would be a ceiling. I would look up a recent statement before relying on either.”

**Why these were chosen.** The lesson here is what to do with an anchor that is old. An old figure for a growing product is a floor, so a lower result is a signal that one of my inputs is low, not that the anchor is wrong. I change the one input I trust least and say so. The limit against total online waking time shows that the answer is in the right order of magnitude even without an anchor.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from users and not from videos?** The video route needs views per video and video length, which are two skewed guesses. Users times minutes uses behaviour I can reason about.
- *Number.* **Why 35% watching on a given day?** A guess for a site many people use but not daily. Low 15%, high 60%; the middle on a multiplying scale is about 30%; I used 35%.
- *Anchor.* **What if the 2017 figure is wrong?** Then the floor argument weakens. I said approximate and old, so I would treat it as a sanity bound and look for a newer figure.
- *Sensitivity.* **What if the daily share were 25%?** 2.5 billion × 0.25 × 70 ÷ 60 = about 730 million hours a day, the same as my uncalibrated first pass, which shows how much the answer depends on these two inputs together.
- *Unit.* **How many person-years is a billion hours?** A year has 8,760 hours, so a billion hours a day is about 114,000 person-years of viewing every day.
- *Business.* **What would a PM do with it?** Watch time is a measure of use, not of value. I would pair it with a guardrail, such as a survey of whether time was well spent, because a rise in hours can come from autoplay and not from help.

### 31. Navigated car and bike trips per day in India

**Question.** How many trips per day in India are started with a maps app’s turn-by-turn navigation?

**What this tests.** A demand route and a supply route that split the same population differently, a professional-driver segment that is easy to forget, and a limit against all trips.

**Think it through.**

1. Clarify: one trip started with navigation on, any navigation app, motor vehicles (cars, two-wheelers, cabs, delivery bikes, trucks), one day, India.
2. Route 1, from phones: about 750 million smartphone users (guess, same as Example 3). Share who start a navigated trip on a given day: 5% (guess) = 37.5 million people. Trips each: 1.3. 37.5 million × 1.3 = about 49 million trips.
3. Route 2, from vehicles: about 250 million motor vehicles (Example 11). Private owners who navigate on a day: 4% = 10 million, 1.2 trips each = 12 million. Add the professionals, who navigate all day: cab, delivery and truck drivers, about 4 million (guess), 6 navigated trips each = 24 million. Total 36 million.
4. The routes differ by about 1.35 times, close for a first pass. The geometric middle is about 42 million, so I say about 40 million, range 30 to 50 million.
5. As a limit: 250 million vehicles at about 1.5 trips a day is about 375 million vehicle trips. 40 million navigated is about 11% of all trips. Plausible, because most trips are repeated routes people already know (home to work), and navigation is used for new places.
6. Per second: 40 million ÷ 86,400 is about 460 a second on average; with a peak of 3 times, about 1,400 a second, which is the rate at which route requests start.
7. Moves it most: the share of private owners who navigate on a given day, because the professional segment is smaller in people but heavy in trips.

**The answer, said aloud.** “I count trips started with turn-by-turn navigation, any app, motor vehicles, one day in India. From phones: 750 million smartphone users, a guess; 5% start a navigated trip on a day, 37.5 million; 1.3 trips each: about 49 million. As a second route from vehicles: 250 million vehicles, 4% of owners navigate on a day, 10 million people at 1.2 trips, 12 million; plus about 4 million professional drivers, cabs, delivery and trucks, at 6 navigated trips each, 24 million; total about 36 million. The routes differ by about 1.35 times, so I take the middle, about 40 million, range 30 to 50. As a limit, 250 million vehicles at 1.5 trips a day is about 375 million trips, so 40 million is about 11% navigated, plausible because most trips repeat routes people know. That is about 460 requests a second on average and about 1,400 at a peak of 3 times. The assumption that moves it most is the share of private owners who navigate on a day.”

**If the interviewer pushes:** “Why add professional drivers separately?” Reply: “Because they navigate many times a day, so they are few in number but a large part of the trips. If I used the average owner behaviour for them I would undercount by about half in this route.”

**Why these were chosen.** I wanted two routes that cut the population differently: one by who has a phone, one by who has a vehicle. The vehicle route forces me to add the professional drivers, a segment that route 1 hides inside a single average. The two routes disagree by only 1.35 times, and I take the geometric middle because I do not know which is better and say so. The limit against all vehicle trips tells me whether 40 million is a small slice or an impossible share.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why not use 1.4 billion people?** Navigation needs a phone and a trip, so the population that could use it is smaller. Starting from everyone would add a share-with-phones guess.
- *Number.* **Why 5% of phone users on a given day?** A guess. Low 2%, high 10%; the middle on a multiplying scale is about 4.5%, and I used 5%.
- *Disagreement.* **What if route 2 had been 15 million?** About 3 times lower than route 1, so I would look for the line that diverges: the professional segment. If that segment were 1 million drivers, not 4 million, route 2 would fall to 12 + 6 = 18 million, which would match route 1 only if owners navigate more than I assumed.
- *Unit.* **Trips, or kilometres driven with navigation?** Trips started. For kilometres I would multiply by an average navigated trip length, about 12 km (a guess), which gives about 480 million km a day.
- *Peak.* **When is the peak?** Morning and evening commutes, and weekends for leisure trips. I use 3 times the average, about 1,400 route starts a second, because trips start in a few windows.
- *Business.* **What would a PM do with this?** Judge whether a new feature (say a lane-level guidance mode) reaches enough drivers. 40 million trips a day means a feature used on only 1% of trips still gets 400,000 uses a day, enough to measure.

### 32. Photo and video storage added per day in India

**Question.** How much new photo and video storage do India’s backed-up phone libraries add per day?

**What this tests.** A product of four inputs where one (video) dominates, a check from a known free quota, and a comparison with an earlier example.

**Think it through.**

1. Clarify: new bytes uploaded to a cloud photo service by users in India, per day, one copy, no replication, no editing versions.
2. Users: 750 million smartphones (Example 3). Share with automatic backup on: 30% (guess) = 225 million.
3. Photos per backed-up user per day: 4 (guess). Size of a phone photo: about 3 MB (a 12-megapixel photo is typically 2 to 4 MB). 4 × 3 = 12 MB.
4. Video, the part that dominates: 0.3 clips a day per user (one clip every three days), 50 MB each (a 30-second clip in high quality is 40 to 60 MB). 0.3 × 50 = 15 MB.
5. Per user per day: 12 + 15 = 27 MB. Total: 225 million × 27 MB = 6.1 petabytes a day. Per year: about 2.2 exabytes.
6. Check 1, a quota people know: 27 MB a day is 9.9 GB a year. As far as I know a free account has 15 GB shared across services, so it would fill in about 1.5 years. That matches the common experience of getting a storage warning after a year or two.
7. Check 2, against Example 28: that was about 3.4 PB a day for all mail worldwide. A user adds 27 MB of photos against 3.75 MB of mail, 7 times more, and photos from India alone would be about 1.8 times all mail. It is believable because one photo is about 40 times the size of an average message.
8. Moves it most: video, because 15 of the 27 MB per user come from 0.3 clips a day. Without video the total would be 225 million × 12 MB = 2.7 PB a day.

**The answer, said aloud.** “I count new bytes uploaded to a cloud photo service by users in India, one copy, per day. 750 million smartphone users; 30% with backup on, a guess, 225 million. Four photos a day at about 3 MB is 12 MB. Video dominates: 0.3 clips a day at 50 MB is 15 MB. So about 27 MB per user and about 6.1 petabytes a day, about 2.2 exabytes a year. As a check against a quota people know, 27 MB a day is about 10 GB a year, and as far as I know a free account has 15 GB shared, so it fills in about a year and a half, which matches experience. As a second check, Example 28’s mail storage was about 3.4 petabytes a day worldwide; a photo is about 40 times the size of a message and a user adds more per day, so India’s photos being about twice all mail is believable. The assumption that moves it most is video: without it the total would be 2.7 petabytes a day.”

**If the interviewer pushes:** “How would you cut this cost?” Reply: “Compress video on upload, remove near-duplicates, and offer a lower-quality option. Video is more than half of the bytes, so I would start there and measure how many users notice.”

**Why these were chosen.** The structure is four multiplications, and the useful insight is which one dominates. I list photos and video separately because averaging them would hide that video is more than half. The free quota check turns a petabyte figure into something a person can judge, and the comparison with Example 28 checks that I stayed in the right order of magnitude against a number I derived earlier. I keep one copy and no replication because the question asks about the data added, and I say so.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why split photos and video?** Their sizes differ by more than ten times, so an average of the two would hide where the bytes are.
- *Number.* **Why 30% with backup?** A guess. Many phones back up by default but some users turn it off or have a full quota. Low 15%, high 55%; the middle on a multiplying scale is about 29%.
- *Unit.* **Petabytes per day or per second?** 6.1 PB a day is about 70 GB a second (6,075 TB ÷ 86,400 is about 0.07 TB a second), which is the sustained upload rate the network has to absorb.
- *Sensitivity.* **What if only 15% had backup on?** Half: about 3 PB a day.
- *Change.* **What if phone cameras move to 50-megapixel photos?** Photos grow to about 8 MB, so photos become 32 MB a day per user and the total rises from 27 to 47 MB, about 10.6 PB a day, which is a good reason to watch camera trends.
- *Check.* **Is the 1.5 years to fill 15 GB believable?** Yes, for a user who takes about 4 photos and a clip every few days. Heavy users fill it in months and light users never do.

### 33. Concurrent video calls at the weekday peak in India

**Question.** How many video calls are running at the same time in India at the busiest weekday hour?

**What this tests.** A concurrent quantity (people at one moment), two routes that start from different facts about the same group, and the geometric middle when they disagree.

**Think it through.**

1. Clarify: calls happening at one instant, any video-call product; then the share of one product; people in a call, not people with the app.
2. The group that makes calls at work: knowledge workers, people at desks. Guess 40 million in India (IT and business services, banks, offices, plus teachers on remote classes).
3. Route 1, share in a call at the peak hour: 10% (guess) = 4 million people in a call at once.
4. Route 2, from time: a knowledge worker spends about 5 hours a week in video calls (guess) out of a 40-hour week = 12.5% of working hours. The busiest hours, late morning and mid-afternoon, are about 1.5 times the average: about 19%. 40 million × 19% = 7.5 million people.
5. The routes differ by 1.9 times. The geometric middle is about 5.5 million people in calls at once.
6. Calls: about 4 people per call (guess; many are two people, some are twenty). 5.5 million ÷ 4 = about 1.4 million concurrent calls.
7. One product’s share: 25% (guess) = about 340,000 calls at once, about 1.4 million participants.
8. As a limit: 1.4 million participants is about 3.4% of the 40 million knowledge workers, a believable share for one product at the peak.
9. Moves it most: the share of workers in a call at the peak hour.

**The answer, said aloud.** “I count calls running at one instant at the busiest weekday hour, all products, then one product’s share. The group is knowledge workers, about 40 million, a guess. Route 1: 10% in a call at the peak hour, 4 million people. As a second route, from time: about 5 hours of video calls in a 40-hour week is 12.5%, and the busiest hours are about 1.5 times the average, about 19%, so 7.5 million people. They differ by 1.9 times, and I take the geometric middle, about 5.5 million people in calls at once. At about 4 people per call that is about 1.4 million concurrent calls. For one product with about 25% of the market, a guess, that is about 340,000 calls, 1.4 million people. As a limit, that is about 3.4% of knowledge workers, believable for one product. The assumption that moves it most is the share of workers in a call at the peak.”

**If the interviewer pushes:** “Why take the middle and not pick the better route?” Reply: “I do not know which of my two guesses is better. Taking the middle limits the worst case: if either route is right, I am within 40% of it.”

**Why these were chosen.** The lesson is concurrency: the question is about one instant, not a day, so the key input is the share of people doing the activity at the peak hour. I derive it two ways, directly and from time spent, and when the routes disagree by less than 2 times I take the geometric middle and say it. The participants-per-call input matters because calls are fewer than people, and the question asks for calls. A limit against the working population shows that the result is not absurd.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why not start from all phone users?** Video calls at work are done by a smaller group, and starting from everyone would hide the main guess, which is the size of that group.
- *Number.* **Why 4 people per call?** A guess. Many calls are 2 people, a few are meetings of 10 to 30; the average is pulled up by the big ones but most calls are small. Low 2.5, high 7; the middle on a multiplying scale is about 4.2.
- *Disagreement.* **What if route 2 had been 15 million people?** About 4 times route 1, so I would look for the divergent line: the 40 million group size would be too high, or the 5 hours a week. At 2.5 hours a week route 2 halves to about 3.8 million, matching route 1.
- *Unit.* **Why concurrent calls and not calls per day?** Capacity is set by how many run at once. Calls per day would hide the peak.
- *Change.* **What happens on a day schools run online classes?** Teachers and students add many people in calls at the same time, which could double the peak. I would ask whether the question includes schools.
- *Test.* **How would you check the 10%?** Look at one day’s data for concurrent calls and divide by the number of daily active users of a comparable product.

### 34. Payments per second on one payments app at the evening peak

**Question.** How many UPI payments per second does one large payments app handle at its evening peak?

**What this tests.** Building on an earlier anchor, going from a daily count to a peak second, and a bottom-up route from the app’s own users.

**Think it through.**

1. Clarify: payments initiated through one app, per second, at the busiest part of a normal day; not festival days.
2. Start from the anchor in Example 3: about 750 million payments a day across the whole system (about 23 billion a month, approximate).
3. The app’s share: 35% (guess; I recall the two leading apps each have a large share, approximately a third to a half, but I am unsure of the exact split) = about 262 million a day.
4. The busiest hour carries about 8% of the day’s payments (guess: the average hour carries 4.2%, and evenings are about twice that). 750 million × 8% = 60 million in the hour; the app’s part, 35%, is 21 million. 21 million ÷ 3,600 = about 5,800 a second.
5. Bursts inside the hour: the busiest minute is perhaps 1.5 times the hour’s average. 5,800 × 1.5 = about 8,700 a second.
6. Check 1, a second route from the app’s users: 150 million monthly users (guess) × 35 payments a month = 5.25 billion a month, about 175 million a day. That is lower than 262 million by 1.5 times, but within a first-pass range. At 175 million a day the peak hour would be 14 million, 3,900 a second, bursts 5,800.
7. Check 2, a limit: 21 million payments in the peak hour is about 14% of the app’s 150 million users paying in that single hour. Plausible for an evening hour when many people pay for dinner, rides and transfers.
8. Answer: about 6,000 a second at the busiest hour’s average, about 9,000 at the busiest minute; range 4,000 to 10,000. Capacity should be planned above this.
9. Moves it most: the busiest hour’s share of the day.

**The answer, said aloud.** “I count payments initiated through one app, per second, at the evening peak of a normal day. I use the anchor from earlier: about 750 million payments a day across the system, approximate. The app’s share is a guess, 35%, about 262 million a day. The busiest hour carries about 8% of the day, a guess, twice the average hour, so 60 million for the system and 21 million for the app: about 5,800 a second. The busiest minute is perhaps 1.5 times the hour, about 8,700 a second. As a second route from the app’s users, 150 million users at 35 payments a month is about 175 million a day, which gives about 3,900 a second in the hour and 5,800 in the busiest minute. The two routes are within 1.5 times. As a limit, 21 million payments in the busiest hour is about 14% of the app’s users paying in that hour, plausible for an evening. So about 6,000 a second at the hour’s average and about 9,000 at the busiest minute, range 4,000 to 10,000. The assumption that moves it most is the busiest hour’s share of the day.”

**If the interviewer pushes:** “What happens on a festival evening?” Reply: “The share of payments falling into the busiest hour rises and the total rises, so it can be 2 or 3 times the normal peak. That is why capacity is planned for festivals and not for ordinary days, and I would ask what level the team is designing for.”

**Why these were chosen.** I reuse the system total from an earlier example, which is a legitimate anchor, but I say it is recalled and approximate. The step from a day to a second needs two separate guesses, the busiest hour’s share and the burst inside the hour, so I keep them separate and visible. A bottom-up route from the app’s own users shares only the app’s share guess, so it is a real check. The limit expresses the peak as a share of users paying in one hour, which is a human behaviour I can judge.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use the system total?** It is the firmest number I recall. An app-only guess from scratch would need three or four independent guesses.
- *Number.* **Why 8% for the busiest hour?** A guess. If payments were spread evenly each hour would carry 4.2%. Evenings are busier, so about 2 times that, 8%.
- *Disagreement.* **Which route do you trust more?** The anchor route, because the system total is a published figure. The bottom-up route uses two guesses, users and payments per user, and I would use it to catch an error, not to set the answer.
- *Peak.* **Why does the burst inside the hour matter?** A system fails on its busiest second, not on its average one. The busiest minute is higher than the hour’s average, so I plan for the burst.
- *Sensitivity.* **What if the app’s share were 20%?** Everything scales down by 20 ÷ 35, to about 3,300 a second at the hour and 5,000 at the busiest minute.
- *Business.* **What would the PM do with the number?** Decide the load-test target. If the load test only proves 6,000 a second, there is no room for a festival day, so the target should be at least 3 times higher.

### 35. Worldwide search queries per second at peak

**Question.** How many search queries per second should a worldwide search engine be built to handle at its peak?

**What this tests.** Converting a yearly company figure to a per-second rate, a peak factor that depends on time zones, and design headroom as a separate step from the estimate.

**Think it through.**

1. Clarify: queries per second, worldwide, at the busiest moment of a normal day; then what to build for.
2. Anchor: Google said in 2025 it sees more than 5 trillion searches a year (approximate; verify). 5 trillion ÷ (365 × 86,400) = about 158,500 a second on average.
3. Peak factor: the world spans every time zone, so when one region sleeps another wakes, and the daily swing is gentler than in one country. Guess 1.4 times: about 222,000 a second.
4. Check 1, bottom-up: 5.5 billion internet users (approximate); 60% search on a given day (guess) = 3.3 billion; 4 searches each = 13.2 billion a day = about 153,000 a second. That is within 4% of the anchor, so the bottom-up route and the anchor agree.
5. Check 2, per person: 5 trillion ÷ 8 billion people = about 625 searches a year each, 1.7 a day. Plausible, since many people do not search every day.
6. Events: a big world event can double traffic for a short time. 2 times the average is about 317,000 a second.
7. What to build for: the estimate is 222,000 at peak and perhaps 320,000 for a spike. A design target adds headroom of about 30%, so about 290,000 to 410,000 a second. I label this step as a design choice, not an estimate.
8. Moves it most: the peak factor, since the daily total is anchored.

**The answer, said aloud.** “I count queries per second worldwide at the busiest moment of a normal day. As an anchor, Google said in 2025 it sees more than 5 trillion searches a year, approximate. Divided by 365 times 86,400 seconds, that is about 158,500 a second on average. The world spans all time zones, so the daily swing is gentle, and I guess a peak of 1.4 times, about 222,000 a second. As a second route, 5.5 billion internet users, 60% searching on a day, 4 searches each, is 13.2 billion a day, about 153,000 a second, within 4% of the anchor. As a limit, 5 trillion over 8 billion people is about 1.7 searches per person per day, plausible. A major event can double the average, about 317,000 a second. What to build for is a separate step: with 30% headroom, about 290,000 to 410,000 a second. The assumption that moves it most is the peak factor.”

**If the interviewer pushes:** “Isn’t your bottom-up route just built to match the anchor?” Reply: “It partly is, since 4 searches per user is a number I used earlier and I knew the anchor. So I do not count it as independent. It shows only that the guesses are consistent with the figure, not that either is right.”

**Why these were chosen.** The question mixes an estimate (peak rate) with a design choice (what to build for), and I separate them: the estimate is 222,000 and the design target adds headroom. I explain the peak factor from the geography of the user base, which is a reason and not just a number. I say openly that the bottom-up check is not independent because I used inputs I had seen before, which is the honest way to describe a check that agrees too neatly.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use a company figure instead of building from scratch?** It is the firmest number I recall, and I state its date. The bottom-up route is the check, not the answer.
- *Number.* **Why 1.4 times for the peak?** A guess. A single country can see 2 to 3 times; a global service averages across zones, so less. Low 1.2, high 2; the middle is about 1.5.
- *Unit.* **Why divide by 365 × 86,400?** A year has about 31.5 million seconds. 5 trillion ÷ 31.5 million is about 158,500 a second.
- *Sensitivity.* **What if the peak factor were 2?** 317,000 a second, 43% higher than my answer, so the factor is the number to find out.
- *Change.* **What if AI-written answers make each query cost more?** The count of queries is the same, but the work per query rises, so the cores needed rise by the cost ratio. If it doubled, capacity must double though the query rate has not changed.
- *Test.* **How would you test the peak factor?** From one week of per-minute query counts, divide the busiest minute by the weekly average.

## Examples 36 to 45: Google products in India and at scale

These ten train the skills that appear once the basic chain is easy: reconciling a supply route with a demand route (36), choosing between two company statements that disagree (39, stated openly and not hidden), working out capacity and bandwidth (41, 44), seeing that a small error rate on a huge base is a large number (43), and finding who crosses a threshold (45). Example 36 also sets the smartphone count that later examples refer to, and notes where Examples 3, 31 and 32 used a higher figure.

### 36. Smartphones in use in India: a supply route against a demand route

**Question.** How many smartphones are in active use in India, and how many of them run Android?

**What this tests.** A stock built from a yearly flow (sales × lifetime), a demand route from the population, and a third check that leaves a gap you must explain rather than hide.

**Think it through.**

1. Clarify: phones used in the last month, not phones sitting in drawers; one phone per person counted once, even if a person owns two.
2. Route 1, supply (stock = yearly flow × how long each unit lasts): new smartphones sold in India about 150 million a year (I recall 140 to 150 million shipments a year; approximate, verify). A phone stays in use about 4.5 years counting its second owners (guess; low 2.5, high 6; the middle on a multiplying scale is about 3.9). 150 million × 4.5 = 675 million. Sales were lower in earlier years, so the true stock is a little below sales × life: take 90%, about 607 million.
3. Route 2, demand: people aged 15 and over are about 78% of 1.4 billion, about 1.1 billion (guess). Share who use a smartphone: 60% (guess). 1.1 billion × 60% = 660 million.
4. The routes differ by 9%. The geometric middle is about 633 million.
5. Check, a gap to explain: surveys report about 950 million active internet users in India (approximate; a survey figure from 2025). That is 1.46 users per phone at 650 million phones. The explanation is shared phones (a family sharing one device) and the survey counting anyone who went online in a month, not phone owners. If each phone served 1.3 people, 950 million users would need about 730 million phones. So the check points a little higher than my two routes.
6. Answer: about 650 million, range 600 to 750 million. Android share about 95% (I recall about 95% in India; approximate), so about 620 million Android phones.
7. Consistency with earlier examples: Examples 3, 31 and 32 used 750 million as a round figure. That is the top of this range, about 15% above 650. A 15% change moves those answers by 15%, inside their error bars, and I would re-run them with 650 if the number mattered.
8. Moves it most: how long a phone stays in use (supply route) and the share of adults with a smartphone (demand route).

**The answer, said aloud.** “I count smartphones used in the last month, one per person. From supply: about 150 million sold a year, approximate; a phone stays in use about 4.5 years counting second owners, a guess; that is 675 million, and since sales were lower in earlier years I take 90%, about 607 million. From demand: people aged 15 and over are about 1.1 billion, a guess, and 60% use a smartphone, a guess: 660 million. The routes differ by 9%, so about 630 million. As a check, surveys report about 950 million active internet users, approximate, which is 1.46 per phone; shared family phones explain some of that, and at 1.3 users per phone I would need about 730 million phones, so the check points a little higher. My answer: about 650 million, range 600 to 750 million, and about 95% Android, so about 620 million Android phones, approximate. The assumptions that move it most are phone lifetime and the share of adults with a smartphone. One note: Examples 3, 31 and 32 used 750 million, the top of this range, so those answers may be about 15% high, inside their error bars.”

**If the interviewer pushes:** “Your internet users are 950 million. Isn’t 650 million phones too low?” Reply: “It may be. The check pointed higher, which is why I give a range up to 750 million. But internet users count anyone who went online in a month, including people on a shared phone or a feature phone that browses, so the two figures need not match.”

**Why these were chosen.** A stock of devices is the classic case for a supply route: yearly sales times how long each lasts. The second route starts from people, so the two share no input. The third figure disagrees, and I keep the disagreement visible and explain it by phone sharing, instead of quietly tuning an input until everything matches. I also check my earlier examples against this result and say so, which is how a series of estimates stays honest.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why multiply sales by lifetime?** A stock equals the yearly flow times the time each unit stays. If 150 million enter each year and each stays 4.5 years, then about 675 million are in use at once, less a correction because sales were lower earlier.
- *Number.* **Why 4.5 years?** A guess. A phone is used 2.5 to 3 years by the first owner and often 2 more by a second owner. Low 2.5, high 6; the middle on a multiplying scale is about 3.9, and I used 4.5 because second-hand use is common in India.
- *Disagreement.* **Which route would you trust if they were 2 times apart?** I would look for the line that diverges before choosing. With a 2-times gap, one of the three guesses (sales, lifetime, share of adults) is far off; the one I can check fastest is sales, from a published shipment figure.
- *Sensitivity.* **What if the lifetime were 3.5 years?** 150 million × 3.5 × 0.9 is about 470 million, which is 27% below 650, so lifetime moves the supply route a lot.
- *Unit.* **Phones or people?** People who use a smartphone. A person with two phones, or two people on one phone, would break the match, which is why I explain the internet-users gap by sharing.
- *Business.* **What would a PM do with the Android figure?** Size the audience for a feature that needs a recent Android version; if only 40% of phones run it, 620 million × 40% is about 250 million people who can use it on day one.

### 37. App installs per day on an app store in India

**Question.** How many app installs happen per day on Android phones in India?

**What this tests.** Splitting a flow into two different causes that add (steady use and new-phone setup), and judging a number by what one person does.

**Think it through.**

1. Clarify: new installs of an app on a phone, including re-installs on a new phone, not updates; all apps; one day.
2. Cause 1, steady use: 650 million smartphone users (Example 36). New apps installed per user per month: 1.5 (guess; low 0.5, high 4). 650 million × 1.5 ÷ 30 = about 32.5 million a day.
3. Cause 2, new-phone setup: about 150 million new phones a year (Example 36). When a person sets up a new phone, they restore about 30 apps (guess; low 15, high 50; the middle on a multiplying scale is about 27). 150 million × 30 ÷ 365 = about 12.3 million a day.
4. These two add because they are different events: total about 44.8 million installs a day.
5. Check 1, per person: 44.8 million × 365 ÷ 650 million is about 25 installs per person per year, about 2 a month. My own habit is one or two new apps a month plus a bulk restore every few years, so it is plausible.
6. Check 2, data moved: about 40 MB per install (guess; low 10 MB, high 150 MB; the middle is about 39) gives 44.8 million × 40 MB = about 1.8 PB a day, about 21 GB a second. Example 32’s photo uploads were 6 PB a day, so installs are about 30% of that, believable because an app is far smaller than a day of photos and videos.
7. Peak: the festive season and the week after a new-phone launch bunch the setup installs, so some days are well above average.
8. Moves it most: new apps per user per month.

**The answer, said aloud.** “I count installs, including restores on a new phone, not updates, per day. Two causes that add. Steady use: 650 million users at 1.5 new apps a month, a guess: about 32.5 million a day. New-phone setup: 150 million phones a year, each restoring about 30 apps, a guess: about 12 million a day. Total about 45 million a day. As a check per person, that is about 25 installs a year, two a month, which matches how people behave. As a second check, at about 40 MB an app that is about 1.8 petabytes a day, about 30% of Example 32’s photo uploads, believable because an app is small. The assumption that moves it most is new apps per user per month.”

**If the interviewer pushes:** “How would you check the 1.5?” Reply: “Ask a sample of people how many apps they installed in the last 30 days, and look at how many are zero. I expect many zeros and a few people installing ten, so the average hides a skewed spread.”

**Why these were chosen.** I split the flow by cause instead of using one average, because a new phone produces a burst of installs unlike steady use, and averaging them would hide that. The two causes use different inputs, so I add them. The per-person check turns a national number into behaviour I can judge, and the data check ties this estimate to one I already derived.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why add two causes and not one average?** A new phone triggers 30 installs at once, while steady use adds one app now and then; one average would blur the two.
- *Number.* **Why 30 apps restored?** A guess. Many people keep about 20 to 40 apps they use; low 15, high 50.
- *Sensitivity.* **What if setup restored 15 apps?** Cause 2 halves to about 6 million, and the total falls to about 39 million, 13% lower.
- *Unit.* **Installs or unique apps?** Installs. The same app installed by a million people is a million installs. For unique apps I would need the catalogue size, a different estimate.
- *Peak.* **When are installs highest?** Around festive sales and the days after a popular phone launches, because setup installs bunch.
- *Business.* **What does a PM do with this?** Judge reach: a feature in a new app that gets 0.1% of daily installs gets about 45,000 installs a day, a measurable launch.

### 38. Spoken requests to a voice assistant per day in India

**Question.** How many spoken requests (voice searches and assistant commands) are made on phones in India per day?

**What this tests.** A count with two different definitions of the same thing, reuse of an earlier derived number, and an honest statement when no anchor is known.

**Think it through.**

1. Clarify: one spoken request is one query: a voice search, ‘play a song’, ‘call Mom’, ‘set an alarm’. Phones only, one day.
2. Route 1, from phone users: 650 million smartphone users (Example 36). Share who speak at least one request on a given day: 15% (guess; low 5%, high 30%) = 97.5 million. Requests each: 3 (guess). 97.5 million × 3 = about 292 million a day.
3. Route 2, from searches (Example 6 gave about 2.7 billion searches a day in India): voice share of searches 10% (guess) = 270 million. Assistant commands that are not searches (calls, alarms, music) add about 50% more (guess): 405 million. This route reuses my Example 6 result, so it is not fully independent.
4. The routes differ by 1.4 times. The geometric middle is about 344 million, so about 350 million a day, range 250 to 450 million.
5. No anchor: I do not recall a reliable published figure for voice requests in India, so I say that instead of inventing one.
6. Limit: 350 million ÷ 650 million phones is about 0.54 requests per phone per day, believable because most people never use voice and a few use it ten times.
7. Per second: 350 million ÷ 86,400 is about 4,050 a second on average; peak 3 times, about 12,000.
8. Moves it most: the share of users who speak a request on a given day.

**The answer, said aloud.** “I count spoken requests on phones in India, one day, voice searches and assistant commands. From phone users: 650 million, 15% speak at least once on a day, a guess, about 97 million people, at 3 requests each: about 290 million. As a second route from searches, I reuse Example 6, 2.7 billion searches a day; 10% by voice, a guess, is 270 million, plus about 50% more for commands that are not searches, a guess: about 400 million. This second route reuses my earlier result, so it is not fully independent. They differ by 1.4 times, so I take the middle, about 350 million a day, range 250 to 450 million. I do not recall a reliable published figure, so I have no anchor and I say so. As a limit, 350 million over 650 million phones is about half a request per phone per day, plausible because most people never use voice. That is about 4,000 a second on average and 12,000 at peak. The assumption that moves it most is the share of users who speak a request on a given day.”

**If the interviewer pushes:** “Why not look up an official number?” Reply: “If I had access I would, and I would put it next to my range. In an interview I say that I have none and give the range with its reasoning.”

**Why these were chosen.** The lesson is honesty about what I know: when there is no figure I trust, I say so and let the limit check stand in for an anchor, instead of making up an authority. The second route reuses an earlier example and I say it is not independent, which keeps the claim of two routes honest. The definition matters: counting only searches or counting commands too changes the answer by about 50%, so I state the definition.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why define a request broadly?** The question says spoken requests, and people use voice for commands as much as for searches. A narrow definition would undercount.
- *Number.* **Why 15% on a given day?** A guess. Voice use is common among some users and absent among most. Low 5%, high 30%; the middle on a multiplying scale is about 12%, and I used 15%.
- *Unit.* **How much audio is that?** About 4 seconds a request, at about 16 kilobits a second, is about 8 KB; 350 million requests is about 2.8 terabytes of audio a day, small compared with Example 32’s photos.
- *Change.* **What if recognition fails on 5% of requests?** 5% of 350 million is about 17.5 million failures a day, which a PM would prioritise by language, since accuracy differs between languages.
- *Disagreement.* **What if the true figure were 1 billion a day?** That is 3 times my middle, about 1.5 requests per phone per day; I would then doubt the 15% share and look at whether it counts always-listening wake-word activations.
- *Business.* **Which number would you track?** Share of users making a request that succeeds on the first try, because a failed request teaches people not to use voice.

### 39. Words translated per day, when two company statements disagree

**Question.** How many words does a large free translation service translate per day?

**What this tests.** A first-principles route, an anchor from the company, and what to do when two anchors differ by about 4 times and cannot be reconciled.

**Think it through.**

1. Clarify: words of text translated, all surfaces (app, website, browser), worldwide, one day.
2. Users: Google said in April 2026 that Translate is used by over a billion people a month (approximate; as reported from its anniversary statement). Share who use it on a given day: 20% (guess; low 10%, high 40%) = 200 million.
3. Words per daily user: 150 (guess; a few phrases, a short message, or a page; low 50, high 500; the middle is about 158). 200 million × 150 = 30 billion words a day.
4. Anchor, current: the same statement said Translate processes about 1 trillion words a month (approximate). 1 trillion ÷ 30 = about 33 billion a day. Mine is 10% lower.
5. Anchor, older: Google said in 2016 that people translate over 100 billion words a day, and in 2018 that it was about 143 billion a day (approximate). The 2018 figure is about 4.3 times the 2026 figure per day. A service that has grown should not fall by 4 times, so the counts must measure different things. I cannot tell which: perhaps the older figure included automatic page translation in a browser, perhaps the counting unit changed. I would say that I cannot reconcile them and prefer the newest statement, because it is the most recent and it is close to my own route.
6. A caution: my route and the newest figure agree, but each of my inputs could be off by 3 times either way, so the agreement may be luck. I would not claim it as proof.
7. Limit: 33 billion words a day ÷ 200 million daily users is about 165 words each, about two paragraphs, believable.
8. Size: 33 billion words × about 6 bytes is about 200 GB a day of text, tiny, so storage is not the problem; compute is.
9. Moves it most: words per daily user, and the daily share of monthly users.

**The answer, said aloud.** “I count words translated per day, worldwide, all surfaces. Google said in April 2026 that over a billion people use Translate a month, approximate. If 20% use it on a day, a guess, that is 200 million, and at about 150 words each, a guess, 30 billion words a day. As an anchor, the same statement said about 1 trillion words a month, approximate, which is about 33 billion a day, within 10% of mine. As another anchor, I recall statements of over 100 billion a day in 2016 and about 143 billion a day in 2018. Those are 3 to 4 times higher than the newest figure and a service that has grown should not fall that much, so they probably count differently, perhaps including automatic web page translation. I cannot reconcile them, so I would use the newest and say so. My inputs could each be off by 3 times, so my agreement with the newest figure may be luck. As a limit, 33 billion words over 200 million daily users is about 165 words each, about two paragraphs. The assumption that moves it most is words per daily user.”

**If the interviewer pushes:** “Which figure would you tell the team?” Reply: “About 30 billion words a day, from the newest statement and my own route, with a note that older statements were 3 to 4 times higher and I could not explain the gap. If the team needs a firm number I would ask the product owner which counting rules the old statements used.”

**Why these were chosen.** This example teaches what to do when two sources of the same company disagree: do not average them. I say that the older figures should not be higher than the newer unless the counting changed, prefer the one that is newer and matches my route, and flag the doubt out loud. I also say that my agreement with the newest figure could be luck because each of my inputs is uncertain, which is the honest way to describe a match.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from users and not from the web’s total text?** Translation is demanded by people, so users times use is closer to the cause. The web’s total text would need a guess about how much of it is translated.
- *Number.* **Why 20% daily?** A guess. Translate is a tool people use when they need it, so daily use is much lower than monthly use. Low 10%, high 40%.
- *Disagreement.* **Why not average the old and new statements?** Because I think they count different things. Averaging would make a number that matches neither definition.
- *Sensitivity.* **What if words per user were 500?** 200 million × 500 = 100 billion words a day, three times the newest anchor, so I would doubt my 500 and not the anchor.
- *Change.* **What would a larger share from India do?** If India, about 17% of internet users, used it twice as much as average, its share would be about 29% of the total, about 10 billion words a day, a figure a PM would use to prioritise Indian languages.
- *Unit.* **Words per second?** 33 billion ÷ 86,400 is about 385,000 words a second, which is about 2,500 requests a second if each has 150 words.

### 40. Mapping the roads of a city: Bengaluru street-level imagery

**Question.** How much street-level imagery would it take to cover every road in Bengaluru: how many images, how much storage, how many days of driving?

**What this tests.** A quantity (road length) with a published figure that depends on definition, a chain of dependent steps (length, spacing, size, speed), and a plan-style estimate.

**Think it through.**

1. Clarify: every public road in the city area; panoramas taken at regular spacing from a vehicle; one coverage pass, no repeats of old areas.
2. Road length, route 1, from area: the city area is about 741 km² (approximate). Road density varies from 10 to 35 km of road per km² across the city, so I use about 18 (guess; the middle on a multiplying scale of 10 and 35 is about 19). 741 × 18 = about 13,300 km.
3. Road length, route 2, from people: about 13 million people (guess) and about 1 km of road per 1,000 people (guess) = 13,000 km.
4. Anchor: the city authority’s recent figure is about 14,063 km (approximate; reported in 2026). Other sources give about 13,700 km, 10,200 km (an older report) and about 4,000 km (major roads only). The spread comes from what counts as a road. My routes are within 6% and 8% of 14,063. I would ask which definition the project uses.
5. Driving length: divided roads must be driven in both directions, so I add 25%: 14,063 × 1.25 = about 17,600 km.
6. Images: one panorama every 10 m means 100 per km: 17,600 km × 100 = 1.76 million panoramas.
7. Storage: about 5 MB per processed panorama (guess; low 2 MB, high 12 MB; the middle is about 4.9): 1.76 million × 5 MB = about 8.8 TB. The raw capture might be 4 times larger, about 35 TB.
8. Driving effort: average capture speed 20 km/h (city traffic and stops; guess), so 17,600 ÷ 20 = about 880 hours. About 6 hours a day have good light and legal driving conditions, so about 147 car-days. Add 30% for re-drives, closed roads and bad weather: about 190 car-days. With 8 cars, about 24 working days.
9. Limit: Bengaluru has about 12 million registered vehicles (reported 2026; approximate) on those roads, about 850 per km, so the imagery team’s cars are a negligible part of traffic.
10. Moves it most: which roads count, and capture speed.

**The answer, said aloud.** “I count one pass over every public road, panoramas every 10 metres. Road length: from area, about 741 square kilometres at about 18 km of road per square kilometre, a guess within a reported range of 10 to 35, gives about 13,300 km. As a second route, from people, about 13 million at about 1 km per 1,000 people, a guess, gives about 13,000 km. As an anchor, the city authority recently reported about 14,063 km, approximate, so I am within 8%; other reports range from 4,000 to 14,000 km depending on what counts as a road, so I would ask which definition to use. Divided roads are driven both ways, so I add 25%, about 17,600 km. At one panorama per 10 metres that is about 1.76 million panoramas. At about 5 MB processed each, a guess, that is about 8.8 terabytes, about 35 terabytes raw. At 20 km/h capture speed, about 880 hours, about 147 car-days of 6 usable hours, about 190 with a 30% allowance; with 8 cars, about 24 working days. As a limit, about 12 million registered vehicles on those roads is about 850 per km, so a few cars of ours are a negligible part of the traffic. The assumptions that move it most are which roads count and the capture speed.”

**If the interviewer pushes:** “Why would you add 30%?” Reply: “Because some roads will be closed, some will be re-driven because the light was bad, and rain stops capture. It is an allowance, not a measurement, and I would say so.”

**Why these were chosen.** This is a plan-style estimate: each step feeds the next, so an error early (road length) flows to all later numbers in proportion. I use a published figure to check the first step and note that it depends on a definition, which is a more useful thing to say than a precise number. The two roads-route inputs (density, people per road) are independent, so agreement means something. I separate processed and raw storage because the question could mean either.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why two routes for road length?** It is the input every later step depends on, so it deserves two independent routes and one published check.
- *Number.* **Why one panorama every 10 metres?** A design choice: closer spacing gives smoother movement but more storage. At 5 metres the images and storage double.
- *Sensitivity.* **What if the average capture speed were 30 km/h?** Driving hours fall to about 590, a third lower, so the duration is directly tied to speed.
- *Disagreement.* **What if the city authority gave 10,200 km?** My routes would be 30% above it, so I would ask which roads the figure excludes, perhaps lanes, service roads or unpaved streets, before changing my inputs.
- *Change.* **What if cameras capture in both directions at once?** The 25% extra driving for divided roads disappears if a vehicle carries cameras on both sides, so driving length is about 14,063 km and car-days fall by 20%.
- *Business.* **What would a PM do with the answer?** Decide how many cars to hire for a launch date and how fast the map can be refreshed. If refreshed yearly, the 190 car-days a year is a standing cost.

### 41. Streaming a big cricket match: viewers at once and bandwidth

**Question.** How many people can be watching a major India cricket match on streaming at the same instant, and how much bandwidth does that take?

**What this tests.** Concurrency at a one-off peak, checks from different measures (reach and watch time) that must be converted, and conflicting published figures.

**Think it through.**

1. Clarify: the busiest instant of the busiest match in a year, on streaming only, in India; then the network load.
2. Route 1, from phones: 650 million smartphone users (Example 36). A major final is watched by a large share: at the busiest moment 10% of phone users are streaming it (guess; low 4%, high 15%) = 65 million.
3. Route 2, from reach: reports for the 2026 semi-final said it reached more than 320 million viewers across TV and digital together (a company-reported figure; approximate). Say half watched on digital (guess) = 160 million. At the busiest moment about 40% of those are watching at once (guess; people drop in and out) = 64 million.
4. Anchor: the streaming platform and the cricket body reported a peak of about 65.2 million concurrent viewers for the 2026 India semi-final and 72.5 million for the final; one outlet printed a different final figure, so the sources disagree slightly (approximate). The 2023 final was about 59 million. My two routes, 65 and 64 million, match the semi-final figure closely. The guesses behind them are loose, so I treat the match as partly luck.
5. Plan for about 70 million at the peak, and for 30% more as a design margin: about 91 million streams.
6. Bandwidth: average stream of 1.5 Mbps (guess; phones adapt quality; low 0.7, high 3; the middle is about 1.45). 70 million × 1.5 Mbps = 105 million Mbps = 105 terabits a second.
7. Data per hour: 105 Tbps × 3,600 s ÷ 8 = about 47 petabytes an hour. Example 32’s photo uploads were about 6 PB a day, so one hour of this match moves as much as about 8 days of India’s photo uploads.
8. Check, watch time: the same report said total watch time across TV and digital for the semi-final exceeded 23 billion minutes. If half were digital (a guess), that is 11.5 billion minutes, about 192 million hours. A match lasts about 3.5 hours, so the average number watching at once is about 55 million. That is 84% of the 65.2 million peak, believable for a match people stay with.
9. Moves it most: the share of phone users watching at the peak, and the average bitrate.

**The answer, said aloud.** “I count people streaming at the busiest instant, in India, then bandwidth. From phones: 650 million, and about 10% watching at the peak, a guess: 65 million. As a second route from reach: a reported 320 million reached on TV and digital together, say half on digital, 160 million, and about 40% watching at the busiest moment: 64 million. As an anchor, I recall about 65 million at the 2026 semi-final and about 72 million at the final, approximate, and sources differ slightly. My routes match, but each guess is loose, so I treat the match as partly luck. I would plan for about 70 million, and 30% more as a design margin, about 91 million. At about 1.5 Mbps a stream, 70 million is about 105 terabits a second, about 47 petabytes an hour, as much as about 8 days of India’s photo uploads. As a check, a reported 23 billion minutes of total watch time, half digital, is about 192 million hours; over a 3.5-hour match that is about 55 million watching on average, 84% of the peak, plausible. The assumptions that move it most are the share watching at the peak and the bitrate.”

**If the interviewer pushes:** “What happens if the match goes to a super over?” Reply: “Peak concurrency rises in the last overs as people tune in late, so the highest point may come in the last few minutes. I would size for the final over, not the average over.”

**Why these were chosen.** The chosen skill is concurrency: the question is about an instant, so I estimate a share of the audience at the peak and say so. The second route converts reach, a figure over the whole event, into concurrency, which needs one more guess and I flag it. The watch-time check goes the other way, from total minutes to an average number watching, and it tests that my peak is not far above the average. I also say that two published figures for the same event differ, and I do not choose one silently.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why not estimate from TV households?** I do not have a reliable count of TV households. I prefer inputs I can state and check.
- *Number.* **Why 1.5 Mbps per stream?** A guess. Phones use adaptive quality, so most viewers receive 0.7 to 3 Mbps depending on the network. The middle on a multiplying scale is about 1.45.
- *Unit.* **Why petabytes per hour as well as terabits per second?** The first is what the content network serves in an hour, the second is the load at the busiest instant. They are the same quantity in different units, and a reader may think in either.
- *Sensitivity.* **What if the bitrate were 3 Mbps?** Twice the load: 210 terabits a second, so quality settings are a large cost lever.
- *Change.* **What does a streaming-only record mean for the number of viewers overall?** The record is a peak. The same event had far more unique viewers over the match, so I would not use concurrency to count audience.
- *Business.* **How would a PM use this?** To decide the lowest quality that still looks acceptable on a phone, because lowering the average bitrate by one third saves about 35 terabits a second at the peak.

### 42. Crawling the web: pages fetched per day by a search engine

**Question.** How many pages must a web search engine fetch per day to keep its index fresh, and how much data is that?

**What this tests.** A stock (index size) turned into a flow through refresh rates, a tiered assumption, and two checks that both use a published statement.

**Think it through.**

1. Clarify: page fetches by the crawler per day, new pages and re-visits, one search engine, the web in general; then data volume.
2. Index size: Google says its index holds hundreds of billions of web pages and is well over 100,000,000 gigabytes, which is 100 petabytes (a statement on its ‘how search works’ page). I take 400 billion pages (guess within ‘hundreds of billions’; a third-party estimate is in the same range, which I treat as weak).
3. Refresh in tiers, because pages change at very different rates: about 2% change daily and matter (news, forums, shops) and are fetched daily: 8 billion a day. About 18% are fetched weekly: 72 billion ÷ 7 = 10.3 billion a day. About 80% are fetched monthly or less: 320 billion ÷ 30 = 10.7 billion a day.
4. Total: 8 + 10.3 + 10.7 = about 29 billion fetches a day, about 335,000 a second.
5. Data: 100 KB per page fetched (guess; low 30 KB, high 500 KB; the middle is about 122 KB). 29 billion × 100 KB = about 2.9 petabytes a day, about 34 gigabytes a second.
6. Check 1, against the index: 100 petabytes ÷ 400 billion pages is about 250 KB per page, more than the 100 KB I fetch per page. That is believable, because the index keeps an entry for every word on every page, which adds structure beyond the page text. It does not contradict the fetch size.
7. Check 2, turnover: 2.9 PB a day against a 100 PB index is about 3% a day, so the data would be fully re-read about every 35 days, which fits the monthly tier covering most pages.
8. Check 3, scale: 335,000 fetches a second is about 2 times the 158,500 searches a second from Example 35. The web is read by the crawler at about the same rate as people read it through search, a believable order.
9. Moves it most: the share of pages refreshed daily and weekly (the top tiers carry most of the fetches per page).

**The answer, said aloud.** “I count crawler page fetches per day and the data. Google says its index holds hundreds of billions of pages and is well over 100 petabytes. I take 400 billion pages, a guess. Pages change at different rates, so I use tiers: 2% daily, 8 billion fetches a day; 18% weekly, about 10 billion a day; 80% monthly or less, about 10.7 billion a day. Total about 29 billion a day, about 335,000 a second. At about 100 KB a page, a guess, that is about 2.9 petabytes a day, about 34 gigabytes a second. As a check against the index, 100 petabytes over 400 billion pages is about 250 KB per page, bigger than the page fetched, which is believable because the index stores structure for every word. As a second check, 2.9 petabytes a day against a 100-petabyte index is about 3% a day, a full re-read about every 35 days, which fits a monthly tier for most pages. The assumption that moves it most is the share refreshed daily and weekly.”

**If the interviewer pushes:** “How would you know the tiers?” Reply: “I would measure how often a sample of pages changes over a few weeks and set the schedule from the change rate. If most pages never change, the monthly tier can be much longer and the fetch rate falls.”

**Why these were chosen.** The structure is a stock (index) converted to a daily flow by saying how often each part is revisited, which is the natural model for any refresh task. The tiers stand for real behaviour: not every page deserves the same care. The first check is about units, because the index holds more than the page, and the second is about turnover, a ratio that must be believable. I use a published statement from the company for the index size and keep the page count as my own guess within its range.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use tiers?** A single refresh rate would treat a news site and an abandoned page the same way. The tiers capture that the few pages that matter change often.
- *Number.* **Why 2% daily?** A guess. News, forums and shops are a small part of the pages in an index. Low 0.5%, high 5%; the middle is about 1.6%.
- *Sensitivity.* **What if 5% were daily?** Daily fetches rise from 8 to 20 billion, and the total from 29 to 41 billion, 42% more, so this tier carries the most uncertainty.
- *Unit.* **Fetches or data?** Both matter: fetches set the connections and servers, data sets the bandwidth. 335,000 a second and 34 GB a second.
- *Change.* **What if pages grow to 250 KB each?** Data would be 2.5 times larger, about 7.2 PB a day, while the fetch count stays the same.
- *Business.* **What would a PM watch?** Freshness: the share of top results whose cached copy is under a day old. A tier change is a cost against that measure.

### 43. What a 99.9% accurate spam filter still gets wrong

**Question.** A mail service’s spam filter is described as 99.9% accurate. How many good messages end up in the spam folder per day, and how many spam messages reach the inbox?

**What this tests.** Pinning down an ambiguous word (accurate), base rates, and expressing an error rate as an event a person experiences.

**Think it through.**

1. Clarify the word ‘accurate’. It could mean the share of all messages classified correctly, the share of good mail kept, or the share of spam caught. These are different. I say which I use: the filter wrongly flags 0.1% of good mail (false positive rate) and misses 0.1% of spam (false negative rate). I would ask the interviewer which they mean.
2. Volume: Example 8 gave about 90 billion messages a day delivered to the service. About half is spam (a commonly cited share; approximate): 45 billion spam, 45 billion good.
3. Good messages wrongly in spam: 0.1% × 45 billion = 45 million a day.
4. Per active account: 45 million ÷ 900 million active accounts = 0.05 a day, one every 20 days. Every person would notice a good message in spam about once every three weeks.
5. Spam reaching the inbox: 0.1% × 45 billion = 45 million a day, the same count by coincidence of the symmetric rates, also one per active account every 20 days.
6. A trade-off: wrongly hiding a good message is much worse than letting one spam through. Suppose we tighten the filter to a false-positive rate of 0.01%. Good mail in spam falls to 4.5 million a day, one per account every 200 days. Suppose that this makes the miss rate rise to 1%. Spam in the inbox rises to 450 million a day, 0.5 per active account per day.
7. The decision: the trade turns 40.5 million fewer wrongly hidden good messages into 405 million more spam messages. That is 10 spam messages for each good one saved. Whether that is worth it depends on how much worse one lost message is than 10 unwanted ones; for a message like a job offer or a bank code, probably yes.
8. Moves it most: the spam share of mail, because the number of good messages (the base for false positives) depends on it.

**The answer, said aloud.** “First, ‘accurate’ is ambiguous, so I define it: the filter wrongly flags 0.1% of good mail and misses 0.1% of spam; I would confirm that. From Example 8, about 90 billion messages a day; about half spam, a guess, so 45 billion each. Good mail in spam: 0.1% of 45 billion is 45 million a day, which is 0.05 per active account, one every 20 days. Spam in the inbox is also 45 million a day. As a trade-off: tighten false positives to 0.01%, 4.5 million a day, one per account every 200 days, and suppose the miss rate rises to 1%, so spam in the inbox rises to 450 million a day, 0.5 per account per day. That trades about 40 million fewer lost good messages for about 405 million more spam, 10 for 1. Because a lost message can be a job offer or a bank code, I would probably accept it, and test it. As a check, 45 million over 900 million active accounts is 0.05 per account, one every 20 days, which is a rate a user would notice. As a limit, a 1% false-positive rate would lose a good message about every two days per account, which no service could keep. The assumption that moves it most is the spam share.”

**If the interviewer pushes:** “So is 99.9% good or bad?” Reply: “A percentage means little without the base. 0.1% of 45 billion is 45 million events a day. What matters is what that looks like to a person, and that is one lost message every 20 days. Whether that is acceptable is a product decision, not a number.”

**Why these were chosen.** This is an analytical question that Google’s guide hints at: a headline percentage hides the size of the group it applies to. I define the term first, because the interviewer may mean something else, then convert an error rate into a daily count and into what one person feels. The trade-off step shows the decision: one number (false positives) bought at the cost of another (spam passing). I say that the exchange rate is a judgement, which keeps the estimate separate from the choice.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start with the definition of accuracy?** Because three common meanings give very different counts, and a wrong choice makes the whole answer wrong.
- *Number.* **Why assume half of mail is spam?** A commonly cited share; it varies by year. If it were 80%, good mail would be 18 billion and false positives would fall to 18 million at the same rate.
- *Unit.* **Why divide by active accounts?** To convert a population count into an experience. 45 million a day sounds huge; one message every 20 days per active account sounds like what users report.
- *Sensitivity.* **What if the false-positive rate were 1%?** 450 million a day, 0.5 per active account per day, one every two days, which would drive users away from the service.
- *Disagreement.* **What if the interviewer meant 99.9% of all messages correct?** Then 0.1% of 90 billion is 90 million errors a day, split between the two kinds in some way I would ask for; the estimate changes by about a factor of 2.
- *Business.* **What would you measure to decide on tightening?** The number of users who go looking for a message in the spam folder, and how often they find one, since that is what a false positive costs.

### 44. Pushing a phone software update to every Android phone in India

**Question.** A 1.5 GB software update is sent to eligible Android phones in India. How much data is that in total, and how much bandwidth does a three-week rollout need?

**What this tests.** Total volume as count × size, a staged rollout turning a total into a rate, and a peak that is set by when people behave, not by the average.

**Think it through.**

1. Clarify: one update, one pass, eligible phones only, downloaded once per phone; the data leaving the servers.
2. Phones: about 620 million Android phones in use (Example 36). Eligible for this update (recent enough software, enough storage): 60% (guess; low 40%, high 80%) = 372 million.
3. Size: 1.5 GB (guess; a monthly security patch may be a few hundred MB, a full version several GB; low 0.5 GB, high 3 GB; the middle is about 1.2 GB). Total: 372 million × 1.5 GB = 558 million GB = 558 petabytes.
4. Rollout over three weeks (21 days), in stages: 558 PB ÷ 21 = about 26.6 PB a day, about 307 gigabytes a second, about 2.5 terabits a second on average.
5. Peak: people update on home Wi-Fi at night, so about 60% of each day’s downloads fall in a 4-hour window (guess): 26.6 PB × 0.6 ÷ (4 × 3,600 s) = about 1.1 terabytes a second, about 8.9 terabits a second.
6. Per day, phones updated: 372 million ÷ 21 = about 17.7 million phones a day.
7. Check 1, against Example 41: the cricket peak was about 105 terabits a second; the update’s peak is about 8.9, about 8% of that, believable for a one-off download spread over weeks, against a live event at one instant.
8. Check 2, against Example 37: app installs move about 1.8 PB a day; the update, at about 26.6 PB a day, is about 15 times that, a believable ratio since it is a big file to many phones.
9. Cut the size: delta updates (sending only the changes) might cut the size by 70%, to about 450 MB each and about 167 petabytes in total.
10. Moves it most: eligibility share and update size, which are both product decisions.

**The answer, said aloud.** “I count data sent from the servers for one pass over eligible phones. About 620 million Android phones, Example 36; 60% eligible, a guess, about 372 million. At about 1.5 GB, a guess, that is about 558 petabytes. Over a three-week staged rollout, about 26.6 petabytes a day, about 307 gigabytes a second, about 2.5 terabits a second on average. Most people update on home Wi-Fi at night, so say 60% of a day’s downloads fall in a 4-hour window, a guess: about 1.1 terabytes a second, about 8.9 terabits, at the peak. About 17.7 million phones update a day. As a check, that peak is about 8% of Example 41’s cricket peak, believable for a download spread over weeks. As another check, the update moves about 15 times a day of app installs, believable for a big file. With delta updates cutting size by 70%, the total falls to about 167 petabytes. The assumptions that move it most are the eligible share and the update size.”

**If the interviewer pushes:** “Why not send it to everyone on day one?” Reply: “Because a bug that reaches everyone is hard to recall. A staged rollout sends to a small share, watches crash and battery measures, and widens only if they stay healthy. It also keeps the peak load low.”

**Why these were chosen.** Volume is count times size, and the rollout schedule turns a total into a rate, which is what an infrastructure team needs. The peak differs from the average because of behaviour, so I name the behaviour (night, Wi-Fi). The two checks compare with examples I already derived, which keeps my numbers consistent with one another. The product lesson is in the interviewer’s push: a staged rollout is a safety measure with a side effect of flatter load.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why count eligible phones and not all phones?** Older phones cannot take a new version, so counting them overstates the load.
- *Number.* **Why 60% eligible?** A guess. Many Indian phones are mid-range and a few years old; low 40%, high 80%.
- *Sensitivity.* **What if only 40% were eligible?** Total volume falls to 372 petabytes and the daily rate and peak fall by a third.
- *Unit.* **Why per second and per day?** A budget is in petabytes, a network is sized in terabits a second. I give both so each team can use theirs.
- *Change.* **What if 30% of people updated on mobile data?** The load shifts from home networks to mobile networks, which have less spare capacity at night; I would cap mobile downloads until Wi-Fi.
- *Business.* **What would you track?** The share of eligible phones updated after 3 weeks, and crashes per thousand phones for the new version against the old.

### 45. How many users run out of free cloud storage

**Question.** What share of people who back up photos to a free-tier cloud account have filled the free 15 GB?

**What this tests.** A skewed distribution handled by splitting users into groups, a time dimension (how long they have used it), and a check that the average and the share over the limit are consistent.

**Think it through.**

1. Clarify: users with backup on in India, the free quota 15 GB shared across services (as far as I know), a snapshot today; users who are at or over the quota.
2. Backed-up users: 225 million (Example 32). Their adding rate differs hugely, so an average would mislead. Split into three groups (guesses):
   - Heavy users, 20%: add 25 GB a year. They reach 15 GB in 15 ÷ 25 = 0.6 years.
   - Middle users, 50%: add 6 GB a year. They reach 15 GB in 15 ÷ 6 = 2.5 years.
   - Light users, 30%: add 2 GB a year. They would need 7.5 years.
3. Mean rate: 0.2 × 25 + 0.5 × 6 + 0.3 × 2 = 5 + 3 + 0.6 = 8.6 GB a year. Example 32 gave about 9.9 GB a year (27 MB a day), so my split is about 13% lower, consistent.
4. Time on the service: assume users joined evenly over the last 6 years, so time used is spread from 0 to 6 years.
5. Share over quota: heavy users: those who have used it more than 0.6 years, 90% of the group: 0.2 × 0.9 = 0.18. Middle: those who have used it more than 2.5 years: (6 − 2.5) ÷ 6 = 58%: 0.5 × 0.58 = 0.29. Light: about 0. Total about 47% of backed-up users.
6. People: 47% × 225 million = about 106 million.
7. Check, the mean against the quota: after 3 years the mean user would have 8.6 × 3 = about 26 GB, which is 1.7 times the quota. Because the distribution is skewed, fewer than half are over the quota (47%), and the average is far above it. If everyone were average, 100% would be over; the split lets the median user be under. So 47% is believable.
8. Limit: even if all heavy users and none of the middle users were over, the share would be 20%, and if all heavy and middle users were over, 70%. My 47% sits in that range.
9. Moves it most: the middle group’s rate and its time on the service, because they are the largest group.

**The answer, said aloud.** “I count users with backup on whose free 15 GB is full today. 225 million such users, Example 32. Average hides the spread, so I split them: heavy users, 20%, add about 25 GB a year; middle, 50%, about 6 GB; light, 30%, about 2 GB, all guesses. The mean is 8.6 GB a year, close to Example 32’s 9.9. Assume users joined evenly over the last 6 years. Heavy users fill 15 GB in 0.6 years, so about 90% of them are over: 18% of all users. Middle users fill it in 2.5 years, so 58% of them are over: 29% of all. Light users hardly any. Total about 47%, about 106 million people. As a check, at the mean rate a 3-year user would have about 26 GB, 1.7 times the quota, yet fewer than half are over because the distribution is skewed. As a limit, the share must lie between 20% and 70%, and 47% does. The assumptions that move it most are the middle group’s rate and time on the service.”

**If the interviewer pushes:** “How would you use that number?” Reply: “As the size of the audience for a paid storage plan. If 106 million people hit the limit, even a small share of them paying is a large group, and I would estimate the share and price next in a separate step.”

**Why these were chosen.** This example teaches how to handle a skewed quantity: split the population into groups with different rates, then compute each group separately. The three groups are guesses, so I check that their mean agrees with an earlier derived number, and then check the final share against limits. The time dimension (how long a person has used the service) matters because a quota is a stock that fills over time; ignoring it would give either 0% or 100%.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why split into three groups?** A single average rate puts everyone near the quota. The real picture is a few people who fill it in months and many who never do.
- *Number.* **Why 25 GB a year for heavy users?** A guess: about 68 MB a day, for example several video clips a day.
- *Sensitivity.* **What if the middle group added 4 GB a year?** They would need 3.75 years, so only (6 − 3.75) ÷ 6 = 37.5% of them are over; the total falls from 47% to about 37%.
- *Unit.* **Is 15 GB the right quota for everyone?** As far as I know the free quota is 15 GB and is shared with mail and files, so photos alone use less. Mail adds about 1.4 GB a year per account (Example 28), so I might subtract it.
- *Change.* **What if the quota were raised to 30 GB?** Heavy users would need 1.2 years, so 80% of them would be over (16% of all users), and middle users would need 5 years, so only about 17% of them would be over (8% of all users). The total would fall from 47% to about 24%.
- *Business.* **What if the interviewer asks how many would pay?** I would take a share of the 106 million, say 3 to 8%, and multiply by a price; I do that in Example 64.

## Examples 46 to 55: people, places and markets in India

Here the starting figures are children by age (48, 49), prevalence in a population (50), a segment of users (51), the use of a facility (52, 53), the need for skilled people (54) and trips in a city (55). Several have a published anchor, and the habit to learn is to build your own number first, then compare it with the anchor and say which one you trust and why, as in Example 48 where my count of schools is 1.78 million against the published 1.47 million.

### 46. Kirana (neighbourhood) stores in India

**Question.** How many kirana stores, the small neighbourhood shops selling daily needs, are there in India?

**What this tests.** A density route and a money route that share no input, and how to treat a published figure that comes from an interested party.

**Think it through.**

1. Clarify: small independent shops that sell daily-need goods (groceries, snacks, soap), open now; a general store counts, a pure tobacco kiosk does not.
2. Route 1, density: a neighbourhood of about 1,300 people (about 300 households) has about 9 such shops (guess; low 5, high 15): about 1 per 145 people. A village of 1,000 people has about 6, about 1 per 165. Blend: 1 per 140. 1.4 billion ÷ 140 = 10 million.
3. Route 2, money: about 320 million households (1.4 billion ÷ about 4.4 per household). Spend on daily-need goods per household: ₹7,000 a month (guess; low ₹4,000, high ₹12,000; the middle on a multiplying scale is about ₹6,900) = ₹84,000 a year. 320 million × ₹84,000 = ₹26.9 lakh crore a year. Share that goes through kirana stores: 80% (guess; the rest goes to supermarkets and online) = ₹21.5 lakh crore.
4. Sales of one store: ₹15 lakh a year, about ₹4,100 a day (guess; low ₹5 lakh, high ₹50 lakh). ₹21.5 lakh crore ÷ ₹15 lakh = about 14.3 million stores.
5. The routes differ by 1.4 times. The geometric middle is about 12 million.
6. Anchor: distributors’ bodies estimate about 13 million kirana stores, and published estimates range from about 12 to 20 million (approximate; the figure comes from groups that sell to these shops, so it may be rounded up). My range, 10 to 14 million, overlaps the low end of the published range.
7. Check, a limit: ₹4,100 a day at ₹150 per customer (guess) is about 27 customers a day, believable for a small shop.
8. Moves it most: sales per store, because stores differ ten times in size.

**The answer, said aloud.** “I count small independent shops selling daily needs, open now. From density: about 1 shop per 140 people, a guess blending neighbourhoods and villages, gives about 10 million. As a second route, from money: 320 million households spending about ₹7,000 a month on daily needs, a guess, is about ₹27 lakh crore a year; 80% through these shops, a guess, is ₹21.5 lakh crore; at about ₹15 lakh sales a store, a guess, that is about 14 million. The routes differ by 1.4 times, so about 12 million. As an anchor, distributor bodies say about 13 million, with published estimates from 12 to 20 million, approximate; that figure comes from interested groups, so I would not treat it as exact. As a limit, ₹15 lakh a year is about 27 customers a day at ₹150 each, believable for a small shop. The assumption that moves it most is sales per store.”

**If the interviewer pushes:** “Why not just quote the industry figure?” Reply: “I would quote it, with its source and its range, but I want my own number to know whether it is reasonable. The group that publishes it sells to these shops, so it may favour the higher end.”

**Why these were chosen.** The two routes use different facts: how close shops are to people (density) and how much money flows through them (demand divided by store size). They share no input, so agreement means something. I treat the published figure as one more estimate with a source and a bias, not as the truth, which is a habit an interviewer likes to see. The limit converts annual sales to customers per day, a quantity I can judge.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why two routes?** Density has a few clear guesses; money has several. If they land within 1.5 times of each other, I trust the range more than either.
- *Number.* **Why ₹7,000 a month per household?** A guess for daily needs, not including rent or fuel. Low ₹4,000, high ₹12,000, middle about ₹6,900.
- *Disagreement.* **What if route 2 had been 30 million?** That is 2.5 times my middle, so I would suspect the store size: at ₹15 lakh a year per store I would be undercounting how much a store sells. A larger store average would bring route 2 down.
- *Sensitivity.* **What if the kirana share of sales were 60%?** Route 2 falls to 10.7 million, close to route 1, so that share matters.
- *Change.* **What if quick delivery apps took a quarter of sales?** The share through kirana falls to 60%, and with the same size per store route 2 gives 10.7 million, about 25% fewer; closures would come from the smallest shops.
- *Business.* **What would a PM do with this?** Size an app for shopkeepers: if 12 million shops and even 5% adopt it, that is 600,000 shops, a large market for a free tool.

### 47. Pharmacies in Bengaluru

**Question.** How many retail pharmacies are there in Bengaluru?

**What this tests.** Scaling a national figure to a city when the national figure itself has changed between sources, and a demand route from visits.

**Think it through.**

1. Clarify: licensed shops that sell medicines to the public in the city; not hospital-internal dispensaries.
2. Route 1, ratio: the national chemists’ association says India has more than 12 lakh chemists (a 2026 statement; approximate). Older reports gave 7 lakh and 9 lakh, so the figure has grown or the counting changed. 1.4 billion ÷ 1.2 million = about 1 per 1,170 people.
3. A city is denser than the national average, because villages have fewer shops per person. I use 1.5 times the density: 1 per 780 people. 13 million ÷ 780 = about 16,700.
4. Route 2, demand: each person buys medicines about 1.3 times a month on average (guess; low 0.7, high 2, since a few people with chronic illness go monthly and many go rarely). 13 million × 1.3 = 16.9 million visits a month = 563,000 a day. A pharmacy serves about 50 customers a day (guess; low 25, high 100). 563,000 ÷ 50 = about 11,300.
5. The routes differ by 1.5 times. The geometric middle is about 13,700, so about 14,000, range 11,000 to 17,000.
6. Check, a limit: 50 customers at ₹300 each is ₹15,000 a day per pharmacy, about ₹55 lakh a year. 14,000 pharmacies make about ₹7,700 crore a year, about ₹5,900 per person per year, about ₹490 a month. Believable as spending on medicines and health items in a city.
7. A caution: the national figure moved from about 7 to 12 lakh across sources, so route 1 could be 40% lower with an older figure: 7 lakh gives 1 per 2,000, and at 1.5 times density 13 million ÷ 1,330 is about 9,800.
8. Moves it most: the national count and the city density multiple.

**The answer, said aloud.** “I count licensed retail pharmacies in the city. From a ratio: the chemists’ association says more than 12 lakh in India, approximate; older reports said 7 to 9 lakh, so I am unsure. At 1.2 million for 1.4 billion people that is 1 per 1,170; a city is denser, so 1.5 times, 1 per 780; 13 million over 780 is about 16,700. As a second route, from demand: 1.3 visits per person per month, a guess, is 16.9 million visits, 563,000 a day; at about 50 customers a pharmacy, a guess, that is about 11,300. The routes differ by 1.5 times, so about 14,000, range 11,000 to 17,000. As a limit, 14,000 pharmacies at about ₹15,000 a day each is about ₹7,700 crore a year, about ₹490 per person per month, believable. If I used the older 7 lakh national figure, route 1 would be about 9,800, so the national count matters. The assumption that moves it most is the national count.”

**If the interviewer pushes:** “Which national figure would you use?” Reply: “The latest from the trade body, with the note that earlier reports gave less. I would check how each figure is counted, since a licence count and a shops-open count differ.”

**Why these were chosen.** I use the national figure as a starting point because it is the firmest thing I know, but I flag that it changed across sources, which tells me its definition may differ. The demand route does not use any national count. I turn the answer into rupees per person per month to check whether the whole city is spending a believable amount. Showing the effect of using the older national number is the honest way to say how much the first route depends on one recalled figure.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why multiply density by 1.5?** Cities have a shop in nearly every neighbourhood while villages share one; so density is higher. A guess; 1.2 to 2.
- *Number.* **Why 50 customers a day?** A guess for a neighbourhood pharmacy. A busy one near a hospital serves hundreds; a small one a dozen. The middle on a multiplying scale of 25 and 100 is 50.
- *Disagreement.* **What if demand gave 5,000?** That is less than half of route 1, so I would doubt customers per pharmacy: at 25 customers a day, demand would give 22,500, so the answer is sensitive to that input.
- *Sensitivity.* **What if the national count were 9 lakh?** 1 per 1,560, at 1.5 times density 1 per 1,040, and 13 million gives about 12,500.
- *Unit.* **Shops or licences?** Shops. A licence-holder may have several shops, and some shops share a licence; I would ask what the data source counts.
- *Business.* **What would a PM do with this?** Size an online pharmacy: if 14,000 shops serve 560,000 customers a day, a service delivering 5% of visits is about 28,000 orders a day, which tells how many delivery staff are needed.

### 48. Schools in India, built from children by age

**Question.** How many schools are there in India?

**What this tests.** Building a stock from birth cohorts by level, using different enrolment rates for each level, and using an average that hides a skewed distribution.

**Think it through.**

1. Clarify: all recognised schools, from pre-primary to higher secondary, government and private; the count now.
2. Step 1, children: births about 23 million a year (guess; low 20 million, high 27 million). Enrolment falls as children grow older, so I use different rates by level:
   - Primary, ages 6 to 10 (5 cohorts): 23 million × 5 × 97% = about 111 million.
   - Upper primary, ages 11 to 13 (3 cohorts): 23 million × 3 × 90% = about 62 million.
   - Secondary, ages 14 and 15 (2 cohorts): 24 million × 2 × 75% = about 36 million.
   - Higher secondary, ages 16 and 17 (2 cohorts): 24 million × 2 × 55% = about 26 million.
   - Pre-primary, ages 3 to 5 (3 cohorts): 23 million × 3 × 45% = about 31 million.
   - Total about 267 million students.
3. Step 2, school size: the average school has about 150 students (guess; low 60 for village schools, high 1,000 for city schools; schools are far from average). 267 million ÷ 150 = about 1.78 million schools.
4. Anchor: the national schools data system (UDISE+) reported about 14.7 lakh schools and about 24.7 crore students in 2024-25 (approximate; and about 14.67 lakh schools in 2025-26). Students: mine is 8% above 247 million. Schools: mine is 21% above 1.47 million. The anchor’s average school size is about 168, higher than my 150, which explains the second gap: with 168 I would get 1.59 million, 8% above the anchor.
5. Check, teachers: the same data reports about 1.01 crore teachers, about 7 per school; 7 × 1.47 million is about 10.3 million, consistent. A pupil-teacher ratio of about 24 (247 million ÷ 10.1 million).
6. Skew: about 1 lakh schools have a single teacher, serving about 33 lakh students, about 32 per school. The average hides the long tail of tiny schools.
7. Moves it most: average school size.

**The answer, said aloud.** “I count all recognised schools, pre-primary to higher secondary. First children, by level, because enrolment falls with age: about 23 million births a year, a guess; primary 5 cohorts at 97%, about 111 million; upper primary 3 cohorts at 90%, about 62 million; secondary 2 cohorts at 75%, about 36 million; higher secondary 2 cohorts at 55%, about 26 million; pre-primary 3 cohorts at 45%, about 31 million; about 267 million students. At about 150 students a school, a guess, that is about 1.8 million schools. As an anchor, the national schools data reported about 14.7 lakh schools and about 24.7 crore students for 2024-25, approximate. My students are 8% high and my schools 21% high; the anchor’s average school is about 168 students, higher than my 150, which explains most of the second gap. As a check, about 1.01 crore teachers is about 7 per school, consistent with 1.47 million schools. The assumption that moves it most is average school size, because there are many tiny schools and a few huge ones.”

**If the interviewer pushes:** “Why not use population ÷ school size directly?” Reply: “Because only children of school age attend, and enrolment differs by level. Using the full population would count adults and under-3s, and the answer would be several times high.”

**Why these were chosen.** The cohort method is a general tool for any stock tied to age: count the children born each year, multiply by the number of years in the level and the share enrolled. I use different shares for each level because dropout rises with age, and a single share would overstate secondary and higher secondary. The anchor shows that my average school size was wrong, and I say which input diverged. The skew note is the key insight: an average school size is a poor description of a system that has a hundred thousand one-teacher schools.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why not one enrolment rate?** Almost all children attend primary school but far fewer reach higher secondary. A single rate would be wrong at both ends.
- *Number.* **Why 23 million births?** A guess from memory of the birth rate and population: about 1.4 billion people and about 17 births per 1,000 gives about 24 million. I used 23 million for younger cohorts since births have been falling.
- *Disagreement.* **Which gap is bigger, students or schools?** Schools, 21% against 8%. Since schools = students ÷ size, the extra 13% comes from the average size.
- *Sensitivity.* **What if the average school had 250 students?** 267 million ÷ 250 is about 1.07 million, 27% below the anchor. This shows how strongly the answer depends on the average.
- *Unit.* **Why ‘recognised’ schools?** Unrecognised schools exist and are hard to count; I say which I mean.
- *Business.* **What would a PM do with this?** Size a learning app: 247 million students and 1.01 crore teachers mean any tool aimed at teachers reaches about 10 million people, and one aimed at students reaches about 25 crore.

### 49. Engineering graduates per year

**Question.** How many students graduate with an engineering degree in India each year?

**What this tests.** A cohort route and a stock route that use the same survey fact in different ways, and the difference between an enrolment ratio and an entry share.

**Think it through.**

1. Clarify: students completing a four-year engineering or technology bachelor’s degree in one year; not diplomas.
2. Route 1, cohort: about 24 million people turn 18 each year (guess; same cohort size as before). Share who enter some form of higher education: about 30% (the survey’s enrolment ratio is about 30%; a ratio of all students to the age group is not the same as an entry share, so this is a rough proxy). 24 million × 30% = 7.2 million.
3. Share of those in engineering and technology: about 12% of undergraduates (the survey puts engineering at about 12% of undergraduate enrolment; approximate). 7.2 million × 12% = 864,000 entering.
4. Completion: 85% finish (guess; low 70%, high 95%). 864,000 × 85% = about 734,000 graduates a year.
5. Route 2, stock: the survey for 2023-24 shows about 43 lakh students enrolled in engineering and technology (approximate; I am not sure whether it includes diplomas and master’s). Four years of intake means about 4.3 million ÷ 4 = about 1.08 million entering a year. 1.08 million × 85% = about 918,000 graduates.
6. The routes differ by 1.25 times. The geometric middle is about 820,000, so about 800,000 a year, range 700,000 to 950,000.
7. Check, a limit: 800,000 graduates is about 3.3% of a cohort of 24 million, a believable share who complete an engineering degree.
8. A different question hidden here: ‘graduates’ is not ‘employable engineers’. I would say that I am answering the count only.
9. Moves it most: the share who enter engineering, and the completion share.

**The answer, said aloud.** “I count students completing a four-year engineering bachelor’s degree in a year. From the cohort: about 24 million turn 18 a year, a guess; about 30% enter higher education, using the enrolment ratio as a rough proxy for entry; that is 7.2 million. About 12% of undergraduates are in engineering, approximate; that is 864,000 entering. If 85% finish, a guess, about 734,000 graduate. As a second route, from the stock: about 43 lakh in engineering and technology, approximate and I am unsure whether it includes diplomas; over four years that is about 1.08 million entering and about 918,000 graduating at 85%. The routes differ by 1.25 times, so about 800,000 a year, range 700,000 to 950,000. As a limit, that is about 3.3% of a cohort, believable. The assumptions that move it most are the engineering share and completion. And this counts graduates, not employable engineers.”

**If the interviewer pushes:** “Why is enrolment ratio not an entry share?” Reply: “The ratio divides all students in higher education, across six cohorts and all course lengths, by the population of ages 18 to 23. Treating it as the share of one cohort that enters is a rough proxy. I use it only to get started, and the second route checks it.”

**Why these were chosen.** This example shows two ways to count the same flow: from the front (a cohort, with shares) and from the stock (people enrolled, divided by course length). The stock route is robust if I recall the enrolment, and the cohort route is robust if the shares are right, so they cover each other. I say where my proxy is loose (the enrolment ratio) instead of quietly treating it as exact. The last point separates counting graduates from what employers care about, which is a good habit when a number can be misread.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why two routes?** The cohort route depends on shares I only roughly know; the stock route depends on one recalled figure. They check each other.
- *Number.* **Why 85% complete?** A guess. Many students finish on time, some repeat years or drop out. Low 70%, high 95%.
- *Unit.* **Why divide the stock by 4?** A four-year course has four cohorts enrolled at once, so each year’s intake is a quarter of the stock, if intake is steady.
- *Sensitivity.* **What if intake were growing 5% a year?** The stock includes smaller earlier cohorts, so current intake is a bit higher than stock ÷ 4: about 5% to 8% higher, around 1.15 million.
- *Disagreement.* **What if the stock included diplomas?** Then route 2 is too high; if 15% were diplomas, intake would fall to about 0.92 million and graduates to about 780,000, almost equal to route 1.
- *Business.* **What would you do with this number?** Size a skills platform: 800,000 graduates a year is a market of that many new learners each year, plus the existing stock of about 4 million students.

### 50. Screen-reader users in India

**Question.** How many people in India use a screen reader on a smartphone?

**What this tests.** Sizing a small group for a product decision, chaining shares that each reduce the count, and keeping two kinds of impairment separate.

**Think it through.**

1. Clarify: people who use a screen reader, software that reads the screen aloud, on a smartphone, at least monthly; all ages.
2. Blind people: the national blindness survey (2015 to 2019) found about 0.36% prevalence in all ages (approximate), which is about 5 million of 1.4 billion. A model that used the same survey estimated about 4.8 million blind people in 2017 (approximate). I use 5 million.
3. Share of blind people with a smartphone: 25% (guess; lower than the 60% for adults generally because blindness is more common among older, rural and poorer people; low 10%, high 40%) = 1.25 million.
4. Share of those who use a screen reader: 70% (guess; others rely on help from family) = about 880,000.
5. Moderate or severe visual impairment: the same model gave about 29 million people (approximate; other news reports give different numbers, so I would check). Most of these people use magnification, not a screen reader. Say 2% of them use a screen reader (guess) and 40% of them have a smartphone (guess): 29 million × 0.4 × 0.02 = about 232,000.
6. Total: about 880,000 + 232,000 = about 1.1 million.
7. Share of smartphone users: 1.1 million ÷ 650 million (Example 36) = about 0.17%.
8. Range: 0.6 million to 2 million, because smartphone ownership among blind people is the key guess.
9. Check, a limit: even if every blind person had a smartphone and used a screen reader, the count would be about 5 million plus; so 1.1 million is about 22% of that ceiling.
10. Moves it most: smartphone ownership among blind people.

**The answer, said aloud.** “I count people who use a screen reader on a smartphone monthly. Blind people first: the national survey found about 0.36% prevalence, approximate, which is about 5 million. As a check, a model that used the same survey gave about 4.8 million for 2017, approximate. Smartphone ownership is the key guess: I say 25%, lower than the adult average because blindness is more common among older and poorer people; that is 1.25 million. About 70% use a screen reader, a guess: about 880,000. Then low vision: about 29 million people with moderate or severe impairment, approximate from a model using the same survey; most use magnification, so 2% use a screen reader and 40% have a smartphone, about 230,000. Total about 1.1 million, range 0.6 to 2 million, about 0.17% of smartphone users. As a limit, if every blind person had one and used it, the count would be at least 5 million, so mine is about 22% of that ceiling. The assumption that moves it most is smartphone ownership among blind people.”

**If the interviewer pushes:** “That is a tiny share. Why build for it?” Reply: “A small share can still be over a million people, and accessibility is also a quality and legal matter. The estimate tells me the size of the group, but the decision weighs more than size. I would say that out loud.”

**Why these were chosen.** A chain of shares reduces a big number to a small one, and each link needs an honest guess; the one I flag is the least certain. I keep the two kinds of impairment separate because their behaviour differs (blind people use screen readers, low-vision people mostly do not). Giving the share of all smartphone users (0.17%) is useful for a PM because it puts the group in context, and the PUSH shows I know that size is not the only reason to build something.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from the survey and not the population?** The survey gives the prevalence of the condition directly; multiplying by a guessed share of the population would add error.
- *Number.* **Why 25% smartphone ownership among blind people?** A guess lower than the adult average, since the group skews older, rural and poorer. Low 10%, high 40%.
- *Disagreement.* **What if sources disagree on the number of blind people?** They do: reports have given 4.8 million, about 5 million, and older reports 12 million (from a 1980s survey). I use the newest survey and say the older figure is out of date.
- *Sensitivity.* **What if smartphone ownership were 50%?** 2.5 million with a smartphone, 1.75 million using a screen reader, and the total about 2 million, almost double.
- *Change.* **What happens if the interface gets easier to use?** The share who use a screen reader and own a smartphone rises, which is the product effect; the count could grow even if the population is flat.
- *Business.* **What would you measure?** The share of screen-reader users who finish a key task (for example making a payment), since that tells whether the group is actually served.

### 51. Older adults paying by UPI

**Question.** How many people aged 60 and over in India pay by UPI in a month, and what could a product do with that number?

**What this tests.** A chain of shares, a check that uses a ratio against a total from an earlier example, and turning an estimate into a product opportunity.

**Think it through.**

1. Clarify: people aged 60 and over who made at least one UPI payment in the last month.
2. People aged 60 and over: about 10% of 1.4 billion = 140 million (I recall about 10%; approximate; low 8%, high 12%).
3. Share who use a smartphone: 15% (guess; low 8%, high 30%; much lower than the adult average of about 60%) = 21 million.
4. Share of those who pay by UPI: 40% (guess; low 20%, high 60%; UPI is often the reason an older person starts using a smartphone) = 8.4 million.
5. Check 1, a ratio: the total number of UPI users in Example 3 was about 400 million. 8.4 million is 2.1% of them, against 10% of the population: older adults are under-represented by about 5 times. That is believable.
6. Check 2, payments: at 20 payments a month each (guess; below the all-user average of about 55), 8.4 million × 20 ÷ 30 = about 5.6 million a day, about 0.75% of the 750 million a day in Example 3. As a second view, 2.1% of users making 20 ÷ 55 = 36% as many payments is also about 0.76%. The two views agree because they use the same inputs, so this is a consistency check, not an independent one.
7. Opportunity: smartphone-using seniors who do not yet pay by UPI: 21 million − 8.4 million = 12.6 million. That is the group a simpler flow (large text, fewer steps, a family member to confirm) could reach.
8. Moves it most: the share of people aged 60 and over with a smartphone.

**The answer, said aloud.** “I count people aged 60 and over who paid by UPI in the last month. About 10% of 1.4 billion, approximate, is 140 million. About 15% use a smartphone, a guess well below the adult average, so 21 million. About 40% of those pay by UPI, a guess, so 8.4 million. As a check against a total from Example 3, about 400 million UPI users, that is about 2.1% of users against 10% of the population, so older adults are under-represented about 5 times, which is believable. As a second check, at 20 payments a month, a guess, that is about 5.6 million payments a day, about 0.75% of the system, a consistency check and not an independent one. The opportunity is the other 12.6 million smartphone-using seniors who do not pay by UPI yet. The assumption that moves it most is the share of people aged 60 and over with a smartphone.”

**If the interviewer pushes:** “Why is 15% reasonable?” Reply: “It is a guess. Older people in cities use smartphones much more than those in villages, so the national figure mixes two very different groups. I would split urban and rural if the decision depended on it.”

**Why these were chosen.** The chain of shares gives a small group out of a big population, and the checks ask whether the group’s share of the user base matches what I know about the group’s behaviour. The product step follows from the estimate: the gap between smartphone users and UPI users in the group is the opportunity. I say plainly that the second check is only a consistency check, because it reuses inputs, and I do not call it independent.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from people 60 and over and not from UPI users?** The group is defined by age, so counting it first and then taking shares is direct. Starting from UPI users would need a guess of the share of users who are older.
- *Number.* **Why 40% of smartphone users pay by UPI?** A guess. A senior who has a smartphone often got it for video calls or payments. Low 20%, high 60%.
- *Sensitivity.* **What if smartphone use among seniors were 30%?** 42 million with smartphones and 16.8 million paying, double my answer, so this input moves it most.
- *Disagreement.* **What if a survey said 15 million seniors use UPI?** That is 1.8 times mine; I would look at the smartphone share (rural and urban mix) and not the UPI share, since the survey might count seniors who pay through a family member’s phone.
- *Unit.* **Why ‘in the last month’?** A person who paid once a year is not a regular user. The definition changes the count by about a third.
- *Business.* **What would a PM measure?** The share of seniors who start a payment and complete it. A simple mode should raise completion among the 12.6 million who have a phone but do not use UPI.

### 52. Public EV charging stations: how many are needed, and what the count hides

**Question.** How many public EV charging stations does India need for about 10 million electric vehicles?

**What this tests.** Energy balance (demand in kWh against what a station delivers), utilisation as the unknown, and spotting that a national total hides a local shortage.

**Think it through.**

1. Clarify: public stations (a site with one or more connectors), not home chargers; electric two-, three- and four-wheelers; now.
2. Vehicles: the government and press reported about 10 million registered EVs in July 2026 (approximate; ‘registered’ includes some off the road). Most are two- and three-wheelers.
3. Energy per EV per day: 2 kWh (guess; an electric scooter uses about 1 to 1.5 kWh for a day’s riding, a car about 6; mostly scooters; low 1, high 6; the middle is about 2.4).
4. Share bought at public stations: 15% (guess; most people charge at home; low 5%, high 30%). Public energy: 10 million × 2 × 0.15 = 3 million kWh a day.
5. What a station delivers: 4 connectors at an average of 10 kW each (a mix of slow and fast; guess) = 40 kW. At 24 hours and 10% utilisation it delivers 40 × 24 × 0.10 = 96 kWh a day, so 3 million ÷ 96 = about 31,000 stations. At 5% utilisation, 48 kWh a day, about 62,500 stations.
6. Anchor: the government told Parliament in July 2026 that India has 52,718 public EV charging stations, 16,561 with fast chargers for cars (approximate). A report in August 2026 gave 67,657 including battery-swapping hubs, so the sources differ by the definition of a station. A usage report put average utilisation at 1% to 5%.
7. The anchor lies between my two cases. 52,718 stations matches my energy balance at utilisation of about 6% (3 million ÷ (40 × 24 × 0.06) = about 52,000), slightly above the reported range of 1% to 5%. That means my 15% public share or 2 kWh per day is a little high, or the average station is smaller than my 40 kW.
8. Check, ratio: 10 million ÷ 52,718 = about 190 EVs per station, the same ratio the press reported.
9. The insight: at about 5% utilisation the network has far more capacity than total energy demand needs, so a shortage, if any, is local: highways, apartment blocks without a charger, the hour just before a long trip. A national count hides geography.
10. Moves it most: utilisation, then the public charging share.

**The answer, said aloud.** “I count public stations, not home chargers. About 10 million registered EVs, approximate, mostly scooters and three-wheelers. At about 2 kWh a day each, a guess, and 15% bought in public, a guess, that is 3 million kWh a day. A station of 4 connectors at about 10 kW each delivers 96 kWh a day at 10% utilisation, so about 31,000 stations; at 5%, about 62,500. As an anchor, the government told Parliament about 52,700 stations in July 2026, approximate, and another report gave 67,657 including battery swapping, so definitions differ. 52,700 matches my balance at about 6% utilisation, slightly above the reported 1% to 5%, so one of my inputs is a bit high. As a check, 10 million over 52,718 is about 190 EVs per station, the reported ratio. At that utilisation there is spare capacity in total, so any shortage is local, on highways or in flats, and a national count hides it. The assumptions that move it most are utilisation and the public share.”

**If the interviewer pushes:** “So do we have enough chargers?” Reply: “In total energy terms, yes, since utilisation is a few per cent. But EV owners experience a local shortage: at a highway stop on a holiday, or a flat with no home charger. I would ask where the unserved trips are, not how many stations there are in total.”

**Why these were chosen.** An energy balance is the standard route for infrastructure: demand in kWh divided by what one unit delivers. Utilisation is the unknown that moves the answer by factors of two, so I show two cases and let the anchor tell me which is closer. The anchor sources disagree because of definitions (stations against stations plus swap hubs), so I say which I use. The final insight, that a total hides a local shortage, is what a PM would add.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use energy and not a count of vehicles per station?** A ratio of vehicles per station depends on how much each charges publicly. Energy shows why the ratio varies.
- *Number.* **Why 15% public?** A guess. Home charging is cheaper and most owners have a plug; public charging is for people without home parking and for long trips.
- *Sensitivity.* **What if the public share were 30%?** Demand doubles to 6 million kWh a day, so stations needed double: 62,000 at 10% utilisation.
- *Disagreement.* **Which count would you use, 52,718 or 67,657?** 52,718, because it counts stations. The other includes battery-swapping hubs, which serve a different need.
- *Change.* **What if the EV count doubled to 20 million with the same charging habits?** Energy demand doubles, so at the same utilisation stations needed double, about 62,000 to 125,000.
- *Business.* **What would a PM look at for a charging-finder feature?** The share of searches that end with a charge, and wait times at stations; those show whether the problem is supply at a place and time.

### 53. Metro riders per day in Bengaluru

**Question.** How many passenger trips does Bengaluru’s metro carry per day?

**What this tests.** A demand route and a stations route, a published figure that changes between sources, and finding the input that explains a gap.

**Think it through.**

1. Clarify: passenger trips per day, an average weekday, the whole network; a trip is one boarding. I would ask whether a trip with a change of line counts once or twice.
2. Route 1, demand: 13 million residents (guess). Share who ride the metro on an average weekday: 5% (guess; low 2%, high 8%) = 650,000 people. Each rides twice a day (there and back): 1.3 million trips.
3. Route 2, stations: the network has about 83 stations on about 96 km (reported in 2025). Average boardings per station: about 12,600 a day (guess; low 4,000 at small stations, high 40,000 at big ones; the middle on a multiplying scale is about 12,600; interchange and office-hub stations carry far more). 83 × 12,600 = about 1.05 million.
4. The routes differ by 1.24 times. The geometric middle is about 1.17 million.
5. Anchor: the metro’s average daily ridership was reported as about 9.16 lakh in April 2026; another report later in 2026 gave about 10.5 lakh as the current average; the record single day was reported at about 11.2 lakh in August 2026 (approximate; sources differ with the date). My 1.17 million is 11% to 28% above the average figures.
6. The line that diverges: route 1’s 5% of residents. At 4%, route 1 is 1.04 million, in the reported range. I would say that I probably overestimated the share who ride.
7. Check, a limit: 1 million trips a day is about 0.08 per resident per day. Believable for a system covering part of a large city.
8. Answer: about 1 million trips a day, range 0.9 to 1.2 million.
9. Moves it most: the share of residents riding on a weekday.

**The answer, said aloud.** “I count passenger trips per weekday, one per boarding; I would ask how a change of line is counted. From demand: 13 million residents, 5% ride on a weekday, a guess, 650,000 people, twice a day: 1.3 million. As a second route, from stations: about 83 stations, and about 12,600 boardings each on average, a guess, which is about 1.05 million. They differ by 1.24 times; the middle is about 1.17 million. As an anchor, the metro reported an average of about 9.16 lakh in April 2026, and a later report gave about 10.5 lakh, approximate, so I am 11 to 28% above. The line that diverges is my 5% of residents; at 4% I get 1.04 million. So about 1 million a day, range 0.9 to 1.2 million. As a limit, that is about 0.08 trips per resident per day. The assumption that moves it most is the share of residents who ride.”

**If the interviewer pushes:** “Why does the figure differ between reports?” Reply: “Ridership grew as new lines opened, so an April average and a later average differ; and a record day is not an average day. I would quote the average, the date, and say whether it is a record.”

**Why these were chosen.** This example uses a published figure as a way to find which of my guesses was wrong. When my routes come out above the anchor I look for the input that, with a plausible change, closes the gap and say so, instead of hiding it. I also point out that the published figure moves with time and with the choice of average or record, which is a trap in any question with a number that changes.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use stations as a second route?** It cuts the system differently, by where people board, so it shares no input with the share of residents.
- *Number.* **Why twice a day?** Most riders commute, so one trip each way. Some ride once, some more; two is a reasonable middle.
- *Disagreement.* **What if the true figure were 2 million?** I would look for a definition difference such as counting each leg of a trip with a line change, because 2 times is too large for my guesses to explain.
- *Sensitivity.* **What if only 3% of residents rode?** 13 million × 3% × 2 = 780,000, below the reported average, so 3% is probably too low and 4% fits.
- *Peak.* **When is the load highest?** The morning and evening commute windows, and an event day: a record day can be 20% to 30% above the average.
- *Business.* **What would a PM do with this?** Plan features around the share of metro riders who also need a last-mile ride: if 30% of 1 million trips end with an auto or cab, that is about 300,000 rides a day.

### 54. Air-conditioner technicians needed in Bengaluru

**Question.** How many air-conditioner service technicians does Bengaluru need?

**What this tests.** Demand divided by capacity, a seasonal effect, and building jobs per year from several causes.

**Think it through.**

1. Clarify: technicians who install, service and repair air conditioners (ACs) in homes and offices, working full time; the number the city needs in a normal year.
2. Households: 13 million ÷ 4 people per household = about 3.25 million. Share with an AC: 15% (guess; Bengaluru has a mild climate, so lower than hot cities; low 5%, high 30%) = about 488,000. ACs per such home: 1.3 (guess) = about 634,000.
3. Jobs per year in homes:
   - Service: 1 per AC a year (guess) = 634,000.
   - Repair: 0.5 per AC a year (guess) = 317,000.
   - Installation: 12% of the base is new each year (guess) = 76,000 installs, counting each as 1.5 jobs for installing and the old unit’s removal or moving = 114,000.
   - Homes total: about 1.065 million.
4. Offices, shops and other places add about 50% (guess): total about 1.6 million jobs a year.
5. One technician: 4 jobs a day (guess; travel between homes takes time) × 280 working days = 1,120 a year. Technicians are idle part of the time because demand falls in the cool months, so I take 70% busy: about 784 jobs a year.
6. Technicians needed: 1.6 million ÷ 784 = about 2,040. About 2,000, range 1,200 to 3,500.
7. Check 1, a ratio: 634,000 home ACs ÷ 2,040 = about 310 ACs per technician, believable for a person who services 3 to 4 a day.
8. Check 2, a limit: if every household had an AC (and 1.3 each), the number would be about 6.7 times higher, about 13,600. So the answer is bounded between 1,000 and about 14,000, and 2,000 is near the low end because the AC share is low.
9. Seasonality: demand peaks before summer (March to May) at about 3 times the average, so meeting the peak takes extra temporary workers or long hours.
10. Moves it most: the share of households with an AC.

**The answer, said aloud.** “I count full-time technicians who install, service and repair ACs, in a normal year. 13 million people at 4 per household is 3.25 million households; 15% have an AC, a guess for a mild climate, about 488,000, at 1.3 each, about 634,000 ACs. Jobs a year: service 1 per AC, repair 0.5, plus installs at 12% of the base at 1.5 jobs each: about 1.065 million in homes; offices add about 50%, a guess: about 1.6 million jobs. A technician does 4 jobs a day over 280 days, and is busy 70% of the time, so about 784 jobs a year. So about 2,000 technicians, range 1,200 to 3,500. As a check, 634,000 ACs over 2,000 technicians is about 310 ACs each, believable. As a limit, if every household had an AC the figure would be about 13,600, so 2,000 sits near the low end because the AC share is low. Demand peaks before summer at about 3 times the average. The assumption that moves it most is the share of households with an AC.”

**If the interviewer pushes:** “How would a home-services app use this?” Reply: “It shows the supply it must recruit and the size of the seasonal gap. If the city needs 2,000 and demand triples in the peak, the app needs a way to bring in several thousand extra part-time people for a few weeks, or to price the peak.”

**Why these were chosen.** Demand divided by capacity is the base pattern for any service workforce. I build demand from several causes (service, repair, installs, offices) so that I do not hide the parts, and I keep capacity honest by including travel time and idle time. The check against the extreme case (every household has an AC) gives a ceiling that shows where my answer sits. The seasonal note is the product-relevant part: a flat average hides a peak that decides whether the service works.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why count jobs and not households?** A technician serves jobs, and a household may need several in a year. Counting jobs makes the capacity step direct.
- *Number.* **Why 15% of households?** A guess. Cities like Delhi or Chennai are hot and have higher ownership; Bengaluru is milder. Low 5%, high 30%.
- *Sensitivity.* **What if 25% had an AC?** Everything scales by 25 ÷ 15 = 1.67, so about 3,400 technicians.
- *Unit.* **Why 4 jobs a day?** A guess: an AC service takes about an hour, travel takes an hour or more between homes, so 4 jobs fill a day.
- *Change.* **What if remote diagnosis cut repair visits by a third?** Repairs fall from 317,000 to 211,000 a year, so jobs fall by about 106,000 in homes and about 158,000 overall, and technicians needed fall by about 200 (about 10%).
- *Business.* **What would you track?** Time to first visit and the share of repairs fixed on the first visit, since both decide whether technicians’ time is well used.

### 55. App-based cab, auto and bike-taxi trips per day in Bengaluru

**Question.** How many trips per day are made on ride-hailing apps (cars, autos and bike taxis) in Bengaluru?

**What this tests.** A demand route and a supply route that disagree by a third, a sanity check from driver earnings, and an honest statement that no firm anchor is known.

**Think it through.**

1. Clarify: completed paid trips booked through apps, all vehicle types, an average day.
2. Route 1, demand: 13 million residents (guess). Share who take an app trip on a given day: 4% (guess; low 1%, high 8%) = 520,000 people. Trips each: 1.5. 520,000 × 1.5 = 780,000.
3. Route 2, supply: drivers active on a day: 150,000 (guess; cabs, autos and bike taxis together; low 80,000, high 250,000). Paid trips each: 7 (guess; low 4, high 12). 150,000 × 7 = 1.05 million.
4. The routes differ by 1.35 times. The geometric middle is about 905,000.
5. I know no firm published figure for this, so I give my range, 600,000 to 1.2 million, and say that I would look for a source.
6. Check, driver earnings: at an average fare of ₹150 (guess), 7 trips is ₹1,050 a day, about ₹27,000 a month over 26 days, before fuel, commission and costs. That is a believable gross for the work; if it came out at ₹5,000 a month or ₹2 lakh, a guess would be wrong.
7. Check, a limit against another transport mode: the metro carries about a million trips a day (Example 53). App trips at about 900,000 would be nearly as many as the metro. That is plausible for a city of 13 million with 12 million registered vehicles, but it sits at the top of what I would believe, so I would not go much higher.
8. Moves it most: the share of residents who take an app trip on a day, and the number of active drivers.

**The answer, said aloud.** “I count completed paid app trips, all vehicle types, on an average day. From demand: 13 million residents, 4% take a trip on a day, a guess, 520,000 people at 1.5 trips: about 780,000. As a second route, from supply: about 150,000 active drivers, a guess, at 7 paid trips each, a guess: about 1.05 million. They differ by 1.35 times; the middle is about 905,000, and I give a range of 600,000 to 1.2 million. I know no firm published figure and I say so. As a check on earnings, at ₹150 a trip, 7 trips is about ₹1,050 a day, about ₹27,000 a month gross, believable for the work. As a limit, 900,000 app trips is about as many as the metro, believable but near the top of my range, so I would not go higher. The assumptions that move it most are the share of residents taking a trip and the number of active drivers.”

**If the interviewer pushes:** “Which route is better?” Reply: “Supply, I think, because drivers’ trips per day is something I can check with a sample of drivers, while a share of residents who ride is hard to guess. But I would not pick one; I would take the middle and state the range.”

**Why these were chosen.** Where there is no anchor, the discipline is to build two routes from opposite sides of a market (riders and drivers) and see whether they land near each other. They differ by 1.35 times, which I report as a range. The earnings check is a good model for any market estimate: if the number implies drivers earn an absurd amount, it is wrong. The check against the metro, a number I derived earlier, keeps the answer from drifting out of a believable range.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use drivers as a second route?** Every trip needs a driver, so the number of trips equals active drivers times trips each. That is a count from the other side of the market.
- *Number.* **Why 7 trips per driver?** A guess; a driver may do 5 to 12 depending on traffic and trip length. The middle on a multiplying scale of 4 and 12 is about 7.
- *Disagreement.* **What if drivers were 250,000?** Route 2 would be 1.75 million, more than the metro, so I would doubt my 7 trips each, since many registered drivers are not active daily.
- *Sensitivity.* **What if only 2% of residents rode?** Demand falls to 390,000, which would leave supply drivers with 2.6 trips each, so the two routes could not both be right.
- *Unit.* **Trips or rides?** A shared ride with several passengers could count once or more; I define a trip as one booking.
- *Business.* **What would you do with the number?** Plan peak supply: if the busiest hour carries 8% of a day’s trips, about 72,000 trips in an hour, about 20 a second, which is the load on the matching system.

## Examples 56 to 62: power, network, storage and servers

These are the sizing questions behind any large service: electricity (56), network traffic (57), the cost of storage (58), notification bursts (59), the bill for text messages (60), a sale that sends everyone at once (61) and the servers needed for peak mail (62). The discipline is the peak and the unit: size for the busiest minute, and keep bits, bytes, watts and rupees apart on every line.

### 56. Electricity for 10,000 servers

**Question.** How much electricity does a data-centre hall with 10,000 servers use in a year, and what does it cost?

**What this tests.** Power times time, an overhead multiplier that most people forget, and a check that translates a large number into something familiar (homes).

**Think it through.**

1. Clarify: all power drawn by the hall including cooling and power losses, running all year; then cost in rupees.
2. Server power: about 400 W on average (guess; a server idles near half of its peak; low 200 W, high 800 W; the middle on a multiplying scale is 400 W). 10,000 × 400 W = 4 megawatts (MW) of load from the computers themselves.
3. Overhead: cooling and power conversion add to the computers’ load. The ratio total power ÷ computer power is called power usage effectiveness (PUE). Large efficient data centres report about 1.1 to 1.2 (I recall the best operators are near 1.1; approximate) and older or smaller ones about 1.5 to 1.6. I use 1.3 (guess). Total = 4 × 1.3 = 5.2 MW.
4. Energy a year: 5.2 MW × 8,760 hours = 45,552 MWh = about 45.6 million kWh.
5. Cost: ₹7 per kWh (guess for an industrial tariff; low ₹5, high ₹9). 45.55 million kWh × ₹7 = about ₹319 million = ₹31.9 crore a year.
6. Check 1, per server: ₹31.9 crore ÷ 10,000 = about ₹31,900 a server a year, about ₹2,660 a month. A server costs perhaps ₹4 lakh and lasts 4 years, about ₹1 lakh a year. Electricity is then about a third of the purchase cost per year, a believable share: large but not dominant.
7. Check 2, homes: an Indian home uses about 100 kWh a month (guess), 1,200 kWh a year. 45.55 million ÷ 1,200 = about 38,000 homes, so one server uses about as much as four homes.
8. Moves it most: watts per server, then PUE.

**The answer, said aloud.** “I count all power the hall draws, including cooling, for a year, then the cost. About 400 W a server, a guess, so 10,000 servers is 4 megawatts. Cooling and conversion add a multiplier, PUE; efficient large sites are near 1.1, older ones about 1.5, so I use 1.3, a guess: 5.2 megawatts. Over 8,760 hours that is about 45.6 million kWh. At ₹7 a kWh, a guess, about ₹32 crore a year. As a check per server, that is about ₹32,000 a year, about a third of a server’s yearly purchase cost, believable. As a second check, at about 1,200 kWh a home a year, it is about 38,000 homes, about four homes per server. The assumptions that move it most are watts per server and PUE.”

**If the interviewer pushes:** “What if these were accelerator servers for machine learning?” Reply: “They draw far more, perhaps 3 kW each. 10,000 of them at PUE 1.3 would be about 39 megawatts, 7.5 times more, so power and cooling become the main limit on how many can be installed.”

**Why these were chosen.** Energy is power times time, and the overlooked step is the overhead multiplier. I show the multiplier by name because an interviewer may ask what the missing 30% is. Two checks, one against the cost of the machine and one against homes, put a large number on two scales a listener can judge. I also show how the answer would change for a different kind of server, since that is the likely follow-up.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from watts and not from cost?** Cost depends on the tariff, which varies; energy is physical, so I compute it first and price it second.
- *Number.* **Why 400 W?** A guess. A typical server idles around 150 to 200 W and peaks near 600 to 800 W; at average use about 400 W.
- *Sensitivity.* **What if PUE were 1.1 or 1.6?** Total power is 4.4 MW or 6.4 MW, 15% below or 23% above my answer.
- *Unit.* **Why MW and kWh?** A MW is the rate of drawing power, which sets the electrical connection; a kWh is the energy, which sets the bill.
- *Change.* **What if the tariff were ₹5?** Cost falls by 29%, to about ₹22.8 crore; the cost scales directly with the tariff.
- *Business.* **What would a PM watch?** Performance per watt, because at this scale a 10% efficiency gain saves about ₹3 crore a year in power alone.

### 57. Network traffic for video calls

**Question.** How much network capacity do the video calls of Example 33 need at the weekday peak, for one product?

**What this tests.** Using an earlier result as an input, counting both directions of a call, and a check that compares with an earlier example by a ratio.

**Think it through.**

1. Clarify: traffic at the servers’ network (data in and data out) for one product’s calls at the busiest hour, in terabits a second; video calls where a server relays each person’s stream to the others.
2. People: Example 33 gave about 340,000 calls at once, about 1.4 million participants.
3. Data each participant sends: one video stream at about 1.0 Mbps (guess; phones and laptops send 0.5 to 1.5 Mbps in standard quality). Into the servers: 1.4 million × 1.0 Mbps = 1.4 terabits a second (Tbps).
4. Data each participant receives: in a 4-person call, three other people. Quality is adapted by the number of people on screen, so I use 0.6 Mbps for each of the three streams = 1.8 Mbps each. Out of the servers: 1.4 million × 1.8 Mbps = about 2.5 Tbps.
5. Total at the servers: 1.4 + 2.5 = about 3.9 Tbps.
6. Check 1, per person: 2.8 Mbps each in total (1.0 + 1.8), fine for a home connection of 50 to 100 Mbps and a phone on a good signal.
7. Check 2, ratio to Example 41: the cricket peak was about 105 Tbps for 70 million viewers, about 1.5 Mbps each. Video calls carry both directions, about 2.8 Mbps each, so 1.9 times the per-person load. The call peak should be about (1.4 ÷ 70) × 1.9 = 3.8% of the cricket load, and 3.9 ÷ 105 = 3.7%. The two ratios match; this is an arithmetic consistency check that uses the same style of inputs.
8. Daily volume: if the average over a 10-hour working day is half the peak: 3.9 Tbps × 0.5 × 36,000 s ÷ 8 = about 8.8 PB a day, the same order as Example 32’s photo uploads (about 6 PB).
9. Moves it most: the number of streams each person receives, and the bitrate.

**The answer, said aloud.** “I count network traffic at the servers for one product’s calls at the weekday peak, with the servers relaying every stream. From Example 33, about 1.4 million people in calls at once. Each sends one stream, about 1 Mbps, a guess: 1.4 terabits a second in. In a 4-person call each receives three streams at about 0.6 Mbps, a guess, so 1.8 Mbps each: about 2.5 terabits out. Total about 3.9 terabits a second. As a check per person, 2.8 Mbps, fine for home broadband. As a second check against Example 41, a cricket viewer receives about 1.5 Mbps and a call participant has about 1.9 times that traffic, so with 1.4 million against 70 million people I expect about 3.8% of the cricket load, and I get 3.7%. A working day averaging half the peak is about 8.8 petabytes. The assumptions that move it most are the number of streams each person receives and the bitrate.”

**If the interviewer pushes:** “What if two-person calls go direct between phones?” Reply: “Then the servers carry none of that traffic. The saving equals the share of participants in direct calls, so I would measure that share before counting on it.”

**Why these were chosen.** It is a chain from an earlier estimate to a new one, and the discipline is to state which direction of traffic I count. Video calls are two-way, so each person adds traffic in and out, and forgetting one half is a common mistake. The check against Example 41 uses a ratio of per-person loads, so it can catch a factor-of-two slip in the way I add directions. I also say how much one design choice (direct connection) would change the answer.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why count in and out separately?** They differ: one stream goes in per person, and several come out in a group call. Adding them gives the load on the servers’ network.
- *Number.* **Why 0.6 Mbps per received stream?** A guess: on a small tile the quality is lower than on a full screen. Low 0.3, high 1.2.
- *Sensitivity.* **What if the average call had 8 people?** Each person receives 7 streams, but on small tiles at about 0.3 Mbps, so about 2.1 Mbps in; total about 3.1 Mbps per person, 11% above my 2.8.
- *Unit.* **Why terabits and not terabytes?** Networks are sized in bits per second; storage in bytes. 3.9 Tbps is about 490 GB a second.
- *Disagreement.* **What if a measured figure were 10 Tbps?** That would be 2.6 times mine; I would suspect audio-only participants being counted as video, or higher quality; I would check which.
- *Business.* **What does a PM do with it?** Decide the default video quality: reducing it by one third saves about 1.3 Tbps at the peak, at the cost of picture quality.

### 58. What it costs to store India’s photos

**Question.** What does it cost per year to store the photo library of Example 32’s backed-up users in India?

**What this tests.** A stock built from a flow, two cost routes that disagree by 2.7 times, finding the input that diverges, and per-user economics.

**Think it through.**

1. Clarify: storage cost only (hardware, power, space), not bandwidth or staff of the product; the library as it stands, with a safety copy.
2. Stock: 225 million backed-up users (Example 32), each adding about 9.9 GB a year. If the average user has been on the service about 3 years: 225 million × 9.9 × 3 = about 6.7 billion GB = 6.7 exabytes (EB) of user data.
3. Safety copies: storing three full copies would triple it; erasure coding (splitting data with parity) costs about 1.5 times. I take 1.5 (guess). Raw storage: about 10 EB.
4. Route 1, a price per GB-month: the cost to the provider of 1 GB for a month: ₹0.2 (guess; low ₹0.1, high ₹0.5), all-in. ₹0.2 × 12 × 10 billion GB = ₹24 billion = ₹2,400 crore a year.
5. Route 2, from disks: a disk holds 20 TB (guess; large drives today). 10 EB ÷ 20 TB = 500,000 disks. At ₹30,000 a disk (guess) the disks cost ₹1,500 crore. They last about 5 years: ₹300 crore a year. The disks are only part of the cost: servers, racks, power, network and staff are roughly twice as much again, so about ₹900 crore a year all-in.
6. The routes differ by 2.7 times. The line that diverges is the all-in price in route 1: ₹0.2 per GB-month implies ₹2.4 per GB-year, while route 2 implies ₹0.9 per raw GB-year. I trust route 2 more because I can build it from parts I can name, and I note that route 2’s overhead of 3 times is a guess. The geometric middle is about ₹1,470 crore, so about ₹1,500 crore a year, range ₹900 to ₹2,400 crore.
7. Per user: ₹1,500 crore ÷ 225 million = about ₹67 a user a year. Per GB of user data: ₹1,500 crore ÷ 6.7 billion GB = about ₹2.2 a year; per raw GB about ₹1.5 a year.
8. Check: the free quota of 15 GB, if completely used, would cost about 15 × ₹2.2 = ₹33 a user a year. A paying plan at ₹1,560 a year for 100 GB would cost about ₹220 a year to store, a margin of about 86% on storage alone.
9. Moves it most: the cost per raw GB, and the overhead multiple.

**The answer, said aloud.** “I count storage cost only, for the library as it stands, with a safety copy. Stock: 225 million users, about 9.9 GB a year, about 3 years of use on average, gives about 6.7 exabytes; with erasure coding at 1.5 times, about 10 exabytes raw. As route 1, at about ₹0.2 per GB-month, a guess, that is about ₹2,400 crore a year. As a second route, from disks: 10 exabytes over 20-terabyte disks is 500,000 disks at ₹30,000, ₹1,500 crore, over 5 years ₹300 crore a year, and servers, power, network and staff about double again, so about ₹900 crore a year. They differ by 2.7 times. The diverging line is route 1’s all-in price; route 2 is built from named parts, so I trust it more, and its overhead multiple is a guess. About ₹1,500 crore a year, range ₹900 to ₹2,400 crore, about ₹67 per user. As a check, a fully used 15 GB free quota costs about ₹33 a year to store, and a ₹1,560 plan of 100 GB costs about ₹220, a margin near 86% on storage. The assumptions that move it most are the cost per raw GB and the overhead multiple.”

**If the interviewer pushes:** “Why not just pick route 2?” Reply: “I give a range because I am unsure of the overhead. Route 2 is better for being built from parts, but its overhead multiple of 3 is a guess, and if it were 5 the two routes would nearly meet.”

**Why these were chosen.** When two cost routes disagree, the useful thing is to find the line where they diverge, which here is the all-in price per GB. I judge route 2 better because I can name every part, but I do not discard route 1, since the truth probably lies between. The final per-user and per-plan checks turn an enormous annual figure into something a product decision can use: whether the free tier and the paid tier are affordable.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why two cost routes?** A price per GB is quick but hides all assumptions; a build-up from disks shows each part. Disagreement shows where I am unsure.
- *Number.* **Why 3 years on average?** A guess. Users joined over several years, so the average age of a library is about half of the service’s age in the market, about 3 years.
- *Sensitivity.* **What if three full copies were stored?** Raw storage doubles to 20 EB, and route 2 doubles to about ₹1,800 crore.
- *Unit.* **EB or crore?** Capacity in exabytes tells the hardware to buy; crore tells the budget. I give both.
- *Change.* **What if photos were compressed by 30% on upload?** Stock falls to 4.7 EB, and cost falls by 30% to about ₹1,050 crore a year, a saving of about ₹450 crore.
- *Business.* **What would a PM decide with this?** The size of the free quota. At about ₹2.2 per user GB-year, 15 GB costs about ₹33 a user. Raising it to 30 GB adds up to ₹33 a user a year, about ₹350 crore a year across the 106 million users who are at the limit (Example 45).

### 59. Push notifications per second at 9 a.m.

**Question.** A news app sends one morning notification at 9:00 to its users. How many notifications per second must the system send, and what traffic follows when people open them?

**What this tests.** A burst that depends on how it is scheduled, a follow-on load from user responses, and the trade-off between speed and load.

**Think it through.**

1. Clarify: one notification to every opted-in user; the send rate depends on the window over which we spread it; the load that follows is app requests when people open.
2. Users: 50 million daily users (guess for a large news app). Share with notifications on: 60% (guess; low 40%, high 80%) = 30 million.
3. If sent as fast as possible in 2 minutes: 30 million ÷ 120 s = 250,000 a second. Spread over 10 minutes: 30 million ÷ 600 s = 50,000 a second.
4. Opens: 8% open the notification (guess; low 3%, high 15%) = 2.4 million opens. Most happen soon after it arrives: 70% within 10 minutes = 1.68 million. Over 600 seconds that is about 2,800 opens a second on average, and in the first minute about 3 times that, about 8,400 a second.
5. Each open loads the article and the page around it: about 6 requests (guess) = about 50,000 requests a second in the first minute at the server, about 17,000 a second on average over the 10 minutes.
6. Check 1, scale: 250,000 notifications a second is about a quarter of Example 26’s Gmail receiving rate (about 1 million a second), a believable rate for a burst that lasts 2 minutes.
7. Check 2, a limit: sending to all 30 million in one second would be 30 million a second, 30 times Gmail’s rate, which no system accepts; so a spread window is a requirement, not a choice.
8. The trade-off: a longer window lowers load but delays the early users and can make the news stale; a staggered send over 5 to 10 minutes balances them.
9. Moves it most: the send window, then the opted-in share.

**The answer, said aloud.** “I count notifications sent per second, and the traffic that follows. 50 million daily users, a guess; 60% have notifications on, a guess; that is 30 million. Sent over 2 minutes, 250,000 a second; over 10 minutes, 50,000 a second. Then opens: 8%, a guess, 2.4 million, 70% within 10 minutes, about 1.7 million, about 2,800 a second on average and about 8,400 in the first minute. At about 6 requests an open, that is about 50,000 requests a second to the app servers in the first minute. As a check, 250,000 a second is about a quarter of the Gmail receiving rate in Example 26, believable for a 2-minute burst. As a limit, sending to all 30 million in one second is 30 times that rate, so a send window is required. A 5 to 10 minute stagger balances load against delay. The assumptions that move it most are the send window and the opted-in share.”

**If the interviewer pushes:** “Why not send at different times for different users?” Reply: “That is the stagger. Sending at each person’s usual reading time spreads the load by itself and often raises the open rate, so it can improve both the system and the product. I would test it.”

**Why these were chosen.** The key point is that the rate is not a fact but a result of a scheduling choice, so I show the rate for two windows. The follow-on traffic is the part many people forget: a notification does not end at the send, it creates a spike of opens right afterwards. The limit check, a one-second send, shows why the window has to exist at all.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compute two windows?** The question does not fix the window, and the answer changes five times between 2 and 10 minutes.
- *Number.* **Why 8% open rate?** A guess for a news app. Low 3%, high 15%; the middle on a multiplying scale is about 6.7%, and I used 8%.
- *Sensitivity.* **What if the opt-in were 80%?** All volumes scale by 80 ÷ 60 = 1.33; the 2-minute rate is 333,000 a second.
- *Unit.* **Notifications or requests?** Both. Notifications go out through a push service; requests come back to the app servers; they are different systems with different loads.
- *Peak.* **Why 3 times in the first minute?** A guess: most people who will open do so soon after the alert, and the arrival is spread unevenly because phones are not all online at once.
- *Business.* **What would a PM measure?** Open rate and opt-out rate together. A higher send volume with a rising opt-out rate is a bad trade.

### 60. One-time passwords by SMS: how many, and the bill

**Question.** A large app has 50 million monthly users. How many SMS one-time passwords (OTPs) does it send per day, and what does that cost per year?

**What this tests.** A frequency estimate, a unit cost with a range, and a decision about an alternative that is cheaper but different in quality.

**Think it through.**

1. Clarify: one SMS carrying a code, per login or payment confirmation; the average day; a year of cost; delivery failures matter too.
2. Frequency: 3 OTPs a user a month (guess; most users log in once and stay signed in; a new device, a password reset or a large payment each needs one; low 1, high 6). 50 million × 3 = 150 million a month = 5 million a day.
3. Per second: 5 million ÷ 86,400 = about 58 a second on average; with a peak of 3 times, about 174 a second.
4. Cost per SMS: ₹0.20 (guess for a business SMS in India; low ₹0.10, high ₹0.30; I am unsure of the current rate). 5 million × ₹0.20 = ₹10 lakh a day; × 365 = ₹36.5 crore a year.
5. Per user: ₹36.5 crore ÷ 50 million = about ₹7.3 a user a year.
6. Failures: 4% of messages are late or not delivered (guess; low 2%, high 8%) = 200,000 a day. Each is a person who cannot log in or pay until they retry; some give up.
7. Alternative: silent verification (the app checks the phone number through the carrier without a visible code) or an in-app code, at about ₹0.01 a check (guess). 5 million × ₹0.01 × 365 = about ₹1.8 crore a year. Saving about ₹34.7 crore a year.
8. Check, a limit: if every user got an OTP every day, it would be 50 million a day, 10 times mine; no one would put up with that, so 5 million a day, about 10% of monthly users a day, is believable.
9. Moves it most: the cost per SMS, because it is a negotiated rate and spans a factor of three.

**The answer, said aloud.** “I count SMS codes per day and the annual bill. 50 million monthly users at about 3 codes a month, a guess, is 150 million a month, 5 million a day, about 58 a second, about 175 at peak. At ₹0.20 each, a guess and I am unsure of the current rate, that is ₹10 lakh a day, about ₹36.5 crore a year, about ₹7 a user a year. If 4% fail, a guess, about 200,000 people a day are stuck waiting. An alternative, silent verification or an in-app code at about ₹0.01 a check, would cost about ₹1.8 crore a year, a saving of about ₹35 crore. As a limit, a code for every user every day would be 50 million, 10 times mine, which no one would accept. As a check on the cost, ₹7 a user a year is believable next to the value of a user. The assumption that moves it most is the cost per SMS.”

**If the interviewer pushes:** “So you would switch everyone to silent verification?” Reply: “Not at once. Silent verification does not work for every phone and carrier, and a failed check needs a fallback. I would switch the users it works for, keep SMS as the fallback, and measure login success before and after.”

**Why these were chosen.** An unknown unit cost spans a factor of three, so I give the central value with a range and say I am unsure; the structure (frequency times unit cost) is what matters. The decision step compares the current approach with an alternative, with the saving, and then goes straight to what the alternative cannot do, because a saving that breaks login for some users is not a saving. Counting failures as people stuck, not only as a percentage, makes the cost of the status quo visible.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why per user per month?** Because the app’s login rules are per user, so frequency is naturally per user. Dividing by 30 gives a day.
- *Number.* **Why 3 a month?** A guess. Many users never need an OTP in a month, a few need many; low 1, high 6, the middle is about 2.4, rounded up to 3 for payments.
- *Sensitivity.* **What if the SMS cost ₹0.10?** The bill halves, to about ₹18 crore a year, and the saving from switching halves too.
- *Unit.* **Why a rate of 58 a second?** It sets the capacity of the SMS gateway; at peak 174 a second is small, so the gateway is not the constraint; cost is.
- *Change.* **What if a new rule required an OTP for every payment?** If users make 10 payments a month, OTPs rise from 3 to about 13 a month, 4 times more, about ₹158 crore a year.
- *Business.* **What would a PM track?** The share of OTP requests that lead to a successful login within 60 seconds, since a code that arrives too late is the same as no code.

### 61. A flash sale: orders and requests per second

**Question.** A shopping app runs a 5-minute flash sale for 5 million app users. How many orders and API requests per second must the system handle, and how long does the stock last?

**What this tests.** A short burst, converting a share of users into a rate, one big request type against a small one, and a business limit (stock) that arrives before the technical limit.

**Think it through.**

1. Clarify: users who are in the app at the start of the sale; orders placed in the first 5 minutes; requests to the servers behind those orders and the page refreshing.
2. Buyers: 5% of the 5 million buy something in the first 5 minutes (guess; low 2%, high 10%) = 250,000 orders. Over 300 seconds, that is about 833 orders a second on average. Orders cluster in the first 30 seconds, so I use a burst of 3 times: about 2,500 orders a second.
3. Requests per order: about 6 (cart, address, delivery option, payment start, payment confirm, order confirm; guess). Average 833 × 6 = about 5,000 requests a second; burst 2,500 × 6 = about 15,000 a second.
4. Browsing: everyone refreshes the sale page. If each of the 5 million users refreshes every 5 seconds (guess), that is 1 million requests a second on the product page. That is about 100 times the order traffic, so I would cache the page and not hit the database.
5. Stock: if 200,000 units are on sale, at 833 orders a second they sell out in 240 seconds (4 minutes); at the burst rate, in 80 seconds. The queue the business must plan for is not the servers but the stock.
6. Check 1, against Example 34: the whole payments app at its evening peak handles about 6,000 to 9,000 payments a second. The sale’s 2,500 orders a second is about a third of that; for one event in one app that is large but believable.
7. Check 2, a limit: if everyone bought, 5 million orders in 5 minutes would be about 16,700 orders a second; mine is 15% of that.
8. Moves it most: the share of users who buy in the first minutes, and the burst factor.

**The answer, said aloud.** “I count orders and requests per second in the first 5 minutes of a sale for 5 million users in the app. 5% buy, a guess, 250,000 orders; over 300 seconds that is about 830 a second, and the first 30 seconds are busier, so I take a burst of 3 times, about 2,500 a second. At about 6 requests per order, a guess, about 5,000 a second on average and 15,000 in the burst. The page refresh is the big load: 5 million users refreshing every 5 seconds, a guess, is 1 million requests a second, 100 times the order traffic, so it must be cached. If there are 200,000 units, they sell out in about 4 minutes at the average rate and in 80 seconds at the burst rate, so stock runs out before servers do. As a check against Example 34, 2,500 orders a second is about a third of a whole payments app’s evening peak, large but believable. As a limit, all 5 million buying would be about 16,700 a second, so mine is 15% of that. The assumptions that move it most are the share who buy and the burst factor.”

**If the interviewer pushes:** “How would you stop the site from falling over?” Reply: “Put a waiting room in front, so users enter at a rate the system can take; cache the product page; reserve stock at the cart step so people do not pay for items already sold; and test at 3 times the expected burst before the sale.”

**Why these were chosen.** The lesson is that a burst has three loads that behave differently: orders (small and precious), requests per order (a multiple), and page refreshes (huge and cacheable). Showing them separately tells an engineer where to spend effort. The stock calculation is the product point: when the stock sells out in 80 seconds, how the sale is communicated matters more than a few thousand requests a second.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why separate browsing from ordering?** Browsing is 100 times larger but can be served from a cache. Orders are small but must be exact.
- *Number.* **Why 5% buy early?** A guess. Many people look and few buy in the first minutes; low 2%, high 10%.
- *Sensitivity.* **What if 10% bought?** Everything doubles: about 1,700 orders a second on average, 5,000 at burst, and stock sells out in 2 minutes.
- *Peak.* **Why 3 times?** A guess. The first 30 seconds of a sale carry a large share of orders; if 30% of orders come in the first 30 seconds, the rate in that window is about 3 times the average.
- *Change.* **What if stock were 50,000 units?** Sold out in 60 seconds at the average rate, 20 seconds at the burst rate; most users would see ‘sold out’, so the product problem is how to be fair.
- *Business.* **What would you measure?** The share of orders that fail at payment, and the share of users who see ‘sold out’ within one minute.

### 62. Servers to receive Gmail’s peak mail

**Question.** How many servers does it take to scan the incoming mail of Example 26 at its peak?

**What this tests.** Rate times cost per item gives work; work divided by usable capacity gives machines; and how one input (per-item cost) moves the fleet by 10 times.

**Think it through.**

1. Clarify: servers that do the per-message work on incoming mail (spam and virus checks, routing), not storage; at the peak rate; one data-centre set, then redundancy.
2. Peak rate: Example 26 gave about 1.56 million messages a second.
3. CPU time per message: 5 ms (guess; a simple check is 1 ms and a heavy machine-learning check 20 ms or more; low 1, high 20; the middle on a multiplying scale is about 4.5). 1.56 million × 0.005 s = about 7,800 CPU-seconds each second, which is 7,800 cores busy.
4. Usable capacity: run at 50% so there is room for bursts and failures: 7,800 ÷ 0.5 = about 15,600 cores.
5. A server with 64 cores (guess): 15,600 ÷ 64 = about 244 servers.
6. Redundancy: service must survive losing a whole site; run in two sites, each able to carry all the load alone, so double: about 490 servers.
7. Check 1, power: 490 servers × 400 W × 1.3 (Example 56) = about 255 kW, about 5% of the 5.2 MW hall in Example 56, so mail scanning is a small part of one hall.
8. Check 2, rate per core: 1.56 million ÷ 7,800 = 200 messages a second per busy core, believable for light work.
9. Sensitivity: if every message gets a heavy 50 ms model, the work is 78,000 cores busy, about 156,000 cores, about 2,440 servers, about 4,880 with two sites, about 2.5 MW. The count is set by the per-message cost.
10. Moves it most: CPU time per message.

**The answer, said aloud.** “I count servers doing the per-message work at the peak, not storage. From Example 26, about 1.56 million messages a second. At about 5 milliseconds of CPU per message, a guess between 1 and 20, that is about 7,800 cores busy. Run at 50% for bursts, about 15,600 cores; at 64 cores a server, about 244 servers; with two sites each able to carry the load, about 490. As a check on power, that is about 255 kilowatts, about 5% of the hall in Example 56. As a second check, 200 messages a second per busy core is believable for a light check. If every message gets a heavy 50 millisecond model, the fleet is 10 times larger, about 4,900 servers and 2.5 megawatts. So the number of servers is set by the work per message. The assumption that moves it most is CPU time per message.”

**If the interviewer pushes:** “Why run at 50%?” Reply: “Because peak is not the worst case: a failed site, a spike or a slow deploy all raise the load, and a machine at 90% has no room. The target utilisation is a design choice, usually 40% to 60% for services where delay matters.”

**Why these were chosen.** Servers equal work divided by usable capacity; the hard input is the work per item, so I show the effect of making it 10 times bigger. Utilisation and redundancy are separate multipliers and I name them, since a bare ‘divide by cores’ omits both. The power check ties this fleet to the hall of Example 56 and shows it is small, which is a useful fact: the cheap checks do not dominate cost, but expensive models would.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from cores and not servers?** CPU time is the quantity I can estimate per message; servers are cores grouped by a hardware choice.
- *Number.* **Why 64 cores per server?** A guess for a modern dual-processor server. With 32 the fleet doubles.
- *Sensitivity.* **What if CPU time were 1 ms?** The fleet falls to about 100 servers; with 20 ms it is about 2,000.
- *Unit.* **Why messages a second per core?** It gives a feel: 200 a second means 5 ms each.
- *Change.* **What if the peak were 2 times Example 26’s?** The fleet doubles to about 980 servers, since the work scales with the rate.
- *Business.* **What would a PM ask?** Whether a better spam model worth 4 times the CPU is worth about 1,500 more servers, that is the cost of quality.

## Examples 63 to 70: money and business

Revenue, cost and profit for a product: ride-hailing money (63), a paid storage plan (64), support staffing (65), lifetime value and churn (66), break-even for a device (67), advertising (68), a price cut (69) and a free trial (70). The skill is to set a unit of money against a unit of cost, and to give the number that would change your mind, as in the decision examples before.

### 63. Ride-hailing money in Bengaluru

**Question.** How much money is booked on ride-hailing apps in Bengaluru in a year, and how much of it does a platform keep?

**What this tests.** Using an earlier estimate as an input, a gross against net distinction, and a per-resident check.

**Think it through.**

1. Clarify: gross bookings (the fares passengers pay) for a year in the city; the platform’s own revenue is a share of it.
2. Trips: about 905,000 a day (Example 55; range 600,000 to 1.2 million).
3. Average fare: ₹150 (guess; autos are cheaper, cabs dearer; low ₹80, high ₹300; the middle on a multiplying scale is about ₹155).
4. A day: 905,000 × ₹150 = about ₹13.6 crore. A year: × 365 = about ₹4,960 crore, so about ₹5,000 crore a year in gross bookings.
5. Platform revenue: a commission or a fee of about 20% of the fare (guess; some platforms charge drivers a flat fee, so the real figure varies; low 0%, high 25%). 20% of ₹5,000 crore = about ₹1,000 crore.
6. Range: trips 600,000 to 1.2 million gives gross ₹3,300 to ₹6,600 crore a year.
7. Check 1, per resident: ₹4,960 crore ÷ 13 million = about ₹3,800 a resident a year, about ₹318 a month. If about 30% of residents use it in a month (guess), that is about ₹1,060 a user a month, about 7 trips a month at ₹150, believable.
8. Check 2, from the supply side: 150,000 drivers × 7 trips × ₹150 = about ₹15.8 crore a day, 16% above my ₹13.6 crore, consistent with the 1.35 times gap between the routes in Example 55. This is not independent of Example 55; the same guesses feed both.
9. Moves it most: trips a day (from Example 55), then the average fare.

**The answer, said aloud.** “I count gross fares booked in a year, then what the platform keeps. From Example 55, about 905,000 trips a day. At about ₹150 a fare, a guess, that is about ₹13.6 crore a day and about ₹5,000 crore a year, range ₹3,300 to ₹6,600 crore from the trip range. A platform keeping about 20%, a guess because some charge flat fees, has about ₹1,000 crore of revenue. As a check per resident, that is about ₹320 a month; if 30% use it in a month, a guess, that is about ₹1,060 each, about 7 trips a month, believable. As a second check, from the supply side, 150,000 drivers at 7 trips and ₹150 is about ₹16 crore a day, 16% above, consistent with Example 55’s gap, though not independent of it. The assumptions that move it most are trips a day and the average fare.”

**If the interviewer pushes:** “Is gross bookings the platform’s revenue?” Reply: “No. Gross bookings is what passengers pay. The platform’s revenue is what it keeps, a commission or fee. Mixing them up overstates the revenue about five times.”

**Why these were chosen.** The main discipline is to say which money I mean: gross bookings or revenue. They differ by a factor of five here, and an interviewer will test that. I use an earlier estimate as an input and say its range carries through. I flag that the supply-side check shares its guesses with Example 55, so it confirms consistency and not truth.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why trips times fare?** Because money equals volume times price, and I have both.
- *Number.* **Why ₹150 a fare?** A guess. Autos for short trips may be ₹60 to ₹120, cabs ₹250 to ₹400; a blended middle is about ₹150.
- *Sensitivity.* **What if the average fare were ₹200?** Gross is ₹6,600 crore a year, 33% higher.
- *Unit.* **Why crore?** It is the usual unit in India for amounts of this size; ₹5,000 crore is ₹50 billion.
- *Change.* **What if a platform charged drivers a flat daily fee?** The platform’s revenue becomes a count of active drivers times the fee; 150,000 drivers at ₹100 a day is ₹1.5 crore a day, about ₹550 crore a year, about half my commission estimate.
- *Business.* **What would a PM watch?** The take rate against driver earnings: if the platform keeps more, drivers earn less per trip and may leave, which lowers supply.

### 64. Revenue from a paid storage plan

**Question.** If the people who hit the free storage limit (Example 45) were offered a paid plan, what yearly revenue and margin could it bring?

**What this tests.** A funnel (audience, conversion, price), a range for conversion that moves the answer by ten times, and a margin check against the storage cost of Example 58.

**Think it through.**

1. Clarify: yearly revenue from a plan sold to users who are at or over the free limit; one plan; price ₹130 a month (I recall about ₹130 for a 100 GB plan; approximate; verify).
2. Audience: about 106 million users at or over the limit (Example 45).
3. Conversion: 4% buy a plan (guess; low 1%, high 10%; many people clear photos or ignore the warning). 106 million × 4% = about 4.2 million.
4. Revenue: 4.24 million × ₹1,560 a year (₹130 × 12) = about ₹661 crore a year.
5. Range: 1% gives about ₹165 crore; 10% gives about ₹1,650 crore.
6. Cost of storage for the paying users: 100 GB each at about ₹2.2 per user GB-year (Example 58) = ₹220 a user a year. 4.24 million × ₹220 = about ₹93 crore. Margin on storage: ₹661 crore − ₹93 crore = about ₹568 crore, 86%.
7. Check 1, against Example 58: the whole library costs about ₹1,500 crore a year to store. The paid plan’s margin of ₹568 crore covers about 38% of that bill.
8. Check 2, a limit: if every one of the 106 million paid, revenue would be about ₹16,500 crore, more than three times the whole ride-hailing gross bookings of Bengaluru in Example 63. That take-up is not believable, so a low single-digit conversion is the sensible range.
9. Moves it most: the conversion rate.

**The answer, said aloud.** “I count yearly revenue from one paid plan sold to users at the free limit. 106 million users, Example 45. At about ₹130 a month, which I recall for a 100 GB plan, approximate, that is ₹1,560 a year. Conversion is the key guess: 4%, range 1% to 10%, because many people delete files or ignore the warning. 4.2 million buyers is about ₹660 crore a year, range ₹165 to ₹1,650 crore. Storage for 100 GB each costs about ₹220 a user a year, from Example 58, about ₹93 crore, so margin about ₹570 crore, 86%. As a check against Example 58, that margin covers about 38% of the whole storage bill of about ₹1,500 crore. As a limit, if all 106 million paid it would be about ₹16,500 crore, which is not believable, so a low single-digit conversion is the sensible range. The assumption that moves it most is the conversion rate.”

**If the interviewer pushes:** “How would you find the real conversion?” Reply: “Run an experiment: show the offer to a random 5% of users who hit the limit, and compare payment against a control that sees no offer. I would also look at who converts, since heavy users probably convert at several times the average.”

**Why these were chosen.** A funnel is audience times conversion times price, and conversion is the input I cannot know, so I give a range and show how it moves revenue tenfold. I add the cost side from an earlier example, because revenue without cost is half an answer and storage plans are high margin only if the cost per GB is as small as I derived. The limit check on everyone paying shows what a tenfold-wrong conversion would mean in familiar terms.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from the users at the limit?** They have the problem that the plan solves; others have little reason to buy.
- *Number.* **Why 4%?** A guess. Paid conversion on free consumer tools is commonly low single digits; low 1%, high 10%.
- *Sensitivity.* **What if the price were ₹90 a month?** Revenue falls to about ₹458 crore at the same conversion; a lower price may raise conversion, so I would test it.
- *Unit.* **Why per year and not per month?** Annual revenue compares directly with annual cost and with other products.
- *Change.* **What if a cheaper 30 GB plan at ₹30 a month were added?** Conversion might rise to 8% for a lower price and revenue per buyer falls to ₹360, so 106 million × 8% × ₹360 = about ₹305 crore, less than the ₹661 crore of the 100 GB plan; I would test both.
- *Business.* **What would a PM measure?** Conversion by number of times a user saw the warning, and churn after 3 months, since a plan bought in annoyance may be cancelled.

### 65. Customer-support staffing for an app

**Question.** An app has 5 million users. How many support agents does it need, and what does a ticket cost to handle?

**What this tests.** Demand (tickets) turned into hours, hours into people with a shrinkage factor, and unit cost.

**Think it through.**

1. Clarify: tickets that need a human (chat or call), a normal month, coverage 16 hours a day, 7 days a week; full-time agents.
2. Tickets: 1.5% of users contact support in a month (guess; low 0.5%, high 4%) = 75,000 a month = 2,500 a day.
3. Handling time: 12 minutes a ticket (guess; some are 3 minutes, some 30). 2,500 × 12 ÷ 60 = 500 hours of handling a day, 3,500 a week.
4. One agent: works 5 days a week and handles tickets for about 5.5 hours of an 8-hour shift (the rest is breaks and tools), so 27.5 handling hours a week. Agents are also away for leave, training and sickness, about 30% of the time (guess): 27.5 × 0.7 = about 19.3 hours a week.
5. Agents: 3,500 ÷ 19.3 = about 182. Add 10% for tickets arriving unevenly (queues need spare capacity): about 200 agents.
6. Cost: ₹35,000 a month per agent all-in (guess; low ₹25,000, high ₹50,000) × 200 × 12 = ₹8.4 crore a year. Per ticket: ₹8.4 crore ÷ (75,000 × 12 = 900,000 tickets) = about ₹93.
7. Check 1, per user: ₹8.4 crore ÷ 5 million = about ₹17 a user a year, small against, for example, a subscription of ₹1,500 a year, but large against free users’ ad revenue of about ₹40 a year (Example 68).
8. Check 2, a limit: 200 agents for 5 million users is 1 agent per 25,000 users, believable for an app with 1.5% contact rate.
9. Deflection: if self-service help answers 40% of the questions that would have become tickets, tickets fall to 60%, agents fall to about 120, saving about ₹3.4 crore a year.
10. Moves it most: contact rate and handling time.

**The answer, said aloud.** “I count full-time agents for a normal month with 16-hour, 7-day cover. 1.5% of 5 million contact support, a guess, is 75,000 tickets a month, 2,500 a day. At 12 minutes, a guess, that is 500 handling hours a day, 3,500 a week. An agent handles about 5.5 hours of an 8-hour day, five days a week, 27.5 hours, and is away about 30% of the time for leave and training, so about 19 productive hours a week. 3,500 over 19 is about 182; add 10% for uneven arrivals: about 200 agents. At ₹35,000 a month each, a guess, that is about ₹8.4 crore a year, about ₹93 a ticket. As a check per user, about ₹17 a user a year, plausible. As a limit, 1 agent per 25,000 users is believable for a 1.5% contact rate. If self-service answers 40% of questions, about 120 agents, saving about ₹3.4 crore a year. The assumptions that move it most are the contact rate and handling time.”

**If the interviewer pushes:** “Why add 10% for uneven arrivals?” Reply: “Tickets do not come evenly. If agents are fully loaded, a small burst makes the queue grow without limit. A margin keeps wait times short. The right margin depends on how uneven the arrivals are, and I would take it from a week of real data.”

**Why these were chosen.** Staffing is demand in hours divided by an agent’s useful hours, and the key to doing it honestly is to show the factors between an 8-hour shift and the useful hours: breaks, leave, training. The cost per ticket is the unit economics a PM can compare against deflection. I give the deflection effect as the product lever, because a better help centre is a feature a PM can build, and its value is in the agents it saves.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compute hours first?** Hours of work is the quantity that converts to people; tickets alone say nothing about the time each needs.
- *Number.* **Why 12 minutes a ticket?** A guess for chat and call tickets mixed; low 6 minutes, high 25. The middle on a multiplying scale is about 12.
- *Sensitivity.* **What if handling time were 8 minutes?** Handling hours fall by a third and agents fall to about 133.
- *Unit.* **Why a weekly rather than a daily calculation?** Agents work 5 days of 7, so I convert demand to a week, where the cover and the shifts match.
- *Change.* **What if the app grew to 10 million users?** Tickets double if the contact rate stays, so agents double to about 400, but cost per ticket stays about ₹93.
- *Business.* **What would a PM track?** Contact rate per 1,000 users and share of tickets solved on first contact; a rising contact rate after a release is a sign of a product problem.

### 66. Is a subscription worth acquiring? Lifetime value and churn

**Question.** A subscription costs ₹150 a month with a 60% gross margin. 4% of subscribers cancel each month. It costs ₹800 to win a subscriber. Is it worth it?

**What this tests.** Lifetime from churn, value over a lifetime, payback time, and which input flips the answer.

**Think it through.**

1. Clarify: ₹150 is what the subscriber pays per month; gross margin 60% means ₹90 a month remains after the cost of serving; churn is the share who leave each month.
2. Lifetime: with 4% leaving each month, the average subscriber stays 1 ÷ 0.04 = 25 months. (After 12 months about 61% are still subscribed: 0.96 raised to the 12th power.)
3. Lifetime value (LTV), before discounting: ₹90 × 25 = ₹2,250.
4. Discounting: money later is worth less. At 1% a month, LTV = ₹90 ÷ (0.04 + 0.01) = ₹1,800.
5. Payback: ₹800 ÷ ₹90 = about 8.9 months to earn back the acquisition cost.
6. Ratio: LTV ÷ cost to acquire = 2,250 ÷ 800 = 2.8 before discounting, 2.25 after. A common rule of thumb says a ratio above 3 is comfortable and below 1 loses money; this is between.
7. Sensitivity: churn at 6% gives a lifetime of 16.7 months and LTV ₹1,500, ratio 1.9 (1.6 discounted: ₹90 ÷ 0.07 = ₹1,286). Churn at 3% gives 33 months and LTV ₹3,000, ratio 3.75. Churn moves the answer more than the price does.
8. Check, a limit: even at a very low churn of 1% the lifetime is 100 months; real subscribers do not stay 8 years on average, so churn cannot be that low; the realistic range is 2% to 8%.
9. Moves it most: churn.

**The answer, said aloud.** “Lifetime is one over churn: 1 divided by 0.04 is 25 months. Each month leaves ₹90 after the cost of serving, 60% of ₹150, so lifetime value is ₹90 times 25, ₹2,250, or ₹1,800 if I discount at 1% a month. Acquisition costs ₹800, so payback is about 9 months and value is 2.8 times cost, 2.25 after discounting, which is between the usual comfort level of 3 and the break-even of 1. Churn matters most: at 6% value falls to ₹1,500 and the ratio to 1.9; at 3% it rises to ₹3,000. As a check, 61% of subscribers are still there after a year. As a limit, churn near 1% would mean an average stay of 8 years, which no consumer subscription achieves, so I would look at 2% to 8%. I would say yes, with attention to churn. The assumption that moves it most is churn.”

**If the interviewer pushes:** “What if the cost to acquire grows to ₹1,500?” Reply: “Then the ratio is 1.5 before discounting and 1.2 after, thin; payback is 17 months. I would only proceed if I could cut churn, say to 2.5%, which makes LTV ₹3,600.”

**Why these were chosen.** A first answer to any ‘is it worth it’ question is value against cost. Lifetime from churn is the key step (one over the rate), and discounting is the honest correction because the money arrives over two years. I give the payback as well as the ratio because a business with a long payback needs cash to wait. The sensitivity shows that churn is the lever, which is the product point: reducing cancellations is worth more than a small price rise.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use gross margin and not revenue?** Revenue ignores the cost of serving the user. Margin is what pays back the cost of acquiring them.
- *Number.* **Why 4% churn?** It is given in the question; in real life I would measure it by cohort, since new subscribers churn much faster in the first months.
- *Sensitivity.* **What if the price rose to ₹180 and churn went to 5%?** Margin ₹108 (still 60%), lifetime 20 months, LTV ₹2,160, a little lower than ₹2,250; the price rise does not pay for the extra churn.
- *Unit.* **Why months?** The rates are monthly. If annual plans were sold, churn would be measured per year.
- *Disagreement.* **What if early churn is 15% in month one and 2% after?** Of 100 new subscribers, 15 leave in month one and the other 85 stay 1 ÷ 0.02 = 50 months on average, so the average lifetime is about 0.15 × 1 + 0.85 × 51 = 43.5 months, longer than the flat 25. A flat 4% can mislead in either direction, so I would build the curve from cohorts.
- *Business.* **What would a PM do?** Work on the first month: a change that cuts month-one churn from 15% to 10% adds more value than a price change.

### 67. Break-even for a hardware device

**Question.** A company plans a smart home device. It costs ₹2,500 to make each unit and sells for ₹4,000 on the shelf. Design, tooling and launch cost ₹20 crore. How many units must it sell to break even?

**What this tests.** Contribution per unit with channel costs, fixed costs, break-even volume, and turning the volume into a market share.

**Think it through.**

1. Clarify: the shelf price is not what the company receives: tax and the retailer take a share. I assume about 15% goes to tax and retailer (guess), so the company receives ₹3,400.
2. Contribution per unit: ₹3,400 − ₹2,500 = ₹900.
3. Break-even volume: ₹20 crore = ₹200,000,000 ÷ ₹900 = about 222,000 units.
4. Market: the category sells about 3 million units a year in India (guess; low 1 million, high 6 million). 222,000 ÷ 3 million = 7.4% of one year’s market. At 1 million market size it would need 22%.
5. Returns and support: 5% of units are returned (guess), each costing the company the unit cost not recovered, about ₹1,500. That is ₹75 a unit sold on average, so contribution is about ₹825 and break-even rises to about 242,000 units.
6. Price sensitivity: a shelf price of ₹3,500 gives a net of about ₹2,975 and contribution ₹475. Break-even rises to about 421,000 units, 89% more volume for a 12.5% price cut.
7. Check, a limit: if the product sold 1 million units, contribution would be ₹90 crore, so profit ₹70 crore; if it sold 100,000, loss ₹11 crore; the break-even sits in that range.
8. Moves it most: the contribution per unit, because a small change in price or channel share changes it by a large percentage.

**The answer, said aloud.** “The shelf price is not what the company receives; tax and the retailer take about 15%, a guess, so it gets about ₹3,400. Contribution is ₹3,400 less ₹2,500 cost: ₹900 a unit. Fixed cost is ₹20 crore, so break-even is ₹20 crore over ₹900, about 222,000 units. If the category sells about 3 million units a year, a guess, that is 7.4% of a year’s market. Returns of 5% cost about ₹75 a unit, so contribution is about ₹825 and break-even about 242,000. As a check on price, cutting the shelf price to ₹3,500 leaves a contribution of about ₹475, and break-even rises to about 421,000, 89% more volume for a 12.5% cut. As a limit, 100,000 units would lose about ₹11 crore and a million would make about ₹70 crore. The assumption that moves it most is contribution per unit.”

**If the interviewer pushes:** “What would make you launch at the lower price?” Reply: “If I believed volume would rise by more than 89%, or if each device brought later revenue, such as subscriptions, that I had counted. Without that, the lower price needs a very elastic market, so I would test demand at both prices first.”

**Why these were chosen.** Break-even is the standard hardware calculation, and the part people miss is that contribution is net of tax and retailer share. Turning the volume into a share of the market is the sense check an interviewer wants: is it plausible to win that share? The price sensitivity shows that a small price change turns into a large volume requirement, because it shrinks a thin margin. I also include returns, which are real in hardware.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use contribution and not profit?** Contribution is the profit from one more unit, before the fixed cost. Dividing the fixed cost by it gives the break-even.
- *Number.* **Why 15% for tax and retailer?** A guess; the real figure depends on the product and channel. Low 10%, high 30%.
- *Sensitivity.* **What if the unit cost were ₹2,200?** Contribution is ₹1,200 and break-even is about 167,000 units, 25% lower.
- *Unit.* **Why units and not rupees?** A volume target is what operations and sales plan to; the revenue at break-even is about ₹75 crore.
- *Change.* **What if services revenue of ₹300 a year per device were added over 3 years?** Lifetime contribution per unit rises by about ₹900 less costs; if margin on services is 60%, ₹540, so contribution about ₹1,440 and break-even about 139,000.
- *Business.* **What would you check first?** The market size, because 7.4% of a 3-million market is a stretch for a new entrant, and 22% of a 1-million market would be harder still.

### 68. Advertising revenue from a video app

**Question.** A video app has 100 million daily viewers, each watching about 60 minutes a day, with ads shown at 4 per hour. What does it earn from ads in a year?

**What this tests.** Impressions times price per thousand, a fill rate that is often forgotten, and a per-user figure compared with a subscription.

**Think it through.**

1. Clarify: ad revenue only; one ad shown is one impression; price is quoted per 1,000 impressions (eCPM, effective cost per mille).
2. Hours: 100 million viewers × 1 hour = 100 million hours a day.
3. Ad slots: 4 an hour = 400 million slots a day.
4. Fill rate: not every slot is sold. Say 70% (guess; low 40%, high 90%). Sold: 280 million impressions a day.
5. Price: ₹40 per 1,000 impressions (guess; video ads in India sell cheaply compared with Western markets; low ₹15, high ₹100). 280 million ÷ 1,000 × ₹40 = ₹11.2 million a day = ₹1.12 crore a day.
6. A year: × 365 = ₹408 crore, about ₹410 crore.
7. Per daily viewer: ₹410 crore ÷ 100 million = about ₹41 a viewer a year.
8. Range: price ₹15 to ₹100 gives ₹153 to ₹1,022 crore; fill 40% to 90% gives ₹234 to ₹526 crore. The answer is uncertain by about 6 times.
9. Check, subscription: a subscription of ₹150 a month is ₹1,800 a year; the ad revenue of ₹41 a viewer is about 2% of that. That is why a product with ads pushes a paid tier: one subscriber is worth about 44 ad-supported viewers.
10. Check, ad load: 4 ads an hour is about one every 15 minutes, believable for video; at 8 an hour viewers would complain.
11. Moves it most: the price per thousand impressions.

**The answer, said aloud.** “I count ad revenue only. 100 million viewers at 1 hour a day is 100 million hours; 4 ads an hour is 400 million slots a day; 70% sold, a guess, is 280 million impressions. At ₹40 per thousand, a guess for video ads in India, that is ₹1.12 crore a day, about ₹410 crore a year, about ₹41 per viewer. The range is wide: price ₹15 to ₹100 gives ₹150 to ₹1,000 crore. As a check against a subscription, ₹150 a month is ₹1,800 a year, so one subscriber equals about 44 ad-supported viewers, which is why products with ads sell a paid tier. As a second check, 4 ads an hour is one every 15 minutes, believable for video. The assumption that moves it most is the price per thousand impressions.”

**If the interviewer pushes:** “What if you doubled the number of ads?” Reply: “Impressions double, so revenue could double, but viewers watch less or leave and advertisers pay less for a crowded slot. I would test ad load against watch time and retention, because the revenue gain can vanish if viewers leave.”

**Why these were chosen.** Revenue is volume times price, and for ads the volume has two steps (slots, then the share sold) and the price is per thousand. Forgetting the fill rate overstates revenue by a third. The per-viewer comparison with a subscription turns an abstract figure into the reason a business chooses a model. The last point, the effect of more ads, shows the trade-off between short-term revenue and viewer behaviour.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start from hours?** Ads are shown against watch time, so hours is the base. Viewers times hours gives the supply of slots.
- *Number.* **Why ₹40 per 1,000?** A guess. Prices vary by audience and format: low-value inventory sells for ₹15, premium for ₹100 or more.
- *Sensitivity.* **What if the fill rate were 90%?** Revenue rises 29% to about ₹526 crore.
- *Unit.* **Why per thousand?** The advertising market quotes price per 1,000 impressions; I convert to a price per impression of ₹0.04.
- *Change.* **What if viewers watched 90 minutes?** Slots rise by half, so revenue rises by half to about ₹614 crore, if ad load and fill stay the same.
- *Business.* **What would a PM track?** Revenue per hour of viewing, about 11 paise (2.8 impressions sold an hour at ₹0.04 each), because it ties the monetisation to the product usage that drives it.

### 69. Cutting a price by 20%: how much more volume is needed?

**Question.** A product sells at ₹100 a unit with a unit cost of ₹40. A 20% price cut is proposed. How much must sales rise for revenue to stay the same, and for profit to stay the same?

**What this tests.** The algebra of a price change, why profit needs more volume than revenue, and the elasticity the plan assumes.

**Think it through.**

1. Clarify: price ₹100, unit cost ₹40, so profit per unit (margin) ₹60. A 20% cut brings the price to ₹80, and margin to ₹40.
2. Revenue-neutral: revenue = price × units. 100 × Q = 80 × Q′, so Q′ = 100 ÷ 80 × Q = 1.25 Q: 25% more units.
3. Profit-neutral: 60 × Q = 40 × Q′, so Q′ = 1.5 Q: 50% more units.
4. Elasticity: the plan needs volume to rise 50% for a 20% price fall, which is an elasticity of 2.5 (percentage change in volume divided by percentage change in price). Many consumer products are less elastic than that, around 1 to 2.
5. Test at an elasticity of 1.2: volume rises 24%. Revenue = 0.8 × 1.24 = 0.992 of the old, a loss of 0.8%. Profit = 40 × 1.24 = ₹49.6 against ₹60, a fall of 17%. So the cut loses profit at normal elasticity.
6. When it works: if the unit cost were near zero (software), profit = revenue, so +25% is enough. A high-margin product is easier to cut; a low-margin one is harder: at a ₹90 cost the margin is ₹10, and a 20% cut makes it −₹10, which cannot work at any volume.
7. Check, a limit: at a cost of ₹80 the margin is ₹20, and a 20% cut brings the margin to zero; no volume gives profit; so the cut must stay well below the margin share.
8. Moves it most: the margin share, because profit-neutral volume is margin before divided by margin after.

**The answer, said aloud.** “Price ₹100, cost ₹40, so margin ₹60; at ₹80 the margin is ₹40. For revenue to stay the same, units must rise from 100 to 125, plus 25%. For profit to stay the same, 60 times Q equals 40 times Q’, so Q’ is 1.5 Q, plus 50%. The plan assumes elasticity of 2.5: volume rises 2.5 times as fast as price falls. As a check on realism, at a more typical elasticity of 1.2, volume rises 24%, revenue falls 0.8% and profit falls 17%. A cut works when margin is high; with software at near-zero cost, 25% is enough. As a limit, if the cost were ₹80, a 20% cut would remove the whole margin, so no volume could make a profit. I would test it with a price experiment on a share of users. The assumption that moves it most is the margin share.”

**If the interviewer pushes:** “So never cut price?” Reply: “No. A cut can be right if it wins customers who stay for years, or if it blocks a rival, or if volume is very price-sensitive. The arithmetic shows what must be true for it to pay, so I can test whether it is.”

**Why these were chosen.** The answer is short algebra, but the lesson is that profit needs a bigger volume gain than revenue because the margin shrinks by more than the price does. Saying the elasticity the plan assumes turns the question into a testable claim. The limit check, where the margin goes to zero, shows that the cut has a ceiling.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compute revenue-neutral and profit-neutral separately?** Different goals; profit is usually what matters, and it needs more volume.
- *Number.* **Why 1.2 for elasticity?** A guess for a common consumer product. A staple has less (0.5), a luxury or a service with close substitutes has more (2 or higher).
- *Sensitivity.* **What if the cost were ₹20?** Margin ₹80 falls to ₹60, so profit-neutral volume is 80 ÷ 60 = 1.33, plus 33%, easier.
- *Unit.* **Percent or points?** A 20% cut of ₹100 is ₹20; a cut of 20 points would mean something else for a percentage price, so I say percent.
- *Change.* **What if only new customers get the lower price?** Existing customers do not pay less, so the loss on them is avoided, and the plan only needs the new customers to pay back, a much easier test.
- *Business.* **How would you test it?** A price experiment on a random share of visitors, comparing revenue per visitor and later cancellations.

### 70. Is a free trial worth its cost?

**Question.** An app gives a free trial. 1 million people start a trial a month; each trial costs the company ₹30; 18% become paying subscribers. Is the free trial worth it?

**What this tests.** Using lifetime value from Example 66, the break-even conversion rate, and what happens if the quality of subscribers falls.

**Think it through.**

1. Clarify: the cost of a trial includes servers, support and payment checks, ₹30 each, for everyone who starts, whether or not they pay. The value of a subscriber is the lifetime value of Example 66, ₹2,250 (₹1,800 after discounting).
2. Cost: 1 million × ₹30 = ₹3 crore a month.
3. Gain: 18% convert = 180,000 new subscribers. × ₹2,250 = ₹40.5 crore of lifetime value (₹32.4 crore discounted).
4. Ratio: 40.5 ÷ 3 = 13.5 times cost; discounted 10.8 times. The trial pays for itself many times over.
5. Break-even conversion: ₹30 ÷ ₹2,250 = 1.3%. The trial is worth it as long as more than 1.3% of trial users become subscribers. At 5%, the ratio is 3.75; at 18%, 13.5.
6. Quality: trial subscribers may churn faster than those who paid directly. If their churn is 8% (lifetime 12.5 months) instead of 4%, LTV is ₹90 × 12.5 = ₹1,125, and break-even conversion is 2.7%; at 18% the ratio is still 6.75.
7. Abuse: if 10% of trials are repeat sign-ups (people cycling accounts), the trial costs 10% more for no gain: cost ₹3.3 crore, ratio 12.3.
8. Check, a limit: with cost ₹30 and LTV ₹2,250, the trial cost is only 1.3% of a subscriber’s lifetime value, so the trial is a minor cost. A trial would stop paying if its cost were over about ₹400 per trial at 18% conversion (₹2,250 × 0.18 = ₹405).
9. Moves it most: the conversion rate, then the LTV of trial subscribers.

**The answer, said aloud.** “Cost: a million trials a month at ₹30 is ₹3 crore. Gain: 18% convert, 180,000 subscribers, each worth about ₹2,250 from Example 66, ₹40.5 crore, or about ₹32 crore discounted. That is 13.5 times the cost. The break-even conversion is ₹30 over ₹2,250, about 1.3%. As a check on quality, if trial subscribers churn twice as fast, 8% a month, their value is about ₹1,125, break-even conversion is 2.7% and at 18% the ratio is still 6.75. If 10% of trials are repeat sign-ups, cost rises 10% and the ratio is 12.3. As a limit, the trial would stop paying at a cost of about ₹400 a trial at 18% conversion, 13 times my figure. I would keep the trial and test its length, since a shorter one costs less. The assumptions that move it most are the conversion rate and the value of a trial subscriber.”

**If the interviewer pushes:** “So make the trial longer?” Reply: “Not automatically. A longer trial costs more per person and may raise or lower conversion. I would test 7 and 14 days against 30 and compare conversion and trial cost together.”

**Why these were chosen.** The structure is cost per trial against value per conversion, and the break-even conversion is the natural summary: the number the trial must beat. I include the lower quality of trial subscribers and abuse because a rosy ratio can hide them. The limit check, the cost at which a trial stops paying, helps decide how much more one can spend on a longer or richer trial.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compare against lifetime value and not first-month revenue?** A subscriber stays months, so the first month understates what a conversion is worth.
- *Number.* **Why ₹30 a trial?** A guess for serving a user for a trial period (servers, a support call for some, a payment check).
- *Sensitivity.* **What if conversion were 5%?** 50,000 subscribers × ₹2,250 = ₹11.25 crore against ₹3 crore, 3.75 times, still positive.
- *Disagreement.* **What if the trial subscribers’ value were measured at ₹500 each?** 180,000 × ₹500 = ₹9 crore against ₹3 crore, 3 times; the trial is still worth it, so the decision does not depend on LTV.
- *Change.* **What if the trial cost ₹200 because it included a device?** Cost ₹20 crore, ratio 2.0, which is thin; break-even conversion rises to 8.9%.
- *Business.* **What would a PM measure?** Conversion by trial length, month-three retention of trial subscribers against direct payers, and the share of repeat sign-ups.

## Examples 71 to 75: time, people and projects

How long a transfer takes (71), how many engineer-weeks a feature needs and which chain of work sets the finish date (72), how many device combinations to test (73), how many applications a hiring plan needs (74) and what launch day does to support (75). Time questions are about the slowest step, not the sum of all steps, and the interviewer wants to hear you say that.

### 71. How long to move 100 petabytes

**Question.** A company must copy 100 petabytes of stored video to a new storage system. How long does it take?

**What this tests.** Volume divided by rate, finding the real bottleneck, and a quick absurdity check that rules out the naive approach.

**Think it through.**

1. Clarify: 100 PB copied once, over a network, while the old system keeps serving users; the data grows during the copy.
2. Link speed: a dedicated link of 80 gigabits a second is 10 gigabytes a second (guess; large operators run many such links).
3. Time at full speed: 100 PB = 100 × 10^15 bytes. (100 × 10^15) ÷ (10 × 10^9) = 10 million seconds = about 116 days.
4. Not full speed: the copy must not starve the live service, so take 50% of the link: 5 GB a second, about 231 days.
5. More links: 4 links in parallel at 50% each = 20 GB a second: about 58 days.
6. Growth during the copy: the archive grows 0.1 PB a day (guess), so in 58 days it adds 5.8 PB, 6% more. A final catch-up copy of 5.8 PB at 20 GB a second takes about 3.4 days.
7. Check 1, absurdity: over an ordinary 1 Gbps link (125 MB a second), 100 PB would take 800 million seconds, about 25 years. That is why large moves use many fast links or shipped disks.
8. Check 2, is the disk side a limit? 100 PB on 20 TB disks is 5,000 disks; reading at 150 MB a second each is 750 GB a second in total, far above the network’s 20 GB a second, so the network is the limit.
9. Moves it most: the bandwidth that can be used without hurting the live service.

**The answer, said aloud.** “Volume over rate. 100 petabytes is 10 to the 17th bytes. On a link of 10 gigabytes a second, a guess, that is 10 million seconds, about 116 days. We cannot use the whole link without hurting users, so take half: about 231 days. With four such links in parallel, about 58 days. The archive grows, say 0.1 petabytes a day, so 58 days adds about 5.8 petabytes, 6%, and a catch-up pass takes about 3.4 days. As a check, on an ordinary 1 gigabit link the copy would take about 25 years, which is why large moves use many links or shipped disks. As a second check, 5,000 disks could read about 750 gigabytes a second, far above the network, so the network, not the disks, is the limit. The assumption that moves it most is the usable bandwidth.”

**If the interviewer pushes:** “Would you copy everything?” Reply: “Perhaps not. If part of the data is rarely read, I could leave it and copy it later, or never. The fastest migration moves the least data, so I would first ask how much of the 100 petabytes is cold and whether it can stay where it is.”

**Why these were chosen.** A time is a volume divided by a rate, and the skill is to find the rate that is really binding. Here it is the network, and I show it by comparing with the disk side, a one-line calculation. The absurdity check on a slow link tells the listener why the approach matters. The throttle step, using only half the link, is what a real migration plan does, and the catch-up pass shows I noticed the data changes under me.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why start with the link and not the disks?** The link is usually the smaller number. Checking the disks afterwards confirms it.
- *Number.* **Why 10 GB a second?** A guess for a large operator’s backbone. If it were 1 GB a second, the full-speed copy would be 1,160 days.
- *Sensitivity.* **What if only 25% of the link could be used?** Time doubles from the 50% case, to about 462 days on one link, 116 days on four.
- *Unit.* **Why days and not seconds?** A planner thinks in days and weeks; seconds are good for the formula.
- *Change.* **What if 60% of the data is cold and stays?** Only 40 PB is copied, so the time falls by 60%, about 23 days on four links.
- *Business.* **What would a PM ask about the migration?** What the user sees: if the copy is invisible, take the time; if it needs a freeze, plan for the freeze’s cost.

### 72. How many engineer-weeks for a payments feature?

**Question.** A team wants to add a new payment method to an app. How much work is it, and how long does it take?

**What this tests.** A bottom-up estimate from tasks, an allowance for what is not yet known, and the difference between total effort and calendar time.

**Think it through.**

1. Clarify: the feature takes a payment through a partner bank’s interface, on Android and on iOS, with a backend service, safe handling of money, testing and a staged release; not a redesign of the checkout.
2. Tasks, in engineer-weeks (guesses; one person working one week):
   - Backend payment service: 6.
   - Android client: 4.
   - iOS client: 4.
   - Design and user flow: 2.
   - Integration with the partner bank’s interface: 5 (waiting for answers and fixing differences is slow).
   - Security and compliance review: 3.
   - Testing, including test accounts and failure cases: 4.
   - Rollout and monitoring: 2.
   - Total: 30 engineer-weeks.
3. Unknowns: bottom-up estimates are usually low because tasks are missed. Add 30% (guess; low 20%, high 100% for new areas): 30 × 1.3 = 39 engineer-weeks.
4. Calendar time is not effort divided by people. With 5 engineers, 39 ÷ 5 = 7.8 weeks only if all work can be done in parallel. It cannot: the backend work depends on the partner’s interface, and testing follows it. The chain of tasks that cannot overlap, the critical path, is partner integration (5) then testing (4) then rollout (2) = 11 weeks.
5. With a buffer of 20% on the critical path: about 13 weeks, about a quarter. Adding more engineers does not shorten it much, because the chain is serial.
6. Check 1, a typical size: new payment methods in a mature app often take a quarter, which fits.
7. Check 2, a limit: 39 engineer-weeks for one feature is about 9 engineer-months; a team of 5 working for a quarter has 65 engineer-weeks, so this takes 60% of the team’s capacity, and the rest goes to other work and meetings.
8. Moves it most: the partner integration, since it sets the critical path.

**The answer, said aloud.** “I estimate from tasks. Backend 6 engineer-weeks, Android 4, iOS 4, design 2, partner bank integration 5, security review 3, testing 4, rollout 2: 30 engineer-weeks, all guesses. Estimates built from tasks come out low because tasks are missed, so I add 30%: about 39. Calendar time is different. With 5 engineers I could finish in 8 weeks if everything ran in parallel, but the partner integration, then testing, then rollout is a chain of 11 weeks that cannot overlap, and with 20% buffer about 13 weeks, a quarter. More engineers would not shorten that chain much. As a check, a quarter is typical for a payment method. As a limit, 39 engineer-weeks is about 60% of what a team of 5 has in a quarter. The assumption that moves it most is the partner integration, since it sets the critical path.”

**If the interviewer pushes:** “How would you shorten it?” Reply: “Work on the critical path: start the partner integration first, use their test environment early, build the backend and clients against a mock of the partner’s interface so they run in parallel, and cut scope that is not needed on day one, for example launching on Android first.”

**Why these were chosen.** Effort and elapsed time are different quantities, and an interviewer expects me to separate them. Listing the tasks shows that I am estimating from parts and lets the other person correct a part. Adding an allowance for the unknown reflects how real estimates behave, and I give the reason. The critical path is the point of the example: a serial chain sets the schedule, so the way to shorten it is to change the chain, not to add people.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why bottom-up?** A feature is too specific for a ratio from the market. Parts can each be judged by the engineers who know them.
- *Number.* **Why 30% for unknowns?** Because payments work includes partner delays and security findings that I cannot see yet. For a familiar area 20% may be enough; for a first partner, 50% or more.
- *Disagreement.* **What if the engineers say 20 weeks, not 39?** I would ask which tasks they dropped, or which they believe are smaller. If it is the unknowns, I would keep a smaller allowance but write it down.
- *Sensitivity.* **What if the partner took 8 weeks?** The chain becomes 8 + 4 + 2 = 14 weeks, 16.8 weeks with 20% buffer, so the partner delay moves the calendar a lot but effort not at all.
- *Unit.* **Why engineer-weeks?** It measures effort independent of team size. Dividing by people gives a minimum, never a schedule.
- *Business.* **What would a PM do with it?** Choose scope: compare launching on Android only (about 34 engineer-weeks with the allowance, nearly as long, because the partner chain is unchanged) with delaying a feature.

### 73. How many device combinations must be tested?

**Question.** Before launch, a team wants to test an app on the combinations of Android version, screen size, phone maker and language. How many tests, and how many people-hours?

**What this tests.** Multiplying choices (and seeing how fast it grows), a reduction by a known method, and choosing by user share.

**Think it through.**

1. Clarify: combinations that users really have, one test pass of about 20 minutes per combination, covering the main flows.
2. Factors (guesses): Android versions in common use: 6. Screen size classes: 5. Phone makers (each adds its own system layer): 6. Languages: 4. Network conditions (good, slow, offline): 3.
3. Full matrix: 6 × 5 × 6 × 4 × 3 = 2,160 combinations.
4. Effort: 2,160 × 20 min = 43,200 minutes = 720 hours, about 18 person-weeks at 40 hours. Too much for one launch.
5. Reduction, pairs: most bugs involve one or two factors, not five. Testing every pair of values at least once needs at least as many tests as the product of the two biggest factors (6 × 6 = 36). In practice about 1.5 times that: about 55 tests. 55 × 20 min = about 18 hours.
6. Reduction, by users: choose the 12 phone models (maker, version and screen together) that cover about half of users (guess), and test critical flows on them; add pairwise tests for the rest. 12 models × 3 languages × 20 min = 12 hours; plus about 55 pairwise tests = 18 hours; about 30 hours, about 4 person-days.
7. Check 1, ratio: 30 hours against the full matrix’s 720 is 4%, a 24 times saving.
8. Check 2, a limit: no test plan under about 36 tests can cover all pairs of the two largest factors; so below about 12 hours of testing the plan cannot make this claim.
9. Risk left: bugs that need three or more conditions together appear in the field; so I add monitoring and a staged release.
10. Moves it most: the number of values of the two largest factors.

**The answer, said aloud.** “I multiply the choices: 6 Android versions, 5 screen classes, 6 phone makers, 4 languages, 3 network states, all guesses: 2,160 combinations. At 20 minutes each, 720 hours, about 18 person-weeks, too much. Most bugs involve one or two factors, so test every pair of values: at least the product of the two largest factors, 36, and in practice about 55 tests, about 18 hours. I add the 12 phone models that cover about half of users, a guess, in 3 languages, 12 hours: about 30 hours in total, about 4 person-days, 4% of the full matrix. As a check, that is a 24 times saving. As a limit, a plan below about 36 tests cannot claim to cover all pairs of the two largest factors. The risk left is bugs that need three or more conditions together, so I add a staged release and crash monitoring. The assumption that moves it most is the number of values in the two largest factors.”

**If the interviewer pushes:** “Why not test everything?” Reply: “Because 18 person-weeks for one launch is rarely affordable, and testing more combinations finds fewer new bugs each time. Pairwise testing finds most of them at 4% of the cost. Monitoring a staged release finds the rest.”

**Why these were chosen.** The growth of a product of choices is the first insight (it reaches thousands quickly), and the second is that pairs, not full combinations, catch most defects. I give the lower bound for pairwise tests, which is a short argument anyone can follow. Choosing devices by user share links the test plan to the audience, which is what a PM would care about. Saying what risk is left is part of an honest plan.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why multiply the factors?** Each test is a combination of one value from each factor, so the count is the product.
- *Number.* **Why 6 phone makers?** A guess: a handful of makers cover most Indian phones, each with its own version of Android.
- *Sensitivity.* **What if there were 10 Android versions?** The matrix is 3,600 and the pairwise minimum becomes 10 × 6 = 60, so the full matrix grows faster than the pairwise plan.
- *Unit.* **Why person-hours?** A test plan is a budget of people’s time, so the final unit is hours.
- *Change.* **What if testing were automated?** A test run costs a few minutes of machine time, so 2,160 runs are about a day on a few devices in a lab, but writing the tests takes weeks; automation shifts cost from running to writing.
- *Business.* **What would a PM track after launch?** Crash-free sessions by device model; a model with a lower rate is where to add tests.

### 74. A hiring funnel for ten roles

**Question.** A team needs 10 hires. How many applications must it receive and how many interview hours does that take?

**What this tests.** A funnel worked backwards from the end, yields at each stage, and converting counts to a workload.

**Think it through.**

1. Clarify: ten people who accept offers; the stages are resume screen, phone screen, on-site interviews, offer, acceptance. The yields are guesses and differ by company, so I say how I would improve them.
2. Work backwards:
   - Offers accepted: 10. Acceptance rate 70% (guess), so offers needed: 10 ÷ 0.7 = about 14.
   - On-site to offer: 25% (guess; 1 in 4 on-site candidates gets an offer). On-sites needed: 14.3 ÷ 0.25 = about 57.
   - Phone screen to on-site: 40% (guess). Phone screens needed: 57 ÷ 0.4 = about 143.
   - Resume to phone screen: 20% (guess). Resumes reviewed: 143 ÷ 0.2 = about 714.
3. So about 700 applications for 10 hires: 1.4% of applications become hires.
4. Workload: a phone screen takes 1 hour of an interviewer: 143 hours. An on-site has 5 interviews of 1 hour: 57 × 5 = 285 hours. Total 428 interviewer hours, about 43 hours per hire. Resume reading at 5 minutes each: 714 × 5 ÷ 60 = about 60 hours. Total about 490 hours.
5. Check 1, a limit: if the on-site to offer yield were 50%, on-sites needed fall to about 29 and the interviewer hours fall by about a third; so the funnel’s weak stage is the one to improve.
6. Check 2, ratio: 1.4% of applications become hires; if the company receives 20,000 applications for one early-career programme and hires 100, that is 0.5%, so the funnel is believable.
7. Moves it most: the on-site to offer yield and the acceptance rate, because they multiply back through every earlier stage.

**The answer, said aloud.** “I work backwards. Ten acceptances at a 70% acceptance rate, a guess, need about 14 offers. At 25% of on-sites getting an offer, about 57 on-sites. At 40% of phone screens reaching an on-site, about 143 phone screens. At 20% of resumes reaching a screen, about 714 resumes, so about 1.4% of applications become hires. Workload: 143 phone hours plus 57 on-sites of 5 hours is 285, so about 430 interviewer hours, 43 per hire, plus about 60 hours of resume reading. As a check, if on-site yield were 50%, on-sites would fall to about 29 and interviewer hours by about a third, so that stage is the one to improve. As a limit, 1.4% is believable next to programmes that hire 0.5% of applicants. The assumptions that move it most are the on-site to offer yield and the acceptance rate.”

**If the interviewer pushes:** “How would you raise the acceptance rate?” Reply: “Find why people decline. If it is the pay, change the offer; if it is the timing, speed up the process; if it is a competing offer, sell the team. Each fixes a different cause, so I would ask the people who declined.”

**Why these were chosen.** A funnel is solved backwards from the result, multiplying by the inverse of each yield, and every early stage inflates the number of people needed. The workload step shows what the funnel costs in people’s time. The check on the weakest stage shows where improvement pays most. I label the yields as guesses because they differ widely and an interviewer may prefer to supply them.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why work backwards?** The target is at the end, and each stage’s yield tells how many must enter.
- *Number.* **Why 25% from on-site to offer?** A guess; selective employers are lower, and a team that screens well before the on-site is higher.
- *Sensitivity.* **What if acceptance were 90%?** Offers needed fall to 11 and applications to about 555, a fall of 22%.
- *Unit.* **Why interviewer hours?** It is the cost to the team, the thing that competes with building product.
- *Change.* **What if a take-home test replaced the phone screen?** The phone screen cost falls but candidates may drop out; I would compare yields before changing.
- *Business.* **What would you measure?** Yield at each stage by source, and time to offer, since slow processes lose candidates.

### 75. The support load on launch day

**Question.** A new product launches to 2 million users in one day. Normal support handles 2,500 tickets a day with 200 agents. What happens on launch day, and what should the team do?

**What this tests.** A spike compared with normal capacity, a backlog calculation, and a choice between several fixes using numbers.

**Think it through.**

1. Clarify: launch-day tickets, from users who just started; the existing team’s capacity (Example 65) is 2,500 tickets a day with 200 agents, so about 12.5 tickets per agent on the roster per day.
2. Contact rate: new users contact support more than established ones: 3% on day one (guess; low 1%, high 6%). 2 million × 3% = 60,000 tickets.
3. Compared with normal: 60,000 ÷ 2,500 = 24 times a normal day.
4. Backlog: the team clears 2,500 a day, so 57,500 tickets remain after day one. If no new tickets arrived, clearing them would take 23 days. With new tickets still coming, the queue would never clear.
5. Fix 1, deflection: in-app help and a clear first-run guide answer half of the questions: 30,000 tickets. Backlog 27,500; still 11 days.
6. Fix 2, surge staff: to clear 30,000 tickets in 3 days needs 10,000 a day, which is 10,000 ÷ 12.5 = 800 agents on the roster. That is 600 more than now. 600 temporary agents at ₹35,000 a month for 1 month = ₹2.1 crore.
7. Fix 3, stagger: invite users over 4 days, not 1. Daily tickets fall to 15,000 (before deflection), 7,500 with deflection: 3 times normal, which temporary staffing of about 400 agents can handle.
8. Choose: deflect and stagger first (cheap), and keep a small surge team for the first three days. The cost is a fraction of ₹2.1 crore and a day-one delay for some users.
9. Check, a limit: with no action, a queue of 57,500 and a 23-day wait would cost far more in lost users than ₹2.1 crore; for example if 5% of 2 million users leave because they got no answer, 100,000 users at ₹300 a year of value = ₹3 crore a year.
10. Moves it most: the contact rate on day one, then deflection.

**The answer, said aloud.** “Day-one contact rate for new users is higher; say 3%, a guess. 2 million times 3% is 60,000 tickets, 24 times a normal day of 2,500. The team clears 2,500 a day, so a backlog of 57,500, 23 days even if no new tickets came. Three fixes. Deflection: in-app help answers half, so 30,000, still 11 days. Surge: to clear 30,000 in 3 days I need 10,000 a day, at 12.5 tickets per agent that is 800 agents, 600 more; 600 temporary agents for a month at ₹35,000 is about ₹2.1 crore. Stagger: invite users over 4 days, so 15,000 tickets a day before deflection, 7,500 after, 3 times normal, which about 400 temporary agents can handle. I would deflect and stagger first, then a small surge team for the first three days. As a limit, doing nothing leaves a 23-day queue; if 5% of users left because of it, that is 100,000 users, about ₹3 crore a year of value, more than the surge. As a check, the surge cost of ₹2.1 crore is about a quarter of a year’s support cost of ₹8.4 crore in Example 65. The assumption that moves it most is the day-one contact rate.”

**If the interviewer pushes:** “Why not just hire more agents?” Reply: “Because agents hired for a spike are idle afterwards, and they need training before they can answer. Deflection and a staggered launch reduce the spike itself, which is cheaper than serving it.”

**Why these were chosen.** The structure is a spike against steady capacity, producing a backlog, and then a comparison of fixes by their cost. I show that staffing for the spike is possible but costly, and that changing the shape of the demand (staggering, deflecting) is cheaper, which is the product thinking. The cost of doing nothing, in lost users, completes the comparison, so the decision rests on numbers and not on taste.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compare with Example 65?** The normal capacity is the baseline; a spike matters only relative to what the team can do.
- *Number.* **Why 3% on day one?** A guess. New users have more questions about setup and account problems; low 1%, high 6%.
- *Sensitivity.* **What if the contact rate were 1%?** 20,000 tickets, 8 times normal, a backlog of 17,500, 7 days; surge needs fall by two thirds.
- *Unit.* **Tickets or hours?** Tickets for demand; at 12 minutes each, 60,000 tickets are 12,000 hours of handling.
- *Change.* **What if a bug caused a 10% contact rate?** 200,000 tickets in a day, 80 times normal; the fix is a product fix (roll back or patch), not staffing, and I would pause the launch.
- *Business.* **What would a PM track in the first week?** Tickets per 1,000 new users, the top three reasons, and the share answered by self-service.

## Examples 76 to 80: experiments and decisions

The last five tie estimation to product decisions: how long an A/B test must run (76), how many invitations reach a million users (77), whether one more notification pays (78), whether a 15% fall in received mail is alarming (79, the estimation side of Google’s third sample question) and whether a small product should be shut down (80). Each ends with the single number that flips the decision.

### 76. How long must an A/B test run?

**Question.** A signup flow converts 5% of visitors. A change is expected to raise it to 5.5%. How many users per group does the test need, and how many days does it run?

**What this tests.** A sample-size formula applied from memory, converting a sample into days, and the rule that halving the effect quadruples the sample.

**Think it through.**

1. Clarify: two groups (old and new flow), split evenly, the same metric (share who sign up). I want to detect a rise from 5.0% to 5.5% with the usual 5% false-alarm rate and an 80% chance to catch a real effect of that size.
2. The rule of thumb (a standard approximation, which I state and would check with a calculator): users per group n ≈ 16 × p × (1 − p) ÷ d², where p is the baseline rate and d the difference to detect.
3. Here p = 0.05 and d = 0.005. n = 16 × 0.05 × 0.95 ÷ 0.005² = 0.76 ÷ 0.000025 = 30,400 per group, 60,800 in total.
4. Days: if 100,000 eligible visitors arrive per day, each group gets 50,000, so 30,400 users takes under a day. But behaviour differs by weekday and weekend, so I run for whole weeks, at least 7 days: each group has about 350,000 users.
5. What 7 days can detect: d = square root of (16 × 0.0475 ÷ 350,000) = square root of 0.00000217 = about 0.0015, so 0.15 percentage points, 3% in relative terms, a much smaller change than I asked for.
6. If the flow gets only 5,000 eligible visitors a day: 2,500 per group a day, and 30,400 ÷ 2,500 = 12.2 days, so I run 14 days, two whole weeks.
7. Halving the effect: to detect 5.0% to 5.25% (d = 0.0025) takes 4 times the users: 121,600 per group.
8. Check 1, relative form: a relative lift of 10% on 5% gives n = 16 × 0.95 ÷ (0.05 × 0.1²) = 30,400, the same number.
9. Check 2, a limit: with only 1,000 users per group, the smallest detectable change is d = sqrt(16 × 0.0475 ÷ 1,000) = 0.0276, 2.8 points, more than half of the baseline, so such a test can only see a huge effect.
10. Moves it most: the size of the effect to detect, since it enters squared.

**The answer, said aloud.** “The users per group are about 16 times p times one minus p, over the difference squared. With 5% to 5.5%, p is 0.05 and the difference is 0.005, so 16 times 0.0475 is 0.76, over 0.000025: about 30,400 per group, a standard approximation for 80% power at a 5% false-alarm rate. With 100,000 eligible visitors a day, 50,000 per group, that takes less than a day, but I run whole weeks because weekdays differ: 7 days, which can detect about 0.15 points, 3% relative. If only 5,000 visitors come a day, 2,500 per group, I need 12 days, so I run 14. Halving the effect to detect quadruples the sample. As a check, in relative terms a 10% lift on 5% gives the same 30,400. As a limit, with 1,000 per group I could only detect a change of about 2.8 points, over half the baseline. The assumption that moves it most is the size of the effect I want to detect.”

**If the interviewer pushes:** “What if the result is not significant after two weeks?” Reply: “I would not extend the test until it turns significant, because that inflates false alarms. I would report the size of the effect and its range, decide whether even the best case is worth the cost, and if the range includes useful effects, plan a larger test.”

**Why these were chosen.** The formula is useful because it shows a trade-off in one line: the sample grows with the square of one over the effect, so small effects need large tests. I give it with its conditions (power, false alarm rate) so that it is not mistaken for a law. The step from users to days is where a PM adds judgement: whole weeks, not the minimum. The warning against stopping when the result looks good is the part of test design that most people get wrong.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use a formula and not a calculator?** In an interview I may not have a calculator; the formula gives the right order of magnitude, and I would use a calculator for the final plan.
- *Number.* **Why 16?** It is about 2 × (1.96 + 0.84)², which is 15.7, rounded; the two numbers are for a 5% false-alarm rate (two-sided) and 80% power.
- *Sensitivity.* **What if the baseline were 50%?** p(1 − p) is 0.25 instead of 0.0475, 5.3 times larger, so for the same difference you need 5.3 times as many users.
- *Unit.* **Why ‘per group’?** The formula gives users in each arm; the total is double.
- *Change.* **What if I measured revenue per user and not signups?** Revenue is spread widely, so the test needs more users; the formula changes to use the variance of revenue, and I would ask for it.
- *Business.* **What would you check before the test?** That the groups are random and the same size, and that no other change ships to part of the users in the same weeks.

### 77. Invites and the viral loop: how many to reach a million users

**Question.** Each new user sends 5 invitations and 12% of invitations are accepted. How many users does a seed of 400,000 produce, and how long does it take?

**What this tests.** A geometric series (each generation is a fraction of the last), the viral coefficient, and a sanity check against realistic acceptance rates.

**Think it through.**

1. Clarify: a user who joins sends 5 invitations; 12% accept; each acceptor is a new user who also sends 5. One generation takes about a week (guess).
2. Viral coefficient k: new users brought by one user = 5 × 0.12 = 0.6.
3. Generations: the seed is generation 0, S = 400,000. Generation 1 is 0.6 × 400,000 = 240,000; generation 2 is 144,000; generation 3 is 86,400; and so on. Total = S × (1 + 0.6 + 0.6² + …) = S ÷ (1 − 0.6) = 2.5 S = 1,000,000.
4. So a seed of 400,000 produces 1 million users in all. Each seed user brings in 1.5 more on the way.
5. Time: after 5 generations (5 weeks) the total is S × (1 − 0.6⁶) ÷ 0.4 = 400,000 × 2.383 = about 953,000, 95% of the limit. So about 5 weeks.
6. If k were 0.75 (15% accepted): the multiplier is 4, so a seed of 250,000 reaches a million, but slower: 0.75⁶ = 0.178, so after 5 generations only 82% of the total is reached.
7. If k is 1 or more: the series does not converge, so growth continues until something else limits it (people run out, or the invitations tire). That is rare and short-lived.
8. Check 1, a realistic rate: acceptance of 12% is high for invitations. At 3%, k = 0.15, the multiplier is 1.18, so a seed of 850,000 is needed for a million, and virality adds only 18%. Invitation loops rarely carry growth alone.
9. Check 2, a limit: a loop with k = 0.6 cannot exceed 2.5 times the seed, however long it runs, and that limit is useful to say.
10. Moves it most: the acceptance rate, since k scales with it and the multiplier 1 ÷ (1 − k) grows fast as k nears 1.

**The answer, said aloud.** “Each user brings 5 times 12%, 0.6 new users: k equals 0.6. The seed is generation 0; each generation is 0.6 of the last, so the total is the seed over one minus k, 2.5 times the seed. For a million users I need a seed of 400,000. At about a week a generation, five generations give 95% of the total, about 5 weeks. If k were 0.75, the multiplier is 4, a seed of 250,000 suffices, but slower. As a check, 12% acceptance is high; at 3%, k is 0.15, the multiplier 1.18, and I would need a seed of 850,000, so virality adds 18% only. As a limit, with k at 0.6 the total never exceeds 2.5 times the seed. At k of 1 or more growth continues until something else stops it. The assumption that moves it most is the acceptance rate.”

**If the interviewer pushes:** “So is virality a growth strategy?” Reply: “Only if k is near or above 1, which is rare. For most products an invitation feature multiplies a source of growth you already have, by 1 ÷ (1 − k). It helps, and I would build it, but I would not rely on it as the only source.”

**Why these were chosen.** The geometric series is the key calculation: the total is the seed divided by (1 − k), and it tells why k matters so much near 1. Showing three values of k (0.15, 0.6, 0.75) shows how sensitive the result is. The limit and the realistic-rate checks keep the answer from being taken as a promise: the 12% was invented to make arithmetic easy, and I say that a real figure is much lower.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why use a series and not a table?** A table of generations works for a first pass, but the closed form is faster and shows the limit.
- *Number.* **Why one week a generation?** A guess; users invite soon after joining but others take time to accept; a week is a middle value.
- *Sensitivity.* **What if acceptance were 9%?** k = 0.45, the multiplier is 1.82, and the seed needed is 550,000, 37% more than before.
- *Unit.* **Why ‘users in all’ and not ‘new users’?** The total includes the seed; the users brought in by the loop are 1.5 times the seed, 600,000.
- *Disagreement.* **What if measured k were 0.3?** The multiplier is 1.43; I would look at the sending side, 5 invitations being high, before the acceptance side.
- *Business.* **What would a PM measure?** The share of new users who send invitations, the average number sent, and the acceptance rate, separately; each is a different lever.

### 78. One more notification a day: does it pay?

**Question.** An app has 20 million users with notifications on. Adding one more daily notification raises sessions by 3% but 0.5% of users turn notifications off each month because of it. Is it worth it?

**What this tests.** Setting a gain against a loss that is permanent, finding the break-even opt-out rate, and noticing that a thin result means test it.

**Think it through.**

1. Clarify: revenue per notification-enabled user is ₹25 a month (guess; ₹300 a year). A user who turns notifications off loses the value of the whole channel: I assume notifications drive 20% of their revenue (guess), and they stay 24 months on average.
2. Gain from more sessions: 3% × ₹25 = ₹0.75 a user a month × 20 million = ₹1.5 crore a month.
3. Cost of opt-outs: 0.5% of 20 million = 100,000 users a month turn notifications off. Each loses the channel’s value (20% of ₹25) and also the 3% uplift on top: 23% of ₹25 = ₹5.75 a month, for the 24 months they would have stayed: ₹138 each. 100,000 × ₹138 = ₹1.38 crore, for each month’s batch of opt-outs.
4. Net: ₹1.5 crore − ₹1.38 crore = about ₹0.12 crore a month, nearly nothing, and it depends on guesses.
5. Break-even: the opt-out rate at which cost equals gain: ₹1.5 crore ÷ (20 million × ₹138) = 0.54% a month. The plan’s 0.5% is on the edge, so a small increase in opt-out would make it lose.
6. Check 1, sensitivity: at opt-out 1% a month the cost is ₹2.76 crore, so the net is −₹1.26 crore a month. At 0.25% the cost is ₹0.69 crore and net is +₹0.81 crore.
7. Check 2, a limit: if the channel were worth only 10% of revenue instead of 20%, the opt-out cost would be 13% of ₹25 = ₹3.25 a month for 24 months = ₹78 each, ₹0.78 crore a month and the net +₹0.72 crore; so the answer also depends on how much the channel is worth.
8. Conclusion: the gain and cost are of the same size, so the estimate cannot decide it. Run a controlled experiment on a share of users for a few weeks, measure opt-out and sessions, and decide from measurements.
9. Moves it most: the opt-out rate, then the lifetime value of a notification-enabled user.

**The answer, said aloud.** “The gain: 3% more sessions on ₹25 a month is ₹0.75 a user, over 20 million users, ₹1.5 crore a month. The cost: 0.5% opt out, 100,000 users a month; each loses the channel’s value, about 20% of ₹25 plus the 3% uplift, ₹5.75 a month for 24 months, about ₹138; so ₹1.38 crore for each month’s opt-outs. Net about ₹0.12 crore, almost nothing. The break-even opt-out rate is about 0.54% a month, and the plan is at 0.5%. As a check, at 1% opt-out the net is minus ₹1.3 crore a month, and at 0.25% plus ₹0.8 crore. As a limit, if the channel were worth only 10% of revenue the net would be about plus ₹0.7 crore, so the result also depends on the channel’s value. Since gain and cost are about equal and rest on guesses, I would not decide from the estimate; I would test on a share of users and measure opt-outs and sessions. The assumption that moves it most is the opt-out rate.”

**If the interviewer pushes:** “Why is opt-out a permanent loss?” Reply: “Because most people who turn notifications off never turn them back on, so the channel is lost for as long as they stay. A session gain is repeated each month, but a loss of the channel is also repeated each month it would have worked, which I counted as 24 months.”

**Why these were chosen.** The structure is a gain that recurs against a loss that is permanent, and the useful summary is the break-even opt-out rate, which tells how close the call is. I give the sensitivity both ways (cost twice as high, channel half as valuable) so the reader sees the answer flips under moderate changes. The honest conclusion for a near-tie is to test, and I say what to measure. That is better than pretending a spreadsheet resolves an uncertain trade.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compute break-even and not just net?** A break-even rate tells how wrong my guess can be before the answer flips, which is more useful than a net that depends on guesses.
- *Number.* **Why 24 months of lifetime?** A guess for how long a notification-enabled user stays; 1 ÷ monthly churn of about 4% is 25 months (Example 66).
- *Sensitivity.* **What if sessions rose 5%?** Gain is ₹2.5 crore; the cost per opt-out rises slightly (25% of ₹25 × 24 = ₹150, ₹1.5 crore), so the net is about +₹1 crore, a clear win.
- *Disagreement.* **What if the true opt-out were 2%?** The cost is ₹5.5 crore a month, a clear loss; that is why the test must measure it.
- *Change.* **What if the extra notification were only for users who engage often?** Those users opt out less, so the opt-out rate falls, and the plan can pay; I would segment by engagement.
- *Business.* **What would you track?** Opt-out rate by cohort, sessions per user, and revenue per user over 8 weeks, not just in the first week, since novelty fades.

### 79. Google’s sample: received email down 15% over the weekend

**Question.** As a PM for a webmail service you come in on Monday and see that received emails dropped 15% last weekend compared with the weekends before. What do you do? (Google’s own analytical sample question; here, the estimation part.)

**What this tests.** Judging whether a change is noise, which shares of the traffic could explain a drop of that size, and a measurement-error explanation with simple arithmetic.

**Think it through.**

1. Clarify: compared with the same weekend days in earlier weeks (not with weekdays); the metric is messages received, counted by a logging system; a 15% fall in volume, not a rate.
2. Is it noise? Week-to-week variation in a weekend’s total is about 3% (guess; low 1.5%, high 5%; from the day-to-day regularity of mail). 15% is 5 times that. So it is very unlikely to be noise unless the usual noise is much larger than I think. I would check the last 8 weekends to learn the real spread.
3. Which part of the traffic could explain a drop of 15 points? Use the shares of Example 27 (guesses): spam 50%, bulk and notification mail 40%, mail written by people 10%.
   - If only spam changed: it would have to fall by 15 ÷ 50 = 30%.
   - If only bulk changed: it would have to fall by 15 ÷ 40 = 37.5%.
   - If only person-to-person mail changed: even a 100% fall removes only 10 points, so people’s mail cannot explain 15 points.
4. Measurement: if the daily numbers come from 7 equal parts (for example, 7 regions or log shards) and one stopped reporting, the total falls by 1 ÷ 7 = 14.3%, almost exactly 15%. That is a quick test: look at each part.
5. A holiday weekend: if people’s mail fell 30% (3 points) and bulk fell 10% (4 points), the drop would be 7 points, not 15; so even a holiday would explain only about half.
6. Order of work: first check the data (a logging fault is the cheapest explanation), then split by type of mail and region, then ask what changed outside (a holiday, an outage at a big sender, a policy change) and inside (a release of the filter).
7. Check, a limit: a drop that comes from spam falling 30% would be good news, not a problem, so the type of mail decides whether to worry.
8. Moves it most: the split between spam, bulk and personal mail.

**The answer, said aloud.** “First I would check whether it is noise. A weekend’s total moves by perhaps 3% week to week, a guess, so 15% is five times that; I would confirm with the last eight weekends. Next, what could explain 15 points. Using Example 27’s guesses, spam 50%, bulk 40%, people’s mail 10%: spam would need to fall 30%, or bulk 37.5%; people’s mail cannot do it, since even a 100% fall removes only 10 points. As a check on measurement, if the count comes from 7 equal parts and one stopped reporting, the total falls 14.3%, almost exactly 15%, so I would look at each part. As a limit, a holiday would explain about 7 points, half. A fall in spam would be good news, so the type of mail decides. Order: data first, then split by type and region, then outside events, then our own releases. The assumption that moves it most is the split between spam, bulk and personal mail.”

**If the interviewer pushes:** “What if the data are fine and the drop is real?” Reply: “Then I look at the segment that moved. If it is spam, good; if it is mail from a large sender, I ask whether they changed how they send, or whether our filter began rejecting them; if it is people’s mail, which cannot explain this size, I look for a partial outage. The split tells me which team to call.”

**Why these were chosen.** This is Google’s own sample, so I answer the part that is estimation. The valuable idea is to use sizes: how big a share of the traffic must change to give a drop of 15 points. That shows that one segment cannot be the cause (people’s mail can only give 10 points) and a measurement fault can (one of seven parts). The noise estimate tells me whether to be alarmed at all. The metrics-and-root-cause document builds the full approach to this question; here I only supply the arithmetic that the full approach uses.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compare with the same days of earlier weeks?** Weekends differ from weekdays all the time, so only a like-for-like comparison tells me of a change.
- *Number.* **Why 3% noise?** A guess for a very large, steady stream. I would measure it from history, since a smaller product would have more noise.
- *Sensitivity.* **What if the noise were 8%?** Then 15% is only about 1.9 times the noise and I would be less sure; I would look at more weeks before acting.
- *Unit.* **Percent or percentage points?** A 15% drop in total; a 30% drop in a segment of 50% share is 15 percentage points of the total. I say which I mean.
- *Disagreement.* **What if spam share were 70%?** Spam would need to fall 21% to give 15 points, and personal mail could explain even less, so the data-first order is unchanged.
- *Business.* **What would you put on the dashboard?** Received mail split by type and region, with the previous four weekends as a band, so a change outside the band is visible.

### 80. Should a small product be shut down?

**Question.** A product has 2 million monthly users, costs ₹6 crore a year to run and earns ₹2 crore. Shutting it down costs ₹1 crore once. Should the company shut it down?

**What this tests.** Direct and indirect effects, a one-off cost, a break-even share, and the cost of the team’s alternative use.

**Think it through.**

1. Clarify: the product’s own numbers: cost ₹6 crore, revenue ₹2 crore, so it loses ₹4 crore a year. The company’s other products may depend on it.
2. Direct saving from shutting: ₹4 crore a year, minus ₹1 crore once.
3. Indirect effect: some users also use the company’s other products and would leave them too if this one goes. Say 5% of the 2 million, 100,000 users (guess; low 1%, high 15%), each worth ₹300 a year in the other products (guess): ₹3 crore a year.
4. Net of shutting: ₹4 crore saved − ₹3 crore lost = ₹1 crore a year, and the ₹1 crore of closing cost is repaid in one year. Marginal.
5. Break-even share of leavers: ₹4 crore ÷ (2 million × ₹300) = 6.7%. If more than 6.7% of users would leave the company’s other products, keep the product; if fewer, shut it down.
6. Opportunity: the team running it, say 10 engineers, could work on something else. If their next project earns ₹5 crore a year, shutting the product is clearly right, because they would add ₹5 crore plus the ₹1 crore net.
7. Other effects: users who lose the product (2 million people) and their goodwill; a partner or a promise; the risk that a competitor takes the users. I would list them and not price them.
8. Check 1, per user: loss of ₹4 crore over 2 million users is ₹20 a user a year, small; but it is not small to the team that carries it.
9. Check 2, a limit: if no one left the company’s other products (0% leavers), the saving is ₹4 crore a year and the case is clear; if 15% left, the loss is ₹9 crore a year and the case is reversed. The decision therefore turns on one number, which can be measured.
10. Moves it most: the share of users who would leave other products, and the value of the team’s alternative.

**The answer, said aloud.** “The product loses ₹4 crore a year: ₹6 crore cost, ₹2 crore revenue. Shutting saves that, less ₹1 crore once. The indirect effect: say 5% of the 2 million, 100,000 users, also use other products and would leave, at ₹300 a year each, a guess: ₹3 crore a year. So net ₹1 crore a year, and the closing cost is repaid in a year: marginal. The break-even share of leavers is ₹4 crore over 2 million times ₹300, 6.7%. Below that, shut; above, keep. As a check, at 0% leavers the saving is ₹4 crore and the case is clear; at 15% the loss is ₹9 crore and it reverses. As a limit on the opportunity side, if the team’s next project earns ₹5 crore a year, shutting is clearly right. I would also list what I have not priced: goodwill, promises to partners, a competitor taking the users. I would measure the leaver share with a small test, for example by looking at what similar users did when a past product closed. The assumption that moves it most is the share who would leave other products.”

**If the interviewer pushes:** “Isn’t it simply a loss-maker?” Reply: “On its own books, yes. But the decision is about the company, so I add what depends on it. The arithmetic shows that one number decides it, 6.7%, and that I can learn it from data before I choose.”

**Why these were chosen.** A decision estimate asks which single number flips the answer, and here it is the share of users who would leave other products. I compute it as a break-even and show both sides, so the reader sees where the decision changes. The opportunity cost of the team is often what settles a shut-down, and I include it. I mark what I did not price, to say honestly that some considerations are outside the arithmetic.

**Follow-ups the interviewer could ask, with answers.**

- *Route.* **Why compute a break-even share?** It converts a debate (does the product matter to the rest?) into a number the team can look for.
- *Number.* **Why ₹300 a user in other products?** A guess for a typical user’s yearly value across the company’s other products; I would take it from data.
- *Sensitivity.* **What if each leaver were worth ₹600?** Break-even falls to 3.3%, so the product is worth keeping at a lower leaver share.
- *Disagreement.* **What if the revenue were ₹4 crore, not ₹2 crore?** The loss is ₹2 crore, break-even leaver share is 3.3%, so the product is easier to keep.
- *Change.* **What if the product could be handed to a partner for ₹2 crore?** Closing cost is replaced by income, and users may still be served, so it beats shutting, if the partner’s service is good enough.
- *Business.* **What would you measure before deciding?** Overlap: the share of the product’s users who are active in other products, and how much they use them.

## Patterns across the 80 examples

| Kind of question | Route that usually works | Best check | Examples |
| --- | --- | --- | --- |
| People or users in a city or country | Population × share who do it × how often | Supply route (things that serve them) | 1, 2, 5, 53, 55 |
| Volume at Google scale, per day | Users × share active × items per active user | A worldwide figure you recall, said as approximate | 6, 8, 9, 26, 29, 30, 31, 37, 38, 39 |
| Per second, average and peak | Per-day figure ÷ 86,400, then × a peak factor (2 to 4 for consumer use) | Compare with a bigger known system (all searches, all payments) | 10, 26, 27, 29, 34, 35, 59, 61 |
| A flow that must balance (received against sent) | Estimate one side; check the other from the balance of flows | Say that the check reuses inputs and is not independent | 26, 27 |
| Storage or bandwidth | Items × size per item; keep bits and bytes apart | Powers-of-ten exponent check; a known stream (one HD video) | 7, 9, 20, 28, 32, 40, 41, 42, 44, 57, 71 |
| A count with a published anchor | Build your own number first, then compare | Say which you trust and why; show conflicts between sources | 36, 39, 46, 47, 48, 52, 53 |
| Physical things (pumps, machines, stores, stations) | Demand (people × need) against supply (outlets × use) | Calibrate one assumption with a recalled anchor and say you did | 11, 12, 15, 46, 47, 52 |
| Cohorts and stocks | Births or entrants per year × share who continue, by age; or yearly flow × how long each unit lasts | A stock against a flow (students against graduates) | 4, 36, 48, 49 |
| Share of a population (prevalence) | Population × rate, then × share who use the product or tool | A second survey or a narrower subgroup | 50, 51 |
| Market size in money | People × share who pay × price; then your share | Sensitivity at low and high share | 13, 14, 18, 63, 64, 68 |
| Time, cost, staff | Split into pieces, add, divide by people, allow for friction; find the longest chain | A similar thing you have seen | 16, 19, 20, 65, 71, 72, 74, 75 |
| Servers and capacity | Peak requests × time per request ÷ capacity per server at safe load | Full-load capacity equals about twice peak | 17, 33, 41, 61, 62 |
| Accuracy at scale | Error rate × base | Convert the percent into counts per second and per day | 43 |
| Unit economics | Lifetime value, payback time, break-even volume | The threshold that flips the decision, tested low and high | 24, 66, 67, 69, 70 |
| Cost of running a service | Units × cost per unit, then divide by users | A per-user figure that looks sane | 56, 58, 60, 64 |
| Funnels | Work backwards from the goal through each conversion rate | Compare the overall rate with a known one | 74 |
| Experiments and growth loops | Sample size ≈ 16 × p × (1 − p) ÷ d² per group; total users = seed ÷ (1 − k) | Rate at the limit (very small, very large) | 23, 76, 77 |
| Is a change real? | Noise size, then which share of traffic could explain it, then a measurement fault | Whether the type of mail or user that moved is good or bad news | 79 |
| Decision | Benefit per unit of effort, payback time, or a break-even share | A rule set in advance with the number that would change your mind | 21, 22, 23, 24, 25, 78, 80 |

## Mistakes that cost points

- **Dividing a per-day number by 7,** or multiplying a per-week figure by 5 days. Write the unit on every line.
- **Counting people when the question asks for trips or the reverse.** Say which you count in step one.
- **Bits against bytes** and **lakh against crore.** Convert once, in writing.
- **Hiding assumptions.** Every guess has a unit and is said aloud.
- **A check that only repeats your guess.** If both routes use the same assumption, say so and look for an independent anchor. Received against sent mail (Examples 26 and 27) is the clearest case.
- **Presenting recalled facts as certain.** Say “approximate” and move on.
- **Using an old figure as if it were current.** Date the anchor. The first version of this document used a search figure and a cash-machine figure that had gone out of date, and a payments figure that was too low.
- **Choosing silently between two statements that disagree.** Show both, say which you use and why (Example 39).
- **Sizing for the average.** A system is built for the peak; give both figures.
- **Forgetting that a small rate on a huge base is a big number.** A filter that wrongly flags 0.1% of the good mail still puts tens of millions of good messages in spam each day (Example 43).
- **Percent against percentage points.** A 30% fall in a half of the traffic is 15 points of the total. Say which you mean (Example 79).
- **Stopping at the number.** Say what you would do with it and which assumption you would test first.
- **Adjusting to hit the anchor without saying so.** Calibrating is fine; hiding it is not.
- **Treating an invented rate as a prediction.** A 12% invitation acceptance was chosen to make the sum easy; a real rate is much lower (Example 77).
- **Ending a test when it looks good.** Decide the length first, in whole weeks (Example 76).
- **Leaving out what you did not price.** In a decision, name the effects that are outside the arithmetic (Example 80).

## Checklist before you say the answer

1. Did I say what I am counting, and for what period and place?
2. Is every assumption stated with its unit?
3. Did I write each calculation step with units carried through?
4. Did I check at least two ways aloud: a second route, an anchor, a limit?
5. If two of my checks share an input, did I say so?
6. Did I round sensibly (one or two significant figures)?
7. Did I say how old each recalled figure is and that it is approximate?
8. Did I name the one assumption that moves the answer most, and how I would test it?
9. If it is a decision, did I give a rule and the number that would change my mind?
10. Did I give the peak as well as the average where capacity matters?

## Anchor numbers used above

Everything in the first table was checked on the web on Dec 28, 2026 and is still approximate: say it as approximate in an interview, and re-check a figure before you rely on it for anything but practice. Where a source says only what a company or a trade group says, the table says so.

| Anchor | Value used | Source type and date | Status |
| --- | --- | --- | --- |
| Web searches, largest engine | More than 5 trillion a year, about 14 billion a day, about 158,500 a second | Google’s own statement, 2025 | Approximate, verify |
| UPI payments | About 23 billion a month (about 750 million a day in May 2026; a record of about 24.5 billion in August 2026) | The payments body’s published data, 2026 | Verify the month |
| Active internet users in India | About 950 million | Industry survey (IAMAI), 2025. The telecom regulator counts about 1.09 billion internet subscriptions in March 2026, which are subscriptions, not people | Approximate |
| Fuel outlets in India | About 100,000 (100,266 at the end of November 2025) | Oil ministry planning cell | Approximate, verify |
| Cash machines in India | About 2.09 lakh in March 2026 (2.19 lakh in March 2024), falling | Reserve Bank data as reported | Approximate, verify |
| Accounts of the largest webmail service | About 1.8 billion monthly active | Widely reported figure, little changed for years | Approximate |
| Emails worldwide per day | 330 to 375 billion | Industry estimates (third party); unclear how recipients are counted | Verify, and say you are unsure |
| Words translated per day, largest translate service | Older statements: over 100 billion a day (2016), about 143 billion a day (2018). April 2026: about 1 trillion words a month, about 33 billion a day | Company statements; they differ by about 4 times and I did not reconcile them | Show the conflict (Example 39) |
| Peak viewers of one live cricket stream | About 59 million (2023 one-day final); 65.2 million (2026 T20 World Cup semi-final); 72.5 million (final) | The organiser’s figures as reported; outlets differ slightly | Approximate |
| Road length of Bengaluru | About 14,063 km (2026); other reports 13,700 km, and about 4,000 km for major roads | City authority and press; the definition of a road changes the answer | Ask which definition |
| Bengaluru area and vehicles | About 741 km²; about 1.2 crore registered vehicles (March 2026) | City and transport data as reported | Approximate |
| Size of the search index | Hundreds of billions of pages, well over 100,000,000 GB | The search company’s own explanation of how search works | Approximate |
| Schools and students in India | 14.7 lakh schools, 24.7 crore students, about 1.0 crore teachers (2024-25) | Government education data (UDISE+) | Approximate |
| Kirana stores in India | About 13 million; published estimates 12 to 20 million | Groups that sell to these shops, so possibly rounded up | Approximate, verify |
| Chemists in India | More than 12 lakh (2026); older reports 7 to 9 lakh | The chemists’ association | Unsure |
| Public EV charging stations in India | 52,718 (July 2026; 16,561 fast chargers for cars); another report 67,657 including battery-swap hubs | Government statement to Parliament and a press report | Definitions differ |
| Registered electric vehicles in India | More than 10 million (July 2026), mostly two- and three-wheelers | Government statement as reported | Approximate |
| Namma Metro riders | About 9.2 lakh a day on average (April 2026); a later report about 10.5 lakh; a record of about 11.2 lakh (August 2026) | The metro operator as reported | Approximate |
| Higher education | Gross enrolment ratio 30%; enrolment 4.5 crore; engineering and technology about 12% of undergraduate enrolment, about 43 lakh students (2023-24) | Government survey of higher education | Approximate |
| Blindness in India | Prevalence about 0.36% (survey of 2015 to 2019); about 4.8 million blind and about 29 million with moderate or severe impairment (2017, from a model using the survey) | National survey and a published model | Approximate; the old 12 million figure is outdated |

From memory, not re-checked on Dec 28 (verify before relying on them):

| Anchor | Value used | Status |
| --- | --- | --- |
| Bengaluru population | About 13 million | Approximate, verify |
| Registered autos in Bengaluru | About 3.5 lakh | Approximate, verify |
| India population | About 1.4 billion | Approximate |
| Births per year in India | About 23 to 25 million | Approximate, verify |
| Class 10 students in one national board | About 2.4 million | Approximate, verify |
| Video uploaded per minute | 500+ hours | Reported by the company some years ago, verify |
| Video watched per day on the largest video site | Over 1 billion hours | Company statement from 2017, old |
| Photos taken worldwide per year | 1.5 to 2 trillion | Industry estimate, verify |
| Two-wheelers on road / sold per year | About 200 million / 18 to 20 million | Approximate, verify |
| New smartphones sold in India per year | About 150 million | Approximate, verify |
| Android share of smartphones in India | About 95% | Approximate, verify |
| Price of a 100 GB cloud storage plan | About ₹130 a month | Recalled, verify |
| 1 gigabit per second | 125 megabytes per second | Exact (8 bits per byte) |
| Seconds in a day | 86,400 | Exact |

Everything else, such as shares, rates, salaries and times per task, are guesses you must say aloud as assumptions. In the interview you are not expected to know the anchors exactly; you are expected to say them as approximate and use them as checks.
