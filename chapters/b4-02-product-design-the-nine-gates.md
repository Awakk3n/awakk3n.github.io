# Product Design: The Nine Gates

Created Dec 5, 2026 · Last updated Dec 28, 2026, 14:16 IST (extended from 28 to 80 examples and rebuilt; the audit log is file 15 in the project) · @Abhinav

## The nine gates, and the five tests that guard them

A pilot runs a checklist before every flight. Each line exists because someone once skipped it and something went wrong. The nine gates work the same way. An interviewer cannot see inside your head, so they watch for specific checkpoints. When a checkpoint is missing, they write “jumped to a solution” or “did not consider the user” in their notes. Each gate below has a purpose, a failure that costs you, and a test you can run on yourself in seconds.

**Read this section once, slowly. Every example after it points back here.**

### Gate 1: Name the question type

**What you do.** In one sentence, say what kind of question this is: “This is a design-for-a-user question,” or “This is an improve-an-existing-product question,” or “This is a new-product question.”

**Why it matters.** The type decides what a finished answer looks like. A design question ends with a chosen user, a problem, options and a metric. An improve question must begin by diagnosing what exists, or you will propose something that is already built. A new-product question must also ask whether it is worth building at all. Naming the type shows the interviewer that you recognise the genre, and it sets the plan for the next eight minutes.

**The failure.** Treating “Improve Gmail” like a blank page and inventing features that Gmail has shipped for years.

**Weak vs strong.** Weak: silence, then “So, I would build an app that…”. Strong: “This is an improve question, so I will first check what exists, then find who is still left out.”

### Gate 2: Clarify, using the swap test

**What you do.** Ask at most three questions. For each one, you must be able to finish the sentence “If the answer is X, I will design A; if it is Y, I will design B.”

**The swap test.** Take your question and imagine the opposite answer. If your design would not change, the question is a ritual, and you drop it. A ritual question costs you thirty seconds and tells the interviewer nothing about your thinking.

**Worked mini-example.** Prompt: “Design a product for people at an airport.”

- “Are they leaving or arriving?” Swap it: leaving means security, gate and walking time; arriving means baggage and transport. Two different products, so the question passes.
- “Which airline?” Swap it: the design stays the same. It fails, so you skip it.
- “Is the product for iOS or Android?” Swap it: unless the idea depends on a platform feature, the design does not change. It usually fails.

**Weak vs strong.** Weak: five generic questions that sound thorough. Strong: two questions, each with its fork spoken aloud: “Departing or arriving? That decides whether I focus on time pressure or on getting home.”

### Gate 3: State assumptions as questions

**What you do.** For the choices you did not ask about, say what you assume and invite correction: “I’ll assume a departing domestic passenger in India. Tell me if that is wrong.”

**Why it matters.** You keep moving, so you do not stall the interview with eight questions. You also hand the interviewer a lever to steer you. An assumption you made silently looks like a blind spot. The same assumption spoken aloud looks like judgment.

**The failure.** Two extremes: guessing silently, or asking so many questions that no design time is left.

### Gate 4: Split users by what changes their needs, and choose one

**What you do.** Divide the people into two to four groups, pick one, and say why.

**The need-difference test.** A split is only useful if the groups need different features. Ask: “Would I build something different for each group?” If not, you split by a label, not by a need.

**Worked mini-example.** Google Maps for visitors to a city. Splitting by age (20s, 40s, 60s) fails the test, because all three want directions. Splitting by “knows the city” versus “does not” passes, because a local wants traffic and shortcuts while a tourist wants landmarks and safety.

**How to choose.** Use named criteria and say them: how large the group is, how strong the pain is, how underserved they are, whether Google has a real advantage, and whether you can measure success. You do not need all five. You need two or three, spoken aloud.

**The failure.** Splitting by an easy number (customers per day, age, income) that does not change the design, then choosing the biggest group by default.

### Gate 5: Write the goal as a person and an outcome, and test it

**The formula.** \[A named person\] can \[achieve an outcome\], so that \[why it matters\]. Google gains \[benefit\].

**The three-features test.** Read your goal and ask: could three different features satisfy it? If yes, it is a goal. If only one feature fits, you wrote a solution wearing a goal’s clothes.

**Worked mini-example.**

- “Build an inventory tracker for kirana shops.” Only one thing fits. This is a solution.
- “A kirana owner never loses sales to items running out.” A tracker, a shelf photo, a supplier reminder or a demand forecast could all satisfy it. This is a goal.

**Why it matters.** The goal is where your options come from. If you write a feature as the goal, your later “three options” are three flavours of the same feature, and the interviewer sees that you never really chose.

**Three more checks.** Name a real person (“a kirana owner”, not “users”). Use a result, not a mental state (“reaches the gate with time to spare”, not “knows about the gate”). Add “so that” and Google’s benefit.

### Gate 6: Check what exists, then name the gap (the gap test)

**What you do.** Say what the product or its competitors already do, then say what is still unsolved for the person you chose.

**The gap test.** Ask: “Is the problem already solved for this person?” If yes, the answer moves to who is still left out or how it is used. There are four kinds of gap, and you will see them in every example:

- **Left out.** The product exists but misses this group, language, region or plan.
- **Usage.** The product exists but people do not find it, trust it or return to it.
- **Moment.** It works, but not at the moment or in the state the person needs (weak signal versus no signal).
- **Job.** It solves a neighbouring job, not the one the person is actually trying to do.

**When you are unsure it exists.** You will have no internet. Say: “As far as I know, X does Y. I am not sure about Z, so I will assume W and tell you if that changes the answer.” Never bluff.

**The failure.** Proposing a feature Google already ships. The interviewer works at Google and will know.

### Gate 7: List premises and test the weakest one (the premise test)

**What you do.** Finish the sentence “This only works if…” two or three times. For each blank, add a test you could run in a week.

**Four kinds of premise.** What users do (they will tap a button). What data exists (the feed is reliable). What the situation allows (they have a free hand). What is safe or trusted (they will accept a suggestion).

**Choose the weakest.** The weakest premise is the one that, if false, collapses the idea. Say it first and test it first. A premise you never state is the most dangerous one, because you cannot see it.

**Why it matters.** This gate separates confident from rigorous. It tells the interviewer you know your idea can be wrong and that you know how to find out cheaply.

### Gate 8: Three distinct options, one choice, a first version

**What you do.** Offer three options that differ in mechanism, not polish. Choose one and give the reasons you rejected the others. Then scope the smallest first version.

**Distinct means different mechanism.** “Voice reminder, push reminder, email reminder” is one option three times. “Prevent the problem, detect it early, recover after it” is three options.

**Good reasons to reject.** It needs data you do not have, it serves a different segment, it needs a partner you have not earned, or it depends on a premise you have not tested. Also say the order: “B follows once A shows people act on it.”

**Say what your choice gives up (added Dec 25).** After you choose, say one sentence: “I choose A; it gives up X.” Interviewers ask this every time, and it shows you know a choice is a trade. Check the choice against your own gap in gate 6: if your check found that something already exists, your choice has to be the part that does not exist yet, or you must say why doing it better is worth it.

**Version one is two short lists (added Dec 25).** In: the smallest set that tests the goal. Out for now: what you are leaving for later, and why. If version one has every feature you thought of, it is not version one. The first thing people will complain is missing is the thing to name.

### Gate 9: One metric, one guardrail, and a direction check

**What you do.** Name one success metric that measures the goal as behaviour. Name one guardrail, meaning the thing that could get worse or cause harm. Then ask the interviewer: “Does this direction work, or should I go deeper elsewhere?”

**Why a guardrail.** Every product can succeed on its metric while hurting someone. The guardrail shows you care about that. Pick the error that costs most, not the one that is easiest to count.

**The direction check.** The cheapest moment to be redirected is after the problem is chosen and before you describe solutions. Ask it there too if time allows.

**The metric measures the goal, not a tap (added Dec 25).** “She pressed acknowledge” shows she pressed a button; “the right medicine was taken at the right time” is the goal. If you cannot measure the goal directly, say what stands in for it and what it misses, for example a short check-in or a refill count. Always say compared with whom: people without the feature, or the same people before. Then give a number as a guess: “I would aim for 70 percent against 50; that is a guess.” A number you say as a guess scores better than a metric with no number.

**The guardrail names a person (added Dec 25).** Do not stop at a measure such as “notification fatigue”. Say who could be hurt and how: “someone takes the wrong medicine because alerts pile up”. Then give a stop number and how it is measured: “I would stop if more than 2 percent of alerts are marked wrong, counted from the tap.”

**The drop number (added Dec 25).** Say one result that makes you drop the idea, how it is measured and by when: “if after four weeks fewer than half of the people who opted in still respond, I would drop it, measured from the response log.” It should be a different number from the guardrail stop number, and it should be said before the interviewer asks.

**Device questions have three extra checks (added Dec 25).** First, who uses it and who buys it: they can be different people, as with a device for an elderly person that a family member buys, and the design has to please both. Second, what the hardware costs in version one, and whether a phone app already does the job; if it does, say what the device does that an app cannot. Third, if the question says device, confirm with the interviewer whether it means a physical product; if it does, a phone app alone does not answer the question, though an app can be a part of the answer.

**Say a reason with every number (added Dec 25, after the audit).** A number alone is a guess dressed as a fact. After each number say why: why that expected number and not a bigger or smaller one, why that stop line (turn the share into people: 1 in 1,000 of 200,000 cards is 200 people a day), why that drop line, and why that wait (at least one full cycle of the behaviour). Say today’s number too, or say you would look it up first. From Gate 8 onward every example below does this inside Gate 8 and Gate 9 themselves.

### The five tests on one page

| Test | Gate | The question you ask yourself | A pass sounds like |
| --- | --- | --- | --- |
| Swap test | 2 | If the answer flipped, would my design change? | “Departing or arriving? That decides my whole design.” |
| Need-difference test | 4 | Would I build something different for each group? | “Locals want shortcuts, tourists want landmarks.” |
| Three-features test | 5 | Could three different features satisfy this goal? | “A tracker, a shelf photo or a supplier reminder would all do.” |
| Gap test | 6 | Is it already solved for this person? Who is left out? | “Storing the pass is solved. Knowing when to leave is not.” |
| Premise test | 7 | What must be true, and how would I check it this week? | “This fails if owners will not spend seconds at the counter.” |

### Where the time goes in an eight-minute answer

Gates 1 to 3 take about one minute. Gate 4 takes one minute. Gate 5 takes thirty seconds. Gate 6 takes one minute. Gate 7 takes one minute. Gate 8 takes two minutes. Gate 9 takes one minute. Most candidates spend six minutes on gate 8 and nothing on gates 2 to 7. That is the pattern interviewers complain about.

## How Google’s own guide maps onto the nine gates

Google publishes advice, not a framework. The nine gates are the coach’s structure, built so that each piece of Google’s advice shows up as something you say aloud. Source: Google’s own Interview Prep Guide for the Associate Product Manager role (2023 edition), which a recruiter attaches. If an interviewer steers you into a different order, follow them: the gates are checkpoints, not a script.

**What Google says the phone round tests.** One 45-minute interview with a Product Manager on product insights, strategic insights and analytical thinking, with only a few questions about your background. Most of the time is about how you think, communicate and solve problems. Product design and improving a product are the “product insights” part. That is why this document comes first in the practice order.

| Google’s advice (paraphrased) | Where it lives | What you say aloud so the interviewer can see it |
| --- | --- | --- |
| Explain your thinking as you go | Every gate | “There are three parts: who it is for, what hurts them, and what I would build.” |
| State your assumptions and check them with the interviewer | Gate 3, and the direction check in Gate 9 | “I will assume a departing passenger in India. Tell me if that is wrong.” |
| Clarify before you proceed | Gate 2 | “Departing or arriving? That decides which product I design.” |
| Start with a simple answer, say that it is simple, then improve it | Gate 8, version one | “Version one is only this card. The richer version comes after people prove they use it.” |
| Be user-centric | Gates 4, 5 and 6 | One named person at one moment, not “users”. |
| Find several solutions before choosing the best | Gate 8, three options | Three options that work differently, then one choice with the reason. |
| Seek hints if you need them | The direction check, and any point where you are stuck | “I am choosing between A and B. Which direction is more useful to you?” |
| Consider new ideas, be inventive and flexible | Gate 8, option C, and how you react to an interruption | When redirected: “Good. My goal now changes to X, so my choice changes to Y.” |
| Be yourself | The moments and examples you use | Your own real moment of use, in your own words. Never a borrowed story. |
| Practise with frameworks and mock interviews | The drills with the coach | Speak the answer aloud, in steps if you want; the coach probes. |

Google’s preparation overview also lists five abilities: strategizing, navigating ambiguity, delivering results through metrics, being user-centric, and a structured approach. In this document they are Gate 8 (strategizing), Gates 2 and 3 (ambiguity), Gate 9 (results through metrics), Gates 4 to 6 (user-centric) and the gate order itself (structure).

**Google’s four product-insight sample questions, and where each is solved here.** Each is a worked example below, in the same gate-by-gate form.

| Google’s sample question | Worked example |
| --- | --- |
| How would you improve restaurant search? | Example 29 |
| If you were to build the next great feature for Google Search, what would it be? | Example 30 |
| How would you improve Google Maps? | Example 31 |
| Design an alarm clock for a person with a visual impairment. | Example 32 |

What this does not claim. Google does not say it uses these nine gates, a swap test or a premise test. Nothing public says Google requires a number with a reason. Those are the coach’s rigour standard, chosen because a stated number with a reason is something an interviewer can push on and you can defend.

## How to approach each gate, in detail

The short version of each gate is above. This part is the long version: what to say word for word, how to decide, why that choice and not the others, what the interviewer is checking, the follow-ups you will get, and how to recover when it goes wrong. Read one gate at a time. Then open an example and find each of these moves in it.

### Gates 1 to 3: reading the question

#### Gate 1 in detail: naming the type

**Say it like this.** One sentence, in your own words, with the plan inside it. “This is an improve question: Google Maps already exists, so I will first find who it still fails, and then design only for them.” Or: “This is a design-for-a-user question; the person is defined by a moment, so I will pin down the moment first.”

**How to decide the type.** Ask four questions of the prompt, in this order.

1. Does it name an existing product (“improve Gmail”, “improve restaurant search”)? Then it is an improve question. Your first job is to find out what the product already does.
2. Does it name a person or a moment but no product (“a user who has just checked in”)? Then it is a design-for-a-user question. Your first job is to choose the moment.
3. Does it ask for something that does not exist yet, or ask whether to build it (“the next great feature”, “should Google build X”)? Then it is a new-product or new-feature question. Add one job: why is this worth building at all, and for whom.
4. Does it say device, alarm clock, watch, glasses or any other physical thing? Then add the device checks: who uses it and who buys it, what the hardware costs in version one, whether a phone app already does the job, and whether a physical product is really meant.

Many prompts are two types at once. “Build the next great feature for Google Search” is improve plus new feature: say both. “Design an alarm clock for a person with a visual impairment” is a device question plus an accessibility question: say both.

**Why this and not the alternative.** The type decides what a finished answer is. If you treat an improve question as a blank page, you will propose something the product already ships. Interviewers at Google know their products, and this is the most common way to lose the room in the first two minutes. If you treat a design-for-a-user question as an improve question, you waste time looking for a product that does not exist.

**What the interviewer is checking.** That you recognise the genre and that you have a plan for the next several minutes. Naming the type costs ten seconds and buys all of that.

**Follow-ups and the answer.**

- “Why do you call this an improve question?” Answer: “Because it has millions of people using it today, so what exists is the first fact I need. If I skipped it I could propose a feature that is already there.”
- “What would change if it were a new product?” Answer: “I would add one job at the start: is there a person who hurts enough to want it, and why is Google the right team to build it.”
- “Is this a design question or a strategy question?” Answer: “The question is about the product, so I will answer as design. If you want the market and the business case, tell me and I will switch.”

**If it goes wrong.** You realise three minutes in that you typed the question wrongly. Say so at once: “I need to correct something. This is an improve question, so let me first check what exists, then I will adjust my user choice if needed.” Correcting early reads as judgment. Defending a wrong type reads as stubbornness.

#### Gate 2 in detail: clarifying with the swap test

**Say it like this.** Two questions, each with its fork spoken aloud. “Two questions. First, departing or arriving? Departing means security and the gate, arriving means baggage and transport, so that decides my whole design. Second, domestic or international? International adds immigration and documents.”

**How to decide which questions to ask.** Write three candidate questions in your head, then run the swap test on each: if the answer flipped, would my design change? Keep the two with the biggest change. Good questions come from five places.

- Who: which group is meant (the fork is a segment).
- When or where: which moment (the fork is a moment).
- Platform or hardware: phone app, existing Google product, or physical device (the fork is the build).
- Goal: is the company after engagement, revenue, safety or access (the fork is the metric).
- Scope: one country or global, one product or the family (the fork is the size).

Questions that fail the swap test are rituals: “which airline”, “how many users”, “what is the budget” (you will test cost in Gate 8), “Android or iOS” (unless the idea depends on a platform feature). Do not ask them. Anything you wanted to ask but that failed the test becomes an assumption in Gate 3.

**Why two and not five.** Google’s guide tells you to clarify before proceeding. It does not tell you to interrogate. Each extra question spends time and tells the interviewer less than a spoken fork would. A question with its fork spoken aloud shows reasoning; a bare question shows only that you are unsure.

**What the interviewer is checking.** Whether you ask to narrow or to stall, and whether you use the answer. If they answer “arriving”, your design must change; restate it: “So the person has just landed. That moves me from the gate to baggage and getting home.”

**Follow-ups and the answer.**

- “Why did you ask that?” Answer with the fork: “Because the two answers lead to two different products.”
- “I don’t know, you decide.” Answer: “Then I will assume X because it is the larger and more painful case, and I will tell you if my design depends on it.”
- “Why didn’t you ask about budget?” Answer: “It would not change my first design. I will test cost when I compare options.”
- “You asked three questions, and one did not matter.” Answer: “Agreed, that one does not change the design. I will drop it.” Concede in one sentence.

**If it goes wrong.** You asked a ritual question and the interviewer answered it. Do not pretend it mattered. Say “that does not change my design, so I will move on” and continue. The recovery is quick and honest.

#### Gate 3 in detail: assumptions as questions

**Say it like this.** “For the rest I will assume: a departing domestic passenger in India, travelling alone with a phone in hand. Tell me if any of that is wrong.”

**How to decide what to assume.** List the choices you did not ask about: market, platform, user group, scale, timeframe, and what data Google already holds. Pick the two or three that matter most. For each, choose the more likely or more useful option and say why in a few words (“India, since this role is in Bengaluru”). An assumption has two required parts: it can be checked, and you know what changes if it is wrong.

**The load-bearing rule.** If your whole answer depends on one assumption, do not assume it. Ask it in Gate 2. A silent or spoken assumption that carries everything is the most dangerous kind.

**Why this and not the alternative.** Asking is slow and assuming silently looks like a blind spot. Assuming aloud keeps you moving and hands the interviewer a lever. This is exactly Google’s advice to state and check assumptions.

**What the interviewer is checking.** Judgment: are the assumptions realistic, and do you return to them? A good close is: “My weakest assumption was that gate data is reliable. That is the first thing I would test.”

**Follow-ups and the answer.**

- “What if that assumption is wrong?” Answer by showing the fork: “If it is international, I add immigration and documents; the rest of the design holds.”
- “Why India?” Answer: “This role is in Bengaluru, and the problem is sharper there; if you want global, I will say what changes.”
- “Which assumption worries you most?” Answer with the weakest one and a one-week test (this feeds Gate 7).

**If it goes wrong.** The interviewer says “actually, assume the opposite”. Say “good, that changes my user”, restate the new user in one sentence, and carry on from Gate 4. Treat the correction as a gift, not a penalty.

### Gates 4 to 6: choosing the person and the problem

#### Gate 4 in detail: splitting the people and choosing one

**Say it like this.** “I will split by what changes what they need: the rushed, the idle, and the helpers travelling with children or parents. I choose the rushed, for three reasons: a mistake costs them the flight, the emotion is strongest, and I can measure success. The idle and the helpers come later, and I will say what they get.”

**How to split.** Do not split by what is easy to count (age, income, city). Split along the one axis that changes what you would build. Five axes work for most prompts.

1. The moment they are in (rushed, waiting, just arrived).
2. Their skill or confidence (first-time user, expert).
3. Their resources (data, time, a free hand, a shared phone).
4. Their context (alone, with children, at work, at home).
5. Their role (the person who uses it, the person who pays, the person who sets it up).

Write two to four groups. Give each one a one-line need. Then run the need-difference test: would I build something different for each? If two groups get the same build, merge them.

**How to choose.** Pick two or three of these five criteria and say them aloud: how many people, how strong the pain, how underserved they are today, whether Google has a real advantage (data, distribution, a product they already use), and whether you could measure success. There is one extra criterion that is often the strongest: whose mistake costs the most. Name the criterion and the group’s score on it, in one sentence each.

**Why this and not the alternative.** The common failure is to pick the biggest group by default. The biggest group usually has the weakest pain, because a tool that helps everyone a little is the one most already built. A smaller group with a sharp pain gives you a design you can defend and a metric you can move. Also say what the other groups get: “not first” is not “never”, and the interviewer should hear that you know the difference.

**What the interviewer is checking.** A chosen person with a reason, and the ability to say what the choice costs. They are also listening for the “user-centric” advice in Google’s guide: a named person at a moment, not “users”.

**Follow-ups and the answer.**

- “Why not the larger group?” Answer: “Their pain is weaker, so a feature helps them less and I cannot show a clear change. I would reach them in a second step, once the first is proven.”
- “How many people is that?” Answer with a guess and its unit, or with how you would find it: “I guess a few million a month; I would look it up in the usage data first.”
- “Is it big enough for Google?” Answer: “On its own it is a few million people. It is also a doorway: the same card works for the other groups afterwards.”
- “What if I told you to design for the idle passenger?” Answer: “Then my goal changes to … and my first version changes to … ,” and do it. Do not defend the first choice.

**If it goes wrong.** You realise the groups you wrote do not need different builds. Say “these three groups would get the same product, so I will merge them and split on moment instead.” Redoing the split aloud is better than carrying a weak one forward.

#### Gate 5 in detail: the goal

**Say it like this.** “A departing passenger who has just checked in reaches the right gate calmly, with time to spare. Google gains a daily, high-trust moment across Maps, Wallet and Search.”

**How to write it.** Four parts in order: a named person; an outcome you could observe (a result, not a feeling); the reason it matters (“so that”); and what Google gains. Then run the three-features test: could three different features satisfy this goal? If only one can, you wrote a solution wearing a goal’s clothes. Remove any product word (app, card, notification, tracker) from the goal. Product words belong in Gate 8.

**Google’s gain.** Name the mechanism, not just the word. “Retention” is a word. “A daily moment that keeps Wallet open” is a mechanism. Typical honest gains: a habit that returns daily, trust in a product that carries other products, data that makes an existing product better (with consent), a new group of users, or revenue through a plan people already pay for.

**Why this and not the alternative.** The goal is where your three options come from. If the goal is a feature, the three options are three flavours of that feature, and the interviewer sees that you never really chose. A good goal also previews the metric: if you can say how you would see the outcome, Gate 9 is half written.

**What the interviewer is checking.** Whether your problem statement is separate from your solution, and whether you can say what the company gets without sounding like an advertisement.

**Follow-ups and the answer.**

- “How is that a goal and not a feature?” Answer with three features that would each satisfy it (a countdown, an indoor guide, a queue estimate).
- “What does Google get out of this?” Answer with the mechanism and one metric it would move.
- “How would you know the goal is met?” Answer with the person-level change you will measure in Gate 9.

**If it goes wrong.** Your goal contains a product word. Say “that is a solution, not a goal. Let me restate: …” and rewrite it in one sentence.

#### Gate 6 in detail: what exists, and the gap

**Say it like this.** “As far as I know, Wallet stores the boarding pass. I am not sure whether it tells people when to leave, so I will assume it does not and tell you if that changes the answer. So storing the pass is solved; knowing when to leave is the gap.”

**How to build it.** Three lists, in order.

1. What the product itself does today for this person.
2. What other products or the phone’s own features do (competitors, the operating system, a plain notebook).
3. What people do without any product. This workaround is the real competitor.

Then run the gap test: is the problem already solved for this person? If yes, the answer moves to who is still left out, or why they do not use it. There are four kinds of gap: left out (the product misses this group, language or plan), usage (people do not find it, trust it or come back), moment (it works but not at the moment or state the person needs) and job (it solves a neighbouring job). Say which kind you found.

**The honest-limit sentence.** You will have no internet in the interview, so use: “As far as I know, X does Y. I am not sure whether Z, so I will assume W and tell you if that changes the answer.” Never state a feature as a fact when you are unsure. In the written examples, \[checked\] means the fact was confirmed on a page on a stated date, and \[not checked\] means it is reasoning and must be said with the honest-limit sentence.

**Why this and not the alternative.** The interviewer works at Google and will know whether the feature exists. A feature that already ships ends your credibility; a spoken doubt keeps it. The gap is also where the opportunity is: it tells you which of the four kinds of work you are doing, and each kind leads to a different design (access for left out, discovery or trust for usage, timing for moment, a different mechanism for job).

**What the interviewer is checking.** That you check before you invent, and that you name the gap in one of the four kinds.

**Follow-ups and the answer.**

- “Are you sure that does not exist?” Answer: “As far as I know it does not. If it does, my choice becomes how it reaches this person and why they do not use it today, which is a usage gap.”
- “Why has Google not built this?” Answer with a real reason: the data was not reliable, the premise is untested, the group is small today, or trust is the barrier.
- “What do people do today?” Answer with the workaround: “They screenshot the pass and keep checking the airline app.” The workaround is also your baseline.

**If it goes wrong.** The interviewer says “that already exists”. Say “thank you, then the problem is not the feature, it is that this person does not use it. I will move to the usage gap: why do they not find it or trust it?” You have turned a correction into a better answer.

### Gates 7 to 9: testing the idea, choosing, measuring

#### Gate 7 in detail: premises and the weakest one

**Say it like this.** “This only works if three things are true. One: passengers fear running late more than boredom. Two: the gate and boarding time reach the phone reliably. Three: they will act on a card. The weakest is the second, because a wrong ‘leave now’ is worse than silence. I would test it first: compare Wallet’s gate with the airline’s final gate for one week of flights.”

**How to find premises.** Finish the sentence “this only works if…” four times, once for each kind: what people will do (they will tap, return, trust), what data exists (the feed is reliable and fresh), what the situation allows (they have a free hand, a signal, a quiet room) and what is safe or trusted (they will accept a suggestion). Keep the two or three that, if false, would sink the idea.

**How to choose the weakest.** Rank the premises on two questions: if this is false, does the idea collapse; and how little do I actually know. The weakest is high on both. Say it first and test it first.

**How to write a test.** A good test is cheap, takes about a week, names who or what is checked, and says what result counts as a pass. “Ask eight recent flyers what they checked after check-in; if fewer than five mention the gate, the premise fails” is a test. “Do user research” is not.

**Why this and not the alternative.** Most candidates never state their premises, so a false one sits inside the design unseen. Naming and testing the weakest one shows that you know the idea can be wrong and that you know how to find out for little cost. It is also Google’s advice to check assumptions, applied to the solution rather than the question.

**What the interviewer is checking.** Whether you can doubt your own idea in a structured way. They often push on the weakest premise directly.

**Follow-ups and the answer.**

- “How would you test that?” Answer with who, how many, how long and the pass line.
- “What if the test fails?” Answer with the next option: “Then I move to option B, which needs no live data, and I tell you what I gave up.”
- “How do you know people behave that way?” Answer honestly: “From my own use and a few people I know; that is why it is a test and not a fact.”

**If it goes wrong.** You listed a premise that has nothing to do with the idea. Replace it: “That one is not the risk. The real risk is …”

#### Gate 8 in detail: three options, one choice, version one

**Say it like this.** “Three options that work differently. A: a card that tells you when to leave. B: a live indoor guide with queue times. C: food and lounge suggestions for the wait. I choose A. It needs no new app and uses data Wallet already holds, and I can learn within weeks whether people act on it. B follows once A proves people respond. I reject C because it serves the idle passenger, and I chose the rushed one. Version one is only the card, for domestic departures. It gives up the idle passenger and any walking guidance, and I accept that because the rushed passenger’s mistake costs a missed flight.”

**How to make three options that really differ.** Change the mechanism, not the polish. Six axes that work.

- Prevent the problem, detect it early, or recover after it.
- Automate it, assist the person, or only inform them.
- Push to them, let them pull, or make it the default.
- Change the product, change the moment, or change the person’s habit.
- Software only, hardware, or a service with people in it.
- One-time fix, or a small habit that repeats.

Test for distinct: could option B be built as a setting of option A? If so, it is the same option. Voice reminder, push reminder and email reminder are one option three times.

**How to choose.** Compare the options on the same short list, and say the list: does it serve the person I chose; does it rest on data and premises I already have; can I learn in a few weeks whether it works; how much does it cost to build; can it be undone. Say the order too: “B follows once A shows people act on it.” Add Google’s advice to look for new ideas: make at least one option unconventional, something the obvious answer would not include, and say why you still chose the other if you did.

**How to reject.** A good rejection is a reason, not a dislike: it needs data you do not have, it serves a different segment, it needs a partner you have not earned, or it rests on a premise you have not tested. Rejecting an option because it contradicts your own choice of person is a strong move.

**Version one is the simple answer, said as such.** Google’s advice is to start with a simple answer, say it is simple, and then improve it. In: the smallest set that tests your weakest premise. Out for now: what you are leaving for later and why. Then one sentence: “It gives up X; I accept that because Y.” If version one contains every feature you thought of, it is not version one. Name the thing people will complain is missing: that is the next step.

**What the interviewer is checking.** That you can generate real alternatives, decide, and state the price of your decision. “What does your choice give up?” is asked almost every time; answer it before you are asked.

**Follow-ups and the answer.**

- “Why not B?” Answer with the rejection reason and the order: “It needs queue data I do not have yet. It comes second.”
- “If engineering halves, what do you cut?” Answer: “I cut the weekly summary and keep the card, because the card is what tests the weakest premise.”
- “What would you build second?” Answer: “B, once the card gets at least the gain I expect.”
- “What are the risks?” Answer with the weakest premise and the guardrail from Gate 9.
- “Who builds this?” Answer with the Google teams and data involved, as far as you know, and say what you are unsure of.

**If it goes wrong.** You gave three flavours of one feature. Say “these three are variants; let me give you a genuinely different one,” then offer the different mechanism. Do it before the interviewer points it out.

#### Gate 9 in detail: metric, guardrail, numbers, direction check

**Say it like this.** “Metric: the share of passengers at the gate before boarding closes, among people who got the card, compared with a 10% group that did not. Today I guess 88%; I expect 93%, because the card removes the guess about when to leave but cannot shorten a queue. Guardrail: a passenger sent to the wrong gate. I stop if more than 1 in 1,000 cards shows a wrong gate, because at 200,000 cards a day that is 200 people. I drop the idea if the gain is under 2 points, and I wait 8 weeks, because most people fly once a month. Does focusing on the rushed passenger work for you, or should I look at the idle one?”

**How to choose the metric.** Walk the chain. Start from the person’s change (the goal in Gate 5). Name the behaviour that shows it. Pick the metric that counts that behaviour. Then run the swap test: would this number rise if the product did nothing useful? Daily active users can rise because a product is annoying; the share of passengers at the gate on time cannot. If you cannot measure the goal directly, say what stands in for it and what the stand-in misses.

**How to choose the guardrail.** Ask who could be hurt if the metric succeeds. Name that person and the harm in a sentence. Then pick the measure that counts exactly that harm, and turn the stop line into people: a share looks small until you multiply by the daily count. Pick the error that costs most, not the one that is easiest to count.

**The five numbers, always.** Today’s number (or “I would look it up first, my guess is X”); the comparison group; the expected number with its reason (what the product fixes and what it does not); the stop number with its reason, in people where sensible, and how it is measured; the drop number and the wait, each with its reason. The wait is at least one full cycle of the behaviour: weekly behaviour needs weeks, monthly behaviour needs months.

**Direction check.** Ask the interviewer a real question at the decision point. This is Google’s advice to seek hints, made into a habit. It costs five seconds and gives you a free redirect.

**Device questions add three checks.** Who uses it and who buys it (they can be different people). What the hardware costs in version one and whether a phone app already does the job; if it does, say what the device does that an app cannot. And confirm that the question really means a physical product.

**Why this and not the alternative.** A metric with no number is a wish, and a number with no reason is a guess dressed as a fact. A guardrail that names a person shows you care who gets hurt. A stated drop number shows you can walk away from your own idea, which is rare and respected.

**What the interviewer is checking.** Metric truth (does it measure the goal), a named harm, numbers with reasons, and whether you can stop.

**Follow-ups and the answer.**

- “Why that metric and not daily active users?” Answer with the swap test: “Active users can rise if the card is annoying. Being at the gate on time cannot.”
- “How would you measure it?” Answer with the data source and the comparison group.
- “The metric went up but the guardrail got worse. What do you do?” Answer: “The guardrail wins. I pause the rollout, find which cards were wrong, and fix that before widening.”
- “Why 93 percent?” Answer with the reason: “The card fixes the guess, not the queue, so about five points, not fifteen.”
- “How long would you run the test?” Answer with the cycle: “Eight weeks, because most people fly about once a month.”
- “When would you ship?” Answer: “When the gain is at least the expected number’s lower half and the guardrail stays under its stop line.”

**If it goes wrong.** You gave a metric you cannot measure. Say “I cannot see that directly, so I would use X as a stand-in; it misses Y.” Honesty about the limit scores better than a metric with no data behind it.

## Follow-up questions by kind, and what to do when you are stuck

Interviewers rarely sit silent. After each choice they push, and the pushes fall into a small number of kinds. If you know the kind, you know what a good answer holds. Each example below ends with the follow-ups that fit it; this table is the pattern behind them.

| The push | What it tests | The answer pattern | Gate |
| --- | --- | --- | --- |
| “Who is this for, exactly?” | Person | A named person at a moment, and one reason from the criteria. | 4 |
| “Why is that painful?” | Pain | What they do today, what it costs them, how you know (own use, people you asked, or a check you would run). | 4, 7 |
| “Does this already exist?” | What exists | “As far as I know …”, then the gap in one of four kinds, then what you assume. | 6 |
| “Why not the other option?” | Option | The rejection reason and the order: “B follows once A shows …”. | 8 |
| “What does your choice give up?” | Cost | One sentence: “It gives up X. I accept that because Y.” | 8 |
| “What goes in version one?” | Version one | The in-list and out-list, and the thing people will say is missing. | 8 |
| “What number would you aim for?” | Number | Today’s number, the expected number, and the reason it is not larger. | 9 |
| “Who could be hurt?” | Harm | A named person, what happens to them, the guardrail, the stop line in people. | 9 |
| “When would you give up on this?” | Drop | A drop number with its reason, and the wait with its reason. | 9 |
| “What would change your mind?” | Flip | One fact you could find out and the choice it would switch to. | 7, 8 |
| “What if engineering is half the size?” | Constraint | Cut the extras, keep what tests the weakest premise, say what is lost. | 8 |
| “What if you had no data on this?” | Constraint | Ask people directly, use a stand-in, or ship a small test that creates the data. | 7 |
| “How would you launch it?” | Rollout | A small group first (a holdout), the stop line, then widen. | 9 |
| “Is it technically possible?” | Feasibility | “As far as I know …”, what you would ask the engineers, and the cheaper version if it is not. | 8 |
| “What about the other group?” | Fairness | What the other group gets later, and what you do for them now. | 4 |
| “Why would Google build this?” | Fit | One Google strength the move uses and the gain you named in Gate 5. | 5 |

### When you are stuck, say so with a plan

Going silent is the one thing that does harm. Google’s guide says to seek hints if you need them, so use a script instead of silence.

- Stuck choosing: “I am torn between A and B. A serves the rushed passenger, B the idle one. Which would you like me to go deeper on?”
- Stuck on a fact: “I do not know how Wallet gets gate changes. I will assume it does and tell you if the design depends on it.”
- Stuck on a number: “I will guess 90 percent and give the reason: most people already make it, so there is little room.”
- Lost your place: “Let me restate where I am: I chose the rushed passenger, my goal is X, and I am choosing between three options.” Then continue from the last gate you finished.
- Interrupted: stop, answer in one or two sentences, then say “back to the options” and go on. Handling an interruption calmly is part of the score for communication.
- Redirected: “Good, that changes my user to X. Here is what changes: my goal, then my choice.” Redo only the gates that change.

### How each worked example below is built

After the gate-by-gate answer, every example, all 80, ends with two parts that show the reasoning behind the choices, and then the usual closing.

- **Why these were chosen.** Why this person and not the other two, why this option and not the other two, and why this metric and not the obvious one. Each reason is a comparison, so you can reuse it when an interviewer asks “why not …”.
- **Follow-ups the interviewer could ask, with answers.** Five or six pushes of the kinds in the table above (person, harm, cost, number, exists, business, constraint), each with a short answer in the first person.
- **What a weak answer does** and **Compare with**, as before.

Examples 1 to 28 gained these parts on Dec 28; Examples 29 to 80 were written with them. The Step 8 and Step 9 text of every example is identical to the same example in the 80-example document, so you can move between the two.

## Examples 1 to 3: choosing the moment

These three examples teach one idea: the user does not fail all day. They fail at one specific moment. Your job is to find it.

### Example 1: Airport check-in

**Prompt.** Design a product for a user who has just checked in at an airport.

**What this example teaches.** How to turn a vague setting (“an airport”) into a single moment with a real cost.

**Gate 1, name the type.** “This is a design-for-a-user question, and the user is defined by a moment: just after check-in.” Naming it tells the interviewer you will anchor on a person in time and will not list airport features.

**Gate 2, clarify.** Ask two things. First: departing or arriving? If departing, the user cares about security, the gate and the walk. If arriving, they care about baggage and getting home. That is two different products, so the swap test passes. Second: domestic or international? International adds immigration and documents. It also passes. You skip “which airline”, because swapping the answer changes nothing.

**Gate 3, assumptions as questions.** “I’ll assume a departing passenger on a domestic flight in India. Tell me if that is wrong.” You have just saved yourself six more questions and kept control of the interview.

**Gate 4, segment and choose.** Split by what the passenger needs during the wait: the rushed (tight on time, afraid of missing the flight), the idle (two hours or more), and the helper (travelling with children or elderly parents). Run the need-difference test. The rushed need a countdown and directions. The idle need food and seats. The helper needs assistance and extra time. Three groups, three different builds, so the split is real. Compare a weak split by age. Twenty-somethings and fifty-somethings both want to reach the gate. That split changes nothing. You choose the rushed for three reasons you say aloud: a mistake costs a missed flight, the emotion is strongest, and success is measurable.

**Gate 5, goal.** “A departing passenger who has just checked in reaches the right gate calmly, with time to spare. Google gains a daily, high-trust moment across Maps, Wallet and Search.” Three-features test: a countdown card, an indoor walking guide and a security-queue estimate could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** Google Wallet in India stores boarding passes from airline and travel partners and can build a pass from any image with a barcode \[checked\]. Run the gap test. Is the problem solved for the rushed passenger? Half. The pass is stored, but nothing tells them when to leave. That is a **moment** gap: the information exists, but not at the moment it matters.

**Gate 7, premises and tests.** Three premises. Passengers fear running out of time more than boredom (ask eight recent flyers what they checked after check-in). Walking time to the gate is a number they guess (ask how they estimate it). Gate and boarding time reach the phone reliably (ask what happened the last time a gate changed). The weakest is the third. If gate data is wrong, the countdown is wrong, and a wrong “leave now” is worse than silence.

**Gate 8, options and choice.** Option A is a countdown card: “leave for your gate by 6:42”. Option B is a live indoor guide with security queue times. Option C is food and lounge suggestions. You choose A. It needs no new app, it uses data Wallet already holds, and you can learn within weeks whether people act on it. B follows once A proves people respond. C is rejected for a reason worth noticing: it serves the idle passenger, and you chose the rushed one. Rejecting an option because it contradicts your own segment is a strong move.

**Gate 8, version one and what it gives up.** In: one card on the boarding pass that says when to leave for the gate, built from the gate and boarding time Wallet already holds, for domestic departures. Out for now: indoor maps, security-queue times, food and lounge suggestions. It gives up the idle passenger and any walking guidance; I accept that because the rushed passenger’s mistake costs a missed flight, and this card can be tested on data we already hold.

**Gate 9, metric, guardrail, direction check.** Metric: share of passengers at the gate before boarding closes. Guardrail: opt-out rate of the card, because a card people switch off has failed. Direction check: “Does focusing on the rushed passenger work for you, or would you rather I explore the idle one?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an airport app with maps, food ordering, lounge booking, shopping and flight alerts.” That is gate 8 with no gates 2 to 7 behind it. It lists ten features for nobody in particular.

**Compare with.** Example 2 and Example 6. All three find one failing moment and design only for it.

### Example 2: Weeknight dinner for a working couple

**Prompt.** Design a product that helps a working couple decide what to cook on weeknights.

**What this example teaches.** Splitting by constraint, and solving at the moment of pain instead of with a weekly routine.

**Gate 1, name the type.** “This is a design-for-a-user question about a recurring decision.”

**Gate 2, clarify.** Ask: do they cook most nights or mostly order in? If they mostly order in, the real problem is a change of habit, and a decision aid is the wrong tool. If they cook, a decision aid fits. That is a fork, so the swap test passes. Skip “which cuisine”. Swap it and the design is the same; only the content changes.

**Gate 3, assumptions as questions.** “I’ll assume they cook four or five nights a week in a city flat. Shout if that is off.”

**Gate 4, segment and choose.** Split by constraint: time-poor and tired, health-driven, budget-driven. Why constraint and not income or age? A couple’s income does not change what they need at 6pm. Their constraint does. A time-poor couple needs speed, a health-driven couple needs nutrition, a budget-driven couple needs low cost. Different builds, so the split passes. Choose time-poor. The pain is the 6pm decision and the discovery of a missing ingredient. It is not cooking skill.

**Gate 5, goal.** “A working couple settles dinner in under five minutes and eats something both like. Google gains a daily habit across Search, Gemini and shopping.” Three-features test: a planner, a one-tap suggestion and a taste profile would all satisfy it. It passes.

**Gate 6, what exists and the gap.** This one is \[not checked\], and it is a good place to practise the uncertainty sentence: “As far as I know, recipe and grocery apps are common. I’m not sure any starts from what is already at home, so I’ll assume none does well.” The gap is a **moment** gap: deciding when tired.

**Gate 7, premises and tests.** The decision, not the cooking, is the bottleneck (ask for the last three nights: what was decided, when, and how long it took). The partners disagree often (ask who usually proposes). People will tell an app what they have at home (test whether they will photograph a shelf). The weakest is the first. If the bottleneck is actually cooking time or skill, a suggestion engine helps nobody.

**Gate 8, options and choice.** A is a weekly planner. B is one 6pm suggestion built from what is at home, with missing items added to a cart in one tap. C is a shared taste profile that learns both partners. You choose B and say why: it meets the pain at the moment it happens. You reject A with a reason that is itself a premise: people abandon planners. A strong candidate would admit that this is an assumption and would test it by asking how long people have kept up a weekly plan. C feeds B later, so you sequence it instead of rejecting it.

**Gate 8, version one and what it gives up.** In: one 6pm suggestion built from what is at home, with the missing items added to a cart in one tap. Out for now: the weekly planner and the shared taste profile. It gives up couples who like to plan a week ahead, and what a taste profile would learn; I accept that because the pain happens at 6pm when people decide tired, and a suggestion meets it right there.

**Gate 9, metric, guardrail, direction check.** Metric: share of evenings the suggestion is accepted without edits. Guardrail: repeated suggestions (boredom) and food waste. Direction check: “Is the 6pm moment the right place to focus, or do you want me to look at the weekly shop?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An AI meal planner with recipes, calorie counts and grocery delivery.” Four features, no user, no moment.

**Compare with.** Example 1. Both rely on a moment. Here the moment is a decision made when tired. There it was a deadline.

### Example 3: Parking in a crowded city

**Prompt.** Design a product that helps drivers find parking in a crowded Indian city.

**What this example teaches.** When the data does not exist, the first question is where it will come from.

**Gate 1, name the type.** “This is a design-for-a-user question, and I suspect it is data-limited.” Saying the second half aloud is a sign of maturity.

**Gate 2, clarify.** Car or two-wheeler? Supply and space type differ, so it passes. Known destination or new? Someone going to a place they know has a habit; someone going to a new place has only uncertainty. It passes. Assume cars and an unfamiliar destination.

**Gate 3, assumptions as questions.** “I’ll assume cars and an unfamiliar destination, and that the driver is deciding before they arrive.”

**Gate 4, segment and choose.** Split by trip: repeat commuters, one-off visitors to malls and events, and drivers for hire. Need-difference test: commuters need a guaranteed spot, visitors need advance information, drivers for hire need fast turnarounds. Real differences. Choose one-off visitors, and give the reasons. Commuters usually solve parking privately by renting a spot. Visitors face the most uncertainty. And the moment, before arrival, is a moment Maps already owns.

**Gate 5, goal.** “A driver visiting an unfamiliar place decides where to park before arriving and does not circle. Google gains trust in Maps for the last mile.” Three-features test: a difficulty rating, live counts and crowd reports could all do it. It passes.

**Gate 6, what exists and the gap.** Google Maps shows parking difficulty from historical data and has a Find Parking option. It launched in 25 US metros in 2017 and later expanded \[checked\]. India coverage is \[not checked\], so use the sentence: “I believe Maps shows parking difficulty in some cities. I don’t know Indian coverage, so I’ll assume it is thin.” Gap test: in India much parking is informal or on the street, where no sensor or operator data exists. That is a **left-out** gap. The product exists, but not for this geography.

**Gate 7, premises and tests.** Informal and street parking dominates visits (count mapped lots in three busy areas against what you see on the ground). Drivers will tap one button at the end of a trip (pilot with 50 drivers). Historical difficulty alone is not enough (compare it with their last three experiences). The weakest is the second. Crowd data needs a crowd. If the first thousand users do not tap, the data never forms. This is called a cold-start problem, and naming it earns credit.

**Gate 8, options and choice.** A is crowd taps (“found a spot” or “full”). B is live counts from mall and garage operators. C is historical difficulty by time of day. Choose C with A on top. The reason is dependency. C works on day one with no cooperation from anyone. A improves C over time. B needs commercial deals and takes months, so it comes last.

**Gate 8, version one and what it gives up.** In: the usual difficulty of parking by time of day, shown in Maps at the destination, plus one tap for ‘found a spot’ or ‘full’. Out for now: live garage counts and operator deals. It gives up live accuracy, since day-one ratings are history and not now; I accept that because history works on day one with nobody’s cooperation, and the taps make it better over time.

**Gate 9, metric, guardrail, direction check.** Metric: minutes spent circling after arriving. Guardrail: report accuracy, because one wrong “free” ruins trust. Direction check: “Does focusing on visitors to unfamiliar places match what you had in mind?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Put sensors in every parking spot.” It ignores who pays, who installs, and how long that takes.

**Compare with.** Example 7 (kirana) and Example 12 (remittances). Each time, the winning move was to ask where the data or the first step comes from before drawing a screen.

## Examples 4 to 6: when the product exists, when safety matters, and where people quit

### Example 4: Roommates splitting expenses

**Prompt.** Design a product that helps roommates share expenses.

**What this example teaches.** You may check what exists before you segment, and when you do, the right answer can be to extend rather than build.

**Gate 1, name the type.** “This is a design question, but expense splitting is a crowded space, so I’ll check what exists before I choose a user.” This is allowed. The gates are a checklist, not a rigid order. When a prompt names a crowded area, checking early saves you from designing something that already exists.

**Gate 2, clarify.** Is the pain tracking who owes what, or the awkwardness of asking for money? Swap it. If the pain is tracking, the answer is a ledger. If it is awkwardness, the answer is a neutral way to ask. The two designs share almost nothing, so the question passes.

**Gate 3, assumptions as questions.** “I’ll assume both pains exist, with awkwardness stronger, because tracking is easy to solve and awkwardness is not.”

**Gate 6 (taken early), what exists and the gap.** Google Pay in India has Groups and bill split for up to 20 people, with settling through UPI and reminders \[checked\]. Gap test: is splitting solved? Yes. So the answer cannot be “build an expense splitter”. It becomes: who is still left out? Roommates with recurring bills (rent, internet, groceries) where usage is unequal and one roommate becomes the permanent collector. That is a **left-out** gap.

**Gate 4, segment and choose.** Split by pattern: friends splitting a one-off dinner (served), roommates with recurring bills, families. Need-difference test: a one-off split needs speed. Recurring bills need templates and reminders. Families need shared budgets. Different builds. Choose roommates with recurring bills. Say the reason: recurrence makes the collector role permanent, and permanent roles build resentment.

**Gate 5, goal.** “Roommates settle shared costs on time and nobody feels like the collector. Google gains repeat, monthly use of Google Pay among young adults.” Three-features test: recurring templates, automatic detection and neutral reminders each satisfy it. Pass.

**Gate 7, premises and tests.** The collector role causes the friction (interview six flats about who chases and how it feels). People pay faster when a neutral app reminds them (A/B test the sender of the reminder). Roommates will share transaction data so the app can detect shared bills (ask directly, and expect hesitation). The weakest is the third. Notice what it does: its likely failure tells you to reject auto-detection for now.

**Gate 8, options and choice.** A is recurring bill templates. B is auto-detecting shared bills from payment history. C is neutral automatic reminders sent by the app. Choose A and C, as an extension of Groups. Reject B for now because it needs a level of trust you have not earned. Say out loud: “This is an extension of an existing feature, not a new app.” Interviewers listen for that.

**Gate 8, version one and what it gives up.** In: recurring bill templates and a neutral reminder inside Google Pay Groups. Out for now: auto-detecting shared bills and any new app. It gives up roommates who never use Groups, and the convenience of automatic detection; I accept that because automatic detection needs trust I have not earned yet, and templates plus reminders extend what already exists.

**Gate 9, metric, guardrail, direction check.** Metric: median days to settle a bill. Guardrail: group abandonment and complaints about reminders. A reminder that feels like nagging can drive people away from the group.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Build an app that splits bills.” It already exists inside a Google product. It fails the gap test before it starts.

**Compare with.** Example 17 (parent and teen) and Example 11 (reading on a shared phone). In all three, controls or content already exist, and the real gap is human: a role, a relationship, a habit.

### Example 5: Finding the right doctor

**Prompt.** Design a product to help people find the right doctor for a non-emergency problem.

**What this example teaches.** When safety is involved, the safety limit belongs inside the first version, not in a later phase.

**Gate 1, name the type.** “This is a design-for-a-user question with a safety constraint.” You say the constraint at the start because it will shape your options at gate 8.

**Gate 2, clarify.** Does the person already know which kind of specialist they need? Swap it. If yes, they need search and booking. If no, they need guidance before search. Adults or a family member? A child changes the specialty set and the consent. Assume an adult with a new symptom and no specialty in mind.

**Gate 3, assumptions as questions.** “I’ll assume non-emergency, an adult, in a city with several clinics.”

**Gate 4, segment and choose.** Split by what the person knows: knows the specialty, knows the symptom but not the specialty, manages a long-term condition. Need-difference test: the first needs listings and booking, the second needs a bridge from symptom to specialty, the third needs continuity and reminders. Different builds. Choose the middle group. They are the largest gap, and a wrong first visit costs money and weeks. They also have no existing habit to protect.

**Gate 5, goal.** “A person with a new symptom reaches the right type of doctor on the first visit. Google gains trust in Search and Maps for health, which carries risk and must be earned.” Three-features test: specialty guidance, a short questionnaire and a call to a family doctor could each achieve it. Pass.

**Gate 6, what exists and the gap.** This is \[not checked\]. Practise: “As far as I know, Search and Maps list clinics, hours and reviews. I have not verified booking or guidance features, so I’ll assume the gap is the step between symptom and specialty.” That is a **job** gap. Listings solve “find a clinic”. The person’s real job is “know which clinic type to look for”.

**Gate 7, premises and tests.** People know symptoms, not specialties (ask ten people how they chose their last doctor). They would follow a suggested specialty (test with a mock screen). Reviews mislead on quality of care (compare reviews with referral outcomes if you can). The weakest is the second. A suggestion nobody follows is not a product.

**Gate 8, options and choice.** A is a symptom checker that names conditions. B is guidance that names only the type of doctor, with a nearby clinic list. C is to call a family doctor first. Choose B. Why not A? It crosses into diagnosis, which carries liability and can harm. The strong move here is to scope the product to what you can do safely. B says “see a dermatologist”, never “you have eczema”.

**Gate 8, version one and what it gives up.** In: guidance that names only the type of doctor plus a nearby clinic list, with emergency words routed to emergency help. Out for now: naming conditions and booking. It gives up the satisfying answer to ‘what do I have’, so some users will leave for a tool that diagnoses; I accept that because naming conditions carries liability and can harm, and the right type of doctor is the part I can do safely.

**Gate 9, metric, guardrail, direction check.** Metric: share of users who say a month later that the first doctor was right. Guardrail: harm reports. Emergency words (chest pain, difficulty breathing) must route to emergency help and never to a clinic list. Direction check: “Is it acceptable to limit the first version to specialty guidance?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An AI doctor chatbot that diagnoses you.” It ignores liability and the cost of being wrong.

**Compare with.** Example 26 (clinic calls) and Example 28 (students and credit). In each, a limit is said aloud and designed in.

### Example 6: Staying at the gym past month one

**Prompt.** Design a product to help people who join a gym keep going beyond the first month.

**What this example teaches.** Find the exact moment of failure, and notice that motivation is not always the first problem.

**Gate 1, name the type.** “This is a design question about behaviour change.”

**Gate 2, clarify.** Do they go alone or with friends? Alone needs a coach. With friends needs accountability. Swap it and the mechanism changes, so it passes. Is the gym a partner, or is this independent? That changes distribution and data access. It passes.

**Gate 3, assumptions as questions.** “I’ll assume they go alone and the product is independent of any gym.”

**Gate 4, segment and choose.** Split by why people quit: no idea what to do there, schedule collisions, loss of motivation. Need-difference test: the first needs a plan, the second needs calendar help, the third needs rewards or people. Different builds. Choose the first, the lost beginner. The reason is subtle and worth learning. You cannot be motivated to do something when you do not know what to do. Confusion comes before motivation, so it is the first failure in time.

**Gate 5, goal.** “A first-month gym member walks in knowing exactly what to do and sees progress by week four. Google gains a daily-use health habit tied to Calendar and the phone.” Three-features test: a full programme, a next-session card and a buddy match would each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\]. “As far as I know, fitness trackers and workout apps exist. I’m not sure how well they plan for a beginner who does not know the equipment, so I’ll assume they log well and plan poorly.” A **job** gap: they record what you did, but the beginner needs to be told what to do.

**Gate 7, premises and tests.** Beginners quit because of confusion, not laziness (ask lapsed members what they did on their last visit). A 40-minute plan fits their slot (check against calendars). They will log a session by voice (test with ten users). The weakest is the first. If people actually quit because of work schedules, a plan card changes nothing, and the segment you chose is wrong.

**Gate 8, options and choice.** A is a full programme. B is a “next session” card at their usual time, with a 40-minute plan adjusted by what they did last time. C is a buddy system. Choose B. It removes the decision at the door. Compare A: a full programme asks the beginner to read, plan and commit, which is more of the effort that made them quit. C is rejected because it treats motivation, which is a different segment and a later failure.

**Gate 8, version one and what it gives up.** In: a ‘next session’ card at the member’s usual time with a 40-minute plan adjusted by the last visit. Out for now: the full programme and the buddy match. It gives up advanced members, and people who quit for lack of motivation and not confusion; I accept that because a beginner quits at the door when they do not know what to do, and the card removes that decision.

**Gate 9, metric, guardrail, direction check.** Metric: share of members still at three or more visits a week in week five. Guardrail: injury reports and notification fatigue.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A gamified fitness app with leaderboards, social feeds, meal plans and workouts.” It treats every reason people quit as the same reason.

**Compare with.** Example 2 and Example 24. All three choose one small action at the point of failure instead of a large programme.

## Examples 7 to 9: India-specific problems

### Example 7: Kirana shop owners (your Drill 2 prompt)

**Prompt.** Design a product for kirana shop owners.

**What this example teaches.** Every gate, side by side with your own Drill 2 answer, so you can see exactly where each gap opened.

**Gate 1, name the type.** “This is a design-for-a-specific-user question.” You did this correctly in Drill 2. Keep it.

**Gate 2, clarify.** The model asks two questions. First: is the aim owners’ livelihoods in general, or tied to a Google business such as payments? Swap it. If tied to payments, I use payment data. If general, I do not. The design changes, so it passes. Second: do shops already take digital payments? That sets the starting point, so it passes. Now look at your questions. Tier of city passes: language, connectivity and supplier access differ by tier. Time of day fails: a shop that opens in the morning or the evening gets the same design. That question was carried over from the bus problem, where time of day mattered. Before asking any question, ask whether this prompt makes that fork real.

**Gate 3, assumptions as questions.** “I’ll assume India, an owner-run shop with one counter and one or two helpers.”

**Gate 4, segment and choose.** The model splits by how the shop is run today: cash and memory only, UPI by QR but paper books, already on a billing or ledger app. Need-difference test: the first needs a first step into anything digital, the second needs a bridge between payments and stock, the third needs advanced analytics. Three builds. Now your split: zero customers, 1 to 20, and 20 plus. That fails the test. A shop with 25 customers a day and a shop with 200 both keep stock in the owner’s head, and both need the same thing. Also, I could not find a reliable figure for daily customers at a kirana, but a neighbourhood staples shop plausibly sees dozens a day, so “20 plus” probably covers most shops \[not verified\]. A split that puts most of the market in one bucket does not discriminate. Choose the middle group, because they already leave a digital trail, nobody has linked it to stock, and it is the smallest step.

**Gate 5, goal.** Your goal: “inventory tracker while billing”. That names a feature. Three-features test: could three different things satisfy it? No. Only a tracker at billing fits. The model’s goal: “A kirana owner never loses sales to items running out and never has cash stuck in stock that does not sell. Google deepens its role in small-business payments.” A tracker, a shelf photo, a supplier reminder or a demand forecast could each satisfy it. Same idea, but now it can generate options.

**Gate 6, what exists and the gap.** Google Pay for Business already serves merchants who take UPI payments by QR and phone number \[checked\]. Billing and inventory apps such as Vyapar, and credit-ledger apps such as OkCredit, exist \[checked, vendor claims\]. So “another tracker” is not Google’s edge. The edge is that the owner’s QR and phone already sit in Google’s ecosystem, and Gemini can read shelf photos and local-language voice \[not checked how well\]. One 2022 survey of 200 owners found most reported trouble with stock and ordering \[checked, thin\], so treat it as a hypothesis. This is a **job** gap: apps record what was sold, but the owner’s job is to know what to reorder.

**Gate 7, premises and tests.** Owners adopt only what adds no counter time (ask ten owners how many seconds per sale they would tolerate). Stock-outs cost noticeable sales (ask how often and what customers do). They would trust a reorder suggestion over memory (compare suggestions with what they actually order). The weakest is the first, and it is the one that breaks your idea. A tracker at billing adds seconds to every sale. Had you stated this premise, you would have caught it before building.

**Gate 8, options and choice.** A is item entry at billing, which is your idea and breaks premise 1. B is a 30-second weekly shelf photo or voice check in the owner’s language that drafts the supplier order. C is demand hints from payment patterns. Choose B. Notice the technique: the goal did not change; only the input method did.

**Gate 8, version one and what it gives up.** In: a 30-second weekly shelf photo or voice check, in the owner’s language, that drafts the supplier order, for shops that already take UPI. Out for now: demand hints and entry at billing. It gives up shops without regular UPI, and the continuous record that billing entry would give; I accept that because entry at billing needs the owner’s hands at the busiest moment, which is the premise that failed.

**Gate 9, metric, guardrail, direction check.** Metric: share of shops that complete the weekly check four weeks in a row. Guardrail: suggestions that cause over-stock, and owner annoyance. Direction check: “Does focusing on UPI-ready shops and restocking feel like the right problem?”

**Gate 9, the numbers and the reasons (every number is a guess).**

- **Metric.** The share of shops that complete the weekly check four weeks in a row, among shops offered it, compared with shops that only get a plain supplier reminder; I measure it from the check log.
- **The number and the reason.** Today I guess 15% (I would look it up first). I expect 40%, because a drafted order saves the owner the writing, but small shops are busy and many will skip a week.
- **Who could be hurt, and the stop number.** The owner whose cash gets stuck in stock that a wrong suggestion told them to buy. I stop if more than 10% of shops order more than twice what they sold, because over-ordering ties up cash, and a kirana’s cash is a few weeks of margin; with 50,000 shops that is 5,000 owners over-stocked. I measure it from orders compared with payment data.
- **The drop number and the wait.** I drop the idea if four-week completion is under 25%, because a habit that fewer than one shop in four keeps is not a habit worth building around. I wait 8 weeks before judging, because four weeks to form the habit and four more to see who stays, and the supplier cycle is weekly.
- **Direction check.** “Does focusing on UPI-ready shops and restocking feel like the right problem?”

**Your Drill 2 against the gates.** Gate 1: passed. Gate 2: half passed. Gate 3: not done. Gate 4: attempted, split did not discriminate. Gate 5: failed, a feature. Gate 6: skipped. Gate 7: skipped. Gate 8: you chose a pain point, but did not offer three options. Gate 9: not done. That is a pattern: strong opening, thin middle.

**Why these were chosen.** *The person:* The first group, cash and memory only, is too far from adopting anything. The third group already has a billing or ledger app and is served. The middle group, UPI by QR and paper books, already leaves a digital trail that nobody has linked to stock, and that is the smallest step. *The option:* A, item entry at billing, breaks premise 1, because it needs the owner’s hands at the busiest moment. B adds no counter time. C, demand hints from payment patterns, is the data side that makes B better, so it comes later. *The metric:* Four weeks in a row shows a habit, where one use shows only curiosity. Sales growth would be slow and affected by much else. It does not show that the order was good, so the guardrail checks for over-ordering.

**Follow-ups the interviewer could ask, with answers.**

- *Person.* “Why shops that already use UPI?” They leave a digital trail and already have a phone at the counter. Cash-only shops are too far from adopting anything, and shops with a billing app are served.
- *Harm.* “What if the drafted order makes an owner overstock?” A kirana’s cash is a few weeks of margin. I stop if more than 10% of shops order more than twice what they sold, which with 50,000 shops is 5,000 owners.
- *Cost.* “Why not capture every sale at billing? It is the best data.” It is, and it fails premise 1: owners adopt only what adds no counter time. A 30-second weekly check changes the input method and keeps the goal.
- *Number.* “Why 40% and not 80%?” A drafted order saves the writing, but these shops are busy and many will skip a week.
- *Exists.* “Don’t billing and ledger apps like Vyapar and OkCredit already do this?” They exist, by their own claims, so another tracker is not Google’s edge. The edge is that the owner’s QR and phone already sit in Google’s ecosystem.
- *Business.* “How does this help Google?” It deepens Google’s role in small-business payments, starting with owners who already take UPI.

**What a weak answer does.** “I’d build an inventory app that tracks every item as the owner bills.” It names a feature, not a goal, and it breaks the first premise: the owner has no free hands at the counter at the busiest moment.

**Compare with.** Example 4. In both, Google Pay already serves the user. In Example 4 you extend a feature. Here you change the input method of a job that exists.

### Example 8: Small farmers deciding when and where to sell

**Prompt.** Design a product that helps small farmers decide when and where to sell their crop.

**What this example teaches.** A premise can turn out to be the opposite of what you assumed, and the whole product depends on it.

**Gate 1, name the type.** “This is a design question about a decision a farmer makes under time pressure.”

**Gate 2, clarify.** Is the crop perishable or storable? If storable, the farmer can wait, so the decision is about timing. If perishable, the farmer must sell within days, so the decision is about where. Different designs, so it passes. How far is the nearest alternative market? If it is far, transport can cancel a better price. It passes.

**Gate 3, assumptions as questions.** “I’ll assume a perishable vegetable grower within a day’s reach of two or three markets.”

**Gate 4, segment and choose.** Split by crop life and land size: perishable growers, storable-grain growers, larger holders. Need-difference test: perishable growers decide within days, grain growers can store and wait for a price, larger holders can negotiate and arrange transport. Three builds. Choose perishable growers, because they must decide in days, a wrong choice costs money at once, and prices move fast.

**Gate 5, goal.** “A small farmer selling a perishable crop picks the day and market that earn the most after transport, without relying only on a middleman’s word. Google gains trust in Search, Maps and voice in local languages.” Three-features test: a price board, a sell-or-wait nudge and a marketplace could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\]. “As far as I know, government price portals and agriculture apps publish prices. I’m not sure they are net of transport or in the farmer’s language, so I’ll assume the gap is a decision, not a number.” That is a **job** gap: a price tells you what happened, but the farmer’s job is to decide what to do.

**Gate 7, premises and tests.** Farmers lack price information. Test it first: ask whether they already know yesterday’s price. If they do, a price board is useless, and the real shortage is alternatives. They have a phone with data in the evening. They can choose between markets (ask how they got their last price). The weakest is the first, because it is the one that could invert the whole product. A strong candidate says this aloud: “If farmers already know the prices, I’m building the wrong thing.”

**Gate 8, options and choice.** A is a price board. B is a “sell today or wait” nudge in the farmer’s language with earnings net of transport for two or three markets. C is a marketplace that bypasses middlemen. Choose B. A probably exists. C needs trust, logistics and buyers all at the same time, which is a three-sided cold start.

**Gate 8, version one and what it gives up.** In: a ‘sell today or wait’ nudge in the farmer’s language for one crop and two or three markets, with earnings after transport shown as a range. Out for now: the marketplace and other crops. It gives up the wider reach a marketplace would bring, and farmers who do not use a phone; I accept that because a marketplace needs trust, transport and buyers all at once, which is too many cold starts for version one.

**Gate 9, metric, guardrail, direction check.** Metric: net price received against the local middleman’s price. Guardrail: forecast error that makes a farmer lose money ends trust, so show a range, not a promise.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An app with live mandi prices.” It assumes the problem is information.

**Compare with.** Example 3 and Example 12. All three show that the missing piece is a hidden step or resource, not a screen.

### Example 9: First digital payment

**Prompt.** Design a product that helps first-time smartphone users in a small town make their first digital payment.

**What this example teaches.** Separating fear from friction, and choosing a segment on a hypothesis you flag as unproven.

**Gate 1, name the type.** “This is a design-for-a-user question at a first moment, so trust matters as much as usability.”

**Gate 2, clarify.** Do they read their language fluently? If not, the design must be voice-led. Swap it and the whole interface changes, so it passes. Who set up their phone, a relative or a shopkeeper? That tells you whether a trusted person is present at first use. It passes.

**Gate 3, assumptions as questions.** “I’ll assume they read slowly, and a relative helped with set-up.”

**Gate 4, segment and choose.** Split by what stops them: fear of losing money, not understanding the screen, not seeing why it is better than cash. Need-difference test: fear needs reassurance, confusion needs a tutorial, no reason needs an incentive. Three builds. Choose fear, but say honestly that the evidence is thin \[not checked\] and that premise 1 below tests it before you commit. Choosing with a flagged hypothesis is better than choosing with false certainty.

**Gate 5, goal.** “A first-time user completes a first payment and feels safe doing it again. Google gains a new user who builds a payment habit for life.” Three-features test: a tutorial, a practice mode and shopkeeper help each satisfy it. Pass.

**Gate 6, what exists and the gap.** \[not checked\]. “As far as I know, payment apps in India offer several languages and a first-payment walkthrough. I’m not sure any treats fear, so I’ll assume walkthroughs teach steps but do not remove fear.” A **job** gap: the job is “feel safe”, but the product teaches “press these buttons”.

**Gate 7, premises and tests.** Fear outweighs confusion (ask ten non-users what they would worry about). A trusted person is present for the first use (ask who). A rehearsal with no real money would calm them (test with a mock). The weakest is the first. If confusion is the real barrier, a tutorial would have been right, and you would have built a practice mode for nothing.

**Gate 8, options and choice.** A is a voice-guided tutorial. B is a practice mode that sends a token amount to a family member and plays a clear confirmation. C is shopkeeper-assisted first payments. Choose B. It treats fear with a safe rehearsal. A treats confusion, which may not be the issue. C depends on someone else being present and does not scale.

**Gate 8, version one and what it gives up.** In: a practice mode that sends a token amount to a family member and plays a clear confirmation. Out for now: the voice tutorial and shopkeeper-assisted payments. It gives up users who are confused rather than afraid, and those with no family member to send to; I accept that because the first payment fails from fear more than from confusion, and a safe rehearsal treats fear.

**Gate 9, metric, guardrail, direction check.** Metric: share who make a second payment within seven days. Guardrail: fraud attempts against first-time users, so add friction on large first payments.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A simple interface in Hindi.” It assumes the problem is language and screen design, and never tests fear.

**Compare with.** Example 10 and Example 16. All three have a user who knows what they want but is stopped by something that is not the interface.

## Examples 10 to 12: cost, shared devices and the first broken link

### Example 10: Video on a daily data cap

**Prompt.** Design video watching for people on slow and expensive mobile data.

**What this example teaches.** A hidden price is a pain point. Showing the cost before the user spends is a design in itself.

**Gate 1, name the type.** “This is a design question built around a resource constraint.”

**Gate 2, clarify.** Is the limit speed or cost? If speed, the answer is smarter streaming quality. If cost, the answer is cost visibility and control. The designs differ, so it passes. Do they have Wi-Fi at home or work? That decides whether pre-downloading is possible. It passes.

**Gate 3, assumptions as questions.** “I’ll assume prepaid daily data caps and some Wi-Fi at home or work.”

**Gate 4, segment and choose.** Split by constraint: capped but fast, slow but uncapped, both. Need-difference test: the capped need a meter and quality control, the slow need buffering that works, the double-constrained need everything. Three builds. Choose the capped. A visible cap makes people anxious and drives clear behaviour, and it is measurable (sessions ending early).

**Gate 5, goal.** “A viewer with a daily data cap watches what they want without running out before evening. Google gains watch-time and goodwill from price-sensitive users.” Three-features test: a meter, smart downloads and lower default quality could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] Quality settings exist. \[checked earlier, re-verify\] YouTube Premium Lite has been reported to add downloads and background play in India from March 2026 at a lower price. In an interview: “As far as I know, quality settings exist and a cheaper paid tier exists. I’m not sure the cost of each video is shown before play, so I’ll assume it is not.” A **moment** gap: the price appears only after the user has spent it.

**Gate 7, premises and tests.** Users are surprised when their data runs out (ask when it last happened). They have time on Wi-Fi to download first (ask how many hours). They will choose lower quality when shown the cost (test with a prompt). The weakest is the first. If people already track their data in their telecom app and are never surprised, a meter adds nothing.

**Gate 8, options and choice.** A is a cost shown before play (“about 40 MB”) plus a daily meter. B is overnight smart downloads of what they usually watch, on Wi-Fi. C is lower quality by default on mobile data. Choose A, with C as the default. B helps only people with Wi-Fi time, so it serves a narrower group. That is a clean reason to defer an option: it fits only part of the segment you chose.

**Gate 8, version one and what it gives up.** In: the data cost shown before play and a daily meter, with lower quality as the default on mobile data. Out for now: overnight smart downloads. It gives up the Wi-Fi owners who would gain most from downloads; I accept that because downloads help only people with Wi-Fi time, which is a narrower group than the capped viewers I chose.

**Gate 9, metric, guardrail, direction check.** Metric: sessions that end because the data ran out. Guardrail: watch-time per user and complaints about quality. If lower quality annoys people, they will watch less.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A lighter version of YouTube.” A smaller app does not make each video cost less.

**Compare with.** Example 22. Both involve a network problem, but the failure differs. Here the user runs out of money. There the signal fades.

### Example 11: Reading practice on a family’s shared phone

**Prompt.** Design a learning product for children in a village where one phone is shared by the family.

**What this example teaches.** When the product already exists, the gap is usage, and the strong answer is not to build.

**Gate 1, name the type.** “This is a design question, and since learning apps are common, I’ll check what exists before choosing a user.”

**Gate 2, clarify.** Is the phone at home in the evening? That decides when the child can use it. Swap it: if the phone leaves with a parent at 8am and returns at 8pm, the usable window is short. It passes. Which language does the child study in? That decides which products even apply. It passes.

**Gate 3, assumptions as questions.** “I’ll assume the phone is home in the evening and the child studies in a regional language.”

**Gate 6 (taken early), what exists and the gap.** Read Along is a free Android app that listens to a child reading aloud and gives feedback, and it works offline after download. It supports languages including Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati and Urdu, has individual learner profiles, and has a web version where speech recognition runs on the device \[checked\]. Sources disagree on the target age, so confirm the current range. Run the gap test. Content, profiles and offline use are solved. That leaves a **usage** gap: who reminds the child, and when?

**Gate 4, segment and choose.** Split by who is present: child alone, child with an older sibling, child with a parent. Need-difference test: a child alone needs a habit that sustains itself, with a sibling needs a shared turn, with a parent needs guidance for the adult. Three builds. Choose the child alone in the evening. Without an adult nudge, the product must carry the habit.

**Gate 5, goal.** “A child who shares a family phone practises reading for 15 minutes a day without a parent needed. Google gains a generation that learns on Google’s tools.” Three-features test: a teacher dashboard, a timed reminder and offline story sharing could each serve it. Pass.

**Gate 7, premises and tests.** The phone is at home at a predictable hour (ask what time). Parents will encourage daily use if they see progress (test a weekly message to the parent). A reminder from the phone works better than a reminder from a person (compare the two). The weakest is the first. If the phone travels with a parent, there is no evening slot, and every reminder fails.

**Gate 8, options and choice.** A is a teacher dashboard. B is a reminder tied to when the phone is home, with weekly stars sent to the parent. C is story packs shared offline by Bluetooth. Choose B. Notice what you did not propose: a new reading app. The strongest sentence in this answer is: “The product exists, so the gap is motivation and timing, not content.”

**Gate 8, version one and what it gives up.** In: a reading reminder tied to when the phone is at home, and weekly stars sent to the parent. Out for now: the teacher dashboard and offline story packs. It gives up school-led use; I accept that because the gap is motivation and timing, not content, and a reminder fixes timing.

**Gate 9, metric, guardrail, direction check.** Metric: days practised per week. Guardrail: parents’ worry about screen time, and one child dominating the shared phone.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Build a new reading app for rural children.” It fails the gap test: the app exists, in the child’s language, offline.

**Compare with.** Example 4 and Example 17. In each, the machinery is built. The gap is who uses it, when, and why.

### Example 12: Sending money home from a migrant job

**Prompt.** Design a product that helps migrant workers send money to family in villages.

**What this example teaches.** Look for the first broken link in the chain. It is often not where the product is.

**Gate 1, name the type.** “This is a design question about a chain of steps, from earning to the family receiving.” Saying “chain” prepares you to look link by link.

**Gate 2, clarify.** Is the worker paid in cash or into a bank account? If cash, the first step is getting money into the system. If into an account, the first step is already done. The designs differ, so it passes. Is the family’s account linked to UPI? That decides whether the last step works. It passes.

**Gate 3, assumptions as questions.** “I’ll assume cash wages and a family account that exists but is rarely used.”

**Gate 4, segment and choose.** Split by pay pattern: monthly construction workers, weekly domestic workers, seasonal workers. Need-difference test: monthly workers send large sums and rely on trusted agents, weekly workers send small amounts often and care about fees, seasonal workers send in lumps after harvest or a contract. Different needs. Choose monthly construction workers paid in cash. They send the largest amounts and depend on informal agents.

**Gate 5, goal.** “A worker sends a fixed amount home on payday with no surprise charges, and the family knows it arrived. Google gains payment volume from a segment banks reach badly.” Three-features test: a standing order, a confirmation message and a cash-in point could each satisfy it. Pass.

**Gate 6, what exists and the gap.** \[not checked\]. “As far as I know, UPI is widely used and informal agents remain common. I’m not sure how a cash-paid worker gets money into UPI, so I’ll assume that is the broken first step.” That is a **job** gap: the product handles moving money, but the worker’s problem begins earlier, with cash in hand.

**Gate 7, premises and tests.** Cash wages are why they use agents (ask five workers how they send money now). Agents charge a visible fee (ask the total cost per transfer). The family can confirm receipt without help (call two families). The weakest is the first. If the real reason is trust, or the family has no usable account, a cash-in point does not help.

**Gate 8, options and choice.** A is a standing monthly transfer. B is a confirmation call or message to the family. C is neighbourhood shops acting as cash-in points that load a balance and send in one visit. Choose C as the first step, with B on top. A cannot start, because the worker has no balance to schedule from. This is the chain logic: the order of options follows the order of links.

**Gate 8, version one and what it gives up.** In: neighbourhood shops that load a balance and send it in one visit, with a confirmation message to the family. Out for now: standing monthly transfers. It gives up workers who live far from a shop, and the ease of a standing order; I accept that because a standing order cannot start until the worker has a balance, and the shop is how the balance gets loaded.

**Gate 9, metric, guardrail, direction check.** Metric: share of remittances sent through the product, and total cost per transfer. Guardrail: fraud and agent misbehaviour, with a cap on cash-in per day.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A UPI remittance app.” It assumes the worker already has a balance, which the chain shows is false.

**Compare with.** Example 3, Example 7 and Example 8. In each, the real work lay in a step before the obvious product: data, shelf photos, price and alternatives, cash.

## Examples 13 to 15: designing with and for people unlike you

### Example 13: Following a group conversation with hearing loss

**Prompt.** Design a product that helps a hard-of-hearing person follow a group conversation.

**What this example teaches.** The people around the user are also users, and consent is a design constraint.

**Gate 1, name the type.** “This is a design question for a user with a disability, so I’ll design with that community in mind, not for them as an afterthought.”

**Gate 2, clarify.** Does the person read captions or use sign language? If captions, I design text output. If sign language, I design something else entirely. It passes. Is the setting quiet or noisy? Noise changes what is technically possible. It passes.

**Gate 3, assumptions as questions.** “I’ll assume captions, and a family dinner.”

**Gate 4, segment and choose.** Split by situation: one-to-one chats, small groups around a table, large rooms. Need-difference test: one-to-one needs word accuracy, a small group needs to know who said what, a large room needs captions from a room microphone. Three builds. Choose small groups. They are the most common situation at home, and they are where a single microphone fails, because it hears everyone at once.

**Gate 5, goal.** “A hard-of-hearing person follows who said what in a table conversation, without asking people to repeat. Google gains trust in Android accessibility and useful ambient speech technology.” Three-features test: speaker labels, caption glasses and a second screen could each serve it. Pass.

**Gate 6, what exists and the gap.** Live Transcribe is an Android service that captions speech in over 70 languages and dialects. Google built it with Gallaudet University and added a type-back keyboard so the user can reply. Reports mention offline support, but sources disagree, so confirm \[checked\]. I do not know whether it labels who is speaking \[not checked\]. Assume it does not, because one microphone hears everyone. Gap test: single-speaker transcription is solved. The unserved situation is the group table. That is a **left-out** gap, and the group is what is left out.

**Gate 7, premises and tests.** Group conversations fail mainly on who is talking, not on the words (ask five users about their last dinner). Noise at the table lowers accuracy (test in a real kitchen). Others at the table accept being transcribed (ask them). The weakest is the first. If words are the main failure, speaker labels fix the wrong thing. The third premise is not a risk to the idea, it is a constraint on the design: you must tell the other people that captioning is on.

**Gate 8, options and choice.** A is colour-coded speaker labels on the phone. B is caption glasses, which is hardware. C is a second screen, such as a television, showing the captions. Choose A. It runs on a phone people already own. B is a later hardware bet. C depends on a television being nearby and on integration work.

**Gate 8, version one and what it gives up.** In: colour-coded speaker labels on the phone for small table conversations. Out for now: caption glasses and the second screen. It gives up large groups and noisy rooms; I accept that because a phone is the one device they already own, and a table of four is where the need is clearest.

**Gate 9, metric, guardrail, direction check.** Metric: self-reported share of the conversation understood. Guardrail: privacy of other people’s speech, with a clear on-screen notice that captioning is on. Direction check: if self-reported understanding rises only because the user avoids group conversations, the number lies, so also watch how often they stay in the conversation.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Improve speech recognition accuracy.” It optimises a number that is not the user’s stated problem.

**Compare with.** Example 14 and Example 27. All three treat privacy, safety or dignity as part of the design brief.

### Example 14: A blind commuter walking to the bus stop

**Prompt.** Design a product that helps a blind person get to the right bus stop and board the right bus alone.

**What this example teaches.** Look for the physical constraint. Here it is hands and attention.

**Gate 1, name the type.** “This is a design question for a user with a safety constraint.”

**Gate 2, clarify.** Do they use a cane or a guide dog? That decides whether a hand is free. It changes the interaction, so it passes. Is the stop a pole by the road or a shelter? A pole has no landmarks to find. It passes.

**Gate 3, assumptions as questions.** “I’ll assume a cane and a pole.”

**Gate 4, segment and choose.** Split by how much vision remains: no vision, low vision, situational vision loss. Need-difference test: no vision needs audio and touch only, low vision needs large high-contrast displays, situational users need temporary help. Different builds. Choose no vision. This is a recognised move: design for the hardest case first, because if it works for them it works for the rest.

**Gate 5, goal.** “A blind commuter reaches the correct stop and boards the correct bus independently. Google gains trust and a standard in Maps accessibility.” Three-features test: audio cues, camera-based reading and stop beacons could each serve it. Pass.

**Gate 6, what exists and the gap.** Lookout is an Android app for people who are blind or have low vision. It uses the camera to read text, identify objects and currency, and the core processing runs on the device, so it works without internet \[checked\]. I do not know how precisely Maps guides the last few metres \[not checked\]. Say so, and assume it is weakest there. That is a **moment** gap: the walk is guided until the last 50 metres, where GPS error is as large as the stop itself.

**Gate 7, premises and tests.** GPS error is larger than the stop near buildings (walk the route with a tester). The user cannot hold a phone and a cane at once (ask how they carry things). Bus numbers can be announced reliably (ask how drivers and operators handle this) \[not checked\]. The weakest is the second, because it decides which options are even allowed. An idea that needs a free hand fails for a person whose hands are both busy.

**Gate 8, options and choice.** A is audio and haptic cues through earbuds, hands-free, for the final 50 metres. B is camera-based reading of the bus number, which needs a raised phone. C is beacons at stops, which needs operators. Choose A. It respects the hands-free constraint. B demands a free hand. C needs partners.

**Gate 8, version one and what it gives up.** In: audio and haptic cues through earbuds for the last 50 metres, on 20 routes in one city. Out for now: camera reading of bus numbers and stop beacons. It gives up the commuter who needs the bus number read from far away; I accept that because hands-free cues respect that one hand holds a cane or a bag, and they can be tested without a partner.

**Gate 9, metric, guardrail, direction check.** Metric: share of trips that end at the right stop and bus with no help. Guardrail: safety incidents and confusing audio near traffic. Direction check: more unassisted trips because commuters take only easy routes is not progress, so look at trips on hard routes too.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Describe the whole scene to them using AI.” It assumes unlimited attention and a free hand, near traffic.

**Compare with.** Example 13 and Example 19. In each, the real constraint is physical or situational, and the premise test is where it appears.

### Example 15: A child stuck on maths homework

**Prompt.** Design a product that helps a 10-year-old get unstuck on homework when no adult at home can help.

**What this example teaches.** When the buyer and the user are different people, the buyer’s trust is a feature.

**Gate 1, name the type.** “This is a design question for a child, with a parent who decides whether the product is used.”

**Gate 2, clarify.** Does the child study in English or a regional language? That decides content and voice. It passes. Does the child have a phone or share one? That decides privacy and access. It passes.

**Gate 3, assumptions as questions.** “I’ll assume a regional language and a shared phone.”

**Gate 4, segment and choose.** Split by who is stuck: the child who needs a hint, the child who wants the answer, the parent who does not know the topic. Need-difference test: a hint-seeker needs guidance, an answer-seeker needs limits, a parent needs a way to follow along. Three builds. Choose the child who needs a hint, and treat the parent as a second user who must trust the product.

**Gate 5, goal.** “A child gets unstuck within five minutes without being handed the answer, and the parent knows what was hard. Google gains parents’ trust for AI in learning, which decides whether schools adopt it.” Three-features test: a parent dashboard, textbook matching and a teacher view could each serve it. Pass.

**Gate 6, what exists and the gap.** Guided Learning in Gemini works as a tutor: it gives step-by-step hints and questions instead of only the answer. Google reports India as the top country using it \[checked\]. Access rules for children under 13 are \[not checked\]. Gap test: the tutoring is solved. What is missing is the parent: nobody knows what the child struggled with, or whether a hint became the answer. That is a **job** gap.

**Gate 7, premises and tests.** Parents worry more about cheating than about wrong answers (ask ten parents). A hint is enough to unstick most children (watch five children). Parents will read a weekly summary (test the format). The weakest is the second. If hints do not unstick children, they ask for the answer, and the whole tutor design collapses back into an answer machine.

**Gate 8, options and choice.** A is a parent dashboard of concepts that needed hints. B is matching the hints to the child’s textbook. C is a teacher view. Choose A. It builds the parent’s trust, which Guided Learning alone does not give. B is valuable but depends on syllabus data that varies by board. C needs schools to adopt it.

**Gate 8, version one and what it gives up.** In: a parent dashboard of the concepts that needed hints, for one subject. Out for now: textbook matching and the teacher view. It gives up syllabus alignment across boards; I accept that because the parent’s trust decides whether the child uses it at all, and the dashboard builds that trust.

**Gate 9, metric, guardrail, direction check.** Metric: share of problems the child finishes after a hint without asking for the answer. Guardrail: answer leakage, and any wrong explanation. Direction check: a rising finish rate because the hints gave the answer away is a false win, so read a sample of hints.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An AI tutor that solves any problem and explains it.” That is exactly what the parent fears.

**Compare with.** Example 16 and Example 27. In each, the person who pays or decides is not the person who uses it, and the design has to serve both.

## Examples 16 to 18: when the product exists, the gap moves

### Example 16: Grandparents joining video calls without help

**Prompt.** Design a product that lets grandparents join video calls with grandchildren without anyone helping.

**What this example teaches.** One product, two people, two different jobs: the one who sets it up and the one who uses it every day.

**Gate 1, name the type.** “This is a design question with two users, so I’ll name both before I choose.”

**Gate 2, clarify.** Does the grandparent already own a smartphone? If yes, I design software on that phone. If no, I design a device, which is a different company. It passes the swap test. Can the grandchildren set it up remotely? If yes, set-up can be moved off the grandparent. If no, it cannot. It passes.

**Gate 3, assumptions as questions.** “I’ll assume a phone they already own and a child who can set it up. Tell me if not.”

**Gate 4, segment and choose.** Split by skill: can use a phone but not new apps; can only answer calls; cannot use a touch screen. Need-difference test: the first group needs fewer steps, the second needs the call to arrive already open, the third needs a different input (voice or a button). Three builds. Choose the first. They can learn, but they forget steps between calls, and that is the failure we can design around. The third group is real but needs hardware.

**Gate 5, goal.** “A grandparent starts or answers a family video call with a single tap and nothing to remember. Google gains family connection, a daily-use habit and trust across generations.” Three-features test: a home screen of family photos, remote set-up by the child and auto-answer for approved contacts could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] Video calling apps exist on every phone. Use the uncertainty sentence: “As far as I know, apps exist. I’m not sure any treats set-up and daily use as two different people, so I’ll assume the gap is set-up.” Gap test: calling itself is solved. What is unsolved is who does the setting up. That is a **job** gap, because the product serves one job (call) and hides a second (prepare the call).

**Gate 7, premises and tests.** The barrier is remembering steps, not fear (watch three grandparents try). The child can configure the parent’s phone remotely (test with two families). Accidental calls would be rare (check with a pilot). The weakest is the first. If the barrier is fear, a simpler screen does nothing, because the grandparent is afraid of pressing anything. That would need reassurance, such as a visible “nothing can break” promise, and a different first version.

**Gate 8, options and choice.** A is a simplified home screen with family photos as call buttons. B is set-up done once by the child from their own phone. C is voice commands. Choose A with B, because together they split the two jobs: B is the child’s job, A is the grandparent’s. C fails in noisy rooms and with accents. Scope the first version: three contacts, one tap each.

**Gate 8, version one and what it gives up.** In: a home screen with three family photos that each start a call in one tap, set up once by the child from their own phone. Out for now: voice commands and auto-answer. It gives up a grandparent who cannot tap at all; I accept that because the two jobs are split, setup is the child’s and the one-tap call is the grandparent’s, and voice fails in noisy rooms.

**Gate 9, metric, guardrail, direction check.** Metric: calls started by the grandparent per week. Started, not answered, because answering shows the product works for the caller, not that the grandparent has become independent. Guardrail: accidental calls and scam calls, so only approved contacts appear. Direction check: if calls answered rise but calls started do not, the grandparent is still waiting for the child, and we have built a nicer ringtone.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A video calling app with big buttons for seniors.” It designs for one person and leaves out whoever does the set-up.

**Compare with.** Example 15 and Example 27. In 15 the buyer is the parent and the user is the child. In 16 the setter-up is the child and the user is the grandparent. In 27 the buyer is the adult child and the user is the parent. The shape repeats: find the person who is not the user and give them their own job.

### Example 17: A parent and a teenager agreeing on phone use

**Prompt.** Design a product that helps a parent and a teenager agree on healthy phone use.

**What this example teaches.** When controls already exist, the unsolved problem is the relationship, and the strongest design changes who holds the pen.

**Gate 1, name the type.** “This is a design question with two users in conflict.”

**Gate 2, clarify.** Is the problem the amount of time or the content? Time is solved with limits, content with filters. It passes. Does the teen share the phone? A shared phone makes the limits a household question. It passes.

**Gate 3, assumptions as questions.** “I’ll assume it is about time, and the teen has their own phone.”

**Gate 4, segment and choose.** Split by relationship: cooperative pairs, conflict-prone pairs, teens already hiding their use. Need-difference test: cooperative pairs need little, conflict-prone pairs need a way to disagree safely, hiders need trust rebuilt first. Three builds. Choose conflict-prone pairs. Tools help least there, and every limit a parent adds adds an argument.

**Gate 5, goal.** “A parent and a teenager agree on phone rules both accept and rarely argue about them. Google gains trust from families, which protects Android and YouTube.” Three-features test: a negotiated agreement, a shared weekly report and teen-proposed limits could each serve it. Pass.

**Gate 6, what exists and the gap.** \[checked\] Family Link already offers screen time limits, per-app limits, bonus time, School time, and Bedtime and Take a Break reminders that parents can customise. It also shows location and parent-managed contacts on Android. Controls are solved. A **job** gap remains: every control does the job “the parent decides”, while the family needs the job “we agree”. If I had not checked, my first idea would have been a limit feature, and I would have proposed what exists.

**Gate 7, premises and tests.** Teens accept limits they help set (ask ten teens). Parents want visibility more than control (ask ten parents). Both will use a shared screen (test with five families). The weakest is the first. If teens reject even their own limits, the shared agreement is Family Link with extra steps.

**Gate 8, options and choice.** A is stricter limits, which exist. B is a shared agreement: the teen proposes limits, earns flexibility with kept promises, and both see the same data. C is a teen-only insight view. Choose B. It moves the product from control to negotiation. C helps the teen but leaves the parent out, and a parent who is out will go back to control. Scope the first version: one rule, one week, one shared screen.

**Gate 8, version one and what it gives up.** In: one rule, one week, one shared screen that both parent and teenager see, with the teenager proposing the limit. Out for now: the teen-only view. It gives up the strict control some parents want; I accept that because a parent who is left out goes back to control, so both must see the same screen.

**Gate 9, metric, guardrail, direction check.** Metric: weekly count of rule-change requests and self-reported conflict. Rule-change requests rising is good here, because it means the teen is negotiating inside the product instead of around it. Guardrail: teens bypassing the product, and privacy of teen data. Direction check: if conflict falls because the teen stopped using the product, the number lies.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Add smarter limits and AI content filters.” It improves the part that already works.

**Compare with.** Example 4 and Example 11. In 4 splitting is solved and the gap is who collects. In 11 content is solved and the gap is who reminds. In 17 controls are solved and the gap is who agrees. All three are the same move: after gate 6, the gap is a person, not a feature.

### Example 18: Google Meet for people who miss meetings

**Prompt.** Improve Google Meet for people who miss meetings. (Your Drill 3 goal 3.)

**What this example teaches.** When your own goal is largely served, find the part that still is not, and set the error threshold on purpose.

**Gate 1, name the type.** “This is an improve question, so I’ll start from what Meet already does.”

**Gate 2, clarify.** Did the person miss it by accident or by choice? Accident needs a recap. Choice needs a filter. It passes. Were notes taken? That decides whether anything exists to summarise. It passes.

**Gate 3, assumptions as questions.** “I’ll assume they skipped by choice, because they thought it did not concern them.”

**Gate 4, segment and choose.** Split by reason for missing: late, absent and needed, absent by choice. Need-difference test: a latecomer needs what happened so far, the absent-and-needed person needs everything, the person who chose to skip needs one answer: is anything for me? Three builds. Choose absent by choice. A full summary costs them the time they saved by skipping.

**Gate 5, goal.** “A person who skipped a meeting knows within two minutes whether anything requires their action. Google gains daily stickiness for Meet and Gemini in the workplace.” Three-features test: a personal digest, a ping on mentions and an action-item inbox could each serve it. Pass.

**Gate 6, what exists and the gap.** This is the longest existence check in the set, and the reason is that your goal was already close to shipped. \[checked\] “Take notes for me” writes notes into a Google Doc with action items, and “Summary so far” catches up latecomers. Ask Gemini in Meet lets a person privately ask what they missed, but it cannot answer about discussion before they joined unless notes were already on. It works in eight spoken languages, one per meeting. Hindi is not on the list. It needs an eligible Workspace edition or a Google AI plan, and in June 2026 Google extended it to AI Pro and Ultra subscribers on web and mobile. Three gaps remain. Notes are off in many meetings (**left-out**: those meetings). Indian-language meetings are not covered (**left-out**: those people). A summary is not an answer to “does anything need me?” (**job**). The job gap is the one we can design for, because it does not depend on a Google policy.

**Gate 7, premises and tests.** Skippers mainly want to know if they are affected (ask ten colleagues what they check afterwards). Mentions of their name, their tasks and decisions in their area are enough to judge (test against past meetings). Notes will exist (check how often notes are on by default). The weakest is the third. If notes are off, the digest has nothing to read, and the idea fails in exactly the meetings where the problem is worst. This is the pattern “a premise often breaks the first idea”. The version-one scope must say what happens when notes are off, for example a prompt to the host to turn them on \[my reasoning, not checked\].

**Gate 8, options and choice.** A is a better general summary, which exists. B is a personalised digest limited to what affects me: my name, my tasks, decisions in my area. C is to record everything by default. Choose B. A already exists. C raises consent and retention problems that the user never asked us to take on. Scope the first version: English only, notes-on meetings only, three items at most.

**Gate 8, version one and what it gives up.** In: a digest of what affects me (my name, my tasks, decisions in my area), three items at most, English only, for meetings where notes are on. Out for now: record-everything and a general summary. It gives up the rest of the meeting; I accept that because the person asked only whether anything needs them, and a short personal answer is the one a general summary does not give.

**Gate 9, metric, guardrail, direction check.** Metric: share of digests opened and acted on. Guardrail, and this is the key one: a false “nothing for you” costs far more than a false “look at this”. If I say nothing and the person had a task, they miss a deadline and stop trusting the product. If I say “look” and there was nothing, they lose 30 seconds. So bias toward showing too much, and measure misses on purpose. Direction check: if opens rise and misses rise, the digest is getting shorter and worse.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Better AI summaries of every meeting.” It improves what exists and ignores the person who skipped on purpose.

**Compare with.** Example 5 and Example 26. In 5 a wrong specialist is the costly error. In 26 a wrong booking or medical advice is the costly error. In 18 a false “nothing for you” is the costly error. In each, the strong answer says which error is worse and sets the threshold to match.

## Examples 19 to 21: improving products people already use every day

### Example 19: Google Maps for Bengaluru bus commuters

**Prompt.** Improve Google Maps for people who commute by public bus in Bengaluru. (Your Drill 1 and Drill 3 goal 4.)

**What this example teaches.** The “can they actually use it there?” test: an idea is checked against the physical situation of the user before it is built.

**Gate 1, name the type.** “This is an improve question, so I start from Maps as it is today.”

**Gate 2, clarify.** Is the target the morning trip, the evening trip, or both? Crowding and certainty differ between them, so it passes. Can they sit? That decides what the hands and eyes are free to do. It passes.

**Gate 3, assumptions as questions.** “I’ll assume office commuters, with the evening return as the hard part.”

**Gate 4, segment and choose.** Split by the commute itself: seated, standing in a crowd, long wait at the stop. Need-difference test: a seated rider has free attention, a standing rider has none, a waiting rider has time but no information. Three builds. Choose the evening, standing, long-wait commuter. Their pain is certainty and comfort, not boredom. Notice what this does to your Drill 1 idea (learn on the commute): it served only the seated rider, so premise 3 below decides how many people it could reach.

**Gate 5, goal.** “A commuter leaving the office knows which bus gets them home soonest and whether they will have a seat. Google gains daily use of Maps and transit data.” Three-features test: a leave-now nudge, crowd level and a bus-versus-metro comparison could each serve it. Pass.

**Gate 6, what exists and the gap.** \[checked earlier, re-verify\] Live bus times in Bengaluru were reported from 2019. \[not checked\] Today’s coverage and any crowding data. Say so: “As far as I know, Maps shows live bus times in Bengaluru. I’m not sure about crowding, so I’ll assume ETA exists and seat availability does not.” Gap test: the arrival time is served, the decision about whether to wait is not. That is a **moment** gap: the moment at the stop when the commuter chooses between waiting and leaving.

**Gate 7, premises and tests.** Waiting time matters more than the ride (ask ten commuters to split their frustration). Seat availability matters more than ETA after a long day (ask which they would pay attention to). Standing in a crowd means no one can watch a video. This is the premise your earlier answer needed and never tested. Ask how many commuters actually have both hands free and a seat. The weakest is the third, and it is the one that sank the YouTube idea. If most riders are standing, no screen-based idea works for them.

**Gate 8, options and choice.** A is a “leave now or wait ten minutes” nudge using existing ETAs. B is crowd level from rider reports. C is bus versus metro versus cab with cost. Choose A first. It needs only data Maps already has. B follows once A shows people act on nudges, and it faces the data question of example 3 (where does crowd data come from?). C is useful but answers a different question. Your commute-learning idea returns later, only for the seated segment.

**Gate 8, version one and what it gives up.** In: a ‘leave now or wait ten minutes’ nudge built on the arrival times Maps already has. Out for now: crowd levels and the bus, metro or cab comparison. It gives up the seat question; I accept that because the arrival times exist today, while crowd data has no source yet.

**Gate 9, metric, guardrail, direction check.** Metric: median wait at the stop. Guardrail: a wrong ETA that makes a commuter miss the bus ends trust quickly. Direction check: a falling wait because people switched to cabs is a cost problem, not a success, so also watch the share of commuters who stay on the bus.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Add entertainment or learning content for the bus ride.” It assumes a free hand and a seat, and never checks.

**Compare with.** Example 14 and Example 23. In 14 the premise that broke the first idea was a free hand. In 19 it is a seat. In 23 the premise that carries the design is that content already exists. Same test, different result: sometimes the premise kills the idea (14, 19), sometimes it points to what to build (23).

### Example 20: Google Photos for people with 20,000 photos

**Prompt.** Improve Google Photos for people with thousands of unorganised photos.

**What this example teaches.** Make the destructive action reversible, so the user will be willing to take it.

**Gate 1, name the type.** “This is an improve question for a behaviour, not a feature.”

**Gate 2, clarify.** Is the pain finding photos, storage, or the guilt of mess? Each wants a different fix, so it passes. (Asking “which phone?” would fail the swap test: the design does not change.)

**Gate 3, assumptions as questions.** “I’ll assume finding and guilt, with storage as the trigger that brings them to act.”

**Gate 4, segment and choose.** Split by habit: organisers, people who take many photos and never sort, people who only keep screenshots. Need-difference test: organisers want tools, never-sorters want no work, screenshot keepers want automatic labels. Three builds. Choose the never-sort group. They are the largest, and no existing tool asks them to change nothing.

**Gate 5, goal.** “A person with thousands of photos can find or relive a moment without ever organising. Google gains retention and storage plan upgrades with consent.” Three-features test: a monthly swipe, automatic highlights and smarter search could each serve it. Pass. Notice the phrase “with consent”: the Google benefit is stated so that it does not depend on pushing the user.

**Gate 6, what exists and the gap.** \[checked\] Photos groups similar shots into stacks and sorts screenshots and document photos into albums. Ask Photos, an experimental Gemini-powered search, is available in select countries and languages. Reports from app code suggest bulk clean-up commands may come, but Google has not announced them, so do not rely on that. Gap test: sorting and search exist for people who engage. The user who never organises and will not start is **left out**: every tool assumes they will begin.

**Gate 7, premises and tests.** These users will not organise even with help (ask whether they ever opened albums). They will spend two minutes a month on a swipe (test with a pilot). Deleted photos are recoverable, which makes them willing (check how they feel about trash). The weakest is the third. If people fear deletion, they will not swipe to toss, and the whole habit stops. The test is cheap: show them a mock where “toss” goes to Trash for 60 days and watch their face \[the 60 days is an assumption\].

**Gate 8, options and choice.** A is clean-up suggestions. B is an automatic “year in review” story. C is a monthly two-minute “keep or toss” swipe of 20 low-value shots. Choose C. It turns organisation into a by-product of a small habit. B is a delight but not a fix, because the mess stays. A is the nearest to what may already be coming, so it is the weakest differentiator. Scope the first version: one swipe session, 20 photos, Trash by default.

**Gate 8, version one and what it gives up.** In: one two-minute monthly swipe of 20 low-value photos, with Trash by default. Out for now: the year-in-review and fully automatic clean-up. It gives up the delight of highlights and the zero-effort option; I accept that because a small habit turns organising into a by-product, and the Trash default keeps it safe.

**Gate 9, metric, guardrail, direction check.** Metric: storage freed per user, and whether they come back next month. Guardrail: accidental deletion. Everything goes to Trash first and is recoverable. Direction check: storage freed up, but return rate down, means we cleaned once and the habit failed, so do not report storage alone.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Use AI to automatically delete duplicates and blurry photos.” It makes the irreversible choice for the user.

**Compare with.** Example 21 and Example 4. In 20 and 21 an automatic action is paired with an undo. In 4 nothing is automatic because money is involved and trust has not been earned. The rule behind the three: automate only as far as the user can reverse.

### Example 21: Gmail for people drowning in newsletters

**Prompt.** Improve Gmail for people who subscribe to dozens of newsletters and read few.

**What this example teaches.** Defaults beat decisions when the user is tired, and a default needs an undo.

**Gate 1, name the type.** “This is an improve question about a daily habit.”

**Gate 2, clarify.** Do they want to read some of them or none? That sets the default. It passes. (“How many do they get?” fails: dozens or hundreds, the design is the same.)

**Gate 3, assumptions as questions.** “I’ll assume a few matter and most are noise.”

**Gate 4, segment and choose.** Split by reading behaviour: read most, read some, read none. Need-difference test: readers of most need a better reader, readers of some need a filter, readers of none need an exit. Three builds. Choose read some. They have both the need and the guilt, and they are the people for whom a mistake has a price.

**Gate 5, goal.** “A person subscribed to many newsletters reads the few that matter and stops seeing the rest, without sorting by hand. Google gains a cleaner inbox and trust in Gmail’s AI.” Three-features test: auto-archive, a weekly digest and a smart unsubscribe could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] Gmail has unsubscribe prompts and AI summaries. This is the place to practise the uncertainty sentence: “As far as I know, Gmail suggests unsubscribing from senders. I’m not sure of today’s state, so I’ll assume it asks people to decide one email at a time.” Gap test: the tools exist but each asks for a decision. That is a **usage** gap: it works for people who have the energy to use it, and they are not the ones drowning.

**Gate 7, premises and tests.** Most newsletters go unread (check read rates in a pilot). People trust an automatic rule if they can undo it (test with a mock). A few newsletters are valued strongly (ask which ones they would miss). The weakest is the second. Without trust, people will not let Gmail move anything. The third is a design input: it tells us the threshold must be conservative.

**Gate 8, options and choice.** A is bulk unsubscribe. B is one daily digest of all newsletters. C is to automatically move newsletters unread for 60 days out of the inbox, with an undo and a weekly note. Choose C. It acts by default but is reversible. B still adds to the pile, only in one place. A still demands the decision, and is slow when there are dozens. Scope the first version: unread for 60 days, a weekly “here is what moved” note, one-tap undo.

**Gate 8, version one and what it gives up.** In: newsletters unread for 60 days moved out of the inbox, a weekly note of what moved and a one-tap undo. Out for now: bulk unsubscribe and the daily digest. It gives up people who want to decide each one; I accept that because the default acts for people who will not sort by hand, and undo keeps it reversible.

**Gate 9, metric, guardrail, direction check.** Metric: unread newsletter count and read rate of the ones kept. Read rate of the kept ones should rise: that shows we removed noise and not signal. Guardrail: missed important mail. Make the threshold conservative and show what moved. Direction check: a falling unread count with a falling read rate on the kept ones means we are hiding things people wanted.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An AI summary of every newsletter.” It adds a layer on top of the pile.

**Compare with.** Example 20 and Example 18. In 20 and 21 the default acts for the user, with an undo. In 18 the system speaks for the user (“nothing for you”), and a wrong answer is not undoable, so the threshold is set the other way: show more, not less. The question to ask each time: can the user take it back?

## Examples 22 to 24: naming the state that is not served

### Example 22: Google Translate when the network is weak

**Prompt.** Improve Google Translate for people with a weak mobile network. (Your Drill 3 goal 2.)

**What this example teaches.** Two words that sound alike, “weak” and “none”, are two different problems. The strong answer names the state nobody serves.

**Gate 1, name the type.** “This is an improve question, so I start by checking what Translate does offline.”

**Gate 2, clarify.** Is the network weak or absent? They fail in different ways: absent fails at once, weak hangs. It passes. Did the user plan ahead? Someone who planned can download a pack, someone who did not cannot. It passes.

**Gate 3, assumptions as questions.** “I’ll assume weak, and unplanned.”

**Gate 4, segment and choose.** Split by situation: travellers abroad, domestic migrants in a new language region, people in low-coverage areas. Need-difference test: travellers plan and can download, migrants need it suddenly and daily, low-coverage residents need it permanently and in their own place. Three builds. Choose domestic migrants. They are a large group in India, they often need translation suddenly, and they rarely plan.

**Gate 5, goal.** “A person who suddenly needs a translation gets one even when their signal drops, without having prepared. Google gains reliability in the moment of need.” Three-features test: automatic offline fallback, a travel-time download prompt and smaller packs could each serve it. Pass.

**Gate 6, what exists and the gap.** \[checked\] Translate lets people download languages for offline use, around 35 to 45 MB each, and by default the download needs Wi-Fi. It added offline transliteration for Indian languages including Bengali, Gujarati, Kannada, Marathi, Tamil and Telugu. So your goal is already solved for someone who downloaded the pack beforehand. Now ask the gap question twice. Who did not download? Nobody told them it exists (a **usage** gap, discovery). What happens when the signal is weak but not zero? Online translation hangs and the offline pack is not used (a **moment** gap, the minutes when it fails). The second is the sharper one, because even a user who knows about packs is stuck while the app waits.

**Gate 7, premises and tests.** People do not know about offline packs (ask ten users). Weak signal is worse than none because the app waits (test on a throttled connection). Storage is acceptable for one or two packs (check device storage in the target group). The weakest is the second. If weak signal does not actually hang, there is no failure to fix. The test takes an afternoon: throttle a phone and time the wait.

**Gate 8, options and choice.** A is a prompt when they travel to a new language region: “Download Marathi, 40 MB?” B is to switch to the offline model automatically when the network is slow. C is smaller, compressed packs. Choose B, with A as prevention. B fixes the actual failure. A needs location permission and still depends on the user acting. C reduces cost but does not fix the hang. Scope the first version: one pack already on the phone, switch after a timeout, a small label “translated offline”.

**Gate 8, version one and what it gives up.** In: an automatic switch to an offline pack already on the phone after a timeout, with a small label saying ‘translated offline’. Out for now: the travel-time download prompt and smaller packs. It gives up first-time use of a language with no pack downloaded; I accept that because it fixes the actual failure, the hang, while the prompt needs location permission and an action from the user.

**Gate 9, metric, guardrail, direction check.** Metric: share of translation attempts that fail or time out on a weak network. Guardrail: quality drop in offline mode, and storage complaints. Direction check: fewer failures because the fallback fires too early, giving worse translations on good networks, is a regression, so also watch quality on strong connections.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Add offline mode.” It already exists, and the answer shows the candidate did not check.

**Compare with.** Example 11 and Example 10. In 10 the state is “capped”, not “slow”. In 11 the state is “content exists but nobody nudges”. In 22 the state is “weak”, not “none”. Each time, the interview rewards the candidate who splits one vague word into two states and picks the neglected one.

### Example 23: YouTube for people who want to learn a skill

**Prompt.** Improve YouTube for people who want to learn a skill in 30 days. (Your Drill 1 idea, rebuilt.)

**What this example teaches.** When the content already exists, you build the structure around it, and you do not build on a feature you cannot confirm.

**Gate 1, name the type.** “This is an improve question with a goal and a deadline.”

**Gate 2, clarify.** Do they want a skill for a job, a hobby or school? Pressure and the proof they need differ. It passes. (“Which skill?” fails: the mechanism is the same for most skills.)

**Gate 3, assumptions as questions.** “I’ll assume a job skill.”

**Gate 4, segment and choose.** Split by intent: casual curiosity, goal-driven learners with a deadline, professionals upskilling. Need-difference test: curious viewers need recommendations, goal-driven learners need order and proof, professionals need depth and credentials. Three builds. Choose goal-driven learners. They need structure and they notice when it is missing.

**Gate 5, goal.** “A learner picks up a job skill in 30 days with a clear path and evidence that they can do it. Google gains watch-time with purpose and a stronger case for YouTube against paid course sites.” Three-features test: a path with checkpoints, creator-tagged levels and a final project could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] YouTube holds a large amount of tutorial content and playlists. I recall a Courses feature that was tested, but I am not sure of its status, so I will not build on it. This is the right way to handle a half-remembered feature: say it, set it aside, and design so the answer survives either way. Gap test: the content is there. What is missing is the order and the proof that you learned something. That is a **job** gap, because the product does the job “show me videos” and the learner has the job “get me from zero to able”.

**Gate 7, premises and tests.** The problem is order and quality, not the lack of videos (ask ten learners how they chose what to watch next). Learners will take a short quiz (test with a mock). Creators will tag their videos by level (ask five creators). The weakest is the third. A path needs level labels, and if creators will not give them, the path has to infer them, which is harder. Note the contrast with example 19: there the premise killed the idea. Here it changes how much work the idea needs.

**Gate 8, options and choice.** A is curated playlists. B is a learning path with checkpoints and a short quiz at the end of each week. C is live cohorts with creators. Choose B. YouTube already has the content, and the missing pieces are sequence and proof. A is the weakest because curated playlists already exist and give order but not proof. C needs creators to commit. Scope the first version: one skill, four weeks, four quizzes.

**Gate 8, version one and what it gives up.** In: one skill, four weeks, four quizzes and a fixed pass bar. Out for now: live cohorts and plain playlists. It gives up creator-led, social learning; I accept that because the missing parts are order and proof, and a quiz supplies proof from content that already exists.

**Gate 9, metric, guardrail, direction check.** Metric: share of learners who finish week four and pass the final check. Guardrail: low-quality or misleading videos in the path. Direction check: completion rising because the quiz got easier is a fake win, so hold the pass bar fixed.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Add a Courses tab with certificates.” It builds on a feature whose status the candidate does not know, and it skips the quality problem.

**Compare with.** Example 19 and Example 6. This is your Drill 1 idea from the bus. In 19 we found that the commute segment could not use a screen. Here we drop the commute and keep the learner. In 6 the right design was a “next session” card that removes a decision. In 23 the weekly checkpoint does the same: it tells the learner what to do next.

### Example 24: An alarm for people who cannot wake up

**Prompt.** Design a product for people who cannot wake up on time.

**What this example teaches.** In an open-ended new-product question, start with the smallest version you can test and prove the behaviour before the hardware.

**Gate 1, name the type.** “This is a new product question, so there is no product to extend and I must shrink the scope myself.”

**Gate 2, clarify.** Is the problem too little sleep or the act of getting up? The first needs a bedtime fix, the second a wake-up fix. It passes. Do they own a wearable? That decides whether sleep stage is available. It passes.

**Gate 3, assumptions as questions.** “I’ll assume they sleep enough but snooze repeatedly, and own a phone only.”

**Gate 4, segment and choose.** Split by cause: late-night habits, heavy sleepers, shift workers. Need-difference test: late-night people need a bedtime nudge, heavy sleepers need to be fully woken, shift workers need a rotating schedule. Three builds. Choose heavy sleepers who snooze and arrive late. The need is clear and measurable (snooze count), and the first version needs no wearable.

**Gate 5, goal.** “A heavy sleeper gets out of bed on the first alarm. Google gains a daily morning touchpoint on the phone.” Three-features test: a gradual ramp, a required task and a bright-light device could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] Phones have alarms with snooze, and some track sleep. Use the sentence: “As far as I know, alarms are loud and repeatable. I’m not sure any of them requires me to be awake, so I’ll assume the gap is the confirmation of being awake.” Gap test: waking is served, staying awake is not. That is a **moment** gap: the seconds after the alarm stops, when the person falls back asleep.

**Gate 7, premises and tests.** Heavy sleepers can be woken but fall back (ask how many snoozes they use). A gradual light and sound ramp wakes them better than a loud tone (test for a week). A small task would keep them up (ask whether they would accept it). The weakest is the third. If people will not accept a task at 6am, they turn the feature off, and an alarm people disable has failed.

**Gate 8, options and choice.** A is a louder alarm. B is a gradual ramp that starts 20 minutes before, then asks for a small action such as a one-line answer. C is a hardware light that senses sleep stage. Choose B on the phone. A is the obvious answer and the one most likely to already exist. C needs a wearable and hardware cost, so test whether B works first. Scope the first version: one ramp, one question, a visible way to opt out.

**Gate 8, version one and what it gives up.** In: a 20-minute ramp, then one question to answer, with an opt-out that is easy to see. Out for now: the hardware light and a louder alarm. It gives up people who need a loud alarm to wake; I accept that because a louder alarm is the obvious answer and the one most likely to exist, and the ramp tests a new idea on the phone with no hardware.

**Gate 9, metric, guardrail, direction check.** Metric: snoozes per morning, and share arriving on time. Guardrail: sleep quality and opt-outs after a week. Direction check: fewer snoozes because users turned the alarm off entirely would look like success, so count opt-outs next to snoozes.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A smart bed that senses sleep stages and wakes you at the right time.” It jumps to hardware before proving the behaviour.

**Compare with.** Example 25 and Example 26. These are new products, where the risk is building too much. The rule from 24 is to prove the behaviour first on what the user already owns. The same rule appears in 26 (a pilot clinic before a rollout) and 27 (phone signals before sensors).

## Examples 25 to 28: AI, safety and the limits you say aloud

### Example 25: A tutor for Class 10 board exams

**Prompt.** Design an AI product that helps Class 10 students in India prepare for board exams.

**What this example teaches.** For an AI question, ask where AI is the right tool, and say how you would evaluate it.

**Gate 1, name the type.** “This is a new AI product question, so I’ll ask what AI does here that a book or a teacher cannot, and how I’d know it works.”

**Gate 2, clarify.** Which board: CBSE, ICSE or a state board? Syllabus and question style differ. It passes. Do students have coaching? That decides what the product has to replace. It passes.

**Gate 3, assumptions as questions.** “I’ll assume CBSE, six months to the exam, studying mostly alone in a smaller city.”

**Gate 4, segment and choose.** Split by situation: with coaching, without coaching but with good schooling, without either. Need-difference test: coached students need practice volume, well-schooled students need a plan, students with neither need a plan and explanations. Three builds. Choose the last two. They cannot pay for diagnosis, and a plan is what coaching sells.

**Gate 5, goal.** “A Class 10 student finds and fixes their weak chapters before the board exam without paying for coaching. Google gains trust with families, which grows Gemini’s base.” Three-features test: a diagnostic, a revision calendar and mock papers could each serve it. Pass.

**Gate 6, what exists and the gap.** \[checked\] Guided Learning in Gemini behaves like a tutor, giving step-by-step hints and questions. Google reports India as its top country by use. A free year of Google AI Pro was offered to college students in India, not to Class 10 students. Gap test: explanation is solved for the student who asks. A student who does not know what they do not know asks no question. That is a **job** gap: the tutor does the job “answer me”, while the student needs the job “tell me what to study”.

**Gate 7, premises and tests.** Students lack a map of their weak chapters (give ten students a quiz and compare it to their belief). A diagnostic of 20 questions is accurate enough (check against marks). Content can match the syllabus exactly \[not checked\] (audit 100 answers). The weakest is the third. An AI that teaches off-syllabus content for an exam wastes the student’s last six months, and this is the AI-specific risk: confident wrong answers. The audit is the evaluation plan, and you should say it aloud.

**Gate 8, options and choice.** A is a chat tutor, which exists. B is a diagnostic test that produces a weak-chapter map and a 30-minute daily plan. C is a teacher dashboard. Choose B. Chat answers only what the student already knows to ask. B supplies the missing question. C serves a person who is not in the room. Scope the first version: one subject, one diagnostic, one daily plan.

**Gate 8, version one and what it gives up.** In: one subject, one diagnostic test and a 30-minute daily plan. Out for now: the teacher dashboard and open chat. It gives up students who need a person; I accept that because chat answers only what the student already knows to ask, and the diagnostic supplies the missing question.

**Gate 9, metric, guardrail, direction check.** Metric: improvement in the diagnostic between week one and week eight. Guardrails: wrong or off-syllabus answers, and exam stress. Direction check: a diagnostic that improves because it repeats the same questions measures memory, not learning, so rotate the questions.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A chatbot that answers any question about the syllabus.” That is what already exists, and it does not help the student who asks nothing.

**Compare with.** Example 15 and Example 26. In 15 and 25 the AI tutor exists, and the gap is one level up from the tutor: the parent in 15, the diagnosis in 25. In 26 the AI is new and the risk is that it fails in front of a patient. In every AI question, name how it fails and how you would measure it.

### Example 26: Handling appointment calls for a small clinic

**Prompt.** Design an AI product that helps small clinics handle appointment calls.

**What this example teaches.** Design how the AI fails safely, and give the measure for its accuracy.

**Gate 1, name the type.** “This is a new AI product with a safety edge, because it talks to patients.”

**Gate 2, clarify.** Is it a solo doctor or a clinic with several? Queue logic differs. It passes. What language mix do patients speak? That decides whether speech recognition can work at all. It passes.

**Gate 3, assumptions as questions.** “I’ll assume a clinic with two doctors, patients who mix Hindi and English, and no receptionist.”

**Gate 4, segment and choose.** Split by who answers calls today: a receptionist, the doctor between patients, nobody. Need-difference test: a clinic with a receptionist needs overflow help, a doctor answering between patients needs the call handled, a clinic with nobody has no calls answered at all. Three builds. Choose nobody or the doctor. Missed calls there are direct lost revenue and they have no staff to hire.

**Gate 5, goal.** “A small clinic never loses a patient to an unanswered call, without hiring a receptionist. Google gains a use case for voice AI in India with a clear return.” Three-features test: an answering assistant, a call-back list and a booking link by message could each serve it. Pass.

**Gate 6, what exists and the gap.** \[not checked\] Voicemail and menu-based phone systems exist. Say so, and assume voicemail loses patients who hang up. Gap test: calls are recorded but not answered. That is a **moment** gap, because the loss happens in the seconds when the patient is on the line and nobody picks up.

**Gate 7, premises and tests.** Missed calls are common and costly (check the call log of five clinics). Patients accept a voice assistant that books slots (test with a pilot clinic). The assistant can handle code-mixed speech \[not checked\] (test on 100 recorded calls). The weakest is the third, since the whole product rests on understanding Hindi and English mixed in one sentence. Fail it and the assistant books the wrong slot, which is the worst outcome in this problem.

**Gate 8, options and choice.** A is voicemail with a transcript. B is an assistant that answers, books a slot, and sends a confirmation message, handing off to a human when unsure. C is a menu with number choices. Choose B with hand-off. A loses callers who hang up. C annoys them, and elderly patients in particular. Scope the first version: booking only, one language mix, hand-off on any doubt.

**Gate 8, version one and what it gives up.** In: booking only, one language mix, and a hand-off to a human on any doubt. Out for now: medical questions and number menus. It gives up callers who want advice; I accept that because advice carries medical risk, and the hand-off keeps a human in the loop.

**Gate 9, metric, guardrail, direction check.** Metric: share of calls ending in a correct booking. Guardrails: wrong-slot bookings, any medical advice (the assistant must refuse), and emergency words routing to a human or to emergency help. Direction check: a high booking rate with a high wrong-booking rate means the assistant is guessing. Measure correct bookings, not bookings.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “An AI receptionist that answers any patient question.” It gives medical advice, and that is the first thing the interviewer will probe.

**Compare with.** Example 5 and Example 18. In 5 the safety line is “no diagnosis, emergencies go to emergency help”. In 26 it is “no medical advice, hand off when unsure”. In 18 the costly error is a missed task. All three set the error threshold on purpose and say what happens at the edge.

### Example 27: Checking on a parent who lives alone

**Prompt.** Design a product for adults whose parent lives alone in another city.

**What this example teaches.** The buyer is not the user, and privacy is a design constraint, not a footnote.

**Gate 1, name the type.** “This is a new product with two users, and one of them is being watched.”

**Gate 2, clarify.** Is the worry a health emergency or loneliness? Emergencies need alerts, loneliness needs contact. It passes. Does the parent use a smartphone? That decides whether signals exist without new hardware. It passes.

**Gate 3, assumptions as questions.** “I’ll assume emergencies, with a parent who has a basic smartphone.”

**Gate 4, segment and choose.** Split by who is the buyer and who is the user. The adult child buys. The parent lives with it. Need-difference test: the child needs a signal and peace of mind, the parent needs independence and no feeling of being watched. Different needs, so two segments. Choose to design for the parent’s dignity first, because a product the parent rejects is not used, and the buyer’s money is wasted.

**Gate 5, goal.** “An adult child knows their parent is fine each day, and the parent does not feel watched. Google gains trust in the home and on the phone with a family purchase.” Three-features test: passive phone signals, a daily check-in tap and a scheduled call could each serve it. Pass. Notice that the goal contains two people and one constraint, “does not feel watched”. That clause is what the design must protect.

**Gate 6, what exists and the gap.** \[not checked\] Cameras, wearables and check-in apps exist. Assume cameras feel invasive to parents and wearables are forgotten. The gap is a low-intrusion daily signal. It is a **left-out** gap in the following sense: existing products serve the buyer’s anxiety and leave out the parent’s dignity.

**Gate 7, premises and tests.** Parents reject cameras (ask five of them). A few phone signals are enough: charging overnight, screen unlocked, steps (test whether they predict a normal day). A false alarm costs the child sleep (count false alarms in a pilot). The weakest is the second. If the signals do not predict a normal day, the alert fires at random, and the child learns to ignore it. Both mistakes are costly: a missed alert is dangerous, and a false alarm destroys trust.

**Gate 8, options and choice.** A is cameras. B is passive phone signals with an “I’m fine” tap, shared only with the parent’s consent, and an alert if nothing happens by 11am. C is a daily scheduled call. Choose B. It avoids surveillance and starts on a phone they already own. A fails on dignity. C helps loneliness but not emergencies. Scope the first version: three signals, one tap, one alert time that the parent sets.

**Gate 8, version one and what it gives up.** In: three passive phone signals, one ‘I’m fine’ tap, and one alert time set by the parent. Out for now: cameras and the scheduled call. It gives up the certainty of a conversation; I accept that because cameras fail on dignity, and the goal says the parent must not feel watched.

**Gate 9, metric, guardrail, direction check.** Metric: alert precision (share of alerts that were real) and share of parents who keep it on after a month. Guardrail: parent opt-out and privacy of their data. Direction check: if alerts fall because the parent switched the product off, the number lies, so track opt-outs next to alerts.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “A camera and wearable bundle with an AI health score.” It optimises the buyer’s peace of mind and spends the parent’s dignity to get it.

**Compare with.** Example 13 and Example 16. In 13 other people at the table must consent. In 16 the grandparent must not be frightened by the product. In 27 the parent must consent and be able to leave. The common rule: whoever is watched, helped or set up for has a veto.

### Example 28: Students and credit

**Prompt.** Design a product that helps college students understand credit. (Your Drill 3 goal 1.)

**What this example teaches.** Never present the revenue option as the user’s option, and say the ethical limit aloud.

**Gate 1, name the type.** “This is a design question for a user, with a money edge, so I check what exists first.”

**Gate 2, clarify.** Is the aim understanding a score or building credit history? A student may have no score to see. It passes. (“Which city?” fails: the design does not change.)

**Gate 3, assumptions as questions.** “I’ll assume the aim is to be ready when a loan or card is needed.”

**Gate 4, segment and choose.** Split by credit history: none at all, a card or education loan taken, a co-signed account. Need-difference test: someone with none needs the first step, someone with a loan needs to manage it, someone with a co-signed account needs to see how it counts for them. Three builds. Choose none at all. A score screen shows them nothing, and they will need credit soon.

**Gate 5, goal.** “A student with no credit history builds one safely before they need a loan. Google gains early trust in Google Pay among young adults.” Three-features test: a plain explainer, a simulator and a first-step checklist could each serve it. Pass. Note the word “safely”: it is the ethical limit written into the goal.

**Gate 6, what exists and the gap.** \[checked\] Google Pay in India lets a user fetch a free credit report powered by TransUnion CIBIL. First-time users give a name and phone number, and PAN is optional. It shows the score band, payment history, credit use and enquiries, gives recommendations to improve the score, offers a simulator for actions such as prepaying a balance or applying for a card, and checking does not affect the score. So “know your score” is already shipped. The question is whether a student has one. \[not checked\] Many students have never borrowed, so there may be nothing to show. This is a **left-out** gap: the report serves people who already have a file, and the student with none sees an empty screen. Your goal was “help students know about their credit score”, and gate 6 shows why it needed rewriting.

**Gate 7, premises and tests.** Most students have no credit file (ask 20 students). They would act on advice about building history (test with a mock). Advice will not push them into debt. This third one is an ethical limit, not only a test: you do not run an experiment to learn whether pushing debt works. The weakest to test is the first, because if most students do have a file, the whole segment choice changes.

**Gate 8, options and choice.** A is a score check, which exists. B is a plain explanation of what builds history, with the simulator showing a small first step. C is partner offers for first cards. Choose B. C is tempting for revenue but pushes debt onto students, and it would damage trust. Say that reason aloud, in those words, in the interview. Scope the first version: one page of explanation, the existing simulator, no offers.

**Gate 8, version one and what it gives up.** In: one page that explains what builds credit history, and the existing simulator, with no offers. Out for now: partner card offers. It gives up revenue from offers; I accept that because offers push debt onto students and would damage the trust the goal protects.

**Gate 9, metric, guardrail, direction check.** Metric: share of students who say they know their next step, and later the share with a first score. Guardrail: no debt pushed. Track complaints about offers and refuse revenue that depends on student borrowing. Direction check: a rising count of new credit files is good only if the share of missed first payments stays flat.

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “Show students their credit score and recommend credit cards.” The first part exists, and the second sells debt to people with no income.

**Compare with.** Example 5 and Example 27. In 5 the limit is “no diagnosis”. In 27 it is consent and dignity. In 28 it is “do not push debt”. In each, the limit is stated before the options, not after, and it removes one option from the list.

## The 80 examples side by side

Read down a single column and the pattern shows itself. Read across a row and you have the whole answer skeleton for that example. Each row lists the question that passed the swap test, what the users were split by and who was chosen, the gap type at gate 6, the premise that mattered most at gate 7, and the option chosen at gate 8.

| # | Example | Question that passed the swap test | Split by, then chosen | Gap type | Premise that mattered most | Chosen option |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Airport check-in | Departing or arriving? | What the passenger needs: the rushed | moment | Gate and boarding time reach the phone reliably | Countdown card to the gate |
| 2 | Weeknight dinner | Cook most nights or order in? | Constraint: time-poor | moment | The decision, not the cooking, is the bottleneck | One 6pm suggestion from what is at home |
| 3 | Parking | Car or two-wheeler? | Trip type: one-off visitors | left-out | Drivers will tap one button after a trip (cold start) | Historical difficulty plus crowd taps |
| 4 | Roommate expenses | Is the pain tracking or awkwardness? | Pattern: roommates with recurring bills | left-out | Roommates will share payment data (its failure rules out auto-detection) | Recurring templates plus neutral reminders |
| 5 | Finding a doctor | Does the person know the specialty? | What they know: symptom but not specialty | job | People would follow a suggested specialty | Guidance to the type of doctor |
| 6 | Gym past month one | Alone or with friends? | Why people quit: the lost beginner | job | Beginners quit from confusion, not laziness | “Next session” card |
| 7 | Kirana owners | Livelihood in general or a Google business? | How they run the shop: UPI plus paper books | job | Owners adopt only what adds no counter time | Weekly shelf photo or voice check |
| 8 | Farmers selling | Perishable or storable? | Crop life: perishable growers | job | Farmers lack price information (it could invert the product) | “Sell today or wait” nudge |
| 9 | First digital payment | Do they read their language fluently? | What stops them: fear | job | Fear outweighs confusion | Practice mode with a token amount |
| 10 | Video on a data cap | Is the limit speed or cost? | Constraint: capped | moment | Users are surprised when data runs out | Cost before play, plus a daily meter |
| 11 | Shared-phone reading | Is the phone home in the evening? | Who is present: child alone | usage | The phone is home at a predictable hour | Reminder when the phone is home, stars to the parent |
| 12 | Remittances | Paid in cash or into a bank account? | Pay and frequency: monthly cash-paid workers | job | Cash wages are why they use agents | Neighbourhood cash-in points |
| 13 | Group conversation | Captions or sign language? | Situation: small groups | left-out | Groups fail on who is talking, not on words | Colour-coded speaker labels |
| 14 | Blind commuter | Cane or guide dog? | Vision: no vision | moment | The user cannot hold a phone and a cane | Hands-free audio and haptic cues |
| 15 | Homework help | English or a regional language? | Who is stuck: the child needing a hint | job | A hint is enough to unstick most children | Parent dashboard |
| 16 | Grandparent video calls | Does the grandparent own a smartphone? | Skill: can use a phone, not new apps | job | The barrier is remembering steps, not fear | Simple home screen plus remote set-up |
| 17 | Teen phone use | Is it time or content? | Relationship: conflict-prone pairs | job | Teens accept limits they help set | Shared agreement |
| 18 | Meet, missed meetings | Missed by accident or by choice? | Reason for missing: absent by choice | job | Notes will exist | Personalised digest |
| 19 | Maps, Bengaluru buses | Morning, evening or both? | The commute: evening, standing, long wait | moment | Standing in a crowd means no screen | “Leave now or wait” nudge |
| 20 | Photos, 20,000 photos | Finding, storage or guilt? | Habit: never-sorters | left-out | Deleted photos are recoverable, so people are willing | Monthly keep-or-toss swipe |
| 21 | Gmail newsletters | Read some or none? | Reading behaviour: read some | usage | People trust an automatic rule if they can undo it | Auto-move unread, with undo |
| 22 | Translate, weak network | Weak or absent? | Situation: domestic migrants | usage | Weak signal is worse than none | Automatic offline fallback |
| 23 | YouTube learners | Job, hobby or school? | Intent: goal-driven learners | job | Creators will tag videos by level | Learning path with checkpoints |
| 24 | Alarm, heavy sleepers | Too little sleep or getting up? | Cause: heavy sleepers | moment | A small task at 6am will be accepted | Gradual ramp, then a small action |
| 25 | Class 10 tutor | Which board? | Situation: no coaching | job | Content matches the syllabus exactly | Diagnostic plus daily plan |
| 26 | Clinic calls | Solo doctor or several? | Who answers calls: nobody or the doctor | moment | The assistant handles code-mixed speech | Answering assistant with hand-off |
| 27 | Parent living alone | Emergency or loneliness? | Buyer versus user: the parent’s dignity first | left-out | A few phone signals predict a normal day | Passive signals plus an “I’m fine” tap |
| 28 | Students and credit | Understanding a score or building history? | Credit history: none at all | left-out | Most students have no credit file | Plain explainer plus the existing simulator |
| 29 | Restaurant search | Is the person choosing where to eat, or checking one restaurant they already have in mind? | How the decision is made: the group organiser | job | Diet and price data on places is right often enough to trust. | A filter where the organiser picks the group’s limits from one list and gets three results with a line saying why each fits everyone |
| 30 | The next great feature for Google Search | Do you want a feature for a particular group, or the single biggest opportunity wherever it is? | What the search is for: the decider, for example a first-time buyer of a second-hand smartphone | moment | The checklist items can be ticked from what the person actually read, and are not ticked wrongly. | A decision brief that builds itself from the searches, with a short what-to-check list and ticks only where the pages read really cover the item |
| 31 | Google Maps, the last 100 metres | Is the person on foot, on a two-wheeler, in a car or on public transport? | What the person must find at the end: the visitor who must find the right gate | left-out | Enough visitors go to the same site to build a trustworthy gate marker, and the answers do not expose where anyone lives. | One tap on arrival, “which gate did you use”, that builds a visitor-gate marker from many answers |
| 32 | Alarm clock for a person with a visual impairment | Does the person see nothing at all, or have some sight for large print and bright displays? | How the person wakes and who helps: the blind adult who lives alone | moment | A person will use a separate bedside device even though their phone can set alarms. | A bedside clock with large physical buttons that speaks the time and the set alarm, has a battery backup and needs no phone or internet |
| 33 | Google Drive, finding the file you know you saved | Is the person looking for a file they made themselves, or one that someone shared with them? | How the person remembers the file: the who-and-when-rememberer | usage | Phrases like these can be read correctly from Drive’s owner and date data. | One search box that reads who and when from the typed phrase |
| 34 | Google Calendar, a meeting across time zones | Is the person usually the organiser of the meeting, or an invitee who has to fit it in? | The role in the meeting: the organiser | left-out | Working hours in Calendar are set often enough to be used as the default. | A three-time poll that invitees answer in one tap |
| 35 | Google Photos, sharing event photos with the people in them | Is the person who took most of the photos trying to send them, or a guest trying to get theirs? | The role after the event: the guest | job | Face matching on family photos is right often enough to send to the right person. | An automatic album of “photos of you from this event”, sent only with the photographer’s one tap |
| 36 | Chrome on a shared family laptop | Who shares the laptop, adults, children or both? | What the person is protecting: the adult with private accounts | usage | An adult will tap a single “this is my profile” prompt when they first open Chrome on the laptop. | A one-time prompt on a shared laptop that asks “who is using Chrome” and sets up a separate profile in one tap |
| 37 | Google Pay, a small merchant reconciling the day’s payments | Is the person a one-person shop or a shop with staff who also receive payments? | What the owner needs at closing: the total-checker | moment | The total in the app agrees with the bank’s credit to the paisa. | A “today” card on the home screen with the total, the number of payments and the time of the last one |
| 38 | Google Maps for delivery riders | Does the rider work for one delivery app that gives its own route, or use Maps by themselves? | What goes wrong on a delivery: the lost-in-the-lane rider | left-out | A rider will answer a one-tap question after a delivery, such as “which gate?”. | A one-tap “which gate did you use” after the bike has stopped at the drop point |
| 39 | Google Classroom, a teacher’s marking workload | Is the teacher’s trouble marking, or setting and collecting the work? | What takes the teacher’s time: the repeat-comment writer | job | Similar answers can be grouped correctly often enough to be useful. | A grouping of similar short answers so the teacher writes one comment for each group |
| 40 | YouTube, a creator with few subscribers | Is the creator trying to get their first viewers, or to keep the few they have? | What the creator lacks: the creator who stops after the first dozen videos | usage | New creators quit because they cannot tell what is working. | A weekly plain-language note per creator on what viewers watched, where they left and one thing to try |
| 41 | Google Assistant in a household that mixes languages | Does the person mix languages inside one sentence, or switch language from one sentence to the next? | How the person speaks: the mixer | left-out | The two guesses include the right one often enough. | When unsure, offer two guesses and let the person say “one” or “two” |
| 42 | Google Lens for a farmer with a sick crop | Does the farmer want to know what the problem is, or what to buy and do about it? | Who the farmer asks today: the shop-asker | job | The likely diagnosis agrees with an agriculture expert’s. | A “most likely problem” screen with symptom photos, two possible causes and a line saying how sure the system is |
| 43 | Google Translate between a doctor and a patient | Is the conversation in a clinic with a nurse nearby, or in a place with no help, such as a rural visit? | The part of the visit: the dose and warning | moment | The translations in the list are correct, including numbers and warnings. | A short list of pre-checked dose and warning phrases that the doctor taps and the patient hears and reads |
| 44 | Google Play, a phone that is almost full | Is the person trying to install something new, or taking a photo or video when the phone says it is full? | What the person does when stuck: the deleter | moment | The list can mark “safe to remove” correctly, such as apps unused for 90 days or cached files. | A screen at the failure that shows what to remove, sorted by size and last use, with the exact space it frees |
| 45 | Android for a first-time smartphone user over 55 | Who sets the phone up, the person, a family member or a shop? | What the person wants from the phone: the caller | usage | A family member can set it up in 10 minutes from a link without being in the same room. | A “family home” mode set by the child, with four large faces that start a video call |
| 46 | Google Meet for a rural teacher on a weak network | Does the teacher teach live to students on their own phones, or to a room of students with one shared screen? | What the student loses when the network drops: the voice-loser | moment | Audio-only keeps a student in the lesson through a drop in signal. | When the network is poor, switch the student to audio only and show the last slide |
| 47 | Google Search for a person who types Hindi in English letters | Is the person typing a question to learn something, or a name or a product to find? | What the person is searching for: the health-seeker | left-out | A reviewer can tell reliably which health results are safe. | Read the Roman text as Hindi and show Hindi results with the trusted health panel |
| 48 | Google News, ten minutes in the morning | Does the person want national news, local news or news about their own field? | What they want to be able to say afterwards: the local planner | job | A digest of 8 to 10 items, ending with “that’s all for today”, is accepted as enough. | A digest of up to ten items, ordered by what changes the day, with a clear end |
| 49 | A pill reminder for an older parent who lives alone | Does the person take the same medicines at the same times every day, or does the plan change? | How doses go wrong: the forgetter | job | The parent will respond to a light and a voice from a box on the table. | A four-compartment box with a light and a voice at each dose time and a sensor that notes the lid opening |
| 50 | A smart doorbell for a working couple in an apartment | Is it an apartment with a gate guard who calls up, or one where visitors come to the door unannounced? | What they need at the door: the delivery-misser | left-out | A society will allow a camera that records only the door and no corridor. | A doorbell with a camera that sees only the doorstep, rings the phone and offers three spoken replies |
| 51 | A reading device for a seven-year-old in a village school | Does the child know the letters but not yet read words, or not know the letters at all? | Where the child is stuck: the word-joiner | left-out | The device can tell right from wrong reading aloud in Hindi for a child’s voice. | A solar-charged device with a set of printed cards; the child reads a card aloud and the device says “yes” or plays the right word |
| 52 | A smart air-conditioner controller for a family with a high bill | Is it a split air-conditioner with a remote, or a window unit? | What wastes the electricity: the all-night runner | usage | A family accepts a rise of 1 degree an hour for the first three hours of sleep without waking. | A plug-in controller that raises the set temperature in steps through the night using the air-conditioner’s own remote codes |
| 53 | Audio navigation for a two-wheeler rider | Does the rider keep the phone on a mount, or in a pocket? | Why the rider looks at the phone: the turn-checker | moment | The rider can still hear a horn or an ambulance with the device on. | A small speaker that clips inside the helmet and plays turns at a volume that adjusts to road noise, with a gap that leaves traffic sounds audible |
| 54 | A night monitor for a parent of a newborn | Is the parent trying to hear the baby cry, or to see the baby is breathing? | Why the parent wakes: the crier-hearer | job | A cry detector can tell a cry from a whimper and a sleep sound. | A small unit by the cot that detects a cry and wakes the parent with a light and a sound on a second unit |
| 55 | A watch for a child who walks to tuition alone | Does the child already have a phone, or none? | What the parent needs: the arrival-checker | job | The arrival message is right: it never says “reached” when the child has not. | A simple watch that sends one message when the child reaches the set places, with a call button for three numbers and no location history |
| 56 | A kitchen assistant for a person cooking three dishes | Is the cook following a recipe, or cooking from habit? | What goes wrong while cooking: the timer-mixer | usage | Assistant can guess the dish from what the person is cooking or says, and a one-line question gets the name. | When a second timer is set, the device asks “for what?” once and reads the name when it rings |
| 57 | A deaf person making a call to the bank | Does the person use sign language, written Hindi or English, or lip-reading? | What the call is for: the urgent caller | job | The captions of the bank’s replies are right for the numbers and the words that matter, such as the last four digits. | A call screen with typed quick phrases spoken aloud and live captions of the bank’s replies with the key numbers highlighted |
| 58 | A student with dyslexia reading a textbook on a phone | Is the trouble with reading the letters and words, or with keeping the place on a long page? | Where the reading breaks: the slow-decoder | left-out | A scanned page can be read aloud in the right order, with the right word highlighted. | Read-aloud with the current word highlighted, over text or scanned pages, with the page unchanged |
| 59 | A wheelchair user finding a step-free route | Is the person travelling on foot and by wheelchair, or using a bus or a cab as well? | What blocks the person: the entrance-blocked | left-out | The answers are right: a place marked step-free has no steps. | A one-tap question after a visit, “was there a step at the entrance?”, with a label once several people agree and a photo confirms |
| 60 | An older person with low vision reading a printed bill | Does the person see large print, or almost nothing? | What the person needs from the bill: the amount-reader | job | The amount and the date are read correctly from a photo taken by a person with poor sight. | A camera button that reads “amount due” and “due date” aloud, then repeats the amount digit by digit and asks “is that right?” |
| 61 | Typing on a phone with a hand tremor | Does the person miss keys, or touch the right key twice? | How the tremor affects typing: the key-misser | usage | A touch correction based on this pattern reduces errors without changing correct touches. | A keyboard that learns a person’s touch offset and shifts the key targets accordingly, with no change to what is shown |
| 62 | A colour-blind colleague reading a status chart | Does the person confuse red and green, or blue and yellow? | How the chart is read: the status-reader | usage | The symbols do not make the chart look worse to other people. | Add a small symbol to each cell when a rule uses red, amber or green, on by default and easy to turn off |
| 63 | Maps for an autistic adult who avoids loud and crowded places | Is the person choosing a place to visit, or planning a time of day? | What the person needs to know: the crowd-avoider | job | The popular-times data predicts a quiet hour correctly. | A “quiet hours” line on a place, drawn from popular-times data, with a note on how sure it is |
| 64 | Voice typing for a person who cannot use a keyboard | Does the person have no use of their hands, or limited use? | Where the time goes: the editor | job | The command is understood correctly in English and in Hindi. | A spoken edit command that names the word and the paragraph, and shows the change for the person to confirm |
| 65 | A train ticket payment that went through and no ticket | Is the person booking days ahead, or in the last hour before travel? | What the person needs to know: the status-seeker | moment | The payment app can receive the booking status in under a minute from the booking site. | A status card on the payment with three states, booked, pending and failed, each with one line on the money |
| 66 | A scam text about a power cut for an older person | Does the message ask the person to call a number, to click a link or to install an app? | How the person responds to the message: the believer | moment | The label appears on scam messages and not on real notices from the board. | A label on messages that threaten a cut, with a button “see my real due date” that opens the linked bill |
| 67 | A parent searching for a school and its admission dates | Is the parent looking for a private school, a government school or both? | What the parent needs first: the date-seeker | left-out | The dates shown are correct. | A school-owned “admissions” line on the place card, filled by the school in a short form and checked against its notice |
| 68 | Maps for a woman travelling alone at night | Is she travelling by cab or auto, by public transport or on foot? | What she needs on the trip: the one who wants someone to know | usage | The system can tell a trip that has stopped for an unusual reason from a normal stop. | A prompt at the start of a night trip to share it with one saved contact, and a check-in “are you OK?” if the trip stops for more than 10 minutes off the route |
| 69 | Keeping a child’s vaccination record | Does the parent have a paper card from the clinic, or a record in an app? | What the parent loses: the forgetter | usage | The photo can be read correctly: the vaccine names and the dates. | Scan the card once, show each line for the parent to confirm, and set reminders from the national schedule |
| 70 | A first-time renter checking if a flat listing is real | Is the person searching on a listing site, in a broker’s chat or in a local group? | Where the fraud happens: the fake-listing victim | left-out | A warning at the payment does not stop renters of real flats from paying after a visit. | At the payment screen, when the payee is new and the person has not marked “visited”, a warning with a three-point checklist |
| 71 | Visiting a government office to get a document | Is the document a birth certificate, a ration card, a licence or something else? | What goes wrong before a visit: the wrong-document bringer | job | The list on the card matches what the office really accepts. | A card for the office with the document list from the official notice, the date of the notice and the hours, with a “this is wrong” tap |
| 72 | Agreeing an auto-rickshaw fare | Is the meter used, or is the fare negotiated? | Whose problem it is: the rider who does not know | left-out | A driver will accept a reference range shown on the rider’s phone as long as it includes the night charge. | A “fare range” on the route, “about Rs 140 to Rs 170 by meter, including the night charge”, visible to the rider and shareable to the driver |
| 73 | An AI helper for a parent who cannot follow the child’s maths | Does the parent want the answer, or to understand the method well enough to explain it? | What the parent wants to do: the method-seeker | job | The explanation is mathematically right and uses the method in the textbook. | Photograph the problem, get a four-step explanation in the parent’s language using the textbook’s method, and a similar problem to try |
| 74 | An AI helper for a shop owner answering customer messages | Are the messages about prices and stock, about orders, or about complaints? | What the owner spends time on: the repeat-answerer | usage | The suggested reply has the right price and size from the catalogue. | A suggested reply, built from the owner’s sheet and shown with the source line, that the owner taps to send |
| 75 | Meeting notes that name who will do what | Is the person who needs the notes the organiser, a participant or someone who missed the meeting? | What the person does with the meeting afterwards: the organiser | job | Owners and dates are assigned correctly from what was said. | A list of tasks, each with the owner and the date and the exact words and time in the recording, which the lead edits and sends |
| 76 | An AI trip plan for a family with an elder and two children | Who decides the plan, one person or the whole family? | What the planner struggles with: the fitter | job | Each stop is open on the day and reachable in the time shown. | A plan built from the family’s limits, with each stop checked against Maps for hours and travel, shown with “checked on 12 Dec” |
| 77 | Summarising a long email thread for a manager | Is the manager added to decide something, to approve something or to be informed? | What the manager must get from the thread: the decider | job | The card finds the question and the deadline correctly. | A card on top of the thread with “the question”, “the options”, “the deadline” and a link under each to the message it came from |
| 78 | An AI partner for a job seeker practising spoken English | Does the person understand English but freeze when speaking, or lack the words? | Why the person does not speak: the freezer | usage | The corrections are right. | A ten-minute daily spoken conversation on topics from job interviews, with a patient wait and one gentle correction at the end |
| 79 | Explaining a blood test report in plain words | Does the person want to know what the numbers mean, or whether they are ill? | What the person wants from the report: the preparer | moment | The explanation never says or suggests a diagnosis, and gets each range right. | For each value, the plain meaning, whether it is inside or outside the lab’s range and a question for the doctor, with a line “I cannot say whether you are ill” |
| 80 | Explaining a tax notice to a small business owner | Does the owner want to know what the notice says, or what to do about it? | What the owner is afraid of: the deadline-fearer | job | The due date and the amount are read correctly from notices of different layouts. | Upload the notice, get five lines in plain words with the due date, the amount and “what the notice asks”, with the date highlighted on the notice itself |

One primary gap type is shown per row, and Examples 29 to 80 were added on Dec 28. Example 18 also has left-out gaps (notes off, Hindi not covered) and example 22 also has a moment gap (the minutes while online translation hangs).

### What the table teaches

**Count the gap types.** From the table: 12 job gaps, 7 moment gaps, 6 left-out gaps and 3 usage gaps in Examples 1 to 28. Examples 29 to 80 add 18 job gaps, 10 moment gaps, 12 left-out gaps and 12 usage gaps, so across all 80 there are 30 job gaps, 17 moment gaps, 18 left-out gaps and 15 usage gaps. A job gap means the product does the job it was built for, and the person has a different job. This is why, when you are stuck at gate 6, the first question to try is: “What job is this person actually trying to get done, and which job does the existing product do?”

**Notice what the swap-test questions have in common.** None asks “which city” or “which company” or “how big”. Each asks about something that would change the build: speed versus cost (10), weak versus absent (22), captions versus sign language (13), accident versus choice (18). If your question’s two answers lead to the same design, it fails the swap test and you drop it.

**Notice that the segment rule changes with the problem.** It is the reason people fail (6, 9), the situation (13, 22, 25), the constraint (2, 10), or the relationship (17). You do not pick the rule from a list. You ask, “what do people in this problem differ on, that changes what they need?” The answer is the rule.

**Notice how often the weakest premise is about the user’s body, hands, or habits, and not about technology.** Hands (14), a seat (19), counter time (7), a task at 6am (24), a trust to undo (21). Technology premises such as code-mixed speech (26) and syllabus accuracy (25) lead mainly in the AI questions. In a non-AI question, test the human premise first.

## Examples 29 to 32: Google’s own sample questions

Google’s 2023 guide names four product-insights questions for the phone round: improve restaurant search, build the next great feature for Google Search, improve Google Maps, and design an alarm clock for a person with a visual impairment. Each is walked through all nine gates, then two parts that are new in this document: why each choice was made over the others, and the follow-ups an interviewer could ask, with answers. Product facts are labelled \[not checked\] or “as far as I know”; every number is a guess with a reason.

### Example 29: Restaurant search

**Prompt.** How would you improve restaurant search? (Google’s own sample question for the product-insights part of the phone round.)

**What this example teaches.** How to improve a search product by finding the need that one search box cannot hold, here a group that has to agree.

**Gate 1, name the type.** “This is an improve question: restaurant search already exists and millions of people use it, so I will first find who it still fails, then design only for them.” Naming it tells the interviewer you will check what exists before you invent, which is the first thing Google’s own guide asks for.

**Gate 2, clarify.** Ask two things. First: Is the person choosing where to eat, or checking one restaurant they already have in mind? Choosing needs a short list that fits; checking needs facts such as hours and menu. Those are two different products, so the swap test passes. Second: Is the person searching alone or deciding for a group? A group needs one place that fits everyone’s limits; one person needs the best match for themselves. That changes the whole design, so it passes too. You skip which city, because the design is the same in any large city, and I can say what changes later.

**Gate 3, assumptions as questions.** “I’ll assume an evening search on a phone in a large Indian city, from Google Search or Maps, for a meal out. Tell me if that is wrong.” Four more questions saved, and the interviewer now holds a lever to correct you.

**Gate 4, segment and choose.** Split by how the decision is made: the solo quick eater (wants the nearest good open place in a minute); the group organiser (has to find one place that fits several people’s limits such as vegetarian, a budget and a distance); the occasion planner (wants a table booked for a birthday or a business dinner). Need-difference test: the quick eater needs speed, the organiser needs limits merged, the planner needs booking and confidence. Three groups, three different builds, so the split is real. A split by age would give three groups who all want a place that is open. You choose the group organiser. I say three reasons aloud: the pain is strongest, because one search box takes one person’s wish and the organiser has to argue the rest out in a chat; they are underserved, because search is built for one person’s query; and Google already holds the place data, so it has a real advantage. The quick eater is mostly served already, and the occasion planner needs booking partners I have not earned yet.

**Gate 5, goal.** “A person organising a meal for a group finds one restaurant that everyone can accept, without a long chat thread. Google gains more use of Search and Maps at the moment people decide, and a reason for group members to open Google results too.” Three-features test: a shared shortlist, a filter that merges everyone’s limits or a one-line summary of why a place fits everyone could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Search and Maps let you filter by rating, price, cuisine and open now, and let you save places to a list and share the list. I am not sure whether friends can vote on a shared list, so I will assume they can add places but that nothing merges everyone’s limits. Gap test: is the problem already solved for the organiser? Half. Sharing places is solved; finding a place that fits all limits at once is not. That is a job gap: the product solves a neighbouring job, sharing a place, not the one the organiser is doing, which is satisfying several people.

**Gate 7, premises and tests.** (1) Groups argue about limits more than about taste. Test: Ask eight people about the last group meal they planned and what the argument was. (2) The organiser will pick limits from one short list instead of typing messages. Test: Show a mock with six choices to ten organisers and watch whether they finish. (3) Diet and price data on places is right often enough to trust. Test: Take 30 restaurants and compare the tags with their menus; it passes if at least 27 match. The weakest is the third. If the diet tags are wrong, a vegetarian friend is sent to a place with nothing for them, and that is worse than no filter. I test it first.

**Gate 8, options and choice.** Option A is a shared shortlist that friends vote on. Option B is a filter where the organiser picks the group’s limits from one list and gets three results with a line saying why each fits everyone. Option C is a single “decide for us” pick with no list. Choose B. It needs only the organiser to act, and the data check tests the weakest premise inside a week. A depends on every friend answering, which they often do not, so it comes second as the way to confirm the final choice. C removes the reason, and at a social moment people want to see why a place was picked.

**Gate 8, version one and what it gives up.** In: one optional “eating with a group” chip on a “restaurants near me” search, where the organiser picks up to three limits from a fixed list (vegetarian, Jain, halal, a price band, within a distance) and sees three results, each with one line such as “fits: vegetarian, under Rs 600 a head, 4 km”. Out for now: voting, inviting friends, booking, parking and noise level. It gives up the friends’ own say and the booking step; I accept that because the organiser is the person in pain, and merging the limits is the part that tests the weakest premise without needing anyone else to act.

**Gate 9, metric, guardrail, direction check.** Metric: the share of group searches that end in one chosen result with no new search soon after. It stands in for “everyone accepted”, and it misses whether the friends liked the meal, so I add a one-tap “did everyone eat well” on a small sample. Guardrail: a person with a food rule sent to a place that cannot serve them. Direction check: “Does focusing on the person who organises a group meal work for you, or should I look at the solo diner who wants the best place fast?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add more filters, better photos and a smarter ranking.” That is a list of features for nobody in particular; it never says who still fails today.

**Compare with.** Example 4 (roommates and shared expenses, another group that must agree) and Example 5 (finding the right doctor, a search where a wrong result has a cost).

### Example 30: The next great feature for Google Search

**Prompt.** If you were to build the next great feature for Google Search, what would it be? (Google’s own sample question for the product-insights part of the phone round.)

**What this example teaches.** How to answer an open “what would you build” question: pick a person with a costly decision first, and let the feature come out of the gap, not out of a favourite idea.

**Gate 1, name the type.** “This is an improve question with a new-feature twist: Search already does a great deal, so I will first find who it still fails, and only then say what to build.” Saying both parts tells the interviewer you will not start from a clever idea; you will start from a person and a gap.

**Gate 2, clarify.** Ask two things. First: Do you want a feature for a particular group, or the single biggest opportunity wherever it is? A particular group means I design for them; the biggest opportunity means I first pick a group myself and say why. Either way the next step changes, so it passes. Second: Is the feature meant to help people find better answers, or to make Search earn more? Better answers points me at the person’s problem; earning more points me at the business. I will lead with the person and show Google’s gain at the end, unless you tell me otherwise. You skip which device, because the idea works on a phone or a laptop and I can note any difference at the end.

**Gate 3, assumptions as questions.** “I’ll assume a search on a phone in India, in English or Hindi, for something the person has to decide, not just look up. Tell me if that is wrong.” Choosing “a decision, not a lookup” is itself a bet, so say it aloud and let the interviewer correct it.

**Gate 4, segment and choose.** Split by what the search is for: the looker-up (wants a fact, one answer, done in seconds); the learner (wants to understand a topic over a few sessions); the decider (has to choose and pay for something over several days, and searches again and again). Need-difference test: the looker-up needs one answer, the learner needs an order to read things in, the decider needs comparison and a way to know they are ready. Three groups, three different builds, so the split is real. You choose the decider, for example a first-time buyer of a second-hand smartphone. I say three reasons aloud: a mistake costs real money, which is the strongest pain of the three; they search several times over days, so there is a trail to build on; and Google sees the searches and the shopping results, so it has an advantage. The looker-up is already well served, and the learner is a second step with a different design.

**Gate 5, goal.** “A first-time buyer of a second-hand smartphone buys one with confidence, knowing what to check and what they have already checked. Google gains a reason for the person to come back to Search during the whole decision and not only at the start, and a trusted place at the moment of buying.” Three-features test: a “where you left off” card, a self-building checklist or a share-for-a-second-opinion link could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Search returns pages and videos for each query, shows shopping results, and keeps a search history the person can open. I am not sure whether Search joins several searches into one piece of research, so I will assume it does not and that the person assembles the checklist alone. Gap test: is the problem already solved for this buyer? Partly. Each search is answered well; the research as a whole is not helped. That is a moment gap: the information exists, but not in one place at the moment the person has to decide whether they are ready to pay.

**Gate 7, premises and tests.** (1) Buyers search several times over several days before paying. Test: Ask eight recent buyers how many times they searched and over how many days. (2) People will let Search use their earlier searches, with a clear opt-in. Test: Show a mock with the opt-in wording to ten people and count how many accept. (3) The checklist items can be ticked from what the person actually read, and are not ticked wrongly. Test: Take 20 research trails and check each tick by hand against the pages read; it passes if at most 1 in 20 ticks is wrong. The weakest is the third. A wrong tick says “battery checked” when the person only saw a page that mentions batteries, and false comfort is worse than no checklist. I test it first.

**Gate 8, options and choice.** Option A is a “where you left off” card that lists what the person looked at before. Option B is a decision brief that builds itself from the searches, with a short what-to-check list and ticks only where the pages read really cover the item. Option C is a link to share the research with a relative for a second opinion. Choose B. It reduces the real work, which is assembling the checklist, and it rests on the person’s own searches. A only reminds and saves little effort. C depends on someone else answering and does not help the person decide alone. A can ship inside B later and C follows once people have a brief worth sharing.

**Gate 8, version one and what it gives up.** In: for used smartphones only, after three or more searches in a week by a person who has opted in, one card on the results page with the models looked at, the price range seen and a six-item what-to-check list (battery health, whether the phone is reported lost, the bill, warranty, screen, seller), ticked only when a page the person read covers the item. Out for now: other products, price tracking, seller checks and buying inside Search. It gives up every other category and any help with spotting a dishonest seller; I accept that because one narrow category is enough to learn whether people use a brief at all, and a checklist needs no new data.

**Gate 9, metric, guardrail, direction check.** Metric: the share of buyers who report buying a phone with no problem in 14 days. It stands in for “bought with confidence”; it misses people who did not answer, so I also watch the response rate. Guardrail: a buyer given false comfort by a wrong tick. Direction check: “Does focusing on someone making a big purchase decision work for you, or would you rather I look at people learning a topic over several sessions?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add an AI assistant that answers anything.” That is a feature with no person, no gap and no way to know it worked.

**Compare with.** Example 19 (Maps for bus commuters, one moment found inside a huge product) and Example 20 (Photos, where the user who never organises is the target).

### Example 31: Google Maps, the last 100 metres

**Prompt.** How would you improve Google Maps? (Google’s own sample question for the product-insights part of the phone round.)

**What this example teaches.** How to answer a huge, open improve question by choosing one failing moment, and how to let a product create the data it lacks.

**Gate 1, name the type.** “This is an improve question about a huge product, so I will not list features; I will find one moment where Maps still lets a person down and design only for that.” Maps has more features than anyone can list, so naming the type and the plan stops you from wandering.

**Gate 2, clarify.** Ask two things. First: Is the person on foot, on a two-wheeler, in a car or on public transport? The mode decides where the trip goes wrong: a driver loses time on the road, a walker on the last stretch. Different modes, different builds, so it passes. Second: Is the trouble at the start, in the middle or at the arrival? Start means choosing a route, middle means traffic and turns, arrival means finding the door. Three different products, so it passes. You skip which operating system, because the problem and the idea are the same on any phone.

**Gate 3, assumptions as questions.** “I’ll assume a first-time visitor to a large site in Bengaluru who arrives by car or auto and is already close to the pin. Tell me if that is wrong.” “Arrival” is a bet. If the interviewer redirects you to the middle of the trip, redo only gates 4 onward.

**Gate 4, segment and choose.** Split by what the person must find at the end: a gate or entrance (the visitor to a hospital, tech park, college or large apartment complex who must find the right gate); a place inside a campus (the person who has reached the site and must find one building or floor); a place to stop (the driver who needs somewhere to park or be dropped). Need-difference test: the gate needs an entrance marker, the inside place needs indoor guidance, the parking spot needs live space data. Three groups, three different builds, so the split is real. You choose the visitor who must find the right gate. I say three reasons aloud: the failure is plain, because the blue dot reaches the pin and the person is still on the wrong side of a long wall; it happens on every first visit, so the pain is frequent; and I can measure it as the time from being near the pin to being at the right gate. Indoor guidance needs maps I do not have yet, and parking needs live data I do not have.

**Gate 5, goal.** “A first-time visitor to a large site reaches the right entrance without circling the compound or phoning someone for directions. Google gains more trust in Maps at the last step of the trip, and richer place data that every later visitor benefits from.” Three-features test: an entrance marker on the map, a short “use Gate 2 for visitors” note or a photo of the gate could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps shows a pin for a site, can show entrances for some places, has indoor maps for some airports and malls, and has Live View walking arrows in some areas. I am not sure how many hospitals, campuses and complexes in Bengaluru have an entrance marked, so I will assume most do not. Gap test: is the problem already solved for this visitor? For a few big places, yes. For most, no. That is a left-out gap: the product works, but not for these sites, because nobody has told Maps which gate is for visitors.

**Gate 7, premises and tests.** (1) Visitors often arrive at the wrong gate of a big site. Test: Ask eight people when they last went to a hospital or tech park for the first time and which gate they reached. (2) A visitor will answer one question on arrival, such as “which gate did you use”, with one tap. Test: Show a mock of the question to ten people and count the answers. (3) Enough visitors go to the same site to build a trustworthy gate marker, and the answers do not expose where anyone lives. Test: Look at visit counts for 20 public sites; it passes if each has at least 30 visits in a month, and I would only ever mark public sites, never homes. The weakest is the third, for two reasons. If too few people visit a site, the marker is a guess; and if the markers ever reveal where a private person lives, the feature does harm. So the first version covers only public sites with many visits. I test it first.

**Gate 8, options and choice.** Option A is one tap on arrival, “which gate did you use”, that builds a visitor-gate marker from many answers. Option B is a camera-based arrow, Live View, that points at the door once you are close. Option C is a “meet me at this gate” link, with a photo, that the host sends to a visitor. Choose A. It creates the data Maps lacks, costs the person one tap, and every later visitor benefits. B needs imagery and a signal that I cannot assume at every site. C helps only when a host exists and remembers to send it, so it is a good second step for homes but not for hospitals or tech parks.

**Gate 8, version one and what it gives up.** In: for public sites with many visits (hospitals, tech parks, colleges, malls), one tap on arrival asking “which gate did you use”, and from many answers one “visitor entrance” marker shown to the next visitor once at least 30 people have agreed. Out for now: private homes, indoor guidance, parking, camera arrows and host links. It gives up private homes, the inside of the site and the host’s own link; I accept that because public sites are where the failure is common and the safety risk is lowest, and the one-tap question tests whether people will contribute at all.

**Gate 9, metric, guardrail, direction check.** Metric: the median time from being near the pin to being at the right gate. A site with a marker should be faster; a marker nobody uses would not move it. Guardrail: a private person’s home or a resident’s entrance exposed by the crowd data. Direction check: “Does focusing on the last stretch to the right gate work for you, or would you rather I look at route choice or traffic in the middle of the trip?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add more map layers, better traffic and AR everywhere.” It lists features of a huge product and never says which moment fails.

**Compare with.** Example 19 (Maps for bus commuters, a different moment) and Example 3 (parking, where the data has to come from somewhere).

### Example 32: Alarm clock for a person with a visual impairment

**Prompt.** Design an alarm clock for a person with a visual impairment. (Google’s own sample question for the product-insights part of the phone round.)

**What this example teaches.** How to handle a device question: who uses it and who buys it, what the hardware costs, and what the device can do that a phone app cannot.

**Gate 1, name the type.** “This is a design-for-a-user question about a physical device, so before I design I will check who uses it, who buys it, what it costs and whether a phone app already does the job.” Saying “device” tells the interviewer you know the extra checks that come with hardware, which is where most answers go wrong.

**Gate 2, clarify.** Ask two things. First: Does the person see nothing at all, or have some sight for large print and bright displays? Someone who sees nothing needs sound and touch for everything; someone with low vision can use a large high-contrast display. Two different builds, so it passes. Second: Do you mean a physical clock, or an alarm feature on a phone? A physical clock means I design hardware and cost it; a phone feature means I improve what exists. The answer changes the whole plan, so it passes. You skip the person’s age, because the design is the same for a young or an older person with the same level of sight.

**Gate 3, assumptions as questions.** “I’ll assume a physical bedside clock for a person who cannot see a display, who lives with a smartphone they use through a screen reader, and who is the one who buys it or has it bought by family. Tell me if that is wrong.” Because the prompt says clock, assume it is a physical product and say you checked, which is the device rule in gate 9.

**Gate 4, segment and choose.** Split by how the person wakes and who helps: a blind adult who lives alone and is confident with a phone (needs certainty that the alarm will ring and that it is set); an older person who has lost sight with age and is less sure with technology (needs very few controls and a family member who can help); a student in a hostel who is blind (needs a quiet alarm that does not wake others and a way to set it in seconds). Need-difference test: the first needs certainty, the second needs simplicity and family help, the third needs a quiet or vibrating alarm. Three groups, three different builds, so the split is real. You choose the blind adult who lives alone. I say three reasons aloud: a missed alarm can cost a job or a medicine dose, and nobody else is there to wake them; the gap is sharp, because they cannot glance at a display to check that the alarm is set; and I can measure it by how often the alarm is dismissed on time. The older person and the student come next, and I will say what each gets.

**Gate 5, goal.** “A blind adult living alone wakes at the time they chose, and knows without any doubt that tomorrow’s alarm is set. Google gains trust in its accessibility work, and a device that could later connect to Assistant and Nest for people who want that.” Three-features test: a clock that speaks the time and the set alarm on a button press, a phone feature that reads out tomorrow’s alarms at bedtime or a vibrating band could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, phones have screen readers and voice assistants that can set and read alarms, and smart speakers can set alarms by voice if they are on Wi-Fi. I am not sure how reliably these work when the phone is on silent, the battery is low or the room is noisy, so I will assume the main failures are doubt about whether the alarm is set and a dead or silent phone. Gap test: is the problem already solved for this person? Mostly yes, if the phone is charged, on and not silent. The gap is the night: the person cannot check by looking, and one silent or dead phone costs them the morning. That is a moment gap: the tool exists but fails at exactly the moment the person depends on it.

**Gate 7, premises and tests.** (1) The worry is certainty, not sound: “is it really set”. Test: Ask eight blind adults what they do the night before an important wake-up. (2) A person will use a separate bedside device even though their phone can set alarms. Test: Show a prototype or a mock to ten people and ask whether they would keep it by the bed. (3) Large tactile buttons and spoken confirmation are enough to set an alarm in under 10 seconds without any app. Test: Time ten people setting an alarm on a cardboard prototype; it passes if at least 8 finish in 10 seconds. The weakest is the second. If people prefer to trust their phone, a second device is clutter. I test it first.

**Gate 8, options and choice.** Option A is a bedside clock with large physical buttons that speaks the time and the set alarm, has a battery backup and needs no phone or internet. Option B is a phone feature that reads out tomorrow’s alarms when the phone goes on charge at night. Option C is a wristband that wakes the person by vibration. Choose A. It is the only option that works when the phone is dead, silent or on a different surface, and it answers the doubt directly with a spoken “alarm set for 6:30”. B is free and good, and it is a second step because it depends on the phone being charged and on. C is quiet and useful, but it serves a smaller group and is a wearable the person must remember to put on.

**Gate 8, version one and what it gives up.** In: a bedside clock about the size of a book, with four large physical buttons (time, set, alarm on or off, snooze), a spoken time and alarm on a button press, a loud alarm with a battery backup for power cuts, and no screen, app or internet. Out for now: Wi-Fi, Assistant voice, a phone app, family remote setting and vibration. It gives up any smart feature and any way for a family member to set it from afar; I accept that because the pain is certainty, and every extra feature is another thing that can fail without anyone seeing it.

**Gate 9, metric, guardrail, direction check.** Metric: the share of alarms dismissed within 5 minutes of ringing. The same people serve as their own comparison, and it misses people who wake before the alarm, which is harmless. Guardrail: an alarm that was set but never rang, while the clock said it was set. Direction check: “Does focusing on a blind adult who lives alone work for you, or should I look at an older person whose family would buy and set up the clock?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a smart alarm app with a high-contrast screen and voice control.” That ignores that the person cannot see a screen, never says who buys it, and does not ask whether a physical product is meant.

**Compare with.** Example 14 (a blind person boarding a bus, another accessibility design) and Example 13 (a hard-of-hearing person in a group conversation).

## Examples 33 to 40: improving more Google products

Eight more improve questions on products people use every day: Drive, Calendar, Photos, Chrome, Google Pay for merchants, Maps for delivery riders, Classroom and YouTube. In each, the first job is to find who the product still fails, because as far as I know the obvious features already exist.

### Example 33: Google Drive, finding the file you know you saved

**Prompt.** How would you improve Google Drive?

**What this example teaches.** How to turn a vague “improve” prompt into one failing moment, and how to spot a usage gap, where a tool exists but people do not use it.

**Gate 1, name the type.** “This is an improve question about a product people use daily, so I will find one moment where it still fails and design only for that, not list features.” Naming the type and the plan stops a huge product from pulling you into a feature list.

**Gate 2, clarify.** Ask two things. First: Is the person looking for a file they made themselves, or one that someone shared with them? Their own files can be recalled by content; shared files are usually remembered by person and time. Different clues, different builds, so it passes. Second: Does the person remember the file’s name, or only what was in it or who sent it? A remembered name is solved by name search; a remembered sender or date needs another way in. The answer changes the build, so it passes. You skip which device, because the problem is the same on a laptop or a phone and I can note differences later.

**Gate 3, assumptions as questions.** “I’ll assume a working professional in India on a laptop with over 2,000 files, most of them shared by colleagues. Tell me if that is wrong.” “Most files are shared” is a bet; saying it aloud lets the interviewer correct it cheaply.

**Gate 4, segment and choose.** Split by how the person remembers the file: the name-rememberer (knows the name and wants it in a second); the content-rememberer (remembers something inside the file but not its name); the who-and-when-rememberer (remembers that a colleague sent it around a festival or a deadline). Need-difference test: the first needs fast name matching, the second needs search inside files, the third needs search by person and date. Three groups, three builds, so the split is real. You choose the who-and-when-rememberer. I say three reasons aloud: most work files are shared with a person, and names such as “Copy of final v3” are useless, so this group fails most often; Drive already knows who shared each file and when, so the data exists; and I can measure it as searches that end in an open. Name search is mostly solved, and content search is a harder second step.

**Gate 5, goal.** “A person who remembers who shared a file and roughly when finds it in one search, without opening several wrong files. Google gains more daily use of Drive search and fewer people falling back to scrolling or asking colleagues to resend.” Three-features test: a search box that reads “from Priya last month”, a “shared with me” view grouped by person or an automatic better file name could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Drive search matches names and words inside files, and lets you filter by owner, type and date through a menu. I am not sure how many people use the filters, so I will assume few do. Gap test: is the problem already solved for this person? The tools exist but hide behind a menu. That is a usage gap: the product can do it, and people do not find or use it at the moment they are stuck.

**Gate 7, premises and tests.** (1) People remember who and when better than names. Test: Ask eight colleagues how they last found a shared file and what they remembered. (2) People will type a natural phrase such as “budget sheet from Priya last month”. Test: Show ten people a mock search box and collect the phrases they type. (3) Phrases like these can be read correctly from Drive’s owner and date data. Test: Run 30 collected phrases through a prototype; it passes if at least 26 put the right file in the top three results. The weakest is the third. If the reading is often wrong, the person sees confident wrong files and stops trusting search. I test it first.

**Gate 8, options and choice.** Option A is one search box that reads who and when from the typed phrase. Option B is a “recently shared with me” view grouped by person. Option C is a prompt at upload time that suggests a clearer file name. Choose A. It meets people where they already are, in the search box, and the phrase test checks the weakest premise in a week. B helps only when the person opens that view, so it is a good fallback. C fixes names for the future but does nothing for the 2,000 files already saved.

**Gate 8, version one and what it gives up.** In: in the existing search box, phrases with a person’s name and a time word (“from Priya last month”, “sent by Rahul in March”) are read as filters, and up to five results show a line such as “shared by Priya, 12 Nov”. Out for now: search inside file content, voice, renaming and the filter menu redesign. It gives up people who remember only what was inside the file; I accept that because shared files are most of the failures and who and when is the cheapest clue to read correctly.

**Gate 9, metric, guardrail, direction check.** Metric: the share of searches that end in an open from the top three with no repeat search soon after. It stands in for “found it”; it misses a person who gave up and left, so I also watch searches with no open. Guardrail: a person who opens or sends a wrong file because the result looked confident. Direction check: “Does focusing on people who remember who shared the file work for you, or should I look at people who only remember what was inside it?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add AI search and a nicer interface.” It names no person, no moment and no way to tell it worked.

**Compare with.** Example 20 (Photos, another huge collection people cannot find things in) and Example 21 (Gmail newsletters, another overload problem).

### Example 34: Google Calendar, a meeting across time zones

**Prompt.** How would you improve Google Calendar for people who schedule meetings across time zones?

**What this example teaches.** How a coordination problem splits into the person who organises and the people who must say yes, and why the organiser is usually the first user.

**Gate 1, name the type.** “This is an improve question for a group job, scheduling, so I will check who organises, who must agree and where the process breaks before I design.” Saying “group job” tells the interviewer you will look at who is in pain, not only at the screen.

**Gate 2, clarify.** Ask two things. First: Is the person usually the organiser of the meeting, or an invitee who has to fit it in? The organiser needs a time that works for everyone; the invitee needs to see the clash. Two different pains, so it passes. Second: How many people and how many time zones, a small team or a large call? Three people in two zones can be settled by chat; ten people in four zones cannot. The size changes the design, so it passes. You skip the meeting tool used, because the scheduling problem is the same whatever the call link is.

**Gate 3, assumptions as questions.** “I’ll assume a team lead in Bengaluru who organises weekly calls with five to eight people in India, Europe and the US. Tell me if that is wrong.” Naming the size of the team gives every later number a place to stand.

**Gate 4, segment and choose.** Split by the role in the meeting: the organiser (needs one time that works for all and wants to stop the chat thread); the invitee in a far zone (sees a call at an odd hour and has to say no or suffer); the person with a packed calendar (has no free slot in common and needs someone to give way). Need-difference test: the organiser needs a suggestion, the far-zone invitee needs a fair rotation, the packed person needs a way to move something. Three groups, three builds, so the split is real. You choose the organiser. I say three reasons aloud: the organiser starts the process, so a fix there changes the outcome for everyone; the organiser pays in a long chat thread, so the pain is clear; and I can measure it as messages before a time is agreed. The far-zone invitee is a fairness problem I can handle as a rule inside the same feature.

**Gate 5, goal.** “A person organising a call across time zones gets a time that works for everyone, in one step, without a chat thread. Google gains more meetings created in Calendar, and a reason for invitees to keep their working hours in it.” Three-features test: a suggested-times picker, a poll the invitees answer in one tap or an automatic rotation of the inconvenient hour could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Calendar shows each person’s free and busy time if they share it, has a “find a time” view, and lets people set working hours. I am not sure how many people set working hours or how often the view shows people outside the company as free or busy, so I will assume many invitees show no information. Gap test: is the problem already solved for the organiser? Partly, for people inside one company who share calendars. For invitees without shared data it is not. That is a left-out gap: the tool works for people it has data on, and fails for the rest.

**Gate 7, premises and tests.** (1) Organisers spend more effort on chat than on the call itself. Test: Ask eight organisers how many messages their last cross-zone scheduling took. (2) Invitees will answer a one-tap poll of three proposed times. Test: Send a mock poll to ten invitees and count answers within a day. (3) Working hours in Calendar are set often enough to be used as the default. Test: Check 50 sample calendars; it passes if at least 30 have working hours set. The weakest is the third. If most people have no working hours set, the suggestions fall back on guesses at the 9 to 6 of the organiser’s own zone. I test it first.

**Gate 8, options and choice.** Option A is a suggested-times picker that uses everyone’s known working hours. Option B is a three-time poll that invitees answer in one tap. Option C is a rotation rule that spreads the inconvenient hour fairly across weeks. Choose B. It works for invitees who share no data, which is the left-out group, and it replaces the chat thread with one tap. A depends on working hours being set, the weakest premise, so it becomes B’s way to pick the three times. C is a fairness feature that needs history to exist first.

**Gate 8, version one and what it gives up.** In: when the organiser adds invitees from more than one time zone, Calendar proposes three times, shows each person’s local time next to each one, and sends a one-tap poll; the most agreed time is booked. Out for now: rotation, automatic rescheduling, outside-company availability sharing and a mobile redesign. It gives up any fairness rule across weeks, and fully automatic booking; I accept that because the first job is to end the chat thread, and the poll tests whether people answer at all.

**Gate 9, metric, guardrail, direction check.** Metric: the share of cross-zone meetings booked within 24 hours. It stands in for “settled without a thread”, and it misses a meeting booked fast at a bad hour, so I add the number of invitees who decline after booking. Guardrail: a far-zone invitee pushed into a middle-of-the-night slot every week. Direction check: “Does focusing on the organiser who has to settle a time work for you, or should I look at the invitee who keeps getting the late hour?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a dark mode and an AI that books everything.” It never says who is in pain or what would change.

**Compare with.** Example 4 (roommates and shared expenses, a group that must agree) and Example 18 (Meet missed meetings, another meeting-time problem).

### Example 35: Google Photos, sharing event photos with the people in them

**Prompt.** How would you improve how people share photos in Google Photos after a family event?

**What this example teaches.** How to separate a sharing job from an organising job, and how consent changes the guardrail.

**Gate 1, name the type.** “This is an improve question about sharing, not storing, so I will look at who holds the photos after an event and who still does not have them.” Photos already has storage and search covered, so naming “sharing” keeps you off the ground Example 20 already covers.

**Gate 2, clarify.** Ask two things. First: Is the person who took most of the photos trying to send them, or a guest trying to get theirs? The photographer needs an easy send; the guest needs an easy ask. Two different people, so it passes. Second: Is the event small, like a family lunch, or large, like a wedding? A lunch has ten photos and four people; a wedding has two thousand and many photographers. The scale changes the design, so it passes. You skip the phone brand, because the idea is the same on any phone.

**Gate 3, assumptions as questions.** “I’ll assume a family event of about 30 people in India, where three or four people took photos and the rest want copies. Tell me if that is wrong.” Say the size aloud; a family event and a wedding need different answers.

**Gate 4, segment and choose.** Split by the role after the event: the main photographer (holds 300 photos and spends a day sending them in chat); the guest (wants the photos they are in and does not know who has them); the pooling family (three people took photos and nobody has them all in one place). Need-difference test: the photographer needs a quick send, the guest needs only their own photos, the pooling family needs one shared album. Three groups, three builds, so the split is real. You choose the guest. I say three reasons aloud: the guest is the one who does not get the photos, so the failure ends with them; the photographer’s effort is a cost, but the guest’s missing photos is the actual result; and I can measure it as guests who receive photos they are in. The photographer’s send is the way to serve the guest, so I design the two together.

**Gate 5, goal.** “A guest at a family event gets the photos they appear in, without asking and without the photographer sorting them. Google gains more albums shared through Photos and more people opening Photos who did not before.” Three-features test: an automatic “photos of you from this event” album, a link that gives each guest only their own photos or a request button on the shared album could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Photos can make shared albums, recognise faces and suggest sharing photos of a person with that person, if both agree. I am not sure how often these suggestions are accepted or whether guests without the app can use them, so I will assume the photographer must still make the album by hand. Gap test: is the problem already solved for the guest? Partly. The pieces exist, but the photographer has to do the work of making and sending the album. That is a job gap: the product helps the person who organises photos, not the person who wants theirs.

**Gate 7, premises and tests.** (1) Guests want only their own photos, not all 300. Test: Ask eight guests from a recent event what they wanted from the photographer. (2) The photographer will accept one tap to let each guest see their own photos. Test: Show ten photographers a mock of the one-tap prompt and count acceptances. (3) Face matching on family photos is right often enough to send to the right person. Test: Test 200 photos with 20 known faces; it passes if at least 190 are matched to the right person. The weakest is the third, because a photo sent to the wrong person, or a person who did not want to be tagged, is a harm that cannot be taken back. I test it first.

**Gate 8, options and choice.** Option A is an automatic album of “photos of you from this event”, sent only with the photographer’s one tap. Option B is a shared album with every photo that guests browse and download from. Option C is a request button where a guest asks the photographer for photos of them. Choose A. It serves the guest directly, asks only one tap of the photographer, and keeps each person’s photos private to them. B sends everyone everyone’s photos, which many people will not want. C is a good fallback for guests who are not in the app, but it keeps the photographer doing the work.

**Gate 8, version one and what it gives up.** In: after an event album is made, the photographer sees one prompt, “send each guest their photos”, and each guest who is already a contact and whose face is already labelled by the photographer gets a link with only the photos they appear in. Out for now: guests not labelled, strangers’ faces, videos, printing and a public link. It gives up guests whose faces are not labelled, and any shared view of the whole album; I accept that because sending photos of a person only when the photographer already knows them keeps the risk of a wrong send low while the premise is tested.

**Gate 9, metric, guardrail, direction check.** Metric: the share of guests who open their photos in 7 days. It stands in for “they got their photos”, and it misses guests who never saw the message, so I also watch the share of messages delivered. Guardrail: a photo sent to the wrong person, or a person who did not want to be sent photos. Direction check: “Does focusing on the guest who wants their own photos work for you, or should I look at the photographer who spends a day sending them?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add filters and fun effects so people share more.” That is about sharing more, not about the guest who is missing their photos.

**Compare with.** Example 20 (Photos, 20,000 photos and organising) and Example 16 (grandparents’ video calls, another family job).

### Example 36: Chrome on a shared family laptop

**Prompt.** How would you improve Chrome for a family that shares one laptop?

**What this example teaches.** How to design for a shared device where privacy is the main risk, and how to use a worst-case guardrail.

**Gate 1, name the type.** “This is an improve question about sharing a device, so I will look at who shares, what they need to keep apart, and what happens when they do not.” A shared device brings a privacy question to every answer, so naming it first shows you will design with that in mind.

**Gate 2, clarify.** Ask two things. First: Who shares the laptop, adults, children or both? Adults need to keep banking and mail apart; children need safe browsing. Different needs, so it passes. Second: Does each person already have a separate sign-in, or does everyone use one? Separate sign-ins mean the problem is switching; one sign-in means the problem is privacy. The answer changes the build, so it passes. You skip which operating system, because the idea is the same on any laptop.

**Gate 3, assumptions as questions.** “I’ll assume a family of four in India sharing one laptop, with two adults and two school-age children, everyone using one Google sign-in. Tell me if that is wrong.” One shared sign-in is a bet; it is what makes privacy the problem.

**Gate 4, segment and choose.** Split by what the person is protecting: the adult with private accounts (banking, mail and work that must not be seen by others); the child using the laptop for school (needs it kept simple and safe from adult content); the parent managing the setup (wants to keep it working without learning settings). Need-difference test: the adult needs separation, the child needs safety, the parent needs low effort. Three groups, three builds, so the split is real. You choose the adult with private accounts. I say three reasons aloud: a leak of a bank or mail page is the costliest failure; it happens silently, since saved passwords and autofill show private pages without any warning; and I can measure it as the share of sessions that use a separate profile. Child safety is a second feature with its own guardrails.

**Gate 5, goal.** “A person on a shared laptop keeps their banking and mail private from the rest of the family, without learning settings. Google gains more people signed in to their own Google accounts, and trust that Chrome is safe for a shared laptop.” Three-features test: a one-click profile switch, a “private session” that forgets everything on close or a lock on saved passwords could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Chrome has profiles, guest mode, incognito windows and password autofill that can ask for the device password. I am not sure how many people in a shared family use profiles, so I will assume most do not, because setting one up takes several steps. Gap test: is the problem already solved for this person? The features exist; the setup is hard and the default is the shared one. That is a usage gap: the capability is there and the default works against it.

**Gate 7, premises and tests.** (1) Families on a shared laptop leave private pages open or saved. Test: Ask eight such adults whether anyone has seen their private pages and how. (2) An adult will tap a single “this is my profile” prompt when they first open Chrome on the laptop. Test: Show a mock prompt to ten adults and count taps. (3) A profile can be set up in under 30 seconds without breaking the passwords and bookmarks the family already uses. Test: Time ten people setting up on a test laptop; it passes if at least 8 finish in 30 seconds. The weakest is the second. If people ignore the prompt, the default stays shared and nothing changes. I test it first.

**Gate 8, options and choice.** Option A is a one-time prompt on a shared laptop that asks “who is using Chrome” and sets up a separate profile in one tap. Option B is a private session that forgets everything on close, with one button to start it. Option C is a device-password lock on saved passwords and autofill. Choose A. It changes the default for the person at the moment they start Chrome, which is where the failure begins. B helps people who remember to start it each time, which is the habit that already fails. C protects passwords but not the pages left open or the history.

**Gate 8, version one and what it gives up.** In: when Chrome sees more than one person signing in on one device, one prompt asks “who is using Chrome” with the names already known on the device, then opens that person’s profile with its own history, bookmarks and saved passwords. Out for now: child profiles, parental controls, a PIN lock and import of old data. It gives up any protection for the child and any lock stronger than the choice of profile; I accept that because the first failure is shared defaults, and choosing a profile fixes that with a single tap.

**Gate 9, metric, guardrail, direction check.** Metric: the share of sessions on shared devices that run in a personal profile. It stands in for “kept private”; it misses a person who picks the wrong profile, so I add the rate of “this is not my profile” taps. Guardrail: a person’s private pages shown to another family member because the wrong profile opened. Direction check: “Does focusing on the adult who wants private accounts kept private work for you, or should I look at the child using the laptop for school?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a stronger incognito and tell families to use it.” That asks people to change a habit that already fails.

**Compare with.** Example 17 (parent and teen phone use, another family device question) and Example 15 (a 10-year-old and homework, a child on a device).

### Example 37: Google Pay, a small merchant reconciling the day’s payments

**Prompt.** How would you improve Google Pay for a small shop owner in India who receives payments from customers?

**What this example teaches.** How to design for a merchant, who is a user and a customer at once, and how to choose a number-heavy metric that can be checked against the shop’s own records.

**Gate 1, name the type.** “This is an improve question for a merchant side of a payments product, so I will check who receives the money, what they do at closing time and what goes wrong.” A merchant uses the product to run a business, so naming that tells the interviewer you will think about money and trust, not only screens.

**Gate 2, clarify.** Ask two things. First: Is the person a one-person shop or a shop with staff who also receive payments? A one-person shop checks one phone; a shop with staff has money arriving on several phones. Different problems, so it passes. Second: Does the person want to know how much came in, or which customer paid for which item? A total is a different product from a match by customer and item. The answer changes the build, so it passes. You skip the type of shop, because the closing-time problem is the same for a tea stall or a stationery shop.

**Gate 3, assumptions as questions.** “I’ll assume a shop owner in a small city with a QR code at the counter, 40 to 80 payments a day, who checks the phone at closing. Tell me if that is wrong.” Giving the daily volume lets every later number be checked against something.

**Gate 4, segment and choose.** Split by what the owner needs at closing: the total-checker (wants to know the day’s total matches the cash and notebook); the dispute-handler (has to find one payment a customer says was made); the tax-and-credit-seeker (needs a record for a loan or the tax return). Need-difference test: the first needs a day total, the second needs a search by customer and time, the third needs a monthly export. Three groups, three builds, so the split is real. You choose the total-checker. I say three reasons aloud: every owner does this every day, so it is the most frequent need; a mismatch means a lost sale or a fight, so the pain is clear; and it is the first step to the other two, because the day’s total needs the same records. The dispute and the tax record are second steps.

**Gate 5, goal.** “A shop owner closes the day knowing that the payments received match what the customers paid, in under a minute. Google gains more daily use of Google Pay for Business and trust that makes owners ask customers to pay by it.” Three-features test: a day total with the count of payments, a list of the largest and the smallest payments or an alert for a payment that did not arrive could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, the merchant side shows a list of received payments, and offers a way to see daily and monthly totals in some versions. I am not sure how clear the totals are or whether owners with several phones can see them together, so I will assume the total is found by scrolling. Gap test: is the problem already solved for this owner? The list is there, the total is not easy. That is a moment gap: the information exists but not in the form the owner needs at closing.

**Gate 7, premises and tests.** (1) Owners check a total at closing and not item by item. Test: Ask eight owners what they do at closing and how long it takes. (2) A total with a count of payments is enough to settle most mismatches. Test: Look at 20 mismatch cases from owners and see whether a total and a count would have settled them; it passes if at least 14 would. (3) The total in the app agrees with the bank’s credit to the paisa. Test: Compare 30 days of totals for 20 merchants with their bank credits; it passes if at least 19 match exactly. The weakest is the third. A total that disagrees with the bank is worse than no total, because the owner will trust the bank and stop trusting the app. I test it first.

**Gate 8, options and choice.** Option A is a “today” card on the home screen with the total, the number of payments and the time of the last one. Option B is a daily message at a set time with the same summary. Option C is a monthly statement the owner can share with a lender. Choose A. It is where the owner already looks, and it lets me test the weakest premise, that totals match the bank, with data I already have. B follows once the card is trusted. C serves a different need and a different owner.

**Gate 8, version one and what it gives up.** In: on the merchant home screen, one card showing today’s total in rupees, the number of payments, the time of the last one and a line “matches the bank credit” or “pending, will credit tomorrow”, for shops with a single QR code. Out for now: several phones or staff, export, tax records, dispute search and multiple shops. It gives up owners with staff and any record for a loan or tax; I accept that because one phone and one QR code is the simplest case to get right, and the bank match is what builds trust.

**Gate 9, metric, guardrail, direction check.** Metric: the share of owners who open the today card at closing time. It stands in for “closed the day with confidence”, and it misses an owner who opens but does not trust it, so I add the rate of “this does not match” taps. Guardrail: an owner who trusts a total that is wrong. Direction check: “Does focusing on the owner who checks the total at closing work for you, or should I look at the owner who needs a record for a loan?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add loans, an AI accountant and cashback for customers.” It lists features and never says what the owner does at closing.

**Compare with.** Example 7 (kirana shops, another small merchant problem) and Example 9 (first digital payment, the customer side of the same flow).

### Example 38: Google Maps for delivery riders

**Prompt.** How would you improve Google Maps for delivery riders on two-wheelers?

**What this example teaches.** How to design for a worker who uses a product for a living, where speed and safety conflict, and why the guardrail has to be a safety number.

**Gate 1, name the type.** “This is an improve question for a group that uses Maps all day for work, so I will look at what costs them time and what could hurt them.” A person who rides for a living has different needs from a one-off traveller, so naming that stops you from designing for a tourist.

**Gate 2, clarify.** Ask two things. First: Does the rider work for one delivery app that gives its own route, or use Maps by themselves? A rider on an app’s route needs fixes inside that route; a rider on their own needs full route help. Different builds, so it passes. Second: Is the trouble finding the address or choosing the road? Finding a door in a lane is a data problem; choosing a road is a routing problem. The answer changes the build, so it passes. You skip the city, because the problem is the same in any Indian city and I can note a difference later.

**Gate 3, assumptions as questions.** “I’ll assume a rider in Bengaluru who uses Maps for the last part of each delivery on a phone mounted on the bike, 25 to 35 deliveries a day. Tell me if that is wrong.” Naming the daily deliveries lets you compute what a saved minute is worth.

**Gate 4, segment and choose.** Split by what goes wrong on a delivery: the lost-in-the-lane rider (reaches the area and cannot find the building); the blocked-road rider (is routed through a closed road, a one-way or a low-clearance gate); the waiting rider (reaches the door and cannot find the customer or the entrance). Need-difference test: the first needs door-level address data, the second needs route restrictions, the third needs a way to reach the customer. Three groups, three builds, so the split is real. You choose the lost-in-the-lane rider. I say three reasons aloud: it happens on many deliveries a day, so the saved time compounds; the failure is plain, since the blue dot is in the right lane and the rider is still looking; and the fix, a marked building entrance, helps every later rider and every other Maps user. Blocked roads and waiting are second steps with different data.

**Gate 5, goal.** “A delivery rider reaches the right building in a lane without stopping to phone the customer. Google gains richer address data that every later visitor benefits from, and more trust from riders, who are heavy daily users.” Three-features test: a marked building entrance on the map, a short voice cue such as “second gate on the left” or a photo of the gate could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps shows buildings and pins from addresses, lets people suggest edits and has local guides who add places. I am not sure how complete door-level data is in dense Bengaluru lanes, so I will assume many lanes have the building but not its entrance. Gap test: is the problem already solved for this rider? For main roads, yes. For inner lanes, no. That is a left-out gap: the product works on the main map and is thin in the lanes where riders work.

**Gate 7, premises and tests.** (1) Riders lose most of their time in the last 200 metres. Test: Ride with or interview eight riders and note where each delivery lost time. (2) A rider will answer a one-tap question after a delivery, such as “which gate?”. Test: Show a mock after-delivery question to ten riders at a pickup point and count taps. (3) Taps from several riders for the same building agree often enough to place a marker. Test: Look at 20 buildings with at least 5 taps; it passes if at least 16 have a clear majority for one gate. The weakest is the second. Riders deliver on tight schedules, and a question that makes them stop on a busy road is both ignored and unsafe. I test it first, and the question appears only when the bike has stopped.

**Gate 8, options and choice.** Option A is a one-tap “which gate did you use” after the bike has stopped at the drop point. Option B is a voice cue near the building that says which turn to take. Option C is asking customers to pin their own entrance when they place an order. Choose A, shown only when stopped. It creates the missing data from the person who has it, once, and every later rider gets the marker. B needs the marker first, so it follows A. C relies on every customer and every app, which I do not control.

**Gate 8, version one and what it gives up.** In: after a delivery, once the phone has been still for 10 seconds at the drop point, one tap “which gate did you use” with up to four options from the map; once 5 riders agree, a marker shows on the map for the next rider. Out for now: voice cues, photos, customer pins, blocked road reports and any prompt while moving. It gives up the rider who is not stopped, and any live help for blocked roads; I accept that because asking only when stopped is the safe version, and the marker is the data the other two ideas need.

**Gate 9, metric, guardrail, direction check.** Metric: the median time in the last 200 metres. A marker should shorten it; a marker nobody trusts would not. Guardrail: a rider hurt or fined because the prompt or the marker sent them the wrong way. Direction check: “Does focusing on the rider who cannot find the building in the lane work for you, or should I look at routes through blocked roads?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add live traffic and an AI route planner.” Riders already have routes; their delay is in the last 200 metres.

**Compare with.** Example 31 (Maps, the last 100 metres for visitors) and Example 19 (Maps for bus commuters in Bengaluru).

### Example 39: Google Classroom, a teacher’s marking workload

**Prompt.** How would you improve Google Classroom for a teacher with 150 students?

**What this example teaches.** How to handle a product with a user who is not the buyer, the teacher, the school and the student all in one, and why a time-saving metric needs a quality guardrail.

**Gate 1, name the type.** “This is an improve question where the user, the buyer and the person affected are three different people, so I will say which one I design for and protect the other two with a guardrail.” Education products fail when they please one of the three and harm another, so naming the three first shows you see the trap.

**Gate 2, clarify.** Ask two things. First: Is the teacher’s trouble marking, or setting and collecting the work? Marking takes hours after class; setting and collecting takes minutes before it. Different jobs, so it passes. Second: Is the work short answers and quizzes, or long essays and projects? Short answers can be matched or grouped; long essays need a human reading each. The answer changes the build, so it passes. You skip the subject, because the marking problem is similar across subjects and I can note exceptions.

**Gate 3, assumptions as questions.** “I’ll assume a school teacher in India with 150 students across four sections, setting weekly written assignments on Classroom and marking them at night. Tell me if that is wrong.” 150 students and weekly work gives a marking load you can reason about.

**Gate 4, segment and choose.** Split by what takes the teacher’s time: the repeat-comment writer (writes the same correction forty times); the chaser (spends time reminding students to submit); the verifier (reads each answer to check it is the student’s own work). Need-difference test: the first needs reusable comments, the second needs reminders, the third needs similarity checks. Three groups, three builds, so the split is real. You choose the repeat-comment writer. I say three reasons aloud: writing the same comment many times is the largest, clearest waste; the comments are the part that actually reaches students; and I can measure it as minutes per assignment marked. Reminders are already in the product as far as I know, and similarity checking raises fairness and privacy questions I should not rush.

**Gate 5, goal.** “A teacher marks 150 assignments with the same quality of feedback in much less time. Google gains more weekly use of Classroom by teachers, who decide which tool a whole school uses.” Three-features test: a bank of reusable comments, a grouping of similar answers so one comment covers many or a suggested comment the teacher accepts could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Classroom lets teachers grade, leave comments, keep a comment bank and return work with marks. I am not sure how many teachers use the comment bank or whether it groups similar answers, so I will assume each answer is read and commented separately. Gap test: is the problem already solved for this teacher? Partly. A comment bank exists, but the teacher must still read each answer and pick. That is a job gap: the product speeds up writing, not the grouping of work that needs the same comment.

**Gate 7, premises and tests.** (1) Teachers write a small set of comments over and over. Test: Ask eight teachers to bring one marked set and count the distinct comments; it passes if fewer than 15 comments cover 80% of answers. (2) A teacher will accept a suggested comment if it can be changed in a tap. Test: Show ten teachers a mock suggestion and count acceptances. (3) Similar answers can be grouped correctly often enough to be useful. Test: Test 100 answers to one question; it passes if at least 85 are grouped with the answers a teacher would also group them with. The weakest is the third. If grouping is wrong, a student gets a comment that does not fit their answer, which can mislead them. I test it first, and the teacher still approves each group.

**Gate 8, options and choice.** Option A is a grouping of similar short answers so the teacher writes one comment for each group. Option B is a suggested comment for each answer that the teacher accepts, edits or rejects in a tap. Option C is automatic marking of objective questions only. Choose A. It cuts the number of times the teacher writes and keeps the teacher in charge of each group. B writes more for the teacher and risks a wrong comment for each student. C is limited to quizzes, which many teachers already auto-mark.

**Gate 8, version one and what it gives up.** In: for short written answers to one question, Classroom groups answers that say the same thing, shows the teacher up to six groups, and the teacher writes or picks one comment and mark for each group, which is applied to every answer in it and can be edited per student. Out for now: essays, handwriting, similarity checks, suggested comments and parent messages. It gives up long answers and any automatic comment without the teacher’s approval; I accept that because short answers are where the repetition is greatest and the grouping is easiest to check by eye.

**Gate 9, metric, guardrail, direction check.** Metric: the median minutes to mark one set. It stands in for “saved time”, and it misses a teacher who marks faster but gives worse feedback, so I add the share of students who reply “I did not understand the comment”. Guardrail: a student given a comment that does not fit their answer. Direction check: “Does focusing on the teacher who writes the same comment forty times work for you, or should I look at the teacher who spends time chasing late work?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add AI that marks everything automatically.” That removes the teacher’s judgment and risks harm to students.

**Compare with.** Example 25 (AI for Class 10 board exams, an education product with a student user) and Example 11 (shared-phone village learning).

### Example 40: YouTube, a creator with few subscribers

**Prompt.** How would you improve YouTube for creators who have fewer than 1,000 subscribers?

**What this example teaches.** How to design for a two-sided product, where a change for creators can harm viewers, and how a guardrail on the other side keeps the design honest.

**Gate 1, name the type.** “This is an improve question on one side of a two-sided product, so I will say which side I design for and protect the other side with a guardrail.” A creator and a viewer want different things, so naming the side first keeps the answer from drifting.

**Gate 2, clarify.** Ask two things. First: Is the creator trying to get their first viewers, or to keep the few they have? Getting viewers is a discovery problem; keeping them is a quality and rhythm problem. Different builds, so it passes. Second: Is the creator making this for fun, or hoping to earn? Fun needs encouragement and feedback; earning needs a route to eligibility. The answer changes the goal, so it passes. You skip the topic of the videos, because the discovery problem is similar across topics and I can note exceptions.

**Gate 3, assumptions as questions.** “I’ll assume a creator in a tier-2 Indian city who posts one video a week in Hindi or a regional language, has under 500 subscribers and hopes to earn one day. Tell me if that is wrong.” Saying “hopes to earn” fixes the goal and lets the interviewer redirect.

**Gate 4, segment and choose.** Split by what the creator lacks: the creator with no first viewers (posts and sees 20 views); the creator with a few viewers who leave (gets 200 views and nobody returns); the creator who stops after the first dozen videos (loses motivation without any signal). Need-difference test: the first needs discovery, the second needs retention feedback, the third needs encouragement and a path. Three groups, three builds, so the split is real. You choose the creator who stops after the first dozen videos. I say three reasons aloud: a creator who quits never becomes a creator with an audience, so this is where the pipeline leaks; the signal they lack is cheap to give, because YouTube already knows who watched how much; and I can measure it as creators still posting after twelve weeks. Discovery is a bigger and riskier build that affects viewers.

**Gate 5, goal.** “A new creator keeps posting for the first twelve weeks, because they can see what is working and what to try next. Google gains more creators who stay long enough to find an audience, which gives viewers more to watch later.” Three-features test: a weekly note on what viewers watched and where they left, a suggestion for the next video or a first-milestone tracker could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, YouTube Studio shows views, watch time, retention graphs and basic suggestions, and sets monetisation thresholds. I am not sure how many new creators read these, or whether the numbers are clear to them, so I will assume most do not know what to do with a retention graph. Gap test: is the problem already solved for this creator? The data exists. The meaning does not. That is a usage gap: the tool shows numbers a new creator cannot turn into a next step.

**Gate 7, premises and tests.** (1) New creators quit because they cannot tell what is working. Test: Ask eight creators who stopped and eight who continued what they could see. (2) A short plain-language note will be read and used. Test: Send a mock weekly note to ten creators and ask what they did next. (3) The note’s advice, such as “viewers leave at 40 seconds”, is right often enough to trust. Test: Check 40 retention graphs by hand; it passes if at least 34 notes describe the real drop correctly. The weakest is the first. If creators quit for other reasons, such as time or money, a note will not change it. I test it first.

**Gate 8, options and choice.** Option A is a weekly plain-language note per creator on what viewers watched, where they left and one thing to try. Option B is a first-milestone tracker that shows progress to 100 subscribers and then to the next step. Option C is a matching tool that connects new creators with a small group to give each other feedback. Choose A. It uses data YouTube already holds and turns it into a next step, which is the missing piece. B motivates but does not teach. C needs a community that I do not yet have and carries moderation risk.

**Gate 8, version one and what it gives up.** In: for channels with under 500 subscribers and at least three videos, one plain-language note a week, in the creator’s language, saying how many people watched, at what point most left in the latest video, and one change to try next time. Out for now: tracker, matching, advice about topics, monetisation help and any change to what viewers see. It gives up encouragement and community, and any help finding first viewers; I accept that because the note tests the weakest premise with no change for viewers, so it is the safest way to learn whether insight helps.

**Gate 9, metric, guardrail, direction check.** Metric: the share of new creators still posting in week 12. It stands in for “kept going”; it misses creators who posted low-quality videos to keep a streak, so I add the median watch time of their videos. Guardrail: viewers shown more low-quality content because creators were pushed to post more. Direction check: “Does focusing on the creator who stops after a dozen videos work for you, or should I look at helping a new creator find the first viewers?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d give new creators more reach and a boost in recommendations.” That changes what viewers see and never says how it is tested or protected.

**Compare with.** Example 23 (YouTube, learning a skill in 30 days, the viewer side) and Example 24 (waking up on time, another habit problem).

## Examples 41 to 48: Google products, Indian languages and weak networks

Assistant, Lens, Translate, Play, Android, Meet, Search and News, each with a gap that comes from language, cost, a weak network or a first-time user. Product facts are labelled \[not checked\] or “as far as I know”.

### Example 41: Google Assistant in a household that mixes languages

**Prompt.** How would you improve Google Assistant for a household where people speak a mix of Hindi, English and a regional language?

**What this example teaches.** How a speech product fails differently for each person in a home, and why a wrong action is worse than a wrong answer.

**Gate 1, name the type.** “This is an improve question for a voice product, so I will find who it misunderstands most and what it costs when it guesses wrong.” Voice fails in the moment and out loud, so naming the type reminds you to treat a wrong action as a harm and not just an annoyance.

**Gate 2, clarify.** Ask two things. First: Does the person mix languages inside one sentence, or switch language from one sentence to the next? Mixing inside a sentence is harder to recognise than switching between sentences. Different fixes, so it passes. Second: Is the request a question, such as the weather, or an action, such as calling someone? A wrong answer is a nuisance; a wrong call or message is a harm. The answer sets the guardrail, so it passes. You skip the speaker model, because the recognition problem is the same on a phone or a speaker.

**Gate 3, assumptions as questions.** “I’ll assume a home in a large Indian city where an adult says things like ‘mummy ko call karo’ and ‘kal ka alarm set karo’, on a phone or a smart speaker. Tell me if that is wrong.” Giving a real sentence shows the interviewer exactly which failure you mean.

**Gate 4, segment and choose.** Split by how the person speaks: the mixer (switches languages inside a sentence); the elder (speaks one regional language, with an accent the system hears less often); the child (speaks quickly, with a high voice and made-up words). Need-difference test: the mixer needs recognition of code-mixing, the elder needs accent and dialect coverage, the child needs a different voice model. Three groups, three builds, so the split is real. You choose the mixer. I say three reasons aloud: mixing is how most urban Indian adults actually speak, so this group is the largest; they issue the actions, such as calls and messages, where a mistake matters; and I can measure it as requests repeated within 30 seconds. The elder’s and child’s cases need new voice data, so they come after.

**Gate 5, goal.** “A person who mixes languages gets what they asked for the first time, and is never sent to the wrong action. Google gains more daily use of Assistant in Indian homes and more trust in using it for calls and messages.” Three-features test: better recognition of mixed sentences, a quick “did you mean” confirmation or a household language setting could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Assistant supports Hindi and English and lets people pick more than one language, and it can ask for confirmation on some actions. I am not sure how it handles a sentence that mixes both, so I will assume it picks one language per request and gets the other part wrong. Gap test: is the problem already solved for the mixer? Partly. Several languages can be set, but one request is read in one language. That is a left-out gap: the product supports the languages, but not the way people combine them.

**Gate 7, premises and tests.** (1) Mixers repeat or rephrase often. Test: Ask eight mixers to keep a tally of repeats for a week. (2) A short “did you mean” with two guesses is answered faster than a repeat. Test: Test with ten people in a mock and time the answers; it passes if at least 8 answer in under 3 seconds. (3) The two guesses include the right one often enough. Test: Check 200 mixed sentences; it passes if the right action is among the two in at least 180. The weakest is the third. If the right action is often not among the two, the prompt becomes another thing to argue with. I test it first.

**Gate 8, options and choice.** Option A is when unsure, offer two guesses and let the person say “one” or “two”. Option B is read each request in both languages and pick the more likely sentence. Option C is a household setting that tells Assistant which languages each person speaks. Choose A. It turns a failure into a half-second answer and prevents a wrong call by asking before acting. B is the real fix, but it is a research build I cannot test in weeks. C helps only people who set it up, which most will not.

**Gate 8, version one and what it gives up.** In: for calls, messages and alarms only, when the confidence is low, Assistant says “Did you mean call Mummy, or call Mamta?” and acts on the answer. Out for now: questions, music, smart-home commands, child and elder voices, and the household setting. It gives up all requests that are not actions, and a better recognition model; I accept that because actions are where a wrong guess costs most, and the prompt can be shipped without new speech models.

**Gate 9, metric, guardrail, direction check.** Metric: the share of action requests completed with no repeat in 30 seconds. It stands in for “got it right first time”; it misses the person who gave up, so I add the share of requests abandoned. Guardrail: a call or message sent to the wrong person. Direction check: “Does focusing on adults who mix languages in one sentence work for you, or should I look at an elder who speaks only one regional language?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d train a bigger model on more Hindi.” It names no group, gives no way to test and takes months.

**Compare with.** Example 36 (a default that people skip) and Example 13 (a hard-of-hearing person in a group conversation, another voice problem).

### Example 42: Google Lens for a farmer with a sick crop

**Prompt.** How would you design Google Lens for a farmer who wants to know why a crop looks sick?

**What this example teaches.** How to design advice that people act on with money at stake, and why the guardrail must be wrong advice and not just low usage.

**Gate 1, name the type.** “This is a design-for-a-user question on top of an existing camera product, so I will find who this farmer is, what they do today and what a wrong answer costs.” A wrong crop treatment costs a season, so naming the cost early keeps the design from becoming a gimmick.

**Gate 2, clarify.** Ask two things. First: Does the farmer want to know what the problem is, or what to buy and do about it? Naming a disease is a recognition job; saying what to do is advice with liability. Different builds, so it passes. Second: Does the farmer have a smartphone and signal in the field, or only at home? Signal in the field means a live check; signal only at home means a saved photo. The answer changes the flow, so it passes. You skip which crop, because the flow is the same for any crop and I will start with one.

**Gate 3, assumptions as questions.** “I’ll assume a smallholder in Maharashtra growing tomatoes on two acres, with a basic smartphone and weak signal in the field. Tell me if that is wrong.” Choosing one crop gives the test something to be right about.

**Gate 4, segment and choose.** Split by who the farmer asks today: the shop-asker (shows a leaf to the pesticide shop and buys what is recommended); the neighbour-asker (asks a more experienced farmer nearby); the officer-waiter (waits for a visit from an agriculture officer who may come days later). Need-difference test: the shop-asker needs unbiased advice, the neighbour-asker needs a second opinion, the officer-waiter needs speed. Three groups, three builds, so the split is real. You choose the shop-asker. I say three reasons aloud: the shop sells the remedy, so the advice has a conflict of interest and may cost money for no gain; most farmers do this, so the reach is large; and I can measure it as spend on treatments that were not needed. The neighbour-asker is served by people they trust, and the officer-waiter is a service problem.

**Gate 5, goal.** “A farmer with a sick crop learns what is probably wrong and what low-cost step to try, before paying for a treatment. Google gains a high-trust use of Lens in rural India, and data on crop problems that improves the product.” Three-features test: a likely diagnosis with a picture of the usual symptoms, a short list of treatments with costs or a link to ask a local expert could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Lens can identify plants and show similar pictures, and there are separate crop-doctor apps that name diseases from a photo. I am not sure how accurate they are on Indian crops in poor light, so I will assume the accuracy is uneven and that Lens does not offer treatment. Gap test: is the problem already solved for this farmer? Partly. A name may be found, but the farmer still has to decide what to do and whom to trust. That is a job gap: the product identifies, and the farmer needs a decision.

**Gate 7, premises and tests.** (1) Farmers buy a treatment on the shop’s word without a second opinion. Test: Ask eight farmers what they did the last time a crop looked sick. (2) A photo from a phone in the field is clear enough for a likely diagnosis. Test: Collect 100 farmers’ photos; it passes if at least 70 are good enough for an expert to name the problem. (3) The likely diagnosis agrees with an agriculture expert’s. Test: Compare 100 diagnoses with an expert’s; it passes if at least 85 match in the top two. The weakest is the third. If the product names the wrong disease with confidence, the farmer applies the wrong treatment and loses a season. I test it first.

**Gate 8, options and choice.** Option A is a “most likely problem” screen with symptom photos, two possible causes and a line saying how sure the system is. Option B is the same, with a list of treatments and a nearby shop. Option C is a button that sends the photo to a local agriculture officer or expert. Choose A. It gives the farmer something to compare with the shop’s advice, which is the conflict I found, and it says how sure it is. B moves to advice with money in it, which needs a stronger test. C is slower, because someone must answer, but it is a good second step when A is unsure.

**Gate 8, version one and what it gives up.** In: for tomatoes only, one screen after a photo that shows the two most likely problems with symptom photos and the line “fairly sure” or “not sure, ask an expert”, never a treatment. Out for now: other crops, treatments, shops, expert chat, and any dosage. It gives up any advice on what to buy and any other crop; I accept that because naming the likely problem breaks the shop’s monopoly on the diagnosis without taking on the liability of dosage advice.

**Gate 9, metric, guardrail, direction check.** Metric: the share of farmers who avoided or reduced a treatment spend. It stands in for “better decision”, and it misses farmers who did nothing and lost the crop, so I also ask whether the crop recovered. Guardrail: a farmer who followed a wrong diagnosis and lost a crop. Direction check: “Does focusing on the farmer who relies on the shop’s advice work for you, or should I look at the farmer who waits for an officer?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a chatbot that answers all farming questions.” It has no person, no first crop and no accuracy test.

**Compare with.** Example 8 (small farmers selling, another rural product with a trust problem) and Example 26 (AI in small clinics, advice with a cost of being wrong).

### Example 43: Google Translate between a doctor and a patient

**Prompt.** How would you design Google Translate for a doctor and a patient who do not share a language?

**What this example teaches.** How to design for a high-stakes conversation, where the best move is to design around the dangerous parts, not to translate everything.

**Gate 1, name the type.** “This is a design-for-a-user question in a high-stakes setting, so I will find which parts of the conversation can hurt someone if they are wrong and design around those first.” In health, one mistranslated word can harm, so naming the risk first shows you will protect the person before you add features.

**Gate 2, clarify.** Ask two things. First: Is the conversation in a clinic with a nurse nearby, or in a place with no help, such as a rural visit? A clinic can use a human check; a rural visit cannot. Different guardrails, so it passes. Second: Is the goal to understand symptoms, or to understand instructions such as doses? Symptoms can be asked again; a dose must be right once. The answer changes the risk, so it passes. You skip the language pair, because the design is the same for any pair and I will start with Hindi and Kannada.

**Gate 3, assumptions as questions.** “I’ll assume a government clinic in a Karnataka town where a doctor who speaks Kannada and English sees a migrant patient who speaks Hindi, with a phone on the desk. Tell me if that is wrong.” Saying “a phone on the desk” fixes the device and the noise level.

**Gate 4, segment and choose.** Split by the part of the visit: the symptom story (the patient describes what hurts and since when); the diagnosis and plan (the doctor explains what is wrong and what to do); the dose and warning (the doctor says how to take the medicine and what to avoid). Need-difference test: the story needs open conversation, the plan needs clarity, the dose needs exactness. Three parts, three different risks, so the split is real. You choose the dose and warning. I say three reasons aloud: a wrong dose or a missed allergy warning can cause real harm, which is the largest cost of the three; it is short and predictable, so it can be done more exactly than free talk; and I can measure it by whether the patient repeats the instruction correctly. The story and the plan come after.

**Gate 5, goal.** “A patient who does not share the doctor’s language leaves knowing exactly how to take their medicine and what to avoid. Google gains trust in Translate as a tool for serious conversations, and a case that shows its limits honestly.” Three-features test: a screen of pre-checked phrases for doses and warnings, a read-back of the translation in the patient’s language or a printed card could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Translate has a conversation mode that translates both ways by voice and text, and offers saved phrases. I am not sure how it treats numbers and units like “twice a day after food”, or whether it shows how sure it is, so I will assume it does neither. Gap test: is the problem already solved for this patient? Partly. Free conversation can be translated, but a dose line that must be exact has no guarantee. That is a moment gap: the product works for talk, and fails at the one moment where the exact words are most important.

**Gate 7, premises and tests.** (1) Patients leave unsure about doses when no one shares their language. Test: Ask eight patients or nurses about the last time a dose was unclear. (2) A doctor will pick a ready-made instruction from a short list instead of speaking freely. Test: Show ten doctors a mock list of 20 instructions and count whether they would use it. (3) The translations in the list are correct, including numbers and warnings. Test: Have two bilingual clinicians check the 20 instructions in each language; it passes if every one is judged exactly right. The weakest is the third. A single wrong word in a fixed list is repeated for every patient who sees it. I test it first and with two reviewers.

**Gate 8, options and choice.** Option A is a short list of pre-checked dose and warning phrases that the doctor taps and the patient hears and reads. Option B is free translation of everything, with a “not sure” warning on numbers. Option C is a printed card in the patient’s language, produced from the same list. Choose A. It guarantees the exact words for the most dangerous part, and the review is a one-time job. B repeats today’s risk on the dangerous part. C is useful afterwards, so it is a second step on the same list.

**Gate 8, version one and what it gives up.** In: a list of 20 pre-checked instructions in Hindi and Kannada (“take one tablet after food, twice a day”, “do not take if allergic to penicillin”), reviewed by two bilingual clinicians, with the doctor tapping an instruction and the patient hearing it, seeing it and tapping “understood”. Out for now: free conversation, other languages, printing, symptoms and diagnoses. It gives up any free talk and any language beyond one pair; I accept that because the dose and warning are where harm is greatest, and a fixed list can be checked completely.

**Gate 9, metric, guardrail, direction check.** Metric: the share of patients who repeat the instruction correctly. It stands in for “understood the dose”; it misses patients who repeat but do not follow, so I add a call-back at one week for a sample. Guardrail: a patient given a wrong instruction. Direction check: “Does focusing on the dose and the warning work for you, or should I look at helping the patient describe their symptoms?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d make the translation more accurate with a bigger model.” That is a research goal, not a design, and it cannot promise exactness.

**Compare with.** Example 26 (AI for appointment calls in small clinics) and Example 5 (finding the right doctor, a health decision with a cost of error).

### Example 44: Google Play, a phone that is almost full

**Prompt.** How would you improve Google Play for a user whose phone storage is almost full?

**What this example teaches.** How to find a moment where a product can help without being asked, and why a helpful deletion is a harm if the person loses something they wanted.

**Gate 1, name the type.** “This is an improve question about a moment, the phone is almost full, so I will look at what the person does then and what they might lose.” Naming “moment” tells the interviewer you will design for one situation and not for the whole Play Store.

**Gate 2, clarify.** Ask two things. First: Is the person trying to install something new, or taking a photo or video when the phone says it is full? A blocked install is a Play problem; a blocked photo is a phone problem. Different owners and builds, so it passes. Second: Does the person know what is using the space? Someone who knows can delete; someone who does not needs a breakdown. The answer sets how much to show, so it passes. You skip the phone brand, because the problem is the same on any Android phone.

**Gate 3, assumptions as questions.** “I’ll assume a user in India with a 32 GB phone, over 90% full, who wants to install a new app and sees ‘not enough space’. Tell me if that is wrong.” Giving the storage size and the trigger fixes the moment you design for.

**Gate 4, segment and choose.** Split by what the person does when stuck: the deleter (removes apps at random and sometimes loses something they wanted); the quitter (gives up on the new app); the repeater (clears the same things every week). Need-difference test: the deleter needs safe suggestions, the quitter needs a smaller version of the app, the repeater needs a standing fix. Three groups, three builds, so the split is real. You choose the deleter. I say three reasons aloud: a person who deletes at random is most likely to lose something they wanted, which is the costliest failure; the moment is clear, since the install has just failed; and I can measure it as installs completed after the stop. The quitter and the repeater are served partly by the same screen.

**Gate 5, goal.** “A person whose phone is full completes the install they wanted, without losing anything they care about. Google gains more completed installs, and fewer abandoned downloads, which is a direct gain for Play.” Three-features test: a list of unused apps they can remove, a “move to the cloud” button for photos or a lighter version of the app could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Android and Play show a “not enough space” message, and the phone has a storage manager and a Files app that suggest cleanups. Play also has lighter “Lite” versions of some apps. I am not sure how many people open the storage manager when the install fails, so I will assume most do not. Gap test: is the problem already solved for this person? The tools exist elsewhere on the phone. At the moment of the failure, the message gives no way to fix it. That is a moment gap: help exists but not where the person is stuck.

**Gate 7, premises and tests.** (1) People who see “not enough space” give up or delete at random. Test: Ask eight people what they did the last time it appeared. (2) A short list of safe things to remove, with sizes, will be used instead of random deletion. Test: Show ten people a mock and see which items they choose. (3) The list can mark “safe to remove” correctly, such as apps unused for 90 days or cached files. Test: Check 100 suggestions with their owners; it passes if at most 2 are items the owner wanted to keep. The weakest is the third. A suggestion that removes something the person wanted is the exact harm I am trying to prevent. I test it first.

**Gate 8, options and choice.** Option A is a screen at the failure that shows what to remove, sorted by size and last use, with the exact space it frees. Option B is a lighter version of the app offered as an alternative. Option C is an automatic cleanup that runs overnight. Choose A. It meets the person at the failure, shows the cost of each removal and leaves the person in control. B fits only apps that have a light version. C acts without asking, which is the harm I want to avoid.

**Gate 8, version one and what it gives up.** In: when an install fails for lack of space, one screen lists up to five items to remove, such as apps unused for 90 days or cached files, with the space each frees and the total needed, and the person taps each one to confirm. Out for now: photos, videos, messages, overnight cleanup, lighter versions and any removal without a tap. It gives up photos and videos, which are the largest users of space; I accept that because apps and caches can be restored by a reinstall, while a deleted photo cannot, so version one stays on what can be recovered.

**Gate 9, metric, guardrail, direction check.** Metric: the share of failed installs completed within 10 minutes. It stands in for “got unstuck”; it misses people who solved it by deleting a photo, so I add the share who report deleting something they wanted. Guardrail: a person who loses something they wanted. Direction check: “Does focusing on the person who deletes at random work for you, or should I look at the person who gives up on the new app?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a Play Store cleaner with an AI that deletes junk.” It acts without asking, which is the harm to avoid.

**Compare with.** Example 21 (Gmail newsletters, a clean-up problem) and Example 20 (Photos, 20,000 photos).

### Example 45: Android for a first-time smartphone user over 55

**Prompt.** How would you design the first week on an Android phone for a person over 55 who has never used a smartphone?

**What this example teaches.** How to design for a user who is not the buyer, and how to use the first week as the unit of design.

**Gate 1, name the type.** “This is a design-for-a-user question about onboarding, so I will find who sets the phone up, who the person is and what goes wrong in the first days.” A first week is where most older users give up, so naming it keeps you on the one period that decides it.

**Gate 2, clarify.** Ask two things. First: Who sets the phone up, the person, a family member or a shop? A family member can set it for them; a shop sets it once and leaves. The helper changes the design, so it passes. Second: Does the person read and type in a regional language, English, or neither? Language sets the keyboard, the voice and the instructions. It changes the build, so it passes. You skip the phone price, because the first week is the same for a cheap or a mid-range phone.

**Gate 3, assumptions as questions.** “I’ll assume a person of 60 in a small Indian city who reads Marathi, whose son in another city bought the phone and had a shop set it up. Tell me if that is wrong.” Naming the son and the shop shows you know the buyer is not the user.

**Gate 4, segment and choose.** Split by what the person wants from the phone: the caller (wants to call and video call children and grandchildren); the payer (wants to pay bills or receive money); the watcher (wants songs, devotional videos and news). Need-difference test: the caller needs a simple home screen and contacts, the payer needs safe payments, the watcher needs a big-screen app and good sound. Three groups, three builds, so the split is real. You choose the caller. I say three reasons aloud: calling family is why most people in this position get the phone; it is a single task that I can make work in the first hour; and I can measure it as calls made on day 7. Payments and videos matter, but they carry risk (payments) or need more learning (videos).

**Gate 5, goal.** “A person who has never used a smartphone makes a video call to a family member alone by the end of the first week. Google gains a new active Android user and one more person in a family on Google services.” Three-features test: a simple home screen with the family’s faces, a one-tap video call or a guided first-day lesson could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Android has a simple mode on some phones, large text and display size, contact shortcuts and Duo or Meet for video calls, and shops often install apps at purchase. I am not sure how many people use these on day one, so I will assume the shop sets the phone up as for anyone and leaves. Gap test: is the problem already solved for this person? Not for the first week. The features exist and nobody turns them on for this person. That is a usage gap: the capability is there but the default is for a different user.

**Gate 7, premises and tests.** (1) First-time users want to call family above everything. Test: Ask eight such users or their children what the first thing was. (2) A home screen with four photos of contacts is understood without teaching. Test: Show ten such users a mock and see whether they can start a call in under a minute. (3) A family member can set it up in 10 minutes from a link without being in the same room. Test: Time five children setting up a parent’s phone remotely; it passes if at least 4 finish in 10 minutes. The weakest is the third. If the remote setup is hard, it will not be done and the default stays as today. I test it first.

**Gate 8, options and choice.** Option A is a “family home” mode set by the child, with four large faces that start a video call. Option B is a guided first-day lesson on the phone itself. Option C is a pack the shop installs, with the mode on by default. Choose A. It gives the person a phone that works for the one task they want and needs no teaching. B depends on the person learning alone. C depends on shops, which I do not control, but it becomes a good channel once A exists.

**Gate 8, version one and what it gives up.** In: a link the family member opens that sets up a “family home” screen with up to four contact faces, large text, a one-tap video call and nothing else visible except an “ask for help” button that calls the family member. Out for now: payments, apps and videos, shop packs, voice and lessons. It gives up every use of the phone except calling and any independence for the person to explore; I accept that because a phone that does one thing well in the first week is more likely to be used than one that offers everything and confuses.

**Gate 9, metric, guardrail, direction check.** Metric: the share of new users who make a video call alone in week one. It stands in for “using it independently”; it misses users who called only because someone stood by, so I add the share who call again in week four. Guardrail: a person who is cut off from help or exposed to a scam because the mode hides everything. Direction check: “Does focusing on the person who wants to call family work for you, or should I look at the person who wants to pay bills?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a tutorial video and a voice assistant that explains everything.” It puts the learning on a person who has no one beside them.

**Compare with.** Example 16 (grandparents’ video calls) and Example 9 (a first digital payment, a first-time user).

### Example 46: Google Meet for a rural teacher on a weak network

**Prompt.** How would you improve Google Meet for a school teacher in a village with a weak mobile network?

**What this example teaches.** How to design for a failure that cannot be removed, the network, by deciding what to keep when it gets worse.

**Gate 1, name the type.** “This is an improve question where the main constraint is the network, so I will design for what the class must keep when the signal is poor.” Naming the constraint tells the interviewer you will design within it and not wish it away.

**Gate 2, clarify.** Ask two things. First: Does the teacher teach live to students on their own phones, or to a room of students with one shared screen? Students on phones need a low load per phone; a room needs one strong stream. Different builds, so it passes. Second: What must not be lost, the teacher’s voice, the board or the students’ faces? The voice and the board carry teaching; faces do not. The answer sets what to drop first, so it passes. You skip the subject, because the network problem is the same for any subject.

**Gate 3, assumptions as questions.** “I’ll assume a teacher in a village school in India teaching 40 students on their own phones, with a signal that drops several times a lesson. Tell me if that is wrong.” Saying “drops several times” is the key fact that every later number depends on.

**Gate 4, segment and choose.** Split by what the student loses when the network drops: the voice-loser (cannot hear the teacher and misses the explanation); the board-loser (cannot see the slide or the writing); the dropped student (is thrown out and cannot get back). Need-difference test: the first needs a lower audio rate, the second needs a saved slide, the third needs an easy rejoin. Three groups, three builds, so the split is real. You choose the voice-loser. I say three reasons aloud: in a lesson the voice carries most of the teaching; audio needs the least data, so it is the most protectable; and I can measure it as minutes of the lesson the student heard. The slide and the rejoin are second steps.

**Gate 5, goal.** “A student on a weak network hears the whole lesson, even when the picture stops. Google gains more lessons completed on Meet and trust among schools in places with poor signal.” Three-features test: a low-data audio-first mode, an automatic fall-back from video to audio or a recording that plays back what was missed could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Meet lowers video quality when the network is poor, can turn off incoming video and has a phone-dial-in option in some plans. I am not sure how quickly it falls back to audio only, or how it behaves on 2G or 3G, so I will assume it keeps trying video until the call breaks. Gap test: is the problem already solved for this student? Partly. The controls exist, but the student must find them while missing the lesson. That is a moment gap: the fix exists but not at the moment the signal drops.

**Gate 7, premises and tests.** (1) Students miss lessons because the call drops, and not because they do not attend. Test: Ask eight teachers how many students are lost per lesson and why. (2) Audio-only keeps a student in the lesson through a drop in signal. Test: Test on two weak networks with ten phones; it passes if at least 8 stay connected through a 10-minute lesson. (3) Students will accept an audio-first lesson without seeing the teacher. Test: Ask ten students after a trial lesson whether they followed it; it passes if at least 8 say yes. The weakest is the second. If audio also drops, the change gives nothing. I test it first with a real weak network.

**Gate 8, options and choice.** Option A is when the network is poor, switch the student to audio only and show the last slide. Option B is record the lesson so a student who dropped can replay what was missed. Option C is let the teacher send the slides in advance. Choose A. It keeps the student in the live lesson, which a recording cannot do, and it works at the moment of failure. B is a good second step for a missed part. C helps only when the teacher prepares slides, which is a habit I cannot assume.

**Gate 8, version one and what it gives up.** In: on a student’s phone, when the measured speed falls under a limit for 5 seconds, Meet turns off all incoming video, keeps the audio and the last shared slide on screen, and shows “low data mode: audio and slides”. It returns to video when the speed recovers. Out for now: recordings, advance slides, rejoin help, teacher tools and any change on the teacher’s side. It gives up seeing the teacher’s face and live writing on the board; I accept that because the teacher’s voice and the last slide carry most of the lesson, and they fit the weakest network.

**Gate 9, metric, guardrail, direction check.** Metric: the median share of lesson minutes with audio. It stands in for “heard the lesson”; it misses a student who is connected but not listening, so I add a one-question check on lessons for a sample. Guardrail: a student who cannot follow because the slide on screen is out of date. Direction check: “Does focusing on keeping the teacher’s voice for the student work for you, or should I look at helping a student who has been dropped to get back?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d say the school needs better internet.” That may be true, and it is not a product answer.

**Compare with.** Example 18 (Meet missed meetings) and Example 22 (Translate on a weak network).

### Example 47: Google Search for a person who types Hindi in English letters

**Prompt.** How would you improve Google Search for a person who types Hindi in English letters, such as “bukhar ka ilaj”?

**What this example teaches.** How to find a usage pattern a product ignores, and how a health query raises the guardrail.

**Gate 1, name the type.** “This is an improve question about a way people actually type, so I will find who does this, what they miss and what could go wrong.” Naming “how people type” tells the interviewer you start from real behaviour, not from a tidy language setting.

**Gate 2, clarify.** Ask two things. First: Is the person typing a question to learn something, or a name or a product to find? A question needs understanding; a name needs matching. Different builds, so it passes. Second: Does the person read the results in Hindi, in English or in both? The reading language decides which pages to show. It changes the build, so it passes. You skip the device, because the issue is the same on any phone.

**Gate 3, assumptions as questions.** “I’ll assume a person in a small Indian city who types Hindi words in Roman letters on a phone and reads Hindi pages. Tell me if that is wrong.” Reading in Hindi is a bet; check it before you build for it.

**Gate 4, segment and choose.** Split by what the person is searching for: the learner (asks how something works or what to do); the finder (looks for a name, product or place); the health-seeker (asks about symptoms or medicine). Need-difference test: the learner needs understanding of the sentence, the finder needs spelling variants, the health-seeker needs safe and accurate pages. Three groups, three builds, so the split is real. You choose the health-seeker. I say three reasons aloud: a health query is the riskiest, since a wrong result can lead to harm; a person who is unsure of spelling in Roman letters is likely to get worse pages; and I can measure it as the share of such queries that end in a result a reviewer rates as good. Learner and finder queries are served better already, as far as I know.

**Gate 5, goal.** “A person who types a health question in Hindi written in English letters gets a clear, safe answer in Hindi. Google gains more trust in Search for health questions in India and more use by people who do not type in the Devanagari script.” Three-features test: a spelling-variant matcher, a safe-answer panel in Hindi or a prompt that offers the Hindi spelling could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Search suggests corrections and transliterates some Roman Hindi into Devanagari, and shows health information panels from trusted sources in some languages. I am not sure how well it does this for Roman Hindi health queries, so I will assume it handles common words but not the many spellings. Gap test: is the problem already solved for this person? Partly. Some queries work and others return thin or English results. That is a left-out gap: the product works for the standard spelling, and fails for the way many people write.

**Gate 7, premises and tests.** (1) Many people type Hindi in English letters, and spell the same word several ways. Test: Collect 200 real queries from eight people and count the spelling variants. (2) For such queries, the results are often worse than for the same query in Hindi script. Test: Run 50 such queries in both scripts; it passes if the Roman ones are worse in at least 20. (3) A reviewer can tell reliably which health results are safe. Test: Have two doctors rate 50 results; it passes if they agree on at least 40. The weakest is the third. If doctors cannot agree on what is safe, I cannot guard the harm. I test it first.

**Gate 8, options and choice.** Option A is read the Roman text as Hindi and show Hindi results with the trusted health panel. Option B is show a small prompt, “did you mean बुखार का इलाज?”, before the results. Option C is show English results with a translation. Choose A. It fixes the problem without asking the person to do anything and uses the health panel that exists. B adds a step for the person. C answers in a language the person may not read.

**Gate 8, version one and what it gives up.** In: for health queries typed in Roman Hindi, the query is read as Hindi, the top results are Hindi pages from trusted sources, and a short panel says what to do now and when to see a doctor; non-health queries are unchanged. Out for now: non-health queries, other languages and any treatment advice beyond the panel. It gives up all other topics typed in Roman letters; I accept that because health is where a bad result costs most, and a narrow start lets me check every result with doctors.

**Gate 9, metric, guardrail, direction check.** Metric: the share of Roman Hindi health queries with top-three results rated good by doctors. It stands in for “got a safe answer”; it misses whether the person understood, so I add click-through on the panel. Guardrail: a person shown unsafe advice for a health query. Direction check: “Does focusing on health queries in Roman Hindi work for you, or should I look at product and shopping queries?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add more Hindi content and ask people to type in Devanagari.” That asks people to change, and does not improve search.

**Compare with.** Example 5 (finding the right doctor, a health search) and Example 8 (small farmers and a language gap).

### Example 48: Google News, ten minutes in the morning

**Prompt.** How would you improve Google News for a person who reads news for ten minutes each morning?

**What this example teaches.** How to design for a fixed time budget, and why a reading product needs a guardrail on balance.

**Gate 1, name the type.** “This is an improve question for a person with a fixed time budget, so I will design for ten minutes and ask what they should know when the ten minutes end.” A time budget changes the question from “what is interesting” to “what is enough”, which is how a good news product differs from a feed.

**Gate 2, clarify.** Ask two things. First: Does the person want national news, local news or news about their own field? Local news needs place data; field news needs topics. Different builds, so it passes. Second: Do they want to be told what happened, or to understand why? A digest of facts is shorter than an explainer. The answer changes the length of each item, so it passes. You skip the device, because the idea works on any phone.

**Gate 3, assumptions as questions.** “I’ll assume a working person in Bengaluru who opens the app on the way to work and wants to know what matters in the city and the country, and stops when the ten minutes are over. Tell me if that is wrong.” “Stops when the ten minutes are over” is the most important assumption.

**Gate 4, segment and choose.** Split by what they want to be able to say afterwards: the informed colleague (wants to follow what others will talk about); the local planner (wants to know what affects the commute, the neighbourhood and prices); the specialist (wants one field, such as finance or tech). Need-difference test: the first needs the main national stories, the second needs local alerts, the third needs deep coverage of one field. Three groups, three builds, so the split is real. You choose the local planner. I say three reasons aloud: local news changes a person’s day in a way national news does not; the information is time-sensitive, so a morning slot fits; and I can measure it as news the person acted on. The national story is already well served, and the field reader is a niche.

**Gate 5, goal.** “A person reads for ten minutes and knows what in their city affects their day, and what the main national story is. Google gains a morning habit for the app and a reason for people to open it before other apps.” Three-features test: a short local digest, an alert for the commute or a “what changed since yesterday” view could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Google News has a personalised feed, a local section, a “full coverage” view and a daily briefing in some places. I am not sure how many people use the briefing or whether its length is fixed, so I will assume the feed is endless and the briefing is not ten minutes. Gap test: is the problem already solved for this person? Partly. The pieces exist, but the feed has no end. That is a job gap: the product keeps people reading, and this person wants to be done.

**Gate 7, premises and tests.** (1) People stop reading after about ten minutes whatever is left. Test: Ask eight such people when they stop and why. (2) A digest of 8 to 10 items, ending with “that’s all for today”, is accepted as enough. Test: Test a mock digest with ten people and see whether they say they feel informed. (3) Local items can be found reliably for a city by the location the person has already chosen. Test: Check 30 digests; it passes if at least 27 have at least three items that a local reader judges to be about the city. The weakest is the second. If people feel they have missed something, they will go back to the endless feed. I test it first.

**Gate 8, options and choice.** Option A is a digest of up to ten items, ordered by what changes the day, with a clear end. Option B is an alert sent only when something affects the commute. Option C is a weekly summary of local news. Choose A. It matches the time budget and has a clear end. B is useful but covers only one kind of news. C serves a different habit, weekly, and many will not return.

**Gate 8, version one and what it gives up.** In: one morning digest of up to ten items, six local and four national, each in two lines, ordered by what changes the day, with a final line “that’s all for today”, and no further scroll. Out for now: alerts, personal topics, video, audio and any ranking by clicks. It gives up the endless feed that some people enjoy; I accept that because the person said they have ten minutes, and a product that stops is the one that fits them.

**Gate 9, metric, guardrail, direction check.** Metric: the share who finish the digest on 4 mornings in 5. It stands in for “informed in ten minutes”; it misses a person who finishes but does not learn, so I add a one-question check on a sample. Guardrail: a person shown a one-sided or wrong story. Direction check: “Does focusing on a short local digest with an end work for you, or should I look at an alert for things that affect the commute?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add personalised AI summaries for every story.” It adds more to read and does not respect the ten minutes.

**Compare with.** Example 21 (Gmail newsletters, an inbox with no end) and Example 24 (waking up on time, a morning habit).

## Examples 49 to 56: devices

Eight device questions. For each, say who uses it and who buys it, what version one costs, and what it does that a phone cannot, and check that a physical product is what the interviewer means. Hardware costs are guesses to be checked with a hardware team.

### Example 49: A pill reminder for an older parent who lives alone

**Prompt.** Design a device that helps an older person who lives alone take their medicines on time.

**What this example teaches.** How to design a device where the buyer, the user and the person who worries are three people, and where a wrong dose is the worst failure.

**Gate 1, name the type.** “This is a design-for-a-user question about a physical device, so I will check who uses it, who buys it, what it costs and whether a phone reminder already does the job.” A device question hides three people, the user, the buyer and the worrier, and naming “device” makes you ask about each.

**Gate 2, clarify.** Ask two things. First: Does the person take the same medicines at the same times every day, or does the plan change? A fixed plan can be put in a box; a changing plan needs a person or a doctor in the loop. Different builds, so it passes. Second: Does the person already use a smartphone comfortably? If yes, a phone reminder may be enough; if no, a device must work alone. The answer decides whether a device is needed at all, so it passes. You skip the specific illness, because the reminder problem is the same whatever the medicines are, and I will not give medical advice.

**Gate 3, assumptions as questions.** “I’ll assume a 70-year-old widowed parent in a small Indian city who takes four medicines at fixed times, has a basic phone and whose son in Bengaluru buys the device. Tell me if that is wrong.” Naming the son makes it clear that the buyer is not the user, which drives the cost and the setup.

**Gate 4, segment and choose.** Split by how doses go wrong: the forgetter (does not take a dose because nothing reminds them); the double-taker (forgets that they took it and takes it again); the runner-out (finds the strip empty with no medicine in the house). Need-difference test: the forgetter needs a reminder, the double-taker needs a record of what was taken, the runner-out needs a refill alert. Three groups, three builds, so the split is real. You choose the forgetter. I say three reasons aloud: a missed dose is the most common failure; a reminder is the simplest fix, so it can work with no learning; and I can measure it as doses taken within half an hour of the reminder. The double-taker and runner-out need more, a record and a refill link, so they come second.

**Gate 5, goal.** “An older person living alone takes each scheduled dose on time, without having to remember it. Google gains a trusted device in the home that could later link to the family’s phones and to Assistant.” Three-features test: a box with a light and a voice at dose time, a lid sensor that knows a dose was taken or a message to a family member if a dose is missed could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, phones can set recurring alarms, there are pill boxes with plain alarms, and some smart pill boxes send alerts to a phone. I am not sure how many are sold in India or at what price, so I will assume they exist but cost more than a family will pay. Gap test: is the problem already solved for this person? Partly, if the person uses a phone alarm. For this parent, with a basic phone, a box that is the reminder is a different thing. That is a job gap: the phone sets an alarm and the person needs the right pills at the right time in front of them.

**Gate 7, premises and tests.** (1) The parent forgets doses even when told once. Test: Ask eight such parents and their children how many doses were missed last week. (2) The parent will respond to a light and a voice from a box on the table. Test: Leave a mock box with ten households for a week and count responses. (3) The box can sense a dose taken from the lid being opened without many false readings. Test: Test 200 lid openings, including shaking and cleaning; it passes if at least 190 are read correctly. The weakest is the second. If the parent ignores the box as they ignore an alarm, the device is an ornament. I test it first.

**Gate 8, options and choice.** Option A is a four-compartment box with a light and a voice at each dose time and a sensor that notes the lid opening. Option B is a phone app that reminds the parent and sends a message to the son. Option C is a single alarm clock label with the dose names. Choose A. The parent has a basic phone, and the box puts the reminder where the pills are. B needs a smartphone the parent does not use. C is a label on a thing the person already ignores. A also leaves room for B as a link to the son later.

**Gate 8, version one and what it gives up.** In: a bedside box about the size of a lunch box with four lids marked morning, noon, evening and night, a light and a spoken reminder in the parent’s language at the set time, a lid sensor that stops the reminder once opened, a battery backup, and no screen or internet. Out for now: messages to the son, refill alerts, a phone app, a record of doses and any change to the schedule after setup. It gives up the son’s visibility of whether doses are taken; I accept that because the first question is whether the parent responds to the box at all, and a message to the son adds cost and a SIM before that is known.

**Gate 9, metric, guardrail, direction check.** Metric: the share of doses with the lid opened within 30 minutes. It stands in for “dose taken”; it misses a lid opened with no pill taken, so I add a weekly call to ask. Guardrail: a dose taken twice, or a wrong compartment taken. Direction check: “Does focusing on the parent who forgets doses work for you, or should I look at the parent who takes a dose twice?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an app that reminds the parent and tells the family.” The parent has a basic phone, and an app is a different user from this one.

**Compare with.** Example 32 (alarm clock for a person with a visual impairment, another bedside device) and Example 27 (a parent living alone).

### Example 50: A smart doorbell for a working couple in an apartment

**Prompt.** Design a smart doorbell for a working couple in an Indian apartment.

**What this example teaches.** How to design a device where a neighbour or a stranger is also affected, and why privacy sets the stop number.

**Gate 1, name the type.** “This is a design-for-a-user question about a device that points at other people, so I will check who is recorded, who buys it, what it costs and what a phone already does.” A doorbell camera records people who never agreed to it, so naming “device” brings in a privacy question from the start.

**Gate 2, clarify.** Ask two things. First: Is it an apartment with a gate guard who calls up, or one where visitors come to the door unannounced? A guard already filters visitors; without one, the door is the first point of contact. Different needs, so it passes. Second: Is the trouble missed deliveries, unwanted visitors or safety? Missed deliveries need a way to answer from work; safety needs recording and alerts. Different builds, so it passes. You skip the brand of lock, because the doorbell works with any door.

**Gate 3, assumptions as questions.** “I’ll assume a couple in a gated apartment in Bengaluru, both at work in the day, with two or three deliveries a week to the door. Tell me if that is wrong.” Naming the deliveries a week lets you test the idea against a number.

**Gate 4, segment and choose.** Split by what they need at the door: the delivery-misser (misses parcels while at work and has to reschedule); the visitor-screener (wants to know who is at the door before opening); the parcel-guard (worries that a parcel left outside will be taken). Need-difference test: the first needs a way to answer from anywhere, the second needs a clear view and a talk, the third needs a place or a person to keep the parcel. Three groups, three builds, so the split is real. You choose the delivery-misser. I say three reasons aloud: it happens every week, so the pain is frequent; a failed delivery costs a day and sometimes a return; and I can measure it as deliveries completed on the first try. The visitor-screener is a safety case with other needs, and the parcel-guard follows from the first.

**Gate 5, goal.** “A couple at work receives their deliveries on the first attempt, without a neighbour or a gate guard being the go-between. Google gains a home device that sits in a household for years and connects to Assistant and Home later.” Three-features test: a doorbell that rings the phone and lets the couple talk to the rider, a quick reply such as “leave it with the guard” or a photo of the parcel at the door could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there are video doorbells that ring a phone, show a camera feed and let people talk, and Google’s own Nest doorbell is one. I am not sure how they are priced or installed in Indian apartments, or whether the apartment’s rules allow a camera facing a shared corridor, so I will assume they need a society’s permission. Gap test: is the problem already solved for this couple? For a house, yes. For an apartment with shared corridors, partly. That is a left-out gap: the product exists for the setting its makers had in mind, and the apartment’s rules and wiring differ.

**Gate 7, premises and tests.** (1) Failed first attempts are the main pain, more than safety. Test: Ask eight such couples what went wrong at the door in the last month. (2) A rider will talk to a doorbell and follow a spoken instruction. Test: Test with ten riders at a gate and count how many follow “leave with the guard”; it passes if at least 8 do. (3) A society will allow a camera that records only the door and no corridor. Test: Ask five society committees; it passes if at least 3 accept a door-only view with a visible light. The weakest is the third. If the society refuses, the device cannot be installed in the home it was designed for. I test it first.

**Gate 8, options and choice.** Option A is a doorbell with a camera that sees only the doorstep, rings the phone and offers three spoken replies. Option B is a bell that sends a message to the guard’s phone. Option C is a parcel box at the door that unlocks with a code. Choose A. It lets the couple answer from work and covers delivery, which is the main pain. B depends on the guard. C needs space and a society’s approval, and the rider must have the code.

**Gate 8, version one and what it gives up.** In: a doorbell with a fixed camera that sees only the doorstep, a light that shows when it is recording, a button that rings the couple’s phone, and three spoken replies the couple can tap: “leave it with the guard”, “I am coming in five minutes” and “please come back at 7”. Out for now: recording storage, face recognition, corridor views, voice assistant and a lock. It gives up recorded history, and any view beyond the doorstep; I accept that because a live view only, with no stored video, avoids the main privacy objection and tests the delivery job first.

**Gate 9, metric, guardrail, direction check.** Metric: the share of deliveries completed on the first attempt. It stands in for “no missed parcel”; it misses parcels left and stolen, so I add the share reported not received. Guardrail: a neighbour or visitor recorded without notice, or a parcel left unsafe by a spoken reply. Direction check: “Does focusing on the couple who misses deliveries work for you, or should I look at a person alone who wants to see a visitor first?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add face recognition and a lock so the couple can let anyone in.” It adds the most privacy risk and does not target the main pain.

**Compare with.** Example 3 (parking, where shared rules matter) and Example 17 (parent and teen phone use, a family device with a boundary).

### Example 51: A reading device for a seven-year-old in a village school

**Prompt.** Design a device that helps a seven-year-old in a village school learn to read.

**What this example teaches.** How to design a device that a school buys for a child, with a teacher in the room, and why the teacher is a stakeholder to protect.

**Gate 1, name the type.** “This is a design-for-a-user question about a device in a classroom, so I will check who uses it, who buys it, what it costs, the power supply and what the teacher does.” In a school, the child uses the device and the school buys it, and the teacher decides whether it is used, so naming the device brings all three in.

**Gate 2, clarify.** Ask two things. First: Does the child know the letters but not yet read words, or not know the letters at all? A child who knows letters needs practice joining sounds; one who does not needs a different start. Different builds, so it passes. Second: Is the device used with the teacher in class, or by the child alone at home? In class it supports the teacher; at home it replaces nobody. The answer changes the design and the risk, so it passes. You skip the state, because the problem is similar across Hindi-speaking states and I will note differences.

**Gate 3, assumptions as questions.** “I’ll assume a government primary school in a village in Bihar with about 40 children in Class 2, unreliable electricity, and a teacher who has one hour a day for reading. Tell me if that is wrong.” Saying “unreliable electricity” fixes a hard constraint on the hardware.

**Gate 4, segment and choose.** Split by where the child is stuck: the letter-learner (does not yet know all the letters); the word-joiner (knows letters and cannot yet read words); the slow reader (reads words but not fluently, and does not understand). Need-difference test: the first needs letter sounds, the second needs sounding out words with feedback, the third needs practice with meaning. Three groups, three builds, so the split is real. You choose the word-joiner. I say three reasons aloud: a child who knows letters and cannot read words is close to a breakthrough, so the gain per hour is largest; it needs repeated practice with immediate feedback, which a teacher with 40 children cannot give; and I can measure it as children who read a short passage. The letter-learner and slow reader come after.

**Gate 5, goal.** “A child who knows letters learns to read simple words and a short passage in a few weeks, with practice that a teacher cannot give to every child. Google gains a trusted education device in schools, and data on how children learn to read in Indian languages.” Three-features test: a speaker that reads a word when a card is tapped, a game that checks a child’s reading aloud or printed books with a tap-to-hear pen could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there are tablet reading apps in Hindi, talking pens and some government digital programmes. I am not sure how much of them reach village schools or work without power and signal, so I will assume most do not work reliably in this school. Gap test: is the problem already solved for this child? On a tablet with power and signal, partly. In this school, no. That is a left-out gap: the product works where the infrastructure exists.

**Gate 7, premises and tests.** (1) Word-joiners need repeated practice and feedback that the teacher cannot give. Test: Observe three classes for a day and count the minutes a child gets individual feedback. (2) A child will practise with a device for 10 minutes a day without a teacher at their side. Test: Run a 2-week trial in one class and measure minutes used. (3) The device can tell right from wrong reading aloud in Hindi for a child’s voice. Test: Test 100 words read by 10 children; it passes if at least 85 are judged correctly. The weakest is the third. A device that tells a child the right word is wrong, or the wrong word is right, teaches the child something false. I test it first.

**Gate 8, options and choice.** Option A is a solar-charged device with a set of printed cards; the child reads a card aloud and the device says “yes” or plays the right word. Option B is a tablet app that works offline. Option C is a talking book that reads when the child touches a word. Choose A. It checks the child’s reading, which is the feedback the teacher cannot give, and it works without signal. B is similar but costs more and breaks more easily. C helps with listening but cannot tell if the child is right.

**Gate 8, version one and what it gives up.** In: a rugged device about the size of a book with a solar panel and a battery, a microphone and a speaker, working with 60 printed word cards in Hindi; the child says the word, the device replies “yes, that is right” or says the word and asks again, and logs correct and wrong words. Out for now: sentences, other languages, a screen, any network and a teacher dashboard. It gives up sentences and meaning, and any report to the teacher beyond a printed weekly tally; I accept that because one skill, joining letters into words, is where the feedback is most needed, and a device with no screen costs and breaks less.

**Gate 9, metric, guardrail, direction check.** Metric: the share of children who read a 30-word passage in week 8. It stands in for “learned to read”; it misses children who read the passage from memory, so I use a fresh passage for the test. Guardrail: a child told a wrong word is right, or a teacher who stops teaching reading because the device is there. Direction check: “Does focusing on the child who knows letters but cannot read words work for you, or should I look at the child who is still learning letters?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d give each child a tablet with an AI tutor.” It ignores power, cost, the teacher and the fact that a child alone cannot learn from it.

**Compare with.** Example 11 (shared-phone village learning) and Example 15 (a 10-year-old and homework).

### Example 52: A smart air-conditioner controller for a family with a high bill

**Prompt.** Design a device that helps an Indian family cut its air-conditioner electricity bill.

**What this example teaches.** How a saving product has to prove the saving, and how comfort is the guardrail.

**Gate 1, name the type.** “This is a design-for-a-user question about a device that touches comfort and money, so I will check who uses it, who pays, what it costs and what the app or the remote can already do.” A saving device that makes people uncomfortable is switched off, so naming comfort alongside saving sets the guardrail from the start.

**Gate 2, clarify.** Ask two things. First: Is it a split air-conditioner with a remote, or a window unit? A remote-controlled split can be controlled by an infrared blaster; a window unit may not. Different hardware, so it passes. Second: Who decides the setting at home, one person or several? One person can be taught a habit; several need a rule that keeps peace. The answer changes the design, so it passes. You skip the brand of the air-conditioner, because an infrared controller can learn most remotes, and I will check compatibility later.

**Gate 3, assumptions as questions.** “I’ll assume a family of four in Hyderabad with two split air-conditioners used six hours a night in summer, with a monthly summer bill over Rs 4,000. Tell me if that is wrong.” A bill number lets you size the saving and the price of the device.

**Gate 4, segment and choose.** Split by what wastes the electricity: the left-on (leaves the unit running when the room is empty); the cold-setter (sets 18 degrees, which uses more power than needed); the all-night runner (leaves the unit on at full power all night). Need-difference test: the first needs presence sensing, the second needs a temperature limit, the third needs a night schedule. Three groups, three builds, so the split is real. You choose the all-night runner. I say three reasons aloud: night use is the longest run, so the saving is largest; a small change, such as a step up in temperature after midnight, is hardly noticed by a sleeper; and I can measure it as units used per night. The left-on needs sensors and the cold-setter needs a behaviour change.

**Gate 5, goal.** “A family sleeps comfortably and uses fewer units of electricity on summer nights. Google gains a home device in millions of households and a first step into energy products.” Three-features test: a night schedule that raises the temperature in steps, a “sleep mode” button or a monthly report on units used could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, many split air-conditioners have a sleep mode on the remote, there are smart controllers that learn the remote and set schedules from a phone, and some thermostats exist for other markets. I am not sure how many Indian families use sleep mode or how it is set, so I will assume few use it and none knows how many units it saves. Gap test: is the problem already solved for this family? The sleep mode exists, and families do not use it or trust it. That is a usage gap: the capability is on the remote and the family does not know what it saves.

**Gate 7, premises and tests.** (1) Night use is the biggest part of the bill. Test: Read the meters of eight households for two weeks and split day and night units. (2) A family accepts a rise of 1 degree an hour for the first three hours of sleep without waking. Test: Test with ten households for a week and count the nights they changed it back; it passes if at most 2 do. (3) The saving is large enough to show on a bill. Test: Measure units on 20 nights; it passes if the average saving is at least 10%. The weakest is the second. If the family wakes hot and switches the schedule off, the saving is zero and the comfort cost remains. I test it first.

**Gate 8, options and choice.** Option A is a plug-in controller that raises the set temperature in steps through the night using the air-conditioner’s own remote codes. Option B is an app that only shows units used and tips. Option C is a controller that turns the unit off when the room is empty. Choose A. It acts at the biggest part of the load and asks nothing of the family after setup. B informs but changes nothing by itself. C is a good second step but needs presence sensing and carries a risk of switching off a room with a sleeping person.

**Gate 8, version one and what it gives up.** In: a small plug-in controller with an infrared sender that learns the unit’s remote in a minute, and a sleep schedule of one degree up every hour for the first three hours, with a button on the unit and a phone link to cancel it, and a count of units saved. Out for now: presence sensing, learning from the family, automatic turn-off, and a report to a utility. It gives up any saving outside the night and any learning; I accept that because night use is the biggest part, and a fixed schedule is simple to explain and to test.

**Gate 9, metric, guardrail, direction check.** Metric: the median units used per night. It stands in for “saved money”; it misses a family that is too hot and uses a fan or a second unit, so I add a nightly “slept well” tap. Guardrail: a family too hot at night, a baby or an older person especially. Direction check: “Does focusing on the all-night run work for you, or should I look at the room that is left empty with the unit on?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI thermostat that learns every family’s habits.” It needs months of data and is a larger build than the problem needs.

**Compare with.** Example 24 (waking up on time, a habit that a product helps) and Example 6 (a gym first month, a behaviour that fades).

### Example 53: Audio navigation for a two-wheeler rider

**Prompt.** Design a device that helps a two-wheeler rider in a new city find the way without looking at the phone.

**What this example teaches.** How safety changes what a navigation product may show, and why the guardrail is attention and hearing, not just accuracy.

**Gate 1, name the type.** “This is a design-for-a-user question about a device a rider wears or fits, so I will check who rides, who pays, what it costs, what a phone already does and what could harm the rider.” A rider looking at a phone is already at risk, so naming “device” and “safety” shows you will design the fix around attention.

**Gate 2, clarify.** Ask two things. First: Does the rider keep the phone on a mount, or in a pocket? A mount allows a glance; a pocket allows only sound. Different builds, so it passes. Second: Is the rider on a commute they know, or new to the roads? A known commute needs little; a new rider needs every turn. The answer sets how much the device must say, so it passes. You skip the bike model, because the idea works on any two-wheeler.

**Gate 3, assumptions as questions.** “I’ll assume a young rider who has moved to Bengaluru for work, rides a scooter to an office 12 km away on a route they do not yet know, and keeps the phone on a mount. Tell me if that is wrong.” “Does not yet know the route” is the reason the person looks at the screen.

**Gate 4, segment and choose.** Split by why the rider looks at the phone: the turn-checker (looks to see which turn comes next); the lane-chooser (looks to know which lane to be in); the re-router (looks after a missed turn to see what to do). Need-difference test: the first needs the next turn said aloud, the second needs the lane told early, the third needs a calm new instruction. Three groups, three builds, so the split is real. You choose the turn-checker. I say three reasons aloud: it is the most frequent glance, as every turn needs one; each glance on a busy road is a risk; and I can measure it as glances at the phone per trip. The lane-chooser and re-router are second steps that use the same audio.

**Gate 5, goal.** “A new rider reaches work without looking at the phone while the bike is moving. Google gains a navigation habit among riders who are the majority of road users, and a device that sells Maps on a rider’s bike.” Three-features test: a spoken turn in the rider’s helmet, a vibration on the handlebar or a simple arrow on a small display could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps gives spoken directions through the phone speaker and supports a two-wheeler mode in some cities, and riders use earphones or helmet speakers. I am not sure how many riders hear the phone over traffic and wind, so I will assume most cannot. Gap test: is the problem already solved for this rider? The voice exists. At speed in traffic it cannot be heard, so the rider looks. That is a moment gap: the product speaks, and the rider cannot hear at the moment it speaks.

**Gate 7, premises and tests.** (1) Riders look at the phone because they cannot hear it. Test: Ask eight riders why they look at the screen on a new route. (2) A small speaker or earpiece inside the helmet can be heard at 50 km an hour. Test: Test a prototype on ten riders at speed on a quiet road; it passes if at least 8 hear every instruction. (3) The rider can still hear a horn or an ambulance with the device on. Test: Play recorded horns at three distances in the test; it passes if at least 9 of 10 riders notice every horn. The weakest is the third. A device that hides the sound of a horn is a safety harm, and no saving of glances makes up for it. I test it first.

**Gate 8, options and choice.** Option A is a small speaker that clips inside the helmet and plays turns at a volume that adjusts to road noise, with a gap that leaves traffic sounds audible. Option B is handlebar vibration that buzzes left or right before a turn. Option C is a helmet display that shows an arrow. Choose A. It uses the same voice people already trust, at the moment it can be heard, and needs nothing to look at. B needs a rider to learn a code. C puts a display near the eye, which is a distraction risk.

**Gate 8, version one and what it gives up.** In: a clip-on speaker that sits against the helmet strap near the ear, pairs with the phone, plays only turn instructions at 200 metres and 50 metres, adjusts volume to wind noise with a cap, and leaves the other ear open. Out for now: calls, music, lane guidance, re-routing prompts, a display and a smart helmet. It gives up everything except turns, including calls and music; I accept that because one job, the next turn, is the least distracting and the easiest to test.

**Gate 9, metric, guardrail, direction check.** Metric: the number of screen glances per trip. It stands in for “less distraction”; it misses a rider who stops to look, which is safer, so I count only glances during motion. Guardrail: a rider who does not hear a horn or a siren. Direction check: “Does focusing on the rider who looks to see the next turn work for you, or should I look at the rider who is in the wrong lane?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d put a screen in the helmet with a full map.” It gives the rider more to look at, which is the problem.

**Compare with.** Example 38 (Maps for delivery riders) and Example 14 (a blind person at a bus stop, another design for a person who cannot look at a screen).

### Example 54: A night monitor for a parent of a newborn

**Prompt.** Design a monitor that helps the parent of a newborn sleep without constantly checking the baby.

**What this example teaches.** How to design for false reassurance, where a missed alert is the worst failure and a false alarm is the cost of avoiding it.

**Gate 1, name the type.** “This is a design-for-a-user question about a device that watches a baby, so I will check who the user is, who buys it, what it costs and what a false reassurance could cost.” A baby monitor that says “all is well” when it is not is worse than none, so naming the device brings the false-reassurance risk to the front.

**Gate 2, clarify.** Ask two things. First: Is the parent trying to hear the baby cry, or to see the baby is breathing? Hearing a cry is a sound job; checking breathing is a medical claim. Different builds and different risks, so it passes. Second: Does the parent sleep in the same room or another? Same room needs a quiet light; another room needs a stronger alert. The answer changes the build, so it passes. You skip the baby’s age in weeks, because the first months have the same pattern and I will say what changes later.

**Gate 3, assumptions as questions.** “I’ll assume a couple in a flat in Pune with a newborn who sleeps in a cot in the same room, where the mother wakes every 20 minutes to check. Tell me if that is wrong.” Giving the 20-minute check shows the cost that the product must remove.

**Gate 4, segment and choose.** Split by why the parent wakes: the checker (wakes to see whether the baby is fine, though the baby is asleep); the crier-hearer (wakes at every small sound and cannot tell a whimper from a cry); the breathing-worrier (wakes in fear that the baby has stopped breathing). Need-difference test: the first needs a reason to trust sleep, the second needs a sound that means “now”, the third needs a medical-grade reading. Three groups, three builds, so the split is real. You choose the crier-hearer. I say three reasons aloud: a baby’s cry is the signal the parent wants to act on, and sounds that are not a cry cost sleep; a sound device needs no medical claim; and I can measure it as night waking that was not needed. Breathing needs a medical device and approval, which I should not promise.

**Gate 5, goal.** “A parent wakes for the baby’s real cry and sleeps through the small sounds that need no action. Google gains a home device that parents keep on every night and connect to Home later.” Three-features test: a cry detector that wakes the parent only for a cry, a gentle light for small sounds or a log of the night’s sounds could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, baby monitors send sound and video to a phone or a parent unit, some detect a cry and some claim to track breathing or sleep, and Nest has cameras for the home. I am not sure how well these separate a cry from other sounds in a small flat, so I will assume many just stream the sound. Gap test: is the problem already solved for this parent? A sound stream exists; a decision does not. That is a job gap: the product carries the sound and the parent still has to judge it.

**Gate 7, premises and tests.** (1) Parents wake more than needed for sounds that are not a cry. Test: Ask eight parents of newborns how many unneeded wake-ups a night. (2) A cry detector can tell a cry from a whimper and a sleep sound. Test: Test with 200 recorded sounds; it passes if at least 190 are classified as a parent would. (3) A parent will trust the device enough to sleep through the small sounds. Test: Run a one-week trial with ten parents; it passes if at least 7 say they slept through at least one night. The weakest is the second. A detector that misses a cry is the danger, and a parent who knows that cannot trust it. The test is on missed cries in particular. I test it first.

**Gate 8, options and choice.** Option A is a small unit by the cot that detects a cry and wakes the parent with a light and a sound on a second unit. Option B is a camera that shows the baby on a phone. Option C is a log of the night’s sounds that the parent checks in the morning. Choose A. It acts only on the cry, which is the one signal the parent wants to act on. B keeps the parent checking the screen, which is the habit I want to end. C helps after the night, which is too late.

**Gate 8, version one and what it gives up.** In: two small units, one near the cot with a microphone and one beside the parent; the first listens, and wakes the second with a soft light and a sound only when it hears a cry for more than 10 seconds; no camera, no breathing claim and a clear line that it does not replace checking the baby. Out for now: video, breathing, a phone app, a log of sounds and any health claims. It gives up a view of the baby, and any measure of breathing or sleep; I accept that because sound is the one thing I can detect without a medical claim, and a cry is the signal the parent acts on.

**Gate 9, metric, guardrail, direction check.** Metric: the median unneeded wake-ups per night. It stands in for “sleeps through the small sounds”; it misses the parent who sleeps through a cry, so I add the count of cries not answered. Guardrail: a cry the parent did not hear. Direction check: “Does focusing on the parent who wakes at every small sound work for you, or should I look at the parent who fears the baby has stopped breathing?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add AI that tracks the baby’s breathing and sleep and sends reports.” It makes a health claim with no approval, and a wrong reading can hurt.

**Compare with.** Example 32 (alarm clock for a person with a visual impairment, a device whose failure the user cannot see) and Example 49 (a pill reminder).

### Example 55: A watch for a child who walks to tuition alone

**Prompt.** Design a device for a parent whose ten-year-old walks to tuition alone.

**What this example teaches.** How to design for a user, the child, who is not the buyer, and how privacy for the child is a first-order concern.

**Gate 1, name the type.** “This is a design-for-a-user question about a device a child wears and a parent buys, so I will check both people, the cost, what a phone does and what data could be misused.” A device on a child collects a child’s location, so naming “device” and “child” sets privacy as the top risk.

**Gate 2, clarify.** Ask two things. First: Does the child already have a phone, or none? A child with a phone can be called; one without needs the device to do calls. Different builds, so it passes. Second: Does the parent want to know where the child is all the time, or only that the child reached? Live tracking is a surveillance product; an arrival note is a reassurance product. The answer changes the data and the risk, so it passes. You skip the school, because the walk is the same wherever the school is.

**Gate 3, assumptions as questions.** “I’ll assume a ten-year-old in Chennai who walks 1.2 km to tuition each evening, with no phone, and a mother at work who wants to know that the child arrived. Tell me if that is wrong.” “Wants to know that the child arrived” is a bet that avoids the tracking product.

**Gate 4, segment and choose.** Split by what the parent needs: the arrival-checker (needs to know the child got there); the live-tracker (wants to see the child’s position on the way); the caller (wants the child to be able to reach a parent in trouble). Need-difference test: the first needs one message, the second needs constant location, the third needs a call button. Three groups, three builds, so the split is real. You choose the arrival-checker. I say three reasons aloud: the parent’s worry is whether the child got there, and one message answers it; it collects far less data than tracking, so it is safer for the child; and I can measure it as the parent’s calls to check. The call button is part of the same device.

**Gate 5, goal.** “A parent knows that a child who walks alone reached the destination, without tracking the child’s route. Google gains a trusted family device and a base for more family products with a record of safe handling.” Three-features test: an arrival message when the child reaches a place the parent set, a button that calls three set numbers or a message if the child is late could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there are children’s smartwatches with live location and calls, some phones offer a family sharing mode with location, and some apps send arrival notes. I am not sure how many are used in India for children under 12, or how they handle consent and data, so I will assume most are live-tracking products. Gap test: is the problem already solved for this parent? Partly. Tracking exists and gives more than the parent needs. That is a job gap: the product answers “where is my child”, and the parent needs “did my child arrive”.

**Gate 7, premises and tests.** (1) Parents worry about arrival more than the route. Test: Ask eight parents of children who walk alone what they check and when. (2) A child will keep a watch on and press the call button in trouble. Test: Trial with ten children for two weeks; it passes if at least 8 wear it every day. (3) The arrival message is right: it never says “reached” when the child has not. Test: Test 100 walks with a known route; it passes if there are at most 2 false “reached” messages. The weakest is the third. A false “reached” is the worst case: the parent stops worrying when the child is lost. I test it first.

**Gate 8, options and choice.** Option A is a simple watch that sends one message when the child reaches the set places, with a call button for three numbers and no location history. Option B is a watch with live location for the parent. Option C is a family-sharing mode on the child’s school bag tag. Choose A. It answers the question the parent has, with the least data about the child. B answers a bigger question and creates a record that can be misused. C is a tag the child may leave behind.

**Gate 8, version one and what it gives up.** In: a watch with a button, a speaker and a SIM, that tells the parent “reached tuition” when the child is within 50 metres of a set place and for two minutes, a call button to three numbers, an alert if the child has not arrived 15 minutes after the usual time, and no stored route. Out for now: live tracking, location history, a screen with apps, games and a camera. It gives up any view of the route, and any play features; I accept that because arrival and a call button answer the worry, and a device that keeps no route cannot leak one.

**Gate 9, metric, guardrail, direction check.** Metric: the weekly number of check calls by the parent. It stands in for “peace of mind”; it misses a parent who trusts the watch and is wrong, so I add the count of false “reached” messages. Guardrail: a false “reached” message, or any child location seen by someone who should not see it. Direction check: “Does focusing on the parent who wants to know the child arrived work for you, or should I look at the parent who wants to see the route?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d give the child a smartwatch with live tracking and a camera.” It creates the most data about a child and does not answer the parent’s question.

**Compare with.** Example 17 (parent and teen phone use) and Example 15 (a 10-year-old and homework).

### Example 56: A kitchen assistant for a person cooking three dishes

**Prompt.** Design a kitchen assistant for a person cooking several dishes at once.

**What this example teaches.** How to find a usage gap in a mature product, and why safety around fire sets what the device may and may not do.

**Gate 1, name the type.** “This is a design-for-a-user question about a device in a kitchen, so I will check who cooks, who buys, what it costs, what a phone or a speaker already does and what a mistake near a flame could do.” A kitchen device is used with wet hands and a flame, so naming “device” and “kitchen” makes safety the first guardrail.

**Gate 2, clarify.** Ask two things. First: Is the cook following a recipe, or cooking from habit? A recipe needs steps read out; habit needs timers and reminders. Different builds, so it passes. Second: Are the hands busy or wet most of the time? If yes, voice is the only interface. The answer sets the interface, so it passes. You skip the cuisine, because the timing problem is the same for any cuisine.

**Gate 3, assumptions as questions.** “I’ll assume a working person in a flat in Mumbai cooking dinner for the family, with dal on the stove, rice in a cooker and a vegetable on a pan, using a smart speaker on the shelf. Tell me if that is wrong.” Naming three dishes gives the product a real juggling problem to solve.

**Gate 4, segment and choose.** Split by what goes wrong while cooking: the over-cooker (forgets one dish and it burns); the timer-mixer (sets several timers and cannot tell which is which); the recipe-follower (loses their place in a recipe while their hands are busy). Need-difference test: the first needs a reminder for the dish, the second needs named timers, the third needs a recipe that follows the cook. Three groups, three builds, so the split is real. You choose the timer-mixer. I say three reasons aloud: it happens every time a person cooks more than one dish; a wrong guess about a timer burns a dish or leaves it raw; and I can measure it as dishes that came out right. Burning is a result of the timer mix-up, and the recipe is a different job.

**Gate 5, goal.** “A person cooking three dishes at once knows which timer belongs to which dish and is told when each is ready, without touching anything. Google gains more daily use of the speaker in the kitchen, which is a regular, trusted moment.” Three-features test: named timers by voice, a spoken “what is left” or a screen that lists the timers could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, speakers and Assistant can set several timers and name them if asked, and ask how long is left. I am not sure how often people name timers, so I will assume most say “set a timer for ten minutes” and end up with several unnamed timers that ring the same way. Gap test: is the problem already solved for this person? The capability exists. Most people do not use names. That is a usage gap: the product can name timers, and the way people speak, “ten minutes”, gives it nothing to name.

**Gate 7, premises and tests.** (1) People set unnamed timers and then cannot tell them apart. Test: Ask eight cooks how often they have confused two timers. (2) Assistant can guess the dish from what the person is cooking or says, and a one-line question gets the name. Test: Test with ten cooks: when they say “ten minutes”, the device asks “for what?” and they answer; it passes if at least 8 answer. (3) The names are read back when the timer rings, and the person knows which dish. Test: Test 30 timer rings; it passes if at least 28 are understood without looking. The weakest is the second. If the question “for what?” annoys people more than it helps, they will stop answering. I test it first.

**Gate 8, options and choice.** Option A is when a second timer is set, the device asks “for what?” once and reads the name when it rings. Option B is a screen on the speaker that shows all the timers. Option C is automatic detection of the dish from a recipe. Choose A. It adds a name at the moment of need and needs no screen, which suits wet hands. B needs the person to look. C needs a recipe the person is not using.

**Gate 8, version one and what it gives up.** In: on a speaker or display, when a second timer is set within 30 minutes, one question “what is it for?” and the name is spoken when the timer rings, such as “the dal timer is done”, plus “what is left?” naming each timer. Out for now: recipes, stove control, automatic names, a screen layout, cooking steps and any control of a stove. It gives up recipes and any control of a stove or cooker; I accept that because a naming question is a small change that tests the weakest premise, and controlling a flame would add a safety risk.

**Gate 9, metric, guardrail, direction check.** Metric: the share of multi-timer sessions with nothing overcooked or undercooked. It stands in for “knew which timer was which”; it misses a person who ignored the question, so I add how many named timers were answered. Guardrail: a person who leaves a flame because the device said a dish was done when it was not. Direction check: “Does focusing on the person who mixes up timers work for you, or should I look at the person who loses their place in a recipe?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a robot chef.” It is far from the problem and carries real risk near a flame.

**Compare with.** Example 2 (weeknight cooking) and Example 24 (waking up on time, a reminder problem).

## Examples 57 to 64: accessibility, second set

Eight more problems where the user is not like the designer. The rule is the same as in Part 3: design with the community and not for it, and say what the product must never do.

### Example 57: A deaf person making a call to the bank

**Prompt.** How would you help a deaf person make a phone call to their bank?

**What this example teaches.** How to design for a task that must be done by voice, where a relay has to be exact and the person’s money is at stake.

**Gate 1, name the type.** “This is a design-for-a-user question for a task that assumes hearing, a phone call, so I will find who this person is, what the call is for and what a mistake costs.” Naming the assumption in the task, that the call is by voice, tells the interviewer you will question the task and not only the screen.

**Gate 2, clarify.** Ask two things. First: Does the person use sign language, written Hindi or English, or lip-reading? Each calls for a different channel: video, text or captions. The answer sets the build, so it passes. Second: Is the call to the bank to ask something or to do something, such as stop a card? Asking can be repeated; doing may be urgent and costly if wrong. The answer sets the guardrail, so it passes. You skip the bank, because the problem is the same for any bank.

**Gate 3, assumptions as questions.** “I’ll assume a deaf adult in a mid-sized city who reads and types Hindi and English on a smartphone, and who needs to stop a lost card. Tell me if that is wrong.” “Stop a lost card” is urgent and costly, which fixes the standard of accuracy.

**Gate 4, segment and choose.** Split by what the call is for: the urgent caller (has lost a card or sees a fraud and must act now); the enquirer (wants a balance, a status or a statement); the long-call person (needs to sort out a dispute that takes many turns). Need-difference test: the first needs speed and exactness, the second needs a short answer, the third needs a long conversation. Three groups, three builds, so the split is real. You choose the urgent caller. I say three reasons aloud: a delay here costs money, so the pain is highest; the call is short and follows a script, so it can be done exactly; and I can measure it as urgent calls that end with the card stopped. The enquirer is a second step, and the dispute is a long conversation that needs a human relay.

**Gate 5, goal.** “A deaf person who has lost a card stops it in one call, within minutes, and knows it is done. Google gains trust in Google’s accessibility work and a use of the phone that is not only for hearing people.” Three-features test: typed text spoken to the bank with the replies shown as captions, quick phrases for common requests or a video link to a sign-language relay could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Android has Live Caption for audio on the phone and a feature that lets a person type and have the phone speak on a call. I am not sure how well these work in Hindi, on a call with background noise, or with banks’ automated menus, so I will assume captions are uneven and that a menu that asks for key presses is hard to follow. Gap test: is the problem already solved for this person? Partly. The pieces exist, and the person must manage the call, the menu and the typing together. That is a job gap: the tools handle text and speech, and the urgent job is “stop this card now”.

**Gate 7, premises and tests.** (1) Deaf people avoid calling the bank for urgent things and ask someone to call. Test: Ask eight deaf adults what they did the last time they needed to call a bank. (2) A set of ready phrases such as “I have lost my card, please block it” can start the call in under 15 seconds. Test: Time ten people starting a call with a mock; it passes if at least 8 start in 15 seconds. (3) The captions of the bank’s replies are right for the numbers and the words that matter, such as the last four digits. Test: Test 50 recorded bank calls; it passes if at least 48 have every number correct. The weakest is the third. A wrong digit in a caption could stop the wrong card or confirm a wrong action. I test it first.

**Gate 8, options and choice.** Option A is a call screen with typed quick phrases spoken aloud and live captions of the bank’s replies with the key numbers highlighted. Option B is a text chat the bank offers. Option C is a sign-language video relay. Choose A. It works with any bank and any phone call today. B depends on every bank. C is the best experience and needs trained interpreters, which I cannot supply at scale. A can also call a relay later.

**Gate 8, version one and what it gives up.** In: for outgoing calls to a bank, a screen with five quick phrases (block my card, check my balance, I am deaf and will type, please repeat, please spell it), typed text spoken in a clear voice, live captions of what the bank says in Hindi or English, and numbers shown large and read back for the person to confirm before any action. Out for now: other kinds of calls, sign-language relay, long disputes and calls in other languages. It gives up any call that is not about a card or a balance; I accept that because urgent card calls follow a script, so the phrases can be tested for exactness.

**Gate 9, metric, guardrail, direction check.** Metric: the share of urgent calls that end with the card blocked. It stands in for “got it done alone”; it misses calls that blocked the wrong card, so I add the count of confirmations that did not match the card. Guardrail: a wrong card blocked, or a wrong amount confirmed from a wrong caption. Direction check: “Does focusing on the urgent card call work for you, or should I look at routine enquiries such as a balance?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a better speech-to-text model.” It improves captions but does not give the person a way to speak, or protect the numbers.

**Compare with.** Example 13 (a hard-of-hearing person in a group conversation) and Example 9 (a first digital payment, a money task with a first-time user).

### Example 58: A student with dyslexia reading a textbook on a phone

**Prompt.** How would you help a student with dyslexia read a textbook on a phone?

**What this example teaches.** How to help a person read without changing what they read, and why altering the content is the harm to guard against.

**Gate 1, name the type.** “This is a design-for-a-user question about reading, so I will find who this student is, what makes the page hard and what I must not change.” A reading tool that rewrites the text can teach the wrong thing, so naming “what I must not change” is the first design decision.

**Gate 2, clarify.** Ask two things. First: Is the trouble with reading the letters and words, or with keeping the place on a long page? Letters and words need a different font or spacing; keeping place needs a guide. Different builds, so it passes. Second: Is the book a PDF scan, or a text file the phone can reflow? A scan has no text to change; a text file can be reshaped. The answer sets what is possible, so it passes. You skip the subject, because the reading problem is the same across subjects.

**Gate 3, assumptions as questions.** “I’ll assume a Class 9 student in India with dyslexia, who reads a science PDF on a phone for homework and takes about twice as long as classmates. Tell me if that is wrong.” “Twice as long” gives a number the metric can test against.

**Gate 4, segment and choose.** Split by where the reading breaks: the letter-mixer (confuses similar letters and words); the place-loser (loses the line after a few lines); the slow-decoder (reads each word with effort and forgets the sentence). Need-difference test: the first needs a clearer typeface and spacing, the second needs a line guide, the third needs read-aloud with highlighting. Three groups, three builds, so the split is real. You choose the slow-decoder. I say three reasons aloud: effort spent on decoding leaves nothing for understanding, so the loss is largest; reading aloud with the word highlighted helps decoding without changing the words; and I can measure it as comprehension after a fixed time. The letter-mixer and place-loser are helped by settings that can follow.

**Gate 5, goal.** “A student with dyslexia reads a textbook page in the usual time and understands it. Google gains a reading tool for all students that makes Google’s reading products trusted in schools.” Three-features test: read-aloud with the word highlighted, wider spacing and a plain font or a line guide could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Android has Select to Speak, Chrome has a reading mode on some pages, and Books and Docs have text options. I am not sure how well they handle Indian-language PDFs or scanned pages, so I will assume they work on text that can be selected and not on scans. Gap test: is the problem already solved for this student? For text pages, partly. For scanned textbooks, no. That is a left-out gap: the tools work where the text is real text and the student’s book is a picture of a page.

**Gate 7, premises and tests.** (1) Decoding effort is the main reason for slow reading and weak understanding. Test: Ask eight students and their teachers where time goes on a page. (2) Highlighted read-aloud helps a student understand a page and does not make them rely on it. Test: Test with ten students: read a page with and without; it passes if at least 7 answer more comprehension questions right with it. (3) A scanned page can be read aloud in the right order, with the right word highlighted. Test: Test 50 scanned pages; it passes if at least 45 have the right order and highlight. The weakest is the third. If the order is wrong, a diagram caption is read in the middle of a sentence, and the student is more confused than before. I test it first.

**Gate 8, options and choice.** Option A is read-aloud with the current word highlighted, over text or scanned pages, with the page unchanged. Option B is a reading mode that changes fonts, spacing and colours. Option C is a summary of each page in simpler words. Choose A. It helps decoding and leaves the text as the author wrote it. B helps some students and is a setting; it can follow. C changes the content, which can teach the wrong thing, and the student still has to read the exam.

**Gate 8, version one and what it gives up.** In: on a textbook page shown on the phone, a “read this page” button that reads each paragraph in order at a chosen speed with the current word highlighted, and a button to skip a figure; scanned pages are read after the page is recognised, and the page itself is not changed. Out for now: summaries, font changes, a line guide, translation and any rewriting. It gives up the settings that help the letter-mixer and the place-loser; I accept that because read-aloud is the biggest help for decoding, and keeping the page unchanged guards against teaching the wrong thing.

**Gate 9, metric, guardrail, direction check.** Metric: the share who answer three of four questions after 10 minutes. It stands in for “reads with understanding”; it misses a student who relies on the voice for ever, so I add a monthly reading-aloud test without help. Guardrail: a page read in the wrong order or a wrong word, which teaches something false. Direction check: “Does focusing on the student who works hard to decode each word work for you, or should I look at the student who loses their place on the line?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a dyslexia font and tell students to use it.” It helps some, and does not address decoding effort.

**Compare with.** Example 15 (a 10-year-old and homework) and Example 51 (a reading device for a seven-year-old, another reading product).

### Example 59: A wheelchair user finding a step-free route

**Prompt.** How would you improve Google Maps for a wheelchair user in an Indian city?

**What this example teaches.** How to build data nobody holds yet, and why a wrong “step-free” label can strand a person.

**Gate 1, name the type.** “This is an improve question for a user the product barely knows, so I will find what data is missing and what a wrong label could do.” A wrong accessibility label puts the person in a worse place than no label, so naming that first sets the standard of proof.

**Gate 2, clarify.** Ask two things. First: Is the person travelling on foot and by wheelchair, or using a bus or a cab as well? Walking routes need pavement data; a bus or cab needs vehicle access. Different data, so it passes. Second: Is the trouble the route, or the entrance of the place? The route needs kerbs and ramps; the entrance needs steps and doors. Different data, so it passes. You skip which city, because the method is the same in any city and I will start with Bengaluru.

**Gate 3, assumptions as questions.** “I’ll assume a manual wheelchair user in Bengaluru who goes to a clinic or office about 1.5 km away on foot, and who does not know whether the route has steps or broken pavement. Tell me if that is wrong.” 1.5 km on foot gives a route short enough to be checked.

**Gate 4, segment and choose.** Split by what blocks the person: the kerb-blocked (a missing ramp at a crossing); the pavement-blocked (a pavement with a parked vehicle, a hole or a stall); the entrance-blocked (steps at the door of the destination). Need-difference test: the first needs ramp data, the second needs current conditions, the third needs entrance data. Three groups, three builds, so the split is real. You choose the entrance-blocked. I say three reasons aloud: a person who reaches the door and cannot enter has lost the whole trip; the entrance is a fixed fact, so it holds still and can be recorded once; and I can measure it as trips that end at an enterable door. Kerbs and pavements change and need live data.

**Gate 5, goal.** “A wheelchair user knows before leaving whether the destination has a step-free entrance. Google gains richer place data for accessibility that every later user benefits from and trust from a group that is often left out.” Three-features test: a label “step-free entrance” on the place, a photo of the door or a note on the ramp’s side could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps has a wheelchair-accessible label for some places, which owners or contributors can add, and it shows accessible entrances in some malls and stations. I am not sure how many clinics and offices in Bengaluru have it, so I will assume most do not. Gap test: is the problem already solved for this user? For a few big places, yes. For most, no. That is a left-out gap: the label exists and almost nobody has filled it in.

**Gate 7, premises and tests.** (1) Wheelchair users avoid trips because they cannot know about the entrance. Test: Ask eight wheelchair users which trips they skipped last month and why. (2) Visitors will add the entrance fact with one tap after a visit. Test: Show a mock question to ten people who used a ramp or a lift and count answers. (3) The answers are right: a place marked step-free has no steps. Test: Check 40 marked places by visit; it passes if at least 38 are truly step-free. The weakest is the third. A wrong “step-free” label strands a person at a flight of steps far from home. I test it first.

**Gate 8, options and choice.** Option A is a one-tap question after a visit, “was there a step at the entrance?”, with a label once several people agree and a photo confirms. Option B is a request to owners to fill in the label. Option C is a survey by volunteers across a neighbourhood. Choose A. It reaches the places people actually visit, and each answer is cheap. B depends on owners, who often do not respond. C is accurate but slow and expensive. A can start from the places that already have a photo of the door.

**Gate 8, version one and what it gives up.** In: for clinics, offices and banks in one city, one tap after a visit asking “was the entrance step-free?”; a label “step-free (4 people)” appears once at least 4 people agree and one photo of the entrance exists, with a note “last checked” and a one-tap “this is wrong”. Out for now: kerbs, pavements, interiors, buses and any other city. It gives up the route to the door and the inside of the building; I accept that because the entrance is a fixed fact that holds still, and the label tests whether people will add data.

**Gate 9, metric, guardrail, direction check.** Metric: the share of trips to a labelled place that end with the person entering. It stands in for “arrived and could enter”; it misses people who did not make the trip because the label said no, so I add the count of trips planned. Guardrail: a person sent to a place whose label was wrong. Direction check: “Does focusing on whether the entrance is step-free work for you, or should I look at the route and kerbs on the way?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d route wheelchair users on the smoothest road.” It names no data and cannot know which roads are smooth.

**Compare with.** Example 31 (Maps, the last 100 metres) and Example 14 (a blind person at a bus stop).

### Example 60: An older person with low vision reading a printed bill

**Prompt.** How would you help an older person with low vision read and pay a printed electricity bill?

**What this example teaches.** How to design for a task where a misread number is a financial harm, and why the product should read back what it understood.

**Gate 1, name the type.** “This is a design-for-a-user question for a task with a printed page and money, so I will find who this person is, what is hard and what a wrong number costs.” A bill has an amount, a due date and an account number, and a wrong one costs money or the connection, so I will treat accuracy as the first design rule.

**Gate 2, clarify.** Ask two things. First: Does the person see large print, or almost nothing? Large print can be helped by a bigger view; almost nothing needs voice. Different builds, so it passes. Second: Does the person pay by themselves, or have someone pay? If they pay themselves, the read-aloud must lead to a payment; if someone pays, the read-aloud only needs to inform. The answer changes the build, so it passes. You skip the electricity board, because the layout differs by board and I will start with one.

**Gate 3, assumptions as questions.** “I’ll assume a 72-year-old in Pune with low vision who lives with a spouse, has a smartphone and pays the bill through a payment app with help. Tell me if that is wrong.” Saying “with help” tells the interviewer you know the real flow today.

**Gate 4, segment and choose.** Split by what the person needs from the bill: the amount-reader (needs the amount and the due date); the checker (wants to know the bill is right and not a mistake); the payer (wants to pay without help). Need-difference test: the first needs two facts read aloud, the second needs comparison with earlier bills, the third needs a safe payment. Three groups, three builds, so the split is real. You choose the amount-reader. I say three reasons aloud: reading the amount and the date is the first step of every other job; it is two short facts, so I can make it exact; and I can measure it as bills read correctly. Checking and paying come after the facts are right.

**Gate 5, goal.** “An older person with low vision hears the amount and the due date of a printed bill, correctly, in a few seconds. Google gains a trusted use of Lens for older people, and a path to payment inside Google’s apps.” Three-features test: a button that reads the amount and due date aloud, a large-print view of the key facts or a message to a family member could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Lens can read text aloud and translate it, and Assistant can read what the camera sees in some modes. I am not sure how reliably it picks the amount from a long bill with several numbers, so I will assume it reads everything and the person must find the amount. Gap test: is the problem already solved for this person? Partly. The text can be read, and the right numbers are not picked out. That is a job gap: the product reads a page and the person needs two facts from it.

**Gate 7, premises and tests.** (1) People with low vision cannot find the amount among the other numbers on a bill. Test: Ask eight such people how they find the amount today. (2) A spoken “amount due 1,840 rupees, due 15 March” is enough to start. Test: Test with ten people and see how many say they could act on it; it passes if at least 8 do. (3) The amount and the date are read correctly from a photo taken by a person with poor sight. Test: Test 100 photos from low-vision people; it passes if at least 97 have the right amount and date. The weakest is the third. A wrong amount read with confidence leads to a wrong payment. I test it first.

**Gate 8, options and choice.** Option A is a camera button that reads “amount due” and “due date” aloud, then repeats the amount digit by digit and asks “is that right?”. Option B is a large-print copy of the whole bill on the phone. Option C is a link that sends the bill to a family member. Choose A. It does the one job the person needs and checks itself by reading the amount twice. B still needs the person to find the amount. C depends on someone being free.

**Gate 8, version one and what it gives up.** In: for the bills of one electricity board, a camera button that speaks the amount due and the due date, repeats the amount digit by digit, asks “is that right?”, and says “not sure, please check” when the picture is unclear. Out for now: other bills, payment, history, comparison and sending to family. It gives up payment and any other bill; I accept that because the amount and the date are the two facts needed, and the read-back is the check.

**Gate 9, metric, guardrail, direction check.** Metric: the share of bills with the amount and date stated correctly. It stands in for “knows what to pay”; it misses the person who is told correctly and still pays late, so I add the share paid on time. Guardrail: a person told a wrong amount or date. Direction check: “Does focusing on reading the amount and the date work for you, or should I look at helping the person pay the bill alone?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add an AI that reads the whole bill and explains it.” It adds more to listen to and still risks a wrong number.

**Compare with.** Example 9 (a first digital payment) and Example 58 (a student with dyslexia reading, another design that must not alter the content).

### Example 61: Typing on a phone with a hand tremor

**Prompt.** How would you improve typing on a phone for an older person whose hands shake?

**What this example teaches.** How to design a correction that helps without silently changing the person’s words, and why an undone message is the best measure.

**Gate 1, name the type.** “This is an improve question about a keyboard for a person whose touches land in the wrong place, so I will look at what goes wrong and what a correction could do wrong.” An aggressive auto-correct fixes some errors and creates others in the person’s own words, so I will treat silent changes as the harm.

**Gate 2, clarify.** Ask two things. First: Does the person miss keys, or touch the right key twice? Missing needs bigger or smarter targets; doubles need a delay. Different builds, so it passes. Second: Does the person type in English, in Hindi or in a mix? A mix makes predictions harder and corrections riskier. The answer sets what the keyboard can guess, so it passes. You skip the phone brand, because the problem is the same on any phone.

**Gate 3, assumptions as questions.** “I’ll assume a 68-year-old in Kochi with an essential tremor who messages family in Malayalam and English on a smartphone and makes about one error in eight touches. Tell me if that is wrong.” “One in eight” gives the metric a starting point.

**Gate 4, segment and choose.** Split by how the tremor affects typing: the key-misser (lands on a neighbouring key); the double-toucher (registers one touch as two); the slide-slipper (drags a finger and triggers a wrong action). Need-difference test: the first needs larger targets or touch correction, the second needs a hold-time setting, the third needs ignoring drag. Three groups, three builds, so the split is real. You choose the key-misser. I say three reasons aloud: neighbouring-key errors are the most common; they can be reduced by using the person’s own touch pattern; and I can measure it as errors per hundred characters. The double-toucher is helped by an existing setting, as far as I know.

**Gate 5, goal.** “A person with a hand tremor types a message with few errors and never has a word changed that they did not mean. Google gains Gboard use among older people and more messages written in their own language.” Three-features test: touch correction learned from the person, a larger keyboard or a suggestion bar that shows the likely word could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Gboard has auto-correct, suggestions, a one-handed mode, size options and glide typing, and Android has touch delay settings. I am not sure how it adapts to a person who consistently misses to one side, so I will assume the keyboard is the same for everyone. Gap test: is the problem already solved for this person? Partly. Settings exist and the keyboard does not learn from the person. That is a usage gap: a setting is a thing the person must find, and the pattern is something the product could learn.

**Gate 7, premises and tests.** (1) A person’s misses follow a pattern, such as landing a little left and below the key. Test: Record the touches of eight people with tremor on a test sentence and map the misses. (2) A touch correction based on this pattern reduces errors without changing correct touches. Test: Test on those recordings; it passes if errors fall by at least a third and correct touches change in at most 1 in 100. (3) The person does not notice or mind a keyboard that quietly adapts. Test: Ask ten people after a week; it passes if at least 8 say it felt normal or better. The weakest is the second. A correction that changes a correct touch makes the keyboard feel wrong and erodes trust. I test it first.

**Gate 8, options and choice.** Option A is a keyboard that learns a person’s touch offset and shifts the key targets accordingly, with no change to what is shown. Option B is a larger keyboard. Option C is a “tremor mode” the person sets up with a test sentence. Choose A. It adapts without asking the person to do anything, and it preserves what the person typed. B helps, and many keep the same misses. C needs setup that older users skip.

**Gate 8, version one and what it gives up.** In: after the first 200 touches, the keyboard shifts its key targets by the person’s average offset, shows nothing different, and offers a one-tap “this typed the wrong key” that tells it to learn more. Out for now: tremor mode, hold-time settings, new layouts and auto-correct changes. It gives up people who need a bigger layout or a delay; I accept that because adapting targets is the least visible change and is easy to undo, and it tests the weakest premise with no new screen.

**Gate 9, metric, guardrail, direction check.** Metric: the characters retyped per hundred. It stands in for “errors”; it misses an error the person never noticed, so I add the share of messages with an undo after sending. Guardrail: a word the person did not mean, sent in a message. Direction check: “Does focusing on the person who misses the key work for you, or should I look at the person whose touch registers twice?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add voice typing and tell them to talk instead.” It changes the task, and not everyone wants to dictate private messages.

**Compare with.** Example 16 (grandparents’ video calls) and Example 45 (Android for a first-time user over 55).

### Example 62: A colour-blind colleague reading a status chart

**Prompt.** How would you help a colour-blind person read a red, amber and green status chart in Google Sheets?

**What this example teaches.** How to fix a default that excludes a group, with a change that costs others nothing, and how to measure by a test everyone can run.

**Gate 1, name the type.** “This is an improve question about a default that fails some people, so I will check how many, how they fail, and whether the fix costs everyone else anything.” A fix that spoils the chart for everyone else will be reversed, so naming the cost to others in advance keeps the idea alive.

**Gate 2, clarify.** Ask two things. First: Does the person confuse red and green, or blue and yellow? Red and green is the common type and needs shape or label; blue and yellow is rare and needs a different palette. Different builds, so it passes. Second: Is the chart viewed on screen, or printed in black and white? A printed grey chart loses colour for everyone. The answer sets what the fix must survive, so it passes. You skip the data, because the chart reading problem is the same whatever the numbers are.

**Gate 3, assumptions as questions.** “I’ll assume a colleague with red-green colour blindness who reads a weekly project status chart with red, amber and green cells in a Sheet, mostly on screen. Tell me if that is wrong.” Red-green is the most common type, which is why it is the starting assumption.

**Gate 4, segment and choose.** Split by how the chart is read: the status-reader (needs to know if a task is on track); the trend-reader (reads a line chart with several coloured lines); the printer (prints the chart in grey). Need-difference test: the first needs a label or shape in each cell, the second needs distinct line styles, the third needs a pattern that survives grey. Three groups, three builds, so the split is real. You choose the status-reader. I say three reasons aloud: status cells are the most common use of red, amber and green, so the group is large; a wrong reading, “green” for “red”, is a plain failure; and I can measure it as correct readings in a test. Line charts and print are second steps with the same idea.

**Gate 5, goal.** “A colour-blind person reads every status cell correctly at a glance, and no one else sees a worse chart. Google gains a default in Sheets that works for everyone, which is a product Google can point to.” Three-features test: a letter or shape in each cell, a different pattern per colour or a palette that survives colour blindness could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Sheets lets people set colours and add text or icons through conditional formatting, and Google charts have a few palettes. I am not sure whether any default is colour-blind safe, so I will assume the default red, amber and green rules use colour alone. Gap test: is the problem already solved for this person? Possible, if the author adds text or icons. The default does not. That is a usage gap: the capability exists and the default does not use it.

**Gate 7, premises and tests.** (1) A meaningful share of readers cannot tell the cells apart. Test: Run a test of 10 status cells with 20 colleagues, 4 of them known to be colour blind; it passes if the colour-blind ones get at least 3 wrong while others get none wrong. (2) A small symbol in the cell, such as a check, a dash or a cross, is understood without a key. Test: Show ten people the symbols and ask for the meanings; it passes if at least 9 agree. (3) The symbols do not make the chart look worse to other people. Test: Ask 20 people to rate the two versions; it passes if at least 15 say the new one is as good or better. The weakest is the third. If most people dislike it, authors will turn it off and the default fails. I test it first.

**Gate 8, options and choice.** Option A is add a small symbol to each cell when a rule uses red, amber or green, on by default and easy to turn off. Option B is a colour-blind-safe palette in place of red, amber and green. Option C is a checkbox “colour-blind friendly” that the author must tick. Choose A. It works for the person without asking the author to remember, and keeps the colours people expect. B changes the look for everyone. C is a setting that authors skip, which is what happens today.

**Gate 8, version one and what it gives up.** In: in Sheets conditional formatting, when a rule uses red, amber or green fills, a small symbol (check, dash, cross) appears in the corner of the cell by default, with a switch to turn it off for the sheet. Out for now: line charts, printing, other palettes, and any change to existing sheets without notice. It gives up existing sheets, and the clean look some authors want; I accept that because new rules are where the default can change with no harm to the old sheets, and the switch avoids a battle with authors.

**Gate 9, metric, guardrail, direction check.** Metric: the share of cells read correctly by colour-blind volunteers. It stands in for “can read it”; it misses sheets where authors switched it off, so I add the share of sheets with the symbols on. Guardrail: authors who turn the symbols off in large numbers because they dislike the look. Direction check: “Does focusing on the status cell with a symbol work for you, or should I look at charts that use several colours?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d tell people to use a colour-blind palette.” It leaves the burden on the authors, and the default is unchanged.

**Compare with.** Example 36 (a default that the person must change) and Example 13 (a hard-of-hearing person in a group conversation).

### Example 63: Maps for an autistic adult who avoids loud and crowded places

**Prompt.** How would you improve Google Maps for an autistic adult who finds loud and crowded places hard?

**What this example teaches.** How to design for a need the product does not model at all, and how to use signals that already exist before building new ones.

**Gate 1, name the type.** “This is an improve question about a need Maps does not describe, quiet and crowd, so I will check what signals already exist and what a wrong label could do.” A person with sensory needs can be hurt by a place described as calm that is not, so naming the risk first sets the guardrail.

**Gate 2, clarify.** Ask two things. First: Is the person choosing a place to visit, or planning a time of day? Choosing a place uses a place label; choosing a time uses busyness over the day. Different builds, so it passes. Second: Is the trouble noise, crowd or bright light? Each is measured differently. The answer sets what to show, so it passes. You skip the city, because the idea works in any city and I will start with Bengaluru.

**Gate 3, assumptions as questions.** “I’ll assume an adult in Bengaluru who wants to meet a friend at a cafe and is stressed by noise and crowds. Tell me if that is wrong.” “Noise and crowd” are the two things Maps already partly knows.

**Gate 4, segment and choose.** Split by what the person needs to know: the crowd-avoider (needs to know when the place is empty); the noise-avoider (needs to know if it is loud); the planner (needs to know the layout and where to sit). Need-difference test: the first needs busy times, the second needs a noise rating, the third needs a description of the space. Three groups, three builds, so the split is real. You choose the crowd-avoider. I say three reasons aloud: Maps already shows how busy a place is by hour, so the data exists; a person can use it today with a small change; and I can measure it as visits that last as long as planned. Noise needs new data and the planner needs descriptions.

**Gate 5, goal.** “A person who avoids crowds picks a place and a time that is quiet, and stays for as long as they planned. Google gains more trust in Maps for personal needs and a feature that helps many others, such as parents with young children.” Three-features test: a “quiet hours” label on a place, a search filter for quiet times or a notice when a place is busier than usual could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps shows popular times for many places, with a bar for each hour and a live busy-ness note. I am not sure how many cafes in Bengaluru have this information or how accurate it is, so I will assume it exists for busy places and is thin for small ones. Gap test: is the problem already solved for this person? Partly. The data exists, and it is built for a different question: “when is it popular”, not “when is it calm”. That is a job gap: the product shows crowds as a feature of a place, and this person needs them as a reason to choose a time.

**Gate 7, premises and tests.** (1) People who avoid crowds would plan by hour if it were easy. Test: Ask eight such people how they choose when to go. (2) A single line “quiet before 11 am and after 4 pm” is understood and trusted. Test: Show a mock to ten people and ask if they would plan around it; it passes if at least 8 would. (3) The popular-times data predicts a quiet hour correctly. Test: Check 30 cafes on three visits each; it passes if at least 25 are quiet in the hours labelled quiet. The weakest is the third. A place labelled quiet that is crowded can cause real distress. I test it first.

**Gate 8, options and choice.** Option A is a “quiet hours” line on a place, drawn from popular-times data, with a note on how sure it is. Option B is a filter that shows only places that are quiet now. Option C is a noise rating that visitors add. Choose A. It uses data that exists and answers the person’s question. B follows once the line is trusted. C needs new data and a different kind of question.

**Gate 8, version one and what it gives up.** In: on cafes and restaurants with enough popular-times data, one line in the place card, “usually quiet before 11 am and after 4 pm”, with “not sure” shown for places with thin data, and a one-tap “was it quiet?” after a visit. Out for now: noise ratings, a quiet-now filter, layout and lighting, and any claim for places with thin data. It gives up noise, the second biggest need, and small places; I accept that because the crowd line uses data that exists and has a clear way to check it, and noise needs a new kind of data.

**Gate 9, metric, guardrail, direction check.** Metric: the share of visits in the labelled quiet hours that are rated quiet. It stands in for “the label is right”; it misses people who left early without answering, so I add the share of visits shorter than planned. Guardrail: a person sent to a place labelled quiet that was crowded. Direction check: “Does focusing on quiet hours from the popular-times data work for you, or should I look at noise levels, which need new data?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a sensory-friendly mode with calm colours.” It changes the app’s look and gives no information about places.

**Compare with.** Example 59 (a wheelchair user finding a step-free route) and Example 31 (Maps, the last 100 metres, new place data from visitors).

### Example 64: Voice typing for a person who cannot use a keyboard

**Prompt.** How would you help a person with limited hand movement write a long document in Google Docs?

**What this example teaches.** How to design for a person who depends on voice, where accuracy and editing matter as much as recognition.

**Gate 1, name the type.** “This is a design-for-a-user question about writing without a keyboard, so I will find how the person writes today, what slows them and what a mistake in a document costs.” A person who dictates has to edit by voice too, so naming editing alongside recognition is the first design point.

**Gate 2, clarify.** Ask two things. First: Does the person have no use of their hands, or limited use? With no use of hands, everything must be voice; with limited use, a mix can work. Different builds, so it passes. Second: Is the writing short messages or long documents? A message can be redone; a long document needs navigation and editing by voice. The answer sets the build, so it passes. You skip the topic of the document, because the problem is the same for any text.

**Gate 3, assumptions as questions.** “I’ll assume a graduate student in Delhi with limited hand movement from a spinal injury who writes essays in English and Hindi in Docs by voice and takes about three times as long as classmates. Tell me if that is wrong.” “Three times as long” is a number the idea can try to reduce.

**Gate 4, segment and choose.** Split by where the time goes: the dictator (speaks the words, and corrects errors afterwards); the editor (moves around the document to fix a paragraph by voice); the formatter (sets headings, lists and references by voice). Need-difference test: the first needs recognition, the second needs voice navigation, the third needs voice commands for structure. Three groups, three builds, so the split is real. You choose the editor. I say three reasons aloud: dictating is mostly solved as far as I know and editing by voice is where the time goes; every correction needs several commands; and I can measure it as seconds per correction. Formatting is a second step.

**Gate 5, goal.** “A person who writes by voice corrects an error in a long document in a few seconds, without a mouse. Google gains Docs as a tool a person with limited movement can use alone, and a use of voice that helps everyone who dictates.” Three-features test: a command such as “change ‘there’ to ‘their’ in the second paragraph”, a way to select by saying a word or a spoken numbered grid over the text could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Docs has voice typing with commands for some editing and formatting, and Android has Voice Access with numbered controls. I am not sure how it handles “go to the second paragraph and replace this word” in Hindi, so I will assume English commands are richer than Hindi ones. Gap test: is the problem already solved for this person? Partly. Dictation works, and navigation by voice takes many steps. That is a job gap: the product converts speech to text, and the person needs to edit text with speech.

**Gate 7, premises and tests.** (1) Editing by voice takes the largest share of the person’s time. Test: Time eight people writing 500 words by voice and split the time. (2) A command that names the word and the place, “replace ‘their’ in paragraph two”, is something people will say. Test: Show ten people a list of ten commands and ask which they would use; it passes if at least 7 pick at least 5. (3) The command is understood correctly in English and in Hindi. Test: Test 100 spoken commands in each; it passes if at least 90 are carried out as intended. The weakest is the third. A command that edits the wrong place in a long essay is worse than no command, because the person may not notice. I test it first.

**Gate 8, options and choice.** Option A is a spoken edit command that names the word and the paragraph, and shows the change for the person to confirm. Option B is a numbered grid over the paragraphs for selection by number. Option C is a “fix this sentence” command that rewrites it with a suggestion. Choose A. It cuts the steps of a correction and shows the change before it is made. B is a good fallback for navigation. C changes the person’s words, which they may not want.

**Gate 8, version one and what it gives up.** In: in Docs voice typing, English and Hindi commands of the form “replace X with Y in paragraph N” and “delete the last sentence”, each shown as a highlighted change with “say yes to keep, no to undo”, with undo always available. Out for now: formatting, references, rewriting suggestions and tables. It gives up formatting by voice, and any rewrite of the person’s words; I accept that because correction is the largest cost, and a confirmed change is safe to test.

**Gate 9, metric, guardrail, direction check.** Metric: the median seconds per correction. It stands in for “can edit by voice”; it misses a person who made fewer corrections because it was hard, so I add the number of corrections per document. Guardrail: a wrong place edited without the person noticing. Direction check: “Does focusing on correcting text by voice work for you, or should I look at formatting by voice?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add an AI that writes the essay from the person’s ideas.” It replaces the person’s writing, which is not the goal.

**Compare with.** Example 61 (typing with a hand tremor) and Example 58 (a student with dyslexia reading).

## Examples 65 to 72: everyday India problems where being wrong has a cost

Eight problems where a wrong status, a wrong date or a wrong warning costs money, a year or safety. In each, the guardrail is as important as the idea, and the stop number is counted in people.

### Example 65: A train ticket payment that went through and no ticket

**Prompt.** How would you improve the experience of a person whose payment for a train ticket succeeded but who has no ticket?

**What this example teaches.** How to find a failure moment that is more anxious than frequent, and why a status message must never say more than it knows.

**Gate 1, name the type.** “This is an improve question about one bad moment, the money has left and the ticket is not shown, so I will look at what the person needs to know and what a wrong message could cost.” A person in this moment is anxious about money and a journey, so naming it first keeps the design on clarity and honesty.

**Gate 2, clarify.** Ask two things. First: Is the person booking days ahead, or in the last hour before travel? Days ahead leaves time for a refund; the last hour leaves none. The answer sets how urgent the message must be, so it passes. Second: Does the person pay through a payment app, or on the booking site? A payment app can show a status itself; a site cannot. The answer decides what Google can build, so it passes. You skip which train, because the failure is the same for any train.

**Gate 3, assumptions as questions.** “I’ll assume a person in India paying for a train ticket through a Google Pay payment 3 hours before travel, where the payment shows as successful and the ticket status is unclear for several minutes. Tell me if that is wrong.” “Several minutes” is the key bet; the whole design is for that gap.

**Gate 4, segment and choose.** Split by what the person needs to know: the status-seeker (wants to know whether the ticket is booked); the money-worrier (wants to know the money is safe if it is not); the traveller-with-no-time (needs to choose another way if it fails). Need-difference test: the first needs a clear status, the second needs a refund promise and a date, the third needs a fallback option. Three groups, three builds, so the split is real. You choose the status-seeker. I say three reasons aloud: the first question of every person in this moment is “is my ticket booked”; a clear answer calms the other two worries; and I can measure it as the share who know their status within two minutes. The refund and the fallback follow from the status.

**Gate 5, goal.** “A person who has paid for a ticket knows within two minutes whether it is booked, pending or failed, and what happens to the money. Google gains more trust in paying through Google Pay for travel and fewer people phoning support.” Three-features test: a status card on the payment, a push when the status changes or a “what happens now” line could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, the payment app shows “payment successful” and the booking site shows its own status, and a mismatch is explained in emails or on a help page. I am not sure how the payment app learns the booking status, so I will assume it does not and shows only the payment. Gap test: is the problem already solved for this person? No. The payment is shown and the booking is not. That is a moment gap: two systems each tell half of the story, and the person is left to join them at a worried time.

**Gate 7, premises and tests.** (1) People in this moment do not know whether to pay again. Test: Ask eight people who had this problem what they did in the first ten minutes. (2) A status line in the payment app is read and believed. Test: Show ten people a mock with “payment received, ticket pending” and see how many say they would wait; it passes if at least 8 would. (3) The payment app can receive the booking status in under a minute from the booking site. Test: Test 50 live bookings; it passes if at least 47 return a status in a minute. The weakest is the third. If the status arrives late or wrong, the card says something false at the most worried time. I test it first.

**Gate 8, options and choice.** Option A is a status card on the payment with three states, booked, pending and failed, each with one line on the money. Option B is an automatic retry of the booking. Option C is a one-tap link to cancel and refund at once. Choose A. It answers the question the person has, and it uses the status data that I test first. B can double-book. C can refund a ticket that was in fact booked.

**Gate 8, version one and what it gives up.** In: for train payments made in the app, one card on the payment that says “ticket booked, PNR shown”, “payment received, ticket pending, we will tell you in minutes” or “booking failed, your money returns by the date shown”, updated from the booking site, with “not sure yet” if the status has not arrived. Out for now: retry, cancel, other kinds of tickets and chat support. It gives up any action the person can take from the card; I accept that because a true status is the first need, and an action on a wrong status could make things worse.

**Gate 9, metric, guardrail, direction check.** Metric: the share who know their true status within two minutes. It stands in for “not anxious”; it misses people who know and are still worried, so I add the share who contact support. Guardrail: a card that says “booked” when it is not, or “failed” when it is booked. Direction check: “Does focusing on telling the person the true status work for you, or should I look at giving them a way to cancel and refund at once?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d make payments faster so this never happens.” It cannot be promised, and the person has no help when it does.

**Compare with.** Example 9 (a first digital payment) and Example 37 (a merchant checking totals, a trust-in-the-number problem).

### Example 66: A scam text about a power cut for an older person

**Prompt.** How would you help older people avoid scam messages that say their electricity will be cut tonight?

**What this example teaches.** How to design a warning that people believe, without raising false alarms about real messages, and how to count both kinds of error.

**Gate 1, name the type.** “This is a design-for-a-user question about a scam that works by fear, so I will find who is targeted, what the message does and what a wrong warning costs in each direction.” A warning that is too loud teaches people to ignore it, and one that is too quiet lets the scam through, so naming both errors first keeps the design honest.

**Gate 2, clarify.** Ask two things. First: Does the message ask the person to call a number, to click a link or to install an app? A call needs a different warning from a link, and an app install is the most harmful. Different builds, so it passes. Second: Does the person read messages alone, or with family nearby? A person alone needs a warning on the phone; a person with family can be told by family. The answer sets who the warning is for, so it passes. You skip the state, because the scam is the same in every state.

**Gate 3, assumptions as questions.** “I’ll assume a 66-year-old in a small city who reads text messages alone, receives a message ‘your electricity will be cut tonight, call this number’ and has a real bill due in a week. Tell me if that is wrong.” “A real bill due in a week” is why the person may believe it.

**Gate 4, segment and choose.** Split by how the person responds to the message: the believer (calls the number and gives details); the doubter (is unsure and asks someone); the ignorer (ignores all such messages, including real ones). Need-difference test: the believer needs a strong warning, the doubter needs a quick way to check, the ignorer needs trust restored. Three groups, three builds, so the split is real. You choose the believer. I say three reasons aloud: the believer loses money, which is the costliest outcome; the warning is needed at the moment of reading, before the call; and I can measure it as people who act on a flagged message. The doubter is helped by the same check.

**Gate 5, goal.** “An older person who gets a message threatening a power cut checks it against their real bill before acting. Google gains a safer messaging experience in India and trust in Google’s messaging and payment apps.” Three-features test: a warning label on messages that threaten a cut, a one-tap check of the real due date from the bill or a block on unknown numbers could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Google Messages labels some messages as spam or suspicious and Google Pay shows bill due dates for linked bills. I am not sure how it treats a message that mimics a utility, or whether the two products talk, so I will assume a scam message looks like any other and the real due date is in a different app. Gap test: is the problem already solved for this person? Partly. Spam is flagged and a utility-style scam may not be. That is a moment gap: the true information, the due date, exists in another app at the moment the person reads the message.

**Gate 7, premises and tests.** (1) Believers act within minutes and before asking anyone. Test: Ask eight people who fell for such a message how long they took to call. (2) A label “this may be a scam, check your real bill” is read and changes what the person does. Test: Show a mock to ten older people; it passes if at least 7 say they would check first. (3) The label appears on scam messages and not on real notices from the board. Test: Test 200 messages, 100 real and 100 scam; it passes if at most 2 real ones are flagged and at least 90 scams are flagged. The weakest is the third. A label on a real notice teaches the person to ignore labels, and a missed scam brings the harm. I test it first, in both directions.

**Gate 8, options and choice.** Option A is a label on messages that threaten a cut, with a button “see my real due date” that opens the linked bill. Option B is block all messages that mention disconnection. Option C is a call from the bank or the board to confirm. Choose A. It warns at the moment of reading and offers the true date, which breaks the fear. B would block real notices. C depends on others calling and is the scam itself.

**Gate 8, version one and what it gives up.** In: in Google Messages, a label “this may be a scam: real notices do not ask you to call a new number” on messages that threaten a cut and give an unknown number, with a button “see my real bill” that opens the due date in the linked bill, or says “no bill linked”. Out for now: blocking, reports, other utilities, calls and any message from a verified sender. It gives up messages from verified senders, and any block; I accept that because a label with a check keeps the person in control and avoids blocking real notices.

**Gate 9, metric, guardrail, direction check.** Metric: the share who click or call after reading a flagged message. It stands in for “fell for it”; it misses a person who acted without clicking, such as by calling later, so I add the number of fraud reports. Guardrail: a real notice flagged as a scam. Direction check: “Does focusing on the person who believes the message work for you, or should I look at the person who ignores every message, including real ones?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d run a campaign telling older people not to trust messages.” It reaches few and does not help at the moment of reading.

**Compare with.** Example 21 (Gmail newsletters, another message filtering problem) and Example 45 (Android for a first-time user over 55, where scam exposure is the harm).

### Example 67: A parent searching for a school and its admission dates

**Prompt.** How would you improve how a parent finds a school for their child and its admission process in an Indian city?

**What this example teaches.** How to design for a deadline-driven decision, and how a wrong date is a harm that cannot be redone.

**Gate 1, name the type.** “This is an improve question about a search with a deadline, so I will find what the parent needs to know, what exists and what a wrong date would cost.” An admission window closes once a year, so naming the deadline tells the interviewer you know the cost of an error.

**Gate 2, clarify.** Ask two things. First: Is the parent looking for a private school, a government school or both? Private schools list fees and seats; government schools have quotas and catchments. Different data, so it passes. Second: Is the trouble finding schools, or knowing when and how to apply? Finding is a search problem; applying is a date and document problem. The answer sets the build, so it passes. You skip the board of education, because the problem is the same for any board.

**Gate 3, assumptions as questions.** “I’ll assume a parent in Bengaluru with a child turning three, looking for a nursery within 3 km of home, who finds schools on Maps and cannot find the admission dates. Tell me if that is wrong.” “Cannot find the dates” is the failure that the rest of the design addresses.

**Gate 4, segment and choose.** Split by what the parent needs first: the finder (wants a list of schools nearby that suit the child); the date-seeker (wants to know when forms open and close); the document-gatherer (wants to know which documents to bring). Need-difference test: the first needs a list with fees and distance, the second needs dates, the third needs a document list. Three groups, three builds, so the split is real. You choose the date-seeker. I say three reasons aloud: a missed window means a lost year, which is the largest cost; the dates are a few facts per school that can be checked; and I can measure it as parents who find the dates in one search. The list is largely available, and the documents follow the date.

**Gate 5, goal.** “A parent who has found a school learns its admission window and the documents needed in one place, correctly. Google gains more use of Search and Maps for school decisions and richer place data.” Three-features test: a line on the place card with the dates, a reminder before the window opens or a list of documents from the school could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps shows schools with address, phone and reviews, and some schools list admission information on their own sites, and owners can add updates to their profile. I am not sure how many schools add the dates, so I will assume few do. Gap test: is the problem already solved for this parent? The school can be found. The dates are on a different page that is hard to find. That is a left-out gap: the place card lacks the one fact that decides the year.

**Gate 7, premises and tests.** (1) Parents miss windows because the dates are hard to find. Test: Ask eight parents what they found when they looked for dates. (2) A school or an official source can be asked to give the dates, in a simple form, once a year. Test: Call 30 schools; it passes if at least 15 send the dates in a week. (3) The dates shown are correct. Test: Check 30 cards against the school’s notice; it passes if at least 29 are exact. The weakest is the third. A wrong date makes the parent miss a window or turn up too late. I test it first, and cards show “as told by the school on \[date\]”.

**Gate 8, options and choice.** Option A is a school-owned “admissions” line on the place card, filled by the school in a short form and checked against its notice. Option B is a calendar of all school windows in the city. Option C is a reminder for the parent a month before a window. Choose A. It puts the date where the parent looks and comes from the school, which is the source of truth. B depends on A. C helps the parent who has already chosen a school.

**Gate 8, version one and what it gives up.** In: for schools in one city that claim their profile, a form with the opening and closing dates, the age cut-off and the documents, shown on the place card as “Admissions, as told by the school on 12 Nov”, with a link to the school’s notice. Out for now: the calendar, reminders, applying through Google and government schools. It gives up schools that do not claim their profile; I accept that because the school is the only source that can be exact, and claiming a profile is a step many already take.

**Gate 9, metric, guardrail, direction check.** Metric: the share of parents who found the dates in one search. It stands in for “will not miss the window”; it misses a parent who found a wrong date, so I add the count of “this date is wrong” taps. Guardrail: a parent who misses a window because a date was wrong. Direction check: “Does focusing on the dates work for you, or should I look at the list of schools near the home?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a school comparison tool with ratings and AI advice.” It helps the choice and not the missed window.

**Compare with.** Example 31 (Maps, where the data comes from the person who knows) and Example 5 (finding the right doctor).

### Example 68: Maps for a woman travelling alone at night

**Prompt.** How would you improve Google Maps for a woman travelling alone at night in an Indian city?

**What this example teaches.** How to design for safety without promising safety, and how a feature that shares location can harm the person it is meant to protect.

**Gate 1, name the type.** “This is an improve question about a safety need, so I will find what the person needs, what the product can honestly promise and how a sharing feature could be misused.” A product cannot promise that a trip is safe, so naming that limit first keeps the design honest.

**Gate 2, clarify.** Ask two things. First: Is she travelling by cab or auto, by public transport or on foot? A cab has a driver and a record; transit and walking have neither. Different needs, so it passes. Second: Does she want to be reachable by someone, or to avoid certain places? Being reachable is a sharing feature; avoiding places is a route feature. Different builds, so it passes. You skip the city, because the idea works in any city and I will start with Bengaluru.

**Gate 3, assumptions as questions.** “I’ll assume a woman in Bengaluru going home by app cab around 10 pm, with a family member who worries until she is home. Tell me if that is wrong.” Saying “app cab” gives a record of the trip to build on.

**Gate 4, segment and choose.** Split by what she needs on the trip: the one who wants someone to know (wants a trusted person to follow the trip); the one who wants help when something is wrong (needs a quick way to call for help); the one who wants a safer route (wants to avoid dark, empty roads). Need-difference test: the first needs sharing, the second needs an alert, the third needs route data. Three groups, three builds, so the split is real. You choose the one who wants someone to know. I say three reasons aloud: it is the most common wish, and it is what family members ask for; it uses a feature that exists, so I can improve its use; and I can measure it as trips shared with a contact. Route safety needs data I cannot verify and I should not promise it.

**Gate 5, goal.** “A woman travelling alone at night has a trusted person who follows the trip and is told if something goes wrong, without her having to remember to do it. Google gains more trust in Maps as a companion on trips and a use that families ask for.” Three-features test: trip sharing that starts with a tap, a check-in if the trip stops somewhere unexpected or an automatic message when she arrives could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps can share a live location and trip progress with a contact, and ride apps have their own trip share and an SOS button. I am not sure how many women start sharing at the start of a trip, so I will assume most do not remember to. Gap test: is the problem already solved for this person? The feature exists, and it must be started by hand on every trip. That is a usage gap: the capability is there and the moment of need is when she is busy.

**Gate 7, premises and tests.** (1) Women forget to share or feel awkward asking each time. Test: Ask eight women how often they share a trip at night and why not. (2) A prompt at the start of a night trip, with a saved contact, will be accepted. Test: Show a mock to ten women; it passes if at least 7 would tap it. (3) The system can tell a trip that has stopped for an unusual reason from a normal stop. Test: Test on 100 recorded trips; it passes if at most 3 normal stops are flagged and all 5 staged unusual stops are flagged. The weakest is the third. A false alarm scares a family, and a missed one gives false comfort. I test it first, in both directions.

**Gate 8, options and choice.** Option A is a prompt at the start of a night trip to share it with one saved contact, and a check-in “are you OK?” if the trip stops for more than 10 minutes off the route. Option B is an SOS button that calls the police. Option C is a safe-route score for each road. Choose A. It uses a feature that exists, removes the effort and adds one check. B is an emergency tool the ride apps already offer. C is a claim of safety that I cannot back.

**Gate 8, version one and what it gives up.** In: for trips between 9 pm and 5 am, one prompt “share this trip with Mum?” using a contact the woman chose once, live sharing until arrival, an automatic “arrived” message, and a check-in on her phone if the trip stops for 10 minutes off the route, which goes to the contact if she does not answer in 2 minutes. Out for now: SOS, route scores, sharing with several people and any claim that a route is safe. It gives up any promise about the route, and any emergency call; I accept that because sharing is what the family asks for and can be made honest, while a safety score cannot.

**Gate 9, metric, guardrail, direction check.** Metric: the share of night trips shared with a contact. It stands in for “someone knew”; it misses a shared trip that nobody watched, so I add the share of shared trips where the contact opened the link. Guardrail: sharing started without her knowledge, or a false alarm that frightens the contact. Direction check: “Does focusing on a prompt that shares the trip work for you, or should I look at route safety?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a safety score for each road and avoid the dark ones.” It is a claim without data and can mislead.

**Compare with.** Example 31 (Maps, where new data comes from visitors) and Example 17 (parent and teen phone use, where sharing has a boundary).

### Example 69: Keeping a child’s vaccination record

**Prompt.** How would you help a parent keep track of a child’s vaccinations in India?

**What this example teaches.** How to design a reminder where the schedule must be right, and why an “up to date” message can be as harmful as a miss.

**Gate 1, name the type.** “This is a design-for-a-user question about a health record, so I will find who keeps it today, what goes wrong and what a wrong date or wrong ‘up to date’ could cost.” A health reminder that is wrong can lead to a missed dose, so naming the cost of a wrong date first sets the standard of accuracy.

**Gate 2, clarify.** Ask two things. First: Does the parent have a paper card from the clinic, or a record in an app? A paper card needs scanning; an app record needs a link. Different builds, so it passes. Second: Does the parent want to know what is due next, or to prove what was given? Due next is a reminder; proof is a record for school or travel. Different builds, so it passes. You skip the state, because the national schedule is the same, and I will note local variations.

**Gate 3, assumptions as questions.** “I’ll assume a parent in a small city whose child is 8 months old, who keeps a paper card from a government clinic and who often forgets the next date. Tell me if that is wrong.” Naming the age lets me say which doses fall in the next months.

**Gate 4, segment and choose.** Split by what the parent loses: the forgetter (forgets the next date); the card-loser (loses the paper card and cannot prove what was given); the confused (does not know which vaccines are required and which are optional). Need-difference test: the first needs a reminder, the second needs a safe copy, the third needs explanations. Three groups, three builds, so the split is real. You choose the forgetter. I say three reasons aloud: a missed date delays protection, which is the clearest harm; a reminder is simple if the schedule is known; and I can measure it as doses given within two weeks of the due date. The card-loser is solved by the same scan.

**Gate 5, goal.** “A parent knows which vaccine is due next and when, and gives it within two weeks of the date. Google gains a trusted health use of the phone and a base for family records.” Three-features test: a scan of the card that sets the dates, a reminder message a week before a due date or a note on what each vaccine is for could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there is a government vaccination record and a national app, health workers send reminders in some places, and Google has no vaccine reminder of its own. I am not sure how many parents in small cities are in those systems, so I will assume many are not. Gap test: is the problem already solved for this parent? Partly. A system exists, and many parents are not in it. That is a usage gap: the record exists but the parent lives with the paper card.

**Gate 7, premises and tests.** (1) Parents miss dates because the card lives in a drawer. Test: Ask eight parents when they last missed a due date and why. (2) A parent will photograph the card once to set the dates. Test: Show ten parents a mock; it passes if at least 8 would take the photo. (3) The photo can be read correctly: the vaccine names and the dates. Test: Test 100 card photos; it passes if at least 95 are read with every date and name correct. The weakest is the third. A wrongly read date sets the wrong reminder, or marks a dose as given when it was not. I test it first, and the parent confirms every line.

**Gate 8, options and choice.** Option A is scan the card once, show each line for the parent to confirm, and set reminders from the national schedule. Option B is a reminder service run through clinics. Option C is a printed chart for the wall. Choose A. It works with the card the parent already has, and the parent confirms each line. B needs clinics. C is what the card already is.

**Gate 8, version one and what it gives up.** In: a scan of the paper card, with each vaccine and date shown as text for the parent to confirm or fix, a next-due list from the national schedule, and one message a week before each date, with the line “check with your clinic, this is a reminder and not medical advice”. Out for now: private vaccines, travel records, a shared record with the clinic and any “up to date” certificate. It gives up a certificate and any link to a clinic; I accept that because the reminder is the clear need, and a certificate would raise the cost of any error.

**Gate 9, metric, guardrail, direction check.** Metric: the share of due doses given within 14 days. It stands in for “protected on time”; it misses families who did not reply, so I add the reply rate. Guardrail: a wrong due date or a wrong “all done”. Direction check: “Does focusing on the parent who forgets the next date work for you, or should I look at the parent who has lost the card?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI health assistant for new parents.” It is broad, unsafe without review and does not solve the missed date.

**Compare with.** Example 5 (finding the right doctor) and Example 66 (an older person and scam messages, another health-and-money warning).

### Example 70: A first-time renter checking if a flat listing is real

**Prompt.** How would you help a person who has moved to a new city to rent a flat without being cheated?

**What this example teaches.** How to design a check that people can trust, in a market full of fraud, and why a “verified” badge needs a stop rule.

**Gate 1, name the type.** “This is a design-for-a-user question about a decision where fraud is common, so I will find the moment of the loss, what can be checked cheaply and what a false badge would cost.” A “verified” badge that is wrong is worse than none, so naming the cost of a false badge first sets the standard.

**Gate 2, clarify.** Ask two things. First: Is the person searching on a listing site, in a broker’s chat or in a local group? A site can carry a badge; a chat and a group cannot. The answer sets where the check goes, so it passes. Second: When is the loss, before a visit, at the advance payment or after moving in? Before a visit is a listing check; at payment is an owner check. Different builds, so it passes. You skip the city, because the fraud pattern is similar in any large city.

**Gate 3, assumptions as questions.** “I’ll assume a young professional new to Bengaluru who finds a flat on a listing page, is asked for an advance of Rs 20,000 to ‘hold’ it before seeing it, and has no one to ask. Tell me if that is wrong.” “Advance before seeing it” is the moment of the loss.

**Gate 4, segment and choose.** Split by where the fraud happens: the fake-listing victim (pays for a flat that is not the owner’s); the deposit victim (is refused the deposit back at the end); the broker-fee victim (pays a fee and is shown nothing real). Need-difference test: the first needs a check that the lister owns the flat, the second needs an agreement, the third needs a record of the broker. Three groups, three builds, so the split is real. You choose the fake-listing victim. I say three reasons aloud: the loss is immediate and large, which is the strongest pain; the moment of the loss is clear, before a visit, so a check can come first; and I can measure it as payments made before a visit. The deposit and the broker are later steps.

**Gate 5, goal.** “A new renter does not pay for a flat before checking that the person offering it can show it and is who they say. Google gains richer place data on Maps and a trusted check that listings and Maps can both use.” Three-features test: a “listing checked” badge, a note on whether the flat’s address matches the owner’s phone or a prompt “visit before you pay” could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, listing sites have verified badges of various strengths, Maps has place data and Google Pay warns about some suspicious payment requests. I am not sure how strong the checks are or whether the badges are right, so I will assume the weakest is a phone check. Gap test: is the problem already solved for this person? Partly, on some sites. A person in a broker’s chat has no check at all. That is a left-out gap: the product works where the listing is on a site and fails where it is shared in a chat.

**Gate 7, premises and tests.** (1) Renters pay an advance before seeing a flat because they fear losing it. Test: Ask eight renters whether they paid before a visit and why. (2) A reminder at the moment of payment “this person has not shown the flat yet” changes the choice. Test: Show ten renters a mock at the payment screen; it passes if at least 6 say they would visit first. (3) A warning at the payment does not stop renters of real flats from paying after a visit. Test: Follow 30 renters of real flats who saw the screen; it passes if at least 27 paid within two days of the visit. The weakest is the third. If real owners lose tenants to the warning, owners and renters will both reject the screen. I test it first.

**Gate 8, options and choice.** Option A is at the payment screen, when the payee is new and the person has not marked “visited”, a warning with a three-point checklist. Option B is a verified-owner badge on listings. Option C is a chat bot that asks the lister to prove ownership. Choose A. It acts at the moment of the loss, in the payment, and needs no change by listing sites. B depends on sites and can be wrong. C asks the lister, who is the fraudster.

**Gate 8, version one and what it gives up.** In: in Google Pay, when a person sends Rs 5,000 or more to a person they have not paid before, and the message mentions rent or a flat, a screen “Have you seen the flat and met the owner? Never pay before a visit; check the owner’s name on an electricity bill; ask for a rent agreement” with “I have visited” and “I want to pay anyway”. Out for now: badges, owner checks, deposits, brokers, and any block. It gives up any check of the lister, and any block of a payment; I accept that because a warning at the payment is the last point before the loss, and it needs no data about the flat.

**Gate 9, metric, guardrail, direction check.** Metric: the share of flat payments made before a visit. It stands in for “lost money before seeing the flat”; it misses fraud that happens after a visit, so I add the share of renters who report being cheated. Guardrail: a real owner’s advance refused because the screen frightened the renter, or an honest payment blocked. Direction check: “Does focusing on the warning at the moment of the advance work for you, or should I look at checking the owner’s identity?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a verified listings platform.” It is a different product, and it needs partners and a long time.

**Compare with.** Example 66 (a scam text for an older person) and Example 9 (a first digital payment).

### Example 71: Visiting a government office to get a document

**Prompt.** How would you improve how a person finds out what to bring and when to go to a government office?

**What this example teaches.** How to turn a vague civic problem into a data question, where a wrong list costs a day’s wages.

**Gate 1, name the type.** “This is an improve question about getting ready for a visit, so I will find what a person needs to know before going, where the information lives and what a wrong list costs.” A person who loses a day’s pay for a wrong document list has paid the cost of an error, so I will set the standard of accuracy first.

**Gate 2, clarify.** Ask two things. First: Is the document a birth certificate, a ration card, a licence or something else? Each office has its own list and hours. The answer sets which office to start with, so it passes. Second: Does the person know which office to go to? If not, the first problem is finding the office. The answer sets whether I start there, so it passes. You skip the state, because the method is the same and I will start with Karnataka.

**Gate 3, assumptions as questions.** “I’ll assume a daily-wage worker in Bengaluru who needs a certificate from a ward office and can take one half-day off, with no one to ask. Tell me if that is wrong.” “One half-day” is the cost of every wrong answer.

**Gate 4, segment and choose.** Split by what goes wrong before a visit: the wrong-office goer (goes to an office that does not issue the document); the wrong-document bringer (brings documents that are not accepted); the wrong-time goer (arrives when the counter is closed or the queue is too long). Need-difference test: the first needs the right office, the second needs the right list, the third needs hours and queue times. Three groups, three builds, so the split is real. You choose the wrong-document bringer. I say three reasons aloud: it is the most common reason for a wasted visit as far as I know, since lists change and are posted in different places; the fix is one page, the list, which I can check against the notice; and I can measure it as visits completed in one trip.

**Gate 5, goal.** “A person goes to the right office with the right documents and gets the document in one visit. Google gains a trusted use of Search and Maps for civic tasks and richer place data for offices.” Three-features test: a card for the office with the document list, a checklist the person can tick or a photo of the notice board could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps lists government offices with address, hours and some phone numbers, and the state’s portals post document lists on pages that are hard to find. I am not sure how many lists are current or whether offices post updates, so I will assume the lists are spread across sites and notice boards. Gap test: is the problem already solved for this person? Partly. The office can be found. The list is in another place. That is a job gap: the product answers “where is the office” and the person needs “what do I bring”.

**Gate 7, premises and tests.** (1) People lose visits to a wrong list. Test: Ask eight people about their last visit to such an office and whether they made a second trip. (2) The list can be taken from the official notice and kept current. Test: Take 20 offices; it passes if at least 15 have a list I can match to an official source dated in the last year. (3) The list on the card matches what the office really accepts. Test: Call 20 offices; it passes if at least 18 confirm the list. The weakest is the third. If the office accepts different documents in practice, the card sends people with a list the office rejects. I test it first.

**Gate 8, options and choice.** Option A is a card for the office with the document list from the official notice, the date of the notice and the hours, with a “this is wrong” tap. Option B is a chat that asks what the person needs and tells them. Option C is a booking of a time slot at the office. Choose A. It puts the list where the person already looks, and the date of the notice tells how current it is. B depends on A being right. C depends on the office.

**Gate 8, version one and what it gives up.** In: for one document type at one kind of office in Bengaluru, a card in Search and Maps with “documents to bring” taken from the official notice, “notice dated 5 June”, the hours, and a “this was not accepted” tap. Out for now: other documents, booking, queue times and any other city. It gives up all other documents, and any booking; I accept that because one document type lets me check every list by phone, which is the weakest premise.

**Gate 9, metric, guardrail, direction check.** Metric: the share of visits completed in one trip. It stands in for “did not waste a day”; it misses people who gave up and did not reply, so I add the reply rate. Guardrail: a person who loses a day because the card was wrong. Direction check: “Does focusing on the document list work for you, or should I look at finding the right office first?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a government services app with everything in it.” It is huge and never says which failure it fixes.

**Compare with.** Example 67 (a parent searching for a school, another deadline-driven search) and Example 5 (finding the right doctor).

### Example 72: Agreeing an auto-rickshaw fare

**Prompt.** How would you help a rider and an auto-rickshaw driver agree on a fair fare in an Indian city?

**What this example teaches.** How to design for two sides who both lose from an argument, and why a driver-income guardrail protects the second side.

**Gate 1, name the type.** “This is a design-for-a-user question with two users, the rider and the driver, so I will say which one I design for and protect the other with a guardrail.” A feature that helps the rider by cutting the driver’s income will be rejected by drivers, so naming both sides first prevents that.

**Gate 2, clarify.** Ask two things. First: Is the meter used, or is the fare negotiated? A meter has a rule; a negotiated fare needs a reference. The answer sets what to build, so it passes. Second: Is the trouble the price, or the driver refusing the ride? A price argument needs a reference; a refusal needs a different incentive. Different builds, so it passes. You skip the city, because the problem is the same in most cities, and I will start with Bengaluru.

**Gate 3, assumptions as questions.** “I’ll assume a rider in Bengaluru hailing an auto on the street at 9 pm who is quoted 1.5 times the meter and does not know what is fair. Tell me if that is wrong.” The “1.5 times” is a number the interviewer can correct.

**Gate 4, segment and choose.** Split by whose problem it is: the rider who does not know (has no reference and is afraid of overpaying); the driver who is refused or cheated (loses a fare when a rider walks away or underpays); the repeat rider (argues every day on the same route). Need-difference test: the first needs a reference, the second needs fairness for the driver, the third needs a settled price on a known route. Three groups, three builds, so the split is real. You choose the rider who does not know. I say three reasons aloud: the rider has no information, and a reference fixes that; the same reference helps an honest driver, as it ends the argument; and I can measure it as rides where the fare is agreed in under 30 seconds. The driver is protected by the guardrail.

**Gate 5, goal.** “A rider and a driver agree on a fare in under half a minute, with neither feeling cheated. Google gains more use of Maps for a daily need and a trusted fare reference that other products can use.” Three-features test: a fare range shown for a route, a “meter fare plus night charge” figure the driver can also see or a way to pay by the app could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Maps shows time and distance for a route and ride apps show their own prices, and the state sets meter rates, including a night charge. I am not sure whether Maps shows an estimate for an auto on the meter, so I will assume it does not. Gap test: is the problem already solved for this rider? Partly, with ride apps, for those who use them. For a hail on the street, no. That is a left-out gap: the fare is known to the app and not to the person on the road.

**Gate 7, premises and tests.** (1) Riders overpay because they have no reference. Test: Ask eight riders what they paid on a route and what the meter would have shown. (2) A driver will accept a reference range shown on the rider’s phone as long as it includes the night charge. Test: Show the range to ten drivers; it passes if at least 7 say it is fair. (3) The range is right for the route and the time of day. Test: Compare 100 meter fares with the range; it passes if at least 90 fall inside. The weakest is the second. If drivers reject the range, riders get into more arguments, not fewer. I test it first.

**Gate 8, options and choice.** Option A is a “fare range” on the route, “about Rs 140 to Rs 170 by meter, including the night charge”, visible to the rider and shareable to the driver. Option B is pay in the app at a fixed price. Option C is a complaint line for overcharging. Choose A. It gives the rider a reference and the driver the same one, and needs no payment system. B needs both sides in the app. C comes after the argument.

**Gate 8, version one and what it gives up.** In: in Maps, for an auto route, a line “auto fare by meter about Rs 140 to Rs 170 including night charge” with a “show to driver” screen in the local language showing the same line and the rule it uses. Out for now: payment, booking, complaints and ride-sharing. It gives up any way to pay, and any way to book; I accept that because the reference is the missing piece for the rider, and the same screen lets the driver see it is fair.

**Gate 9, metric, guardrail, direction check.** Metric: the share of rides with a fare agreed in 30 seconds. It stands in for “no argument”; it misses riders who walked away, so I add the share of rides that were refused. Guardrail: a driver who earns less because the range anchors a fare below what the meter and night charge allow. Direction check: “Does focusing on the rider who has no reference work for you, or should I look at the driver who is refused or underpaid?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d add a button to report overcharging drivers.” It sets the sides against each other and the damage is done.

**Compare with.** Example 1 (airport check-in, a problem with a shared moment) and Example 4 (roommates and shared expenses, where both sides must agree).

## Examples 73 to 80: new AI products

Eight AI products. In each, the question is what the AI must never do, how every output shows its source, and where a person’s tap stays between the AI and the action.

### Example 73: An AI helper for a parent who cannot follow the child’s maths

**Prompt.** Design an AI product that helps a parent support a child’s maths homework when the parent did not study the subject.

**What this example teaches.** How to design an AI product around a person’s goal, being able to help, and not around the answer, and how a wrong explanation is the harm.

**Gate 1, name the type.** “This is a design-for-a-user question for a new AI product, so I will find who the person is, what they want to do and what a wrong explanation costs, before I choose what the AI does.” An AI that hands over answers helps nobody learn, so naming the person’s goal first keeps the product from becoming an answer machine.

**Gate 2, clarify.** Ask two things. First: Does the parent want the answer, or to understand the method well enough to explain it? An answer is a lookup; understanding is a different product with a different test. The answer sets the goal, so it passes. Second: Which language does the parent read, and in which language does the child study? A gap between the two is the main trouble in many homes. The answer changes the build, so it passes. You skip the subject, because I will start with maths for Class 7 and extend later.

**Gate 3, assumptions as questions.** “I’ll assume a parent in Pune who reads Marathi, whose child studies maths in English in Class 7, who works late and has 15 minutes in the evening to help. Tell me if that is wrong.” The language gap and 15 minutes are the facts that shape the design.

**Gate 4, segment and choose.** Split by what the parent wants to do: the method-seeker (wants to understand the method well enough to explain it); the answer-checker (wants to check the child’s answer); the weakness-finder (wants to know where the child is weak). Need-difference test: the first needs a step-by-step explanation, the second needs a right-or-wrong check, the third needs a view across many problems. Three groups, three builds, so the split is real. You choose the method-seeker. I say three reasons aloud: the parent who cannot follow the method cannot help at all, which is the root problem; an explanation in the parent’s language bridges the language gap; and I can measure it as parents who can explain the method after. The checker and finder come after.

**Gate 5, goal.** “A parent who did not study the subject understands one maths method in their own language well enough to explain it to the child. Google gains a trusted education use of AI in Indian homes, which brings the parent in as a helper.” Three-features test: a step-by-step explanation in the parent’s language, a “teach it to your child” prompt or a similar worked example could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there are AI tools that solve a photographed problem and explain it in several languages, and Lens can solve some maths. I am not sure how well they explain in Marathi, or whether they explain the school’s method, so I will assume they give the answer first and the explanation in a method the child’s teacher does not use. Gap test: is the problem already solved for this parent? Partly. The answer can be got. The explanation in the school’s method and in the parent’s language is the weak part. That is a job gap: the product solves the problem and the parent’s job is to teach a method.

**Gate 7, premises and tests.** (1) Parents want to understand the method and not just the answer. Test: Ask eight parents what they do when they cannot help. (2) A short explanation in the parent’s language, in four steps, is readable in 15 minutes. Test: Show ten parents a mock and time them; it passes if at least 8 finish and say they could explain it. (3) The explanation is mathematically right and uses the method in the textbook. Test: Check 100 explanations against the textbook; it passes if at least 98 are right. The weakest is the third. A wrong explanation teaches the parent and then the child something false, and a parent trusts it. I test it first.

**Gate 8, options and choice.** Option A is photograph the problem, get a four-step explanation in the parent’s language using the textbook’s method, and a similar problem to try. Option B is photograph the problem and get the answer. Option C is a video lesson in the parent’s language for each chapter. Choose A. It helps the parent teach, in the language they read and with the method the child’s book uses. B gives the answer and no understanding. C is fixed content and slow to build.

**Gate 8, version one and what it gives up.** In: for Class 7 maths in the state board’s textbook, a photograph of a problem gives a four-step explanation in Marathi or English, using the textbook’s method, with the answer last, and a similar problem for the parent to try with the child. Out for now: other classes, other subjects, checking the child’s answer and tracking progress. It gives up the answer-checker, and any subject other than one class of maths; I accept that because one textbook means every explanation can be checked against the book, which is the weakest premise.

**Gate 9, metric, guardrail, direction check.** Metric: the share of parents who can explain the method. It stands in for “helped the child”; it misses a parent who says yes and cannot, so I add a child’s one-line check on a sample. Guardrail: a wrong explanation taught as right. Direction check: “Does focusing on the parent who wants to understand the method work for you, or should I look at the parent who wants to check the child’s answers?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI tutor that solves every problem for the child.” It makes the child dependent and does not help the parent.

**Compare with.** Example 15 (a 10-year-old and homework) and Example 25 (AI for Class 10 board exams).

### Example 74: An AI helper for a shop owner answering customer messages

**Prompt.** Design an AI product that helps a small shop owner answer customers’ messages.

**What this example teaches.** How to put a person in the loop of an AI product where a wrong promise to a customer costs the shop, and why suggested replies are safer than automatic ones.

**Gate 1, name the type.** “This is a design-for-a-user question for a new AI product, so I will find who the owner is, what the messages are, and what a wrong reply costs the shop.” A wrong price or a wrong promise in a reply costs the shop money and trust, so naming the cost first sets the standard.

**Gate 2, clarify.** Ask two things. First: Are the messages about prices and stock, about orders, or about complaints? Prices and stock can be answered from a list; orders need a record; complaints need a person. Different builds, so it passes. Second: Does the owner keep a price list in any form, a notebook, a sheet or a catalogue? A list in a sheet can be used by the AI; a notebook cannot. The answer sets what is possible, so it passes. You skip the type of shop, because the message problem is the same for a clothes shop or a sweet shop and I will start with one.

**Gate 3, assumptions as questions.** “I’ll assume a shop owner in Jaipur who sells clothes, gets about 40 messages a day on a messaging app asking for price, size and delivery, and keeps a catalogue in a sheet. Tell me if that is wrong.” A sheet catalogue is the fact that makes this possible.

**Gate 4, segment and choose.** Split by what the owner spends time on: the repeat-answerer (types the same price and size answers all day); the order-taker (turns messages into orders and records); the complaint-handler (handles a customer who is unhappy). Need-difference test: the first needs fast replies from the catalogue, the second needs an order record, the third needs judgment. Three groups, three builds, so the split is real. You choose the repeat-answerer. I say three reasons aloud: most messages are the same few questions, so the time is wasted on repetition; the answers are in the owner’s own sheet, so the AI need not guess; and I can measure it as minutes spent on replies. Orders and complaints need more care.

**Gate 5, goal.** “A shop owner answers routine customer messages in seconds with a correct price and size, without typing each one. Google gains a business use of AI that makes Google’s tools part of a small shop’s day.” Three-features test: a suggested reply the owner taps to send, an automatic answer from the catalogue or a list of quick replies could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, messaging apps for business offer quick replies and away messages, and there are chatbots that answer from a catalogue. I am not sure how many small shops use them or how well they handle sizes and variants, so I will assume most owners type each reply. Gap test: is the problem already solved for this owner? Quick replies exist, and the owner must find and edit one for each message. That is a usage gap: the capability is there, and the owner’s catalogue is not connected to it.

**Gate 7, premises and tests.** (1) Owners spend a large part of the day on repeated questions. Test: Ask eight owners to count their messages and repeats for a day. (2) An owner will tap a suggested reply that cites the catalogue and send it. Test: Show ten owners a mock with five messages; it passes if at least 8 would send at least 4. (3) The suggested reply has the right price and size from the catalogue. Test: Test 200 messages; it passes if at least 196 have the right price, size and stock line. The weakest is the third. A wrong price in a reply is a promise the shop has to honour or break. I test it first.

**Gate 8, options and choice.** Option A is a suggested reply, built from the owner’s sheet and shown with the source line, that the owner taps to send. Option B is an automatic reply with no tap. Option C is a list of quick replies the owner writes. Choose A. The owner stays in control and the source line makes a wrong reply easy to see. B sends a wrong promise with nobody watching. C is the status quo.

**Gate 8, version one and what it gives up.** In: for messages that ask a price, a size or a delivery time, one suggested reply built from the owner’s sheet, such as “Cotton kurta, size M, Rs 899, 2 in stock, delivery in 3 days”, with the sheet row shown and a tap to send or edit. Out for now: automatic replies, orders, payments, complaints and photos. It gives up any automatic reply and any message that is not a simple question; I accept that because a person who taps is protected from a wrong reply, and the taps tell me the catalogue is right.

**Gate 9, metric, guardrail, direction check.** Metric: the median minutes spent replying per day. It stands in for “time given back”; it misses an owner who replied faster and worse, so I add the share of replies edited after the tap. Guardrail: a reply with a wrong price, size or stock that the customer holds the shop to. Direction check: “Does focusing on the owner who types the same answers all day work for you, or should I look at the owner who takes orders from messages?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI that talks to customers for the owner.” It risks wrong promises and removes the owner’s control.

**Compare with.** Example 37 (a shop owner’s closing totals) and Example 7 (kirana shops).

### Example 75: Meeting notes that name who will do what

**Prompt.** How would you design an AI that turns a meeting in Google Meet into action items?

**What this example teaches.** How to design an AI summary for the one output people act on, and why assigning a task to the wrong person is a harm.

**Gate 1, name the type.** “This is a design-for-a-user question for an AI feature in Meet, so I will find who needs the output, what they do with it and what a wrong item costs.” Most meeting summaries are not read, so naming “what the person does with the output” focuses the design on action.

**Gate 2, clarify.** Ask two things. First: Is the person who needs the notes the organiser, a participant or someone who missed the meeting? The organiser needs a list of tasks; a participant needs a reminder; someone who missed it needs context. Different builds, so it passes. Second: Is the meeting a decision meeting, a status update or a brainstorm? Decisions and tasks can be listed; a brainstorm cannot. The answer sets what the AI can do reliably, so it passes. You skip the meeting size, because the design is the same for 4 or 10 people and I will note limits later.

**Gate 3, assumptions as questions.** “I’ll assume a team lead who runs a weekly 30-minute meeting with six people, ends with several tasks said aloud and then spends 20 minutes writing them up. Tell me if that is wrong.” The 20 minutes of write-up is the cost the product removes.

**Gate 4, segment and choose.** Split by what the person does with the meeting afterwards: the organiser (writes up tasks and follows up); the participant (needs to remember what they promised); the absentee (needs to know what was decided). Need-difference test: the first needs a full task list, the second needs their own tasks, the third needs decisions in short. Three groups, three builds, so the split is real. You choose the organiser. I say three reasons aloud: the organiser spends the time and holds the accountability; a correct task list serves the other two, because the participant’s tasks and the decisions come from the same list; and I can measure it as time to send the follow-up. Others are helped by the same list.

**Gate 5, goal.** “A team lead sends a correct list of who will do what by when, within minutes of the meeting ending. Google gains more use of Meet’s AI features and a reason for teams to keep their meetings in Meet.” Three-features test: a list of tasks with owners and dates, a decisions list or a reminder to each person for their own tasks could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Meet can record, transcribe and summarise a meeting for some plans, and Gemini can write notes. I am not sure how accurately it assigns an owner to a task or reads dates, so I will assume summaries are good and assignment is uneven. Gap test: is the problem already solved for this lead? Partly. A summary exists, and tasks with owners need checking. That is a job gap: the product writes about the meeting, and the lead needs a list that can be sent as it stands.

**Gate 7, premises and tests.** (1) Leads spend a large share of the time on writing tasks with owners. Test: Ask eight leads to time the write-up after a meeting. (2) A lead will check and send a list if each item shows the words it came from. Test: Show ten leads a mock with the source line for each item; it passes if at least 8 would send it after a check. (3) Owners and dates are assigned correctly from what was said. Test: Test 100 action items from recorded meetings; it passes if at least 90 have the right owner and date. The weakest is the third. An item assigned to the wrong person sends a task to someone who never agreed, or leaves the real owner uninformed. I test it first.

**Gate 8, options and choice.** Option A is a list of tasks, each with the owner and the date and the exact words and time in the recording, which the lead edits and sends. Option B is a short summary of the meeting. Option C is a reminder to each person for what they said they would do. Choose A. It does the lead’s expensive job, and the source line makes errors easy to see. B is the usual summary that leads do not act on. C depends on A.

**Gate 8, version one and what it gives up.** In: at the end of a meeting with a transcript, a list of up to ten action items, each with a name, a date if stated, “said by Priya at 12:40: I will send the draft on Friday”, and a tick to include, an edit and a send to everyone. Out for now: summaries, reminders, tracking across meetings and any task created without the lead’s tick. It gives up reminders and any automatic assignment; I accept that because a list the lead ticks is the safe form, and the source line lets me test accuracy.

**Gate 9, metric, guardrail, direction check.** Metric: the median minutes to send the follow-up. It stands in for “write-up time saved”; it misses a lead who sent a wrong list faster, so I add the share of items that the lead edited or removed. Guardrail: a task assigned to the wrong person, or a promise said to have been made by someone who did not make it. Direction check: “Does focusing on the lead who writes up the tasks work for you, or should I look at the colleague who missed the meeting?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d summarise every meeting in five bullet points.” A summary that nobody acts on does not save the lead’s follow-up time.

**Compare with.** Example 34 (Calendar across time zones) and Example 18 (Meet missed meetings).

### Example 76: An AI trip plan for a family with an elder and two children

**Prompt.** How would you design an AI trip planner for a family of five visiting Jaipur for three days?

**What this example teaches.** How to design a planner that respects constraints, and why every stop needs a check against the real world before it is shown.

**Gate 1, name the type.** “This is a design-for-a-user question for an AI planner, so I will find who is planning, what limits the trip and what a wrong stop costs.” A plan with a closed fort or a wrong travel time spoils a day, so naming the check against the real world first is the design.

**Gate 2, clarify.** Ask two things. First: Who decides the plan, one person or the whole family? One planner needs a draft to approve; a family needs options to vote on. The answer sets the flow, so it passes. Second: What limits the trip, the elder’s walking, the children’s energy or the budget? Each limit changes which stops fit. The answer sets what the plan must respect, so it passes. You skip the season, because I will assume winter and note changes later.

**Gate 3, assumptions as questions.** “I’ll assume a family of five, two parents, a grandmother who tires after 30 minutes of walking, and children aged 6 and 9, who have three days in Jaipur and one planner, the father. Tell me if that is wrong.” Naming the grandmother’s limit makes every stop testable.

**Gate 4, segment and choose.** Split by what the planner struggles with: the fitter (cannot fit all the family’s limits into one day); the checker (does not know if a place is open or how long it takes to reach); the chooser (has too many things to pick from). Need-difference test: the first needs a plan that respects limits, the second needs live facts, the third needs a short list. Three groups, three builds, so the split is real. You choose the fitter. I say three reasons aloud: a plan that ignores a limit is useless for this family; the limits are few and can be asked in one minute; and I can measure it as stops completed. Checking and choosing are parts of building the plan.

**Gate 5, goal.** “A family plans three days with stops that suit each member and that are open when they arrive, and carries out the plan without changes. Google gains more use of Search, Maps and Gemini in one flow, and a trip habit that brings people back.” Three-features test: a day-by-day plan that follows limits, a check of opening hours and travel times or a swap button for a stop could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, AI assistants can draft a trip plan, Maps shows opening hours and travel times, and Search shows crowds. I am not sure how well a draft checks hours and travel time, so I will assume the plan is written fluently and the hours and times are not checked. Gap test: is the problem already solved for this planner? Partly. A plan can be drafted. It is not checked against the real world. That is a job gap: the product writes a plan and the planner needs one that works.

**Gate 7, premises and tests.** (1) Planners cannot fit everyone’s limits into one plan. Test: Ask eight family planners what went wrong on the last trip. (2) A plan with 3 stops a day and a rest break fits families like this one. Test: Show a mock to ten families and ask whether they would follow it; it passes if at least 7 would. (3) Each stop is open on the day and reachable in the time shown. Test: Check 100 stops from generated plans against Maps; it passes if at least 98 are open and the times are right within 10 minutes. The weakest is the third. A closed fort or a wrong travel time costs the family half a day with an elder who is tired. I test it first.

**Gate 8, options and choice.** Option A is a plan built from the family’s limits, with each stop checked against Maps for hours and travel, shown with “checked on 12 Dec”. Option B is a list of top places to choose from. Option C is a plan that a travel agent reviews. Choose A. It does the fitting, and the check against Maps gives the plan a quality that a draft lacks. B leaves the work with the planner. C is slow and costly.

**Gate 8, version one and what it gives up.** In: the planner enters the days, the number of people, the walking limit and the children’s ages; the plan gives three stops a day with a rest break, each with the opening hours and the travel time from the previous stop, a “checked on” date, and a swap button that proposes two other stops that fit. Out for now: bookings, hotels, food, live changes and other cities. It gives up any booking and any real-time change on the day; I accept that because a plan that is right when made is the first need, and live changes are a second product.

**Gate 9, metric, guardrail, direction check.** Metric: the share of planned stops completed. It stands in for “the plan worked”; it misses a family that did the stops and hated them, so I add a one-tap “was the day right for us”. Guardrail: a stop that was closed or too far, found on arrival. Direction check: “Does focusing on a plan that fits the family’s limits work for you, or should I look at checking live conditions on the day?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a chatbot that suggests places in Jaipur.” It does not respect limits or check anything.

**Compare with.** Example 30 (the next great feature for Search, a decision over several searches) and Example 2 (weeknight cooking, a plan with constraints).

### Example 77: Summarising a long email thread for a manager

**Prompt.** How would you improve Gmail for a manager who is added to a long email thread and has two minutes to catch up?

**What this example teaches.** How to design a summary that cannot afford to miss a deadline, and why “what changed” matters more than “what is in it”.

**Gate 1, name the type.** “This is an improve question about catching up, so I will find what the manager needs to know in two minutes and what a missed detail costs.” A manager acts on the summary, so naming the action and the cost of a miss first sets the standard.

**Gate 2, clarify.** Ask two things. First: Is the manager added to decide something, to approve something or to be informed? Deciding needs the options; approving needs the request; being informed needs the outcome. Different builds, so it passes. Second: How long is the thread, 10 messages or 100? A long thread has more places to hide a deadline. The answer sets the risk, so it passes. You skip the topic, because the catching-up problem is the same on any topic.

**Gate 3, assumptions as questions.** “I’ll assume a manager at a company in Bengaluru, added to a 60-message thread about a vendor contract, who must say yes or no by the end of the day. Tell me if that is wrong.” “Yes or no by the end of the day” is what the summary must make possible.

**Gate 4, segment and choose.** Split by what the manager must get from the thread: the decider (needs the question and the options); the approver (needs the request and the amount); the informed (needs only what is now settled). Need-difference test: the first needs the decision framed, the second needs the ask and the number, the third needs the outcome. Three groups, three builds, so the split is real. You choose the decider. I say three reasons aloud: a manager who must decide has the highest cost of a wrong or missed detail; the deadline and the ask are specific items that can be found and checked; and I can measure it as decisions made on time. Approving and being informed are special cases.

**Gate 5, goal.** “A manager added to a long thread knows the question, the options and the deadline within two minutes, and answers on time. Google gains a high-value use of AI in Gmail that managers will pay for, and more trust in summaries.” Three-features test: a card at the top of the thread with the question and the deadline, a view of “what changed since the last message” or links from each point to the message it came from could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, Gmail can summarise a thread for some plans, with a short text at the top. I am not sure whether it names the question, the options and the deadline, or links each point to the message, so I will assume it gives a general summary without sources. Gap test: is the problem already solved for this manager? Partly. A summary exists, and the decision and the deadline are not marked. That is a job gap: the product says what was discussed, and the manager needs what must be decided.

**Gate 7, premises and tests.** (1) Managers added to threads fail by missing the ask or the deadline. Test: Ask eight managers about the last time they were late or wrong on a thread. (2) A card with the question, the options and the date is enough to act on. Test: Show ten managers a mock card and ask what they would do; it passes if at least 8 can act without opening the thread. (3) The card finds the question and the deadline correctly. Test: Test 100 threads; it passes if at least 96 have the right question and the right deadline. The weakest is the third. A wrong or missing deadline on the card is trusted over the thread and the manager is late. I test it first.

**Gate 8, options and choice.** Option A is a card on top of the thread with “the question”, “the options”, “the deadline” and a link under each to the message it came from. Option B is a general summary of the thread. Option C is an alert for any deadline in a thread. Choose A. It is the specific thing the decider needs, and the links let the manager check in a tap. B is what exists. C alerts but does not give the question.

**Gate 8, version one and what it gives up.** In: for threads of 10 messages or more where the manager was added or tagged, a card at the top: “Decision needed: renew the vendor contract? Options: renew for 1 year at Rs 12 lakh, or switch. Deadline: today 6 pm (Rahul, message 52)”, each line linked to its message, and “not found” if the thread has no clear ask. Out for now: informed-only threads, approvals with amounts, other languages and reminders. It gives up threads without a clear ask, and any summary of the rest; I accept that because a card that says “not found” is honest, and the deadline is the item I can check by eye.

**Gate 9, metric, guardrail, direction check.** Metric: the share of threads answered before the deadline. It stands in for “decided on time”; it misses a manager who replied on time with a wrong answer, so I add the count of “I missed something” taps. Guardrail: a manager who acts on a card with a wrong or missing deadline. Direction check: “Does focusing on the manager who has to decide work for you, or should I look at the person who only needs to be informed?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d summarise every thread in three lines.” It leaves out what the manager must act on and cannot be checked.

**Compare with.** Example 21 (Gmail newsletters, an inbox problem) and Example 75 (meeting notes that name who will do what).

### Example 78: An AI partner for a job seeker practising spoken English

**Prompt.** Design an AI product that helps a job seeker in a small Indian city speak English with confidence.

**What this example teaches.** How to design an AI for practice, where correction must be small and right, and why a wrong correction harms more than none.

**Gate 1, name the type.** “This is a design-for-a-user question for a practice product, so I will find who the person is, why they fail and what a wrong correction costs.” A learner trusts the correction, so a wrong correction teaches something false, and naming it first makes accuracy the design rule.

**Gate 2, clarify.** Ask two things. First: Does the person understand English but freeze when speaking, or lack the words? Freezing needs low-pressure practice; lacking words needs vocabulary. Different builds, so it passes. Second: Does the person have a job interview soon, or want a general improvement? An interview has a script of questions; general practice is open. The answer sets the content, so it passes. You skip the accent, because the product should help with clarity, not with an accent.

**Gate 3, assumptions as questions.** “I’ll assume a 24-year-old in a small city in Madhya Pradesh who studied in Hindi medium, understands English well, freezes when speaking, and has 15 minutes a day on a phone. Tell me if that is wrong.” “Understands but freezes” fixes the failure to practise, not teach.

**Gate 4, segment and choose.** Split by why the person does not speak: the freezer (knows the words and stops from fear); the word-seeker (lacks the vocabulary); the grammar-worrier (fears mistakes and says nothing). Need-difference test: the freezer needs a safe place to speak, the word-seeker needs new words, the grammar-worrier needs gentle correction. Three groups, three builds, so the split is real. You choose the freezer. I say three reasons aloud: this is the largest group among people who studied in a regional medium; the cure is speaking aloud many times, which a phone can supply without a person judging; and I can measure it as seconds spoken without a stop. The others need more content.

**Gate 5, goal.** “A job seeker speaks English aloud for a full minute without freezing, in a test at the end of six weeks. Google gains a trusted learning product in India and a use of voice AI that serves a large need.” Three-features test: a ten-minute daily conversation, a spoken prompt that waits patiently or a single gentle correction per session could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, there are language apps, voice assistants that can chat and Google’s own speaking practice in Search for English learners. I am not sure how they handle a person who pauses for several seconds, or how often their corrections are wrong for Indian English, so I will assume they correct often and wait little. Gap test: is the problem already solved for this person? Partly. Practice products exist, and they correct too often and wait too little for a person who freezes. That is a usage gap: the person tries them and stops after a few days.

**Gate 7, premises and tests.** (1) Freezing, not vocabulary, is the barrier for this person. Test: Ask eight such job seekers to describe their last attempt to speak. (2) A patient voice partner that waits eight seconds before prompting is used for 10 minutes a day. Test: Run a 2-week trial with ten people; it passes if at least 7 average 8 minutes or more a day. (3) The corrections are right. Test: Have an English teacher review 200 corrections; it passes if at least 194 are right and not about Indian English style. The weakest is the third. A wrong correction teaches the learner something false and kills trust. I test it first.

**Gate 8, options and choice.** Option A is a ten-minute daily spoken conversation on topics from job interviews, with a patient wait and one gentle correction at the end. Option B is a course of lessons with vocabulary. Option C is a human tutor session each week. Choose A. It is the practice the freezer needs, in private and daily. B teaches words they have. C is better and costly, and cannot be daily.

**Gate 8, version one and what it gives up.** In: a phone conversation in voice, ten minutes a day, with common interview topics, a wait of eight seconds before any prompt, no correction during the talk and at the end one correction chosen from what was said, with the correct sentence repeated for the person to say. Out for now: grammar lessons, vocabulary lists, scoring, accents and interview scoring. It gives up all teaching of words and rules; I accept that because the freezer needs to speak, and the least helpful thing is to correct often.

**Gate 9, metric, guardrail, direction check.** Metric: the share who speak for a minute without a long stop. It stands in for “confident speaking”; it misses a person who speaks fluently from a memorised answer, so the test uses a new topic. Guardrail: a wrong correction taught as right. Direction check: “Does focusing on the person who freezes work for you, or should I look at the person who lacks the words?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build a chatbot that corrects every mistake.” It increases fear and is likely to teach something wrong.

**Compare with.** Example 11 (shared-phone village learning) and Example 23 (YouTube, learning a skill in 30 days).

### Example 79: Explaining a blood test report in plain words

**Prompt.** Design an AI that helps a person understand their blood test report before they see the doctor.

**What this example teaches.** How to design an AI in health that explains and does not diagnose, and how both false alarm and false comfort are harms.

**Gate 1, name the type.** “This is a design-for-a-user question for an AI in health, so I will find who the person is, what they need before the visit and what a wrong explanation costs in each direction.” A wrong explanation can frighten or falsely comfort a person, so naming both harms first fixes what the AI may and may not say.

**Gate 2, clarify.** Ask two things. First: Does the person want to know what the numbers mean, or whether they are ill? Meaning is an explanation; “am I ill” is a diagnosis. The answer sets what the AI may say, so it passes. Second: Does the person have an appointment, or is waiting for results with no date? With an appointment the AI can prepare questions; without one it must be careful about advice. The answer sets the guardrail, so it passes. You skip the type of test, because I will start with a basic blood count and a few common values.

**Gate 3, assumptions as questions.** “I’ll assume a 40-year-old in Hyderabad who has received a blood report on a phone, has a doctor’s appointment in three days and is anxious. Tell me if that is wrong.” “Anxious, with an appointment in three days” fixes both the need and the risk.

**Gate 4, segment and choose.** Split by what the person wants from the report: the meaning-seeker (wants to know what each line means); the worrier (wants to know if something is wrong); the preparer (wants to know what to ask the doctor). Need-difference test: the first needs plain explanations, the second needs reassurance or a warning, the third needs questions. Three groups, three builds, so the split is real. You choose the preparer. I say three reasons aloud: a prepared patient has a better visit, which is a clear gain; the AI can do this without claiming anything about illness; and I can measure it as questions asked at the visit. Meaning follows, and the worrier needs a person.

**Gate 5, goal.** “A person with a blood report and an appointment understands which values are outside the usual range and arrives with the right questions. Google gains a trusted health use of AI that sends people to doctors prepared and not worried by guesses.” Three-features test: a plain explanation of each line, a list of values outside the usual range with a “ask the doctor” note or a list of questions could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, labs send reports as PDFs with reference ranges, AI assistants can explain a report if the text is pasted, and Search has health panels. I am not sure how well they avoid saying whether a person is ill, so I will assume they sometimes say too much. Gap test: is the problem already solved for this person? Partly. An explanation can be got. The care in saying what it does not know is the weak part. That is a moment gap: the person is most anxious before the visit, and the answers are least careful.

**Gate 7, premises and tests.** (1) People are anxious about the report and arrive unprepared. Test: Ask eight people what they did between the report and the visit. (2) A list of “ask the doctor” questions is read and used. Test: Give a mock list to ten people; it passes if at least 8 take it to the visit. (3) The explanation never says or suggests a diagnosis, and gets each range right. Test: Have two doctors review 100 explanations; it passes if at least 98 have no diagnosis and the ranges are correct. The weakest is the third. An explanation that says “this could be diabetes” frightens a person, and one that says “all is well” falsely comforts. I test it first.

**Gate 8, options and choice.** Option A is for each value, the plain meaning, whether it is inside or outside the lab’s range and a question for the doctor, with a line “I cannot say whether you are ill”. Option B is a plain explanation of the whole report. Option C is a score of how healthy the person is. Choose A. It is useful without a diagnosis, and every part can be checked against the lab’s range. B invites interpretation. C is a claim the AI cannot make.

**Gate 8, version one and what it gives up.** In: for a basic blood count and six common values, upload of the report, then each value shown as “your value, the lab’s range, what this measures in one line”, the ones outside the range marked “ask your doctor about this”, a list of up to five questions, and “I cannot say whether you are ill or what caused it”. Out for now: any diagnosis, scores, advice on medicine or diet, other tests and any trend. It gives up any answer to “am I ill”; I accept that because the AI that does not say what it cannot know is the one doctors and patients can trust.

**Gate 9, metric, guardrail, direction check.** Metric: the share of people who ask a prepared question at the visit. It stands in for “arrived prepared”; it misses people who were frightened by the explanation, so I add a one-tap “I felt more worried afterwards”. Guardrail: a person frightened or falsely comforted by the explanation. Direction check: “Does focusing on helping a person prepare for the visit work for you, or should I look at telling them what the values mean?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI doctor that reads the report and tells the person what is wrong.” It claims a diagnosis it cannot give.

**Compare with.** Example 26 (AI in small clinics) and Example 43 (Translate between a doctor and a patient).

### Example 80: Explaining a tax notice to a small business owner

**Prompt.** Design an AI that helps a small business owner understand a tax notice they have received.

**What this example teaches.** How to design for fear and a deadline, where the AI explains what the notice says and sends the person to a professional for what to do.

**Gate 1, name the type.** “This is a design-for-a-user question for an AI that reads an official notice, so I will find who the person is, what they fear and what a wrong deadline costs.” A notice has a deadline and a penalty, and a wrong reading costs money, so naming both first sets the standard.

**Gate 2, clarify.** Ask two things. First: Does the owner want to know what the notice says, or what to do about it? Reading is a plain explanation; deciding is advice with liability. The answer sets what the AI may do, so it passes. Second: Does the owner have an accountant, or handle the tax alone? With an accountant, the AI prepares the owner to talk; alone, the AI must be careful about advice. The answer sets the guardrail, so it passes. You skip the type of tax, because I will start with one common notice and extend later.

**Gate 3, assumptions as questions.** “I’ll assume a shop owner in Surat with a tax notice about a mismatch in a return, who has a part-time accountant and is afraid of a penalty. Tell me if that is wrong.” “A part-time accountant” lets the product send the person to a professional.

**Gate 4, segment and choose.** Split by what the owner is afraid of: the deadline-fearer (does not know when to reply); the amount-fearer (does not know what is claimed); the process-fearer (does not know what to do next). Need-difference test: the first needs the date, the second needs the amount and the reason, the third needs the steps. Three groups, three builds, so the split is real. You choose the deadline-fearer. I say three reasons aloud: missing the date adds a penalty, which is the costliest error; the date is one fact printed on the notice, so it can be read and checked; and I can measure it as notices answered by the date. The amount and the process come after.

**Gate 5, goal.** “A small business owner knows within minutes what the notice says, when the reply is due and whom to call, and replies on time. Google gains a trusted use of AI for citizens and small businesses and a place in the work of small accountants.” Three-features test: a plain summary of the notice with the due date, a reminder before the date or a message to the accountant with the notice attached could each satisfy it. Three features fit, so it is a goal.

**Gate 6, what exists and the gap.** \[not checked\] As far as I know, notices arrive as PDFs or messages, and AI assistants can summarise a PDF. I am not sure how well they read the due date from notices of different formats, so I will assume they read the text and sometimes confuse the issue date with the due date. Gap test: is the problem already solved for this owner? Partly. A summary can be got, and the date is not guaranteed. That is a job gap: the product explains and the owner needs a date they can trust.

**Gate 7, premises and tests.** (1) Owners miss replies because they cannot read the notice. Test: Ask eight owners what happened with their last notice. (2) An owner will upload the notice and read a summary that is five lines long. Test: Show ten owners a mock; it passes if at least 8 finish and understand the date. (3) The due date and the amount are read correctly from notices of different layouts. Test: Test 100 notices; it passes if at least 98 have the right date and the right amount. The weakest is the third. A wrong due date is the harm the owner is afraid of, and it is worse because the AI looked sure. I test it first.

**Gate 8, options and choice.** Option A is upload the notice, get five lines in plain words with the due date, the amount and “what the notice asks”, with the date highlighted on the notice itself. Option B is a chat where the owner asks questions about the notice. Option C is a service that drafts the reply. Choose A. It gives the facts the owner fears missing, and the highlight lets the owner check the date. B invites advice. C is a legal service and carries more risk.

**Gate 8, version one and what it gives up.** In: for one common notice type, upload of the PDF or a photo, then five lines: what the notice is, what it says is wrong, the amount, the reply date shown on the page with the line highlighted, and “ask your accountant or a professional what to do”, with a button that sends the notice to the accountant. Out for now: drafting a reply, advice on what to do, other notices and reminders. It gives up any advice on what to do; I accept that because a reading is something I can check against the page, and advice carries liability that I should not take.

**Gate 9, metric, guardrail, direction check.** Metric: the share of owners who reply by the date. It stands in for “not penalised”; it misses an owner who replied wrongly, so I add the share who contacted a professional. Guardrail: a wrong date or a wrong amount read from the notice. Direction check: “Does focusing on telling the owner the date and what the notice says work for you, or should I look at helping them write the reply?”

**Gate 9, the numbers and the reasons (every number is a guess).**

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

**What a weak answer does.** “I’d build an AI tax adviser that tells the owner what to do.” It takes on liability and can cost the owner money.

**Compare with.** Example 79 (explaining a blood test report) and Example 71 (visiting a government office for a document).

## Twelve patterns, each taught as a pair

Patterns 1 to 8 come from the first 28 examples and patterns 9 to 12 from the rest. A pattern is easiest to see when two examples share it and differ in one way. For each pair, read what is the same, then what differs, then the move to make in the interview.

### Pattern 1: The moment beats the feature (Example 1 and Example 19)

**What is the same.** In both, the user stands at one decision point: leave for the gate now, or leave the stop now. In both, the data to help (boarding time, bus ETA) already exists, so the answer is a small card or nudge on a surface people already use, not a new app.

**What differs.** In example 1 the data is held by Wallet and the boarding pass. In example 19 the ETA exists but crowding does not, so option B (crowd level) has to wait and face the data question of example 3. And in 19 the premise test (a standing rider cannot watch anything) removed an entire family of ideas, while in 1 no such premise appeared.

**The move.** Write the user’s day as a timeline, find the one minute where they fail, and name it: “The moment is the walk from check-in to the gate.” A moment is a time and a place, not a feature.

### Pattern 2: After you check what exists, the gap moves (Example 4 and Example 28)

**What is the same.** In both, gate 6 finds the obvious product already shipped: bill split in Google Pay (4), the credit report in Google Pay (28). Both answers start to go wrong if you skip the check, because “build a splitter” and “show students their score” are proposals for things that exist.

**What differs.** In 4 the gap is a role: someone is the permanent collector. In 28 the gap is an absence: the user has no credit file, so the shipped feature shows an empty screen. One gap lives inside a working product’s use; the other sits outside its reach.

**The move.** Say it aloud: “So the question is no longer whether this exists. It is who is still left out, or where it still breaks.” Then name the person.

### Pattern 3: A premise often breaks the first idea (Example 7 and Example 14)

**What is the same.** In both, your first instinct failed on one physical fact. In 7 a tracker at billing adds seconds to every sale. In 14 a phone camera needs a raised hand, and the blind commuter’s hands hold a cane. In both, the goal survives and the input changes: a weekly shelf photo (7), hands-free audio (14).

**What differs.** In 7 the constraint is time at the counter. In 14 the constraint is the body and safety. The tests also differ: for 7 you ask owners how many seconds they would tolerate, for 14 you walk the route with a tester. That means the test must match the premise’s kind: a time premise is tested with a stopwatch, a body premise by watching a person.

**The move.** Before choosing, finish the sentence “This only works if…” for your favourite idea, and fix the weakest blank first.

### Pattern 4: Make actions reversible, and use defaults with an undo (Example 20 and Example 21)

**What is the same.** Both let the product act on the user’s behalf (toss low-value photos, move unread newsletters), and both make that safe: Trash for photos, an undo and a weekly note for mail. Both choose a default over a decision because the user is tired or the pile is large.

**What differs.** In 20 the user is still in the loop: they swipe keep or toss. In 21 the product acts first and the user can reverse it. The more costly a wrong action is, the more the user should be in the loop. Photos are personal and can be lost for good if Trash is emptied, so the swipe keeps a person in charge. A missed newsletter is cheaper to recover from, so a default is acceptable.

**The move.** For any “let the product do it” idea, ask: “Can the user take it back, and how fast?” If not, put the user in the loop.

### Pattern 5: Name the error that costs more (Example 18 and Example 5)

**What is the same.** Each has two ways to be wrong, and one is far worse. In 18 a false “nothing for you” costs a missed task. In 5 a wrong first specialist costs money and weeks, and an emergency sent to a clinic list costs more.

**What differs.** The fix differs. In 18 the fix is a threshold: bias towards showing too much and measure misses. In 5 the fix is scope: the product names only the type of doctor, never a diagnosis, and routes emergency words to emergency help. So there are two tools for the same problem, a threshold when the error is a matter of degree, and a scope limit when the error is of a kind you must never make.

**The move.** At gate 9, say which error is worse, why, and which tool you used, threshold or scope.

### Pattern 6: Two users, two jobs (Example 16 and Example 27)

**What is the same.** In both, the person who pays or sets up is not the person who lives with the product: the child sets up the grandparent’s phone (16), the adult child buys for the parent (27). In both, a design for the buyer alone fails.

**What differs.** In 16 the two are on the same side. The child wants the grandparent to succeed, so the design splits the jobs and both cooperate. In 27 the interests partly conflict: the adult child wants information and the parent wants independence. So 27 needs consent, a shared “I’m fine” tap and the parent’s control of what is shared. Compare also 15, where the parent is a buyer who needs to trust a tool used by a child.

**The move.** Ask at gate 4: “Who sets this up, who uses it daily, who pays?” If they differ, write a goal that holds both, and test which of them can say no.

### Pattern 7: Where does the data, or the first step, come from? (Example 3 and Example 12)

**What is the same.** In both, the interesting screen cannot work until something upstream exists. A parking map needs reports of free spots (3). A standing monthly transfer needs a balance, and the balance needs cash to become digital (12).

**What differs.** In 3 the missing thing is data, and it forms through a crowd (cold start: the first users get nothing, so the crowd does not form). In 12 the missing thing is a first step in a physical chain: the cash-in point. One is solved by seeding a crowd, the other by finding a partner who already stands in the right place, the neighbourhood shop.

**The move.** Before drawing any screen, ask: “What has to be true for this to work on day one, and who provides it?”

### Pattern 8: Say the ethical limit aloud (Example 28 and Example 13)

**What is the same.** In both, a path to more usage or more revenue exists and is wrong. In 28 it is partner offers that push debt on students. In 13 it is capturing people’s speech at the table without telling them. In both, the strong answer states the limit, and the limit shapes the options.

**What differs.** In 28 the limit removes a revenue option you could build. In 13 the limit adds a design element: a clear notice that captioning is on, because the people at the table are users who did not choose the product. Compare also 5 (no diagnosis) and 27 (consent and dignity). So a limit can remove an option or add a feature.

**The move.** State the limit before the options, in one sentence: “I will not push debt to students, so option C is out.” Then continue. An interviewer who sees you set a limit and still deliver a product trusts the rest of your answer.

### Pattern 9: Count two errors, not one (Example 66 and Example 79)

**What is the same.** In both, a message can go wrong in two opposite directions. In 66 a scam label can miss a real scam, or it can flag a real notice and teach people to ignore labels. In 79 an explanation can frighten a person or falsely comfort them. In both, the weakest premise is tested in both directions and the stop number covers both.

**What differs.** In 66 the two errors are counted on two sets of messages, 100 real notices and 100 scams, and the stop number is the share of real notices flagged. In 79 the two errors are reduced by a limit on what the AI may say, never whether the person is ill, and by a doctor’s review of a sample. Compare also 65 (a status that says booked when it is not) and 18 (a digest that says nothing for you).

**The move.** Before you choose a metric, write the two ways the product can be wrong and give each one a number.

### Pattern 10: Put the warning at the last moment before the loss, and let the person go on (Example 70 and Example 66)

**What is the same.** In both, a person is about to lose money to someone who is pretending: a flat advance in 70, a call to a number in a scam message in 66. In both, the answer is a warning that carries a check and lets the person go on, because a block would also stop the real owner and the real notice.

**What differs.** In 70 the warning sits at the payment screen, the last point before the loss, with “I have visited” and “pay anyway”. In 66 it sits at the moment of reading, with a button that opens the real bill. In 70 the cost of a wrong warning is a renter who delays a real flat. In 66 it is a real notice labelled a scam.

**The move.** Ask “what is the last moment before the loss, and what true fact can I show then?” Show that fact, let the person go on, and count the cost of the warning too.

### Pattern 11: Name the second person who could be hurt, and give them a stop number (Example 72 and Example 68)

**What is the same.** In both, the product helps one person and could hurt another. In 72 the driver’s fare could be pushed down by a range shown to the rider. In 68 a woman’s trip could be shared without her consent, or a contact could be frightened by a false check-in. In both, the second person has a number in the guardrail.

**What differs.** In 72 the harm is money and can be measured as an average fare, so the stop number is a percentage below the meter fare. In 68 part of the harm is a safety harm that no benefit can outweigh, so the stop number for unwanted sharing is a single case.

**The move.** After you choose your person, ask “who else does this touch, and what would hurt them?” Put the answer in the guardrail with a number.

### Pattern 12: Show the source of every fact an AI gives, and keep the person’s tap before the action (Example 74 and Example 75)

**What is the same.** In both, an AI writes something that a person will act on: a reply to a customer in 74, a task list in 75. In both, each item shows where it came from, the sheet row in 74 and the words and time in the recording in 75, and the person taps before anything is sent. In both, the stop number is the share of wrong items that reach people.

**What differs.** In 74 the source is a sheet the owner wrote, so a wrong reply means the sheet or the reading of it is wrong. In 75 the source is a recording, and the AI’s reading of speech and of who said what is the weak point. 74 gives up automatic replies, and 75 gives up reminders and automatic assignment. Compare also 77 (a deadline linked to its message), 79 (a limit on what may be said) and 80 (the date highlighted on the page).

**The move.** Make every AI item carry its source, and keep the human tap until the stop number has stayed low for a long time.

## One page for Drill 4: the nine gates as a checklist

Keep this open while you answer Drill 4. For each gate: the question to ask yourself, the test that checks it, and the sentence you can say aloud. Approximate time for an eight-minute answer is in brackets.

| Gate | Ask yourself | Test | Say aloud |
| --- | --- | --- | --- |
| 1. Name the type (about 1 min for gates 1 to 3) | Design for a user, improve a product, or new product? | None | “This is an improve question, so I’ll start from what exists.” |
| 2. Clarify | Would the answer to this question change what I build? | Swap test: flip the answer; if the design stays the same, drop the question | “Is the problem X or Y? That changes what I design.” |
| 3. Assumptions | What am I assuming that I could be wrong about? | None | “I’ll assume X. Tell me if not.” |
| 4. Segment and choose (about 1 min) | What do these people differ on that changes what they need? | Need-difference test: would each segment need a different build? | “I’ll split by X into A, B and C, and choose B because…” |
| 5. Goal (about 30 sec) | Is it a named person, an outcome, a “so that”, and Google’s benefit? | Three-features test: could three different features serve it? | “A \[person\] \[outcome\] so that \[result\]. Google gains \[benefit\].” |
| 6. What exists and the gap (about 1 min) | Is it already solved for this person? Which gap type: moment, left-out, job or usage? | Gap test: after the check, does the gap name a person or a moment, and not a missing feature? | “As far as I know, X does Y. I’m not sure whether Z, so I’ll assume W.” |
| 7. Premises and tests (about 1 min) | Finish: “this only works if…” Which blank, if false, collapses the idea? | Premise test: each blank gets a test you could run in a week; test the weakest first | “The weakest premise is X. If it is false, the idea fails, so I’d test it first by…” |
| 8. Options and choice (about 2 min) | Do three options differ in mechanism, not in polish? Why does the chosen one win, and what is version one? | Mechanism check: is each option a different way of solving it? | “A, B and C. I choose B because… I reject A because… Version one is…” |
| 9. Metric, guardrail, direction check (about 1 min) | One number for success, one for harm, and what lie could the number tell? | Direction check: could the metric rise while the user is worse off? | “Success is X. The guardrail is Y. If X rises but Z falls, we have not succeeded.” |

### The five tests in one line each

- **Swap test (gate 2):** flip the answer; if the design stays the same, drop the question.
- **Need-difference test (gate 4):** if two segments would be served by the same build, they are one segment.
- **Three-features test (gate 5):** if only one feature can satisfy the goal, you wrote a solution, not a goal.
- **Gap test (gate 6):** after checking what exists, the gap must be a person or a moment, not a missing feature.
- **Premise test (gate 7):** every “this only works if…” gets a test you could run in a week.

### The four gap types, with the question that finds each

- **Moment:** is there one minute when the user fails, though the information exists?
- **Left-out:** which people or places does the product not reach?
- **Job:** does the product do one job while the user needs another?
- **Usage:** does the product work for those who use it, and do the rest never start?

### Before you say “done”, check

- Did I say my type, my assumptions and my chosen user aloud?
- Is my goal free of product names and feature words?
- Did I check what exists, and name the gap as a person or a moment?
- Did I name my weakest premise and how to test it?
- Did I reject at least two options with reasons, and scope version one?
- Did I name the error that costs more, and the lie my metric could tell?
