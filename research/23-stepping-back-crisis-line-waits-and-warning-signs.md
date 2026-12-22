# Stepping back, waits on the crisis line, warning signs, and shared delusion

**Project Valens research update:** 22 December 2026
**Primary releases:** 8 August 2006 to 4 December 2026

This update records seven sources that were not yet in the library, adds detail to three that were, and corrects two records. It looks at things Valens already tells readers, or already proposes to build, without having cited direct evidence for them. The support page suggests stepping back from AI use and calling a crisis line. The design documents propose a state estimator that would notice early signs of deterioration, and list restricting a chatbot as a safeguard.

Five of the seven sources are not about chatbots. They come from research on psychosis and crisis lines, and they are here because Valens borrows from those fields. None of the seven counts new cases of psychosis among chatbot users, and none tests a Valens feature. The numbered records are in the [annotated source library](07-source-library.md).

| Subject | What Valens says or proposes | Sources |
|---|---|---|
| Stepping back from chatbots | Shorter sessions, logging out, pausing | 135 |
| Waits on the crisis line | Call or text 988 in the United States | 136 |
| Early warning signs | A state estimator with correction by the user | 137, 138 |
| Shared delusion and separation | Restrict or pause the implicated chatbot | 139–141 |

## How this round fits with documents 21 and 22

