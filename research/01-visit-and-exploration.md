# 01. How a child visits, and how they explore

## The question
Eight tabs and a text-heavy first screen ask a seven-year-old to choose before they know what is there. How should the site open, and how should a child move from one idea to the next?

## What was found
- **Hints are mixed in the evidence.** A review of 77 maths apps (50 studies) found better outcomes when apps combined a scaffolded, levelled path with an explanation of why an answer is right or wrong. A separate study of on-demand hints in a digital maths game found mixed results, and warned that extra help can reduce the productive struggle that builds learning. Source: a summary of app reviews by [EdWeek, "Digital Math Games and Apps: What Works and What Doesn't?"](https://www.edweek.org/ew/articles/2020/12/02/digital-math-games-and-apps-what-works.html) and a [systematic review in Springer](https://link.springer.com/article/10.1007/s12564-024-09951-8).
- **Guided structure helps early learners.** A What Works Clearinghouse-reviewed randomised trial found that highly guided instruction with scaffolding beat minimally guided practice for early addition strategies. Source: [IES What Works Clearinghouse](https://ies.ed.gov/ncee/wwc/Study/89955).
- **Little research on very young children and app scaffolding.** Preschool studies suggest feedback and levels can help. Research on this age is thin, so we cannot be sure.
- **Roman numerals: the misconceptions are well known but not tested in children.** Common errors in teaching guides: reading IX as 11 by adding the symbols; writing 29 as IXX; assuming any smaller symbol can come before any larger one. Sources are practitioner guides, for example [Sage's classroom lesson](https://study.sagepub.com/node/98090), which puts IV, IX, XIV and XIX side by side for comparison. A 2025 study in *Linear* looked at these errors but used university students, not children. I found no controlled study of children's IV and IX errors.
- **Puzzle games teach the rule and the number sense together.** The merging game 2048 is recommended for ages 8 and up by [Common Sense Media](https://www.commonsensemedia.org/app-reviews/2048) because the maths is hidden in a simple rule. (That is a review, not a study.)

## Constraints from this project
- No student data is stored or uploaded (`CLAUDE.md`). So a child's "trail" can live only in the page's memory and is lost on refresh. It cannot be saved between visits.
- Rule text for ORC Rules 1 to 5 has not been supplied. Nothing here invents it.
- Calculation is a teaching model, labelled as such.

## Options

**Option 1: a start screen with three questions (recommended).**
- What it is: the first screen asks one plain question with three large answers: "What are the letters?", "Can you fix a broken number?", "Can you add and take away?". A quieter row lists "Quiz", "Long Ago" and "Rules". Grown-up pages (Purpose, Rights and Sharing) move to a footer.
- Why: it matches the three things the unit must teach (memorise, rules, maths), and a child chooses by meaning, not by tab name.
- How it is tested: a five-second test with two children (Jimmy's choice) and whether they pick the goal they meant. Headless: the buttons go to the right tab.
- Size: small. Mostly markup and one function.

**Option 2: a single path with stops.**
- What it is: a map of six stops (letters, pairs, fix it, add, subtract, quiz). The next stop lights up after the last is tried. Nothing is locked.
- Why: a visible route helps a child who wants to know "what next".
- Cost: needs progress, which cannot be stored under the rules. It would reset on refresh, which may feel unfair. Medium size.

**Option 3: keep the tabs, shrink the text.**
- What it is: same tabs, but each screen shows one instruction and the rest sits behind "How this works".
- Why: smallest change. Keeps everything Jimmy has already seen.
- Cost: does not fix the choice problem at the start.

## Exploring: a ladder for each idea (applies to any option)
1. **Look**: a picture or the letters, no question.
2. **Try**: one step, which the child does.
3. **Check**: an immediate answer with the reason (in words, no Arabic numerals in explanations).
4. **Explore**: "What if?": change one letter and see what happens.
5. **Remember**: a one-line rule card the child can reread.

Hints come in three levels, only on request: a nudge ("Which piece is bigger?"), a step ("Cross out the smaller one first"), then the answer. The answer is never shown before a try unless the child asks ("Show me"). No timers, no lives, no red totals. This follows Option 1 and the evidence that help should be available but not automatic.

## Recommendation
Option 1 with the ladder. Test it with two children before adding Option 2, because Option 2 needs progress and that touches the no-storage rule.