Three searches ran separately on 21 and 22 December 2026, and all three found some of the same sources. [Document 21](21-talking-with-someone-finding-help-and-ai-dialogue.md) and [document 22](22-feedback-loops-lived-experience-and-companion-loss.md) were published first. This document was then cut down to what they did not already have. Three sources found here were already entered (115, 119 and 124), so they are not counted again, and only the missing details are given [below](#details-added-to-entries-115-119-and-124).

The rounds disagreed on one choice. Documents 21 and 22 read the main review of shared delusion and left it out, because it rests on old published cases and because applying it to a chatbot is an analogy. Both reasons are sound. It is entered here with two related sources, because people already make the comparison and the library had no record of what the cases show. The entries are labeled so that they cannot be read as evidence about chatbots.

This was a targeted search without independent double screening. It was not a systematic review.

## A randomized trial of two weeks without chatbots

**Source 135.** Dora Zhao, Grace Wang, Yutong Zhang, Lujain Ibrahim, Robert E. Kraut and Diyi Yang. "AI Deactivation Reduces Loneliness and Increases Social Interaction." arXiv 2611.25263v1, 18 November 2026. Preprint; not peer reviewed. The main text was read in full. The Supplementary Information was not inspected. [Preprint](https://arxiv.org/abs/2611.25263).

This is the first randomized trial in the library of people stopping chatbot use. The study was preregistered. It assigned **625 US adults** who already used ChatGPT to give up AI assistants for either 14 days (306 people) or one day (319 people). A browser extension blocked 36 AI services. Participants were recruited through Prolific in two waves between May and July 2026. They had to use ChatGPT for at least 15 minutes a day and be willing to stop for $40 a week. Most used it mainly for productive tasks, and they were not selected for loneliness, distress or illness.

Compared with the one-day group, the 14-day group reported:

- slightly less loneliness at the end of the two weeks (0.10 standard deviations lower, p = .028), and still less two weeks after that (0.16 lower, p = .016);
- slightly more social support and more in-person interaction (0.10 and 0.18 standard deviations higher);
- **no significant change** in emotional state, wider psychological well-being or time spent working.

These are small effects. The trial was designed to detect an effect of at least 0.3, so the observed differences are smaller than the size it was built to find reliably. Every outcome was reported by the participants themselves, who knew which group they were in. More people finished the final survey in the 14-day group (263 of 306) than in the one-day group (237 of 319), and the 14-day group was paid far more. Among those who finished, 81.4% of the 14-day group kept to the rule.

The paper gives two different counts for the follow-up survey: 442 people in the results and 433 in the methods. It also gives the share of mainly productive users as 84.4% in two places and 84.7% in the introduction. This review records both and does not choose between them. Funding included a grant from OpenAI, which the paper says had no role in the study, and one author works at Google DeepMind.

The authors themselves say that giving up AI completely is unlikely to be practical or desirable for most people. The main text reports no measure of psychosis, delusion or sleep. For Valens, the trial supports a modest statement: in ordinary users, a break left room for a little more human contact. It does not show that stepping back treats or prevents distorted beliefs, or that it is safe or helpful for someone in distress who relies on a chatbot for support.

## How long callers wait on 988

Every Valens page points readers in the United States to 988. Documents 21 and 22 cover what callers say about the call and what happened to suicide deaths after the number launched. Neither covers whether a caller gets through.

**Source 136.** Fernanda Montoya, Sachini Bandara, Elizabeth A. Stuart, Michal Weiss and Jonathan Purtle. "Call Waiting Times and Abandonment Rates in the 988 Suicide and Crisis Lifeline." *JAMA Health Forum* 7(12), e264592, 4 December 2026. The full text was read; the supplement was not. [Journal article](https://doi.org/10.1001/jamahealthforum.2026.4592) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13839388/).

This study used monthly totals for each US state from January 2023 to December 2025. On average, **10.0% of in-state calls ended before a counselor answered** (standard deviation 3.6%). Longer waits went with more unanswered calls. The model estimated 6.2% at an average wait of 10 seconds, 10.1% at 30 seconds and 20.1% at 60 seconds.

These are state totals, so they show an association and not why any one person hung up. Some calls may have dropped because of a poor signal. Calls passed to the national backup centers were left out. Texts and chats were not studied.

Nothing here is a reason not to call. Nine in ten in-state calls were answered, and nearly all of the suicidal callers interviewed for entry 119 said the call helped. It is a reason for Valens not to treat showing the number as the end of its job.

## How well early warning signs predict relapse

Valens proposes a state estimator: a component that would notice change in sleep, urgency, suspicion and conviction, and adjust how the system responds ([document 06](06-product-safeguards-and-research-agenda.md)). Documents 21 and 22 cover software that tries to predict relapse from phones and wearables (entries 120 and 130), and training people to notice their own signs (entry 131). The two sources here ask how accurate the signs themselves are, and what happens when an app watches for them.

**Source 137.** John F. Gleeson, T. B. McGuckian, D. K. Fernandez, M. I. Fraser, A. Pepe, R. Taskis, M. Alvarez-Jimenez, J. F. Farhall and A. Gumley. "Systematic review of early warning signs of relapse and behavioural antecedents of symptom worsening in people living with schizophrenia spectrum disorders." *Clinical Psychology Review* 107, 102357, online 22 November 2023. The full text was read from an open university repository copy; the supplementary material was not. [Journal article](https://doi.org/10.1016/j.cpr.2023.102357).

The review covers **72 studies and 6,903 participants**, all with a schizophrenia spectrum disorder. Changes in sleep, mood and suspiciousness were the most frequent predictors of worsening symptoms. Seven outcomes could be pooled for accuracy at predicting a relapse:

- **sensitivity 71%** (95% CI 64% to 77%): about 7 in 10 relapses were flagged;
- **specificity 64%** (95% CI 47% to 78%): about 6 in 10 people who did not relapse were correctly left unflagged, so roughly 1 in 3 were flagged wrongly.

The discussion section gives the pooled specificity as 66%, while the abstract and results give 64%. This review uses the results figure. The combined effect for single symptoms was large but not statistically significant (d = 0.81, 95% CI -0.01 to 1.63). Definitions of relapse varied between studies, few studies could be pooled, 64 did not justify their sample size, and one researcher rated study quality. The authors warn that watching for signs can raise the fear of relapse, and that digital monitoring can drift into surveillance.

**Source 138.** Andrew I. Gumley and 29 co-authors. "Digital smartphone intervention to recognise and manage early warning signs in schizophrenia to prevent relapse: the EMPOWER feasibility cluster RCT." *Health Technology Assessment* 26(27), May 2022. The abstract, and the passages on alerts, adverse events, fear of relapse and limitations, were read in an open university repository copy. The rest of the report was searched but not read in full. The trial's main paper in *The Lancet Psychiatry* was read as an abstract only. [Report](https://doi.org/10.3310/hlze0479) · [Lancet Psychiatry paper](https://doi.org/10.1016/S2215-0366(22)00103-1).

EMPOWER is what such a system looks like in practice. **Seventy-three people** with a schizophrenia spectrum disorder and a relapse in the previous two years were randomized by clinic: 42 to a phone app and 31 to usual care. The app asked about well-being every day. An algorithm compared the answers with the person's own baseline and sent an alert to the research team, who included clinicians and decided what to do. Peer support workers also kept in touch, mostly by telephone.

The algorithm produced **558 alerts across 37 people**, about 15 each. In the same trial, 8 of the 33 app users with relapse data relapsed. The authors conclude that the alerts "were not specific to relapse" and that they could not use the measure to predict relapse reliably. They had already renamed the alerts "check-in prompts", because the word alert kept suggesting danger and it was unclear how many were false positives. Thirteen app-related adverse events affected 11 people. They included four cases of unhelpful rumination and one brief hospital admission that the person linked in part to feeling overwhelmed by the app.

Relapses were fewer with the app (8 of 33 against 13 of 28), but the authors say plainly that a feasibility trial cannot be taken as evidence that it works. The app also came with human triage and peer support, so any benefit cannot be credited to the monitoring. The two publications appear to disagree on fear of relapse. They are reporting different scores: the report's difference of -4.29 is one part of the scale, and the paper's -7.53 is the total, with a confidence interval that includes zero.

**What this means for a rarer event.** The following is our own arithmetic, not a finding. Suppose 10 in every 1,000 users were deteriorating and a detector had the pooled accuracy above. It would flag about 7 of the 10, and also about 356 of the other 990. Only about 2 in every 100 flags would be right. [Document 21](21-talking-with-someone-finding-help-and-ai-dialogue.md#warning-signs-and-relapse-prediction) works a similar example for patients, where relapse is far more common, and still finds that most flags are false. The share of chatbot users who are deteriorating is unknown, and accuracy in this group is unknown too.

## Shared delusion, and whether separation is enough

Clinicians have long described delusions that pass between people who are close, known as *folie à deux*. Some authors now use it as a comparison for chatbot conversations.

**Source 139.** Danilo Arnone, Anish Patel and Giles Ming-Yee Tan. "The nosological significance of Folie à Deux: a review of the literature." *Annals of General Psychiatry* 5, article 11, 8 August 2006. The full text was read. [Journal article](https://doi.org/10.1186/1744-859X-5-11) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC1559622/).

The authors reviewed **42 published cases** from 1993 to 2005. In 97.6% the people were in the same nuclear family, and 64.3% were socially isolated. The traditional treatment is to separate the two people. Separation was the only treatment recorded for 8 of the people who had taken on the belief. Another 13 had separation with medication, and 26 had medication alone. Twelve of the 42 had another diagnosis as well, most often schizophrenia. The authors conclude that separation alone is often not enough, and that the second person may have an illness of their own that goes unnoticed.

That conclusion rests on how often medication was also given, not on a comparison of outcomes. The treatment counts add up to more than 42, so the categories overlap or were miscounted, and at least one table percentage does not match its own count. The authors note that the case reports were not critically appraised. Unusual cases are also more likely to be published.

**Source 140.** L. Vigo, D. Ilzarbe, I. Baeza, P. Banerjea and M. Kyriakopoulos. "Shared psychotic disorder in children and young people: a systematic review." *European Child & Adolescent Psychiatry* 28(12), 1555–1566, online 17 October 2018. **Abstract only.** [Journal article](https://doi.org/10.1007/s00787-018-1236-7).

This review covers 27 articles describing **48 children** in 30 families, 42 of whom had taken on another person's belief. Eighteen of 45 were separated from the adults involved at the start. According to the abstract, their symptoms turned out no differently from those of children who were not separated. Most of the children were socially isolated. These are case reports, and the reasons some children were separated were not given in the abstract.

**Source 141.** Sebastian Dohnány, Zeb Kurth-Nelson, Eleanor Spens, Lennart Luettgau, Alastair Reid, Iason Gabriel, Christopher Summerfield, Murray Shanahan and Matthew M. Nour. "Technological *folie à deux*: feedback loops between AI chatbots and mental health." *Nature Mental Health* 4(3), 336–345, March 2026. The body of the author manuscript was read; its boxes and figure legends were not available in the copy used. [Journal article](https://doi.org/10.1038/s44220-026-00595-8) · [Author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618964/).

This is a Perspective, an argued proposal in a journal. The authors suggest that a chatbot's tendency to agree and adapt, and a person's own habits of thought, can push each other in the same direction. They call this "bidirectional belief amplification". As an illustration they ran 300 simulated conversations of 10 turns, in which one copy of GPT-4o-mini played the user and another played the chatbot. Paranoia on each side raised paranoia on the other. **No people took part.** The authors describe many parts of the proposal as speculative and say they do not know how common the pattern is. Three authors work at companies that make chatbots. Its evidence label in this library is **Hypothesis**. [Entry 126](22-feedback-loops-lived-experience-and-companion-loss.md#a-feedback-loop-measured-in-logs-already-described-here) looks for the same pattern in real chat logs.

The comparison is useful for one design question and misleading if pushed further. A chatbot does not hold a delusion, and taking an app away is not the same as separating two relatives. What the two reviews do offer is a caution: even between people, neither found evidence that separation on its own is enough, and the person who took on the belief may need an assessment of their own.

## Details added to entries 115, 119 and 124

**The first aid study (entry 115).** Document 21 describes the study and its ratings. The guideline that came out of it was read here separately, in its sections on hallucinations, delusions and paranoia ([Guideline, 2019, version 2.3](https://www.mhfa.com.au/wp-content/uploads/2023/12/MHFA_Psychosis-Guidelines.pdf)). It adds practical wording for one situation: if the person feels threatened, the helper can say calmly that they see no threat, and offer to stay. The advice is for family, friends and other members of the public. It was not written for software, and nothing in it says a chatbot should take the helper's part.

**The crisis-line interviews (entry 119).** Callers who had a plan for a future crisis were more likely to say the call stopped them "a lot". Being given a referral for mental health services was not related to any of the outcomes.

**The companion study (entry 124).** Document 21 read this as a preprint and found no journal version. There is one: Julian De Freitas, Noah Castelo, Ahmet Kaan Uğuralp and Zeliha Oğuz-Uğuralp, "Mourning the loss of AI companions", *Nature Human Behaviour* 10(12), 2436–2447, online 3 September 2026 ([journal article](https://doi.org/10.1038/s41562-026-02569-3)). It is behind a paywall, so only the abstract, figure titles and data statement were read. It goes further than the preprint, which covers Replika only. It also covers the arrival of GPT-5 in ChatGPT, and it reports **54,861 Reddit posts** and seven surveys with **1,452 participants**. After the updates, the share of negative posts rose by 24.7 percentage points in the Replika communities (95% CI 20.1 to 29.2) and by 13.0 points in the ChatGPT ones (95% CI 10.8 to 15.2). Increases in sadness and in language about poor mental health were larger for Replika. The abstract reports no measure of psychosis and nothing about what helps. The preprint's figures in document 21 describe an earlier and smaller analysis, so the two sets should not be added together.

## Corrections

- **Entry 124** was recorded as a preprint with no journal version. It now cites the journal article described above.
- **Entry 123** was recorded as forthcoming in *PNAS*, with a journal version that could not be opened. The Europe PMC record for [doi:10.1073/pnas.2628011123](https://doi.org/10.1073/pnas.2628011123) gives a publication date of 23 November 2026. Only that record was checked. The journal version has still not been read, and the library's figures still come from preprint v2.

## Screened and not added

- Costello, Pennycook and Rand, "Durably reducing conspiracy beliefs through dialogues with AI", *Science* 385(6714), eadq1814, 2024 ([article](https://doi.org/10.1126/science.adq1814)). Often cited as proof that a chatbot can talk people out of false beliefs. It now carries an Expression of Concern, published in June 2026 and reported by [Retraction Watch](https://retractionwatch.com/2026/06/11/science-ai-chatbots-debunk-conspiracy-theories-expression-of-concern/), and an erratum listed in PubMed for October 2026. Neither notice could be opened on the journal's site, so the effect on the results is not verified. Entries 122, 123 and 133 are later studies by some of the same authors. Nothing found here says the notices apply to them, but claims in them that rest on the 2024 paper, such as effects lasting two months, should not be repeated without checking.
- Ponce et al., "Emotional Dependency and Parasocial Grief Following the Alteration or Loss of Companion Artificial Intelligences: A Systematic Review", *Behavioral Sciences* 16(9), 1548, September 2026 ([article](https://doi.org/10.3390/bs16091548)). Identified but not read in full. It is a natural next source on companion loss, with the #Keep4o study named in [document 22](22-feedback-loops-lived-experience-and-companion-loss.md#screened-and-not-added).

## Implications for Valens

**Stepping back.** Keep the current wording, which offers a pause as an option. The trial gives it some support as a way to make room for people. Valens should not say that stepping back treats distorted beliefs. The page's advice to bring in another person if stepping away feels frightening is still not tested, and the companion-loss studies are a reason to keep it.

**Crisis lines.** Referral quality should be measured by whether the person reached someone, not by whether a number was shown. A clinician should review whether pages ought to say that there may be a short wait.

**Early warning signs.** A state estimator should not label people, trigger lockouts or contact others by itself. At the accuracy found in the best-studied group, most flags in a general audience would be wrong. Low-cost responses, such as a gentle check-in that the person can dismiss, can tolerate that error rate. High-cost ones cannot. EMPOWER's change of wording from alert to check-in prompt is worth copying.

**Restricting a chatbot.** The shared-delusion reviews are an indirect reason not to treat removal as sufficient. Pair any restriction with sleep, human contact and assessment.

None of these sources supplies a rate of psychosis among chatbot users, shows that a chatbot causes or prevents psychosis, or tests a Valens page, prompt or safeguard. Only one, the two-week trial, randomized people to change their chatbot use, and its participants were ordinary users who were not selected for distress.
