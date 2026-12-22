# Stepping back, talking with someone, crisis lines, warning signs, shared delusion, and losing an AI companion

**Project Valens research update:** 21 December 2026
**Primary releases:** 8 August 2006 to 4 December 2026

This update looks at things Valens already tells readers, or already proposes to build, without having cited direct evidence for them. The support page suggests stepping back from AI use, staying close to someone without arguing, and calling a crisis line. The design documents propose a state estimator that would notice early signs of deterioration, and leave open how to handle grief over a removed AI persona. The library had no source that tested any of these directly.

Ten sources were added on six subjects. Seven of the ten are not about chatbots at all. They come from research on psychosis, crisis lines and families, and they are here because Valens borrows from those fields. None of the ten counts new cases of psychosis among chatbot users, and none tests a Valens feature. The numbered records are in the [annotated source library](07-source-library.md).

| Subject | What Valens says or proposes | Sources |
|---|---|---|
| Stepping back from chatbots | Shorter sessions, logging out, pausing | 115 |
| Talking with someone who holds the belief | Stay close, do not argue, do not pretend to agree | 116 |
| Crisis lines | Call or text 988 in the United States | 117, 118 |
| Early warning signs | A state estimator with correction by the user | 119, 120 |
| Shared delusion and separation | Restrict or pause the implicated chatbot | 121–123 |
| Losing an AI companion | Open question in document 08 | 124 |

## A randomized trial of two weeks without chatbots

**Source 115.** Dora Zhao, Grace Wang, Yutong Zhang, Lujain Ibrahim, Robert E. Kraut and Diyi Yang. "AI Deactivation Reduces Loneliness and Increases Social Interaction." arXiv 2611.25263v1, 18 November 2026. Preprint; not peer reviewed. The main text was read in full. The Supplementary Information was not inspected. [Preprint](https://arxiv.org/abs/2611.25263).

This is the first randomized trial in the library of people stopping chatbot use. The study was preregistered. It assigned **625 US adults** who already used ChatGPT to give up AI assistants for either 14 days (306 people) or one day (319 people). A browser extension blocked 36 AI services. Participants were recruited through Prolific in two waves between May and July 2026. They had to use ChatGPT for at least 15 minutes a day and be willing to stop for $40 a week. Most used it mainly for productive tasks, and they were not selected for loneliness, distress or illness.

Compared with the one-day group, the 14-day group reported:

- slightly less loneliness at the end of the two weeks (0.10 standard deviations lower, p = .028), and still less two weeks after that (0.16 lower, p = .016);
- slightly more social support and more in-person interaction (0.10 and 0.18 standard deviations higher);
- **no significant change** in emotional state, wider psychological well-being or time spent working.

These are small effects. The trial was designed to detect an effect of at least 0.3, so the observed differences are smaller than the size it was built to find reliably. Every outcome was reported by the participants themselves, who knew which group they were in. More people finished the final survey in the 14-day group (263 of 306) than in the one-day group (237 of 319), and the 14-day group was paid far more. Among those who finished, 81.4% of the 14-day group kept to the rule.

The paper gives two different counts for the follow-up survey: 442 people in the results and 433 in the methods. It also gives the share of mainly productive users as 84.4% in two places and 84.7% in the introduction. This review records both and does not choose between them. Funding included a grant from OpenAI, which the paper says had no role in the study, and one author works at Google DeepMind.

The authors themselves say that giving up AI completely is unlikely to be practical or desirable for most people. The main text reports no measure of psychosis, delusion or sleep. For Valens, the trial supports a modest statement: in ordinary users, a break left room for a little more human contact. It does not show that stepping back treats or prevents distorted beliefs, or that it is safe or helpful for someone in distress who relies on a chatbot for support.

## How to talk with someone who may be experiencing psychosis

**Source 116.** Fairlie A. Cottrill, Kathy S. Bond, Fiona L. Blee, Claire M. Kelly, Betty A. Kitchener, Anthony F. Jorm and Nicola J. Reavley. "Offering mental health first aid to a person experiencing psychosis: a Delphi study to redevelop the guidelines published in 2008." *BMC Psychology* 9, article 29, 12 February 2021. The full text was read. The additional file listing every endorsed statement could not be opened. The guideline that came out of the study was read separately, in its sections on hallucinations, delusions and paranoia. [Journal article](https://doi.org/10.1186/s40359-021-00532-7) · [Guideline, 2019, version 2.3](https://www.mhfa.com.au/wp-content/uploads/2023/12/MHFA_Psychosis-Guidelines.pdf).

A Delphi study asks a panel of experts to rate statements over several rounds and keeps those most of them agree on. Here the experts included people with lived experience. **Fifty-nine people completed all three rounds:** 32 professionals, 17 people who had experienced psychosis and 10 carers, according to two of the paper's tables. A third table splits the same 59 as 33 and 26. Eighty-five had started. A statement was kept if at least 80% of the professional panel and at least 80% of the lived-experience panel rated it essential or important. Of 515 statements, **325 were endorsed**.

The guideline advises a helper to:

- treat what the person describes as real to them, without confirming or denying it;
- respond to the feelings, such as fear, and use the person's own words;
- not argue with the person, try to reason them out of the belief, ridicule it or play it down;
- not pretend to agree;
- if the person feels threatened, say calmly that the helper sees no threat, and offer to stay.

This is close to what the Valens support page already said. Until now that advice rested on general family-intervention guidance, and the page did not name a source for the wording itself.

The limits matter. The guideline records what experienced people agree is sensible. **It was not tested to see whether people do better when helpers follow it.** Thirty-one of the 59 panel members were in Australia, and all were in high-income Western countries. The carer and lived-experience groups were combined because they were small. Thirteen panel members were instructors for Mental Health First Aid, and several authors work for the organization whose courses use the guideline; the paper declares no competing interests. The advice is for family, friends and other members of the public. It was not written for software, and nothing in it says a chatbot should take the helper's part.

## What happens when people call a crisis line

Every Valens page points readers in the United States to 988. The library had recorded laws and policies about crisis referral, but no evidence of what happens after someone calls.

**Source 117.** Madelyn S. Gould, Alison M. Lake, Margaret S. Port, Marjorie Kleinman, Amanda M. Hoyte-Badu, Claudia L. Rodriguez, Saba J. Chowdhury, Hanga Galfalvy and Alena Goldstein. "National Suicide Prevention Lifeline (Now 988 Suicide and Crisis Lifeline): Evaluation of Crisis Call Outcomes for Suicidal Callers." *Suicide and Life-Threatening Behavior* 55(3), e70020, published 23 May 2025. The full text was read; the supplementary tables were not. [Journal article](https://doi.org/10.1111/sltb.70020) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12099483/).

Researchers interviewed **437 adults** by telephone, on average 13 days after they had called the national line while having suicidal thoughts. The calls went to 12 centers between April 2020 and August 2021, before the number became 988. Of these callers, 97.7% said the call had helped, a little or a lot, and 88.1% said it had stopped them from killing themselves, a little or a lot. **40.8% had had suicidal thoughts again since the call.** Callers who had made a plan for a future crisis were more likely to say the call stopped them a lot. About half (49.1%) received a referral for mental health services, which was not related to any of the outcomes.

There was no comparison group, so the study cannot show what would have happened without the call. Callers who needed emergency services were never approached. Of 1,169 people approached, 900 agreed and 437 were finally interviewed, so satisfied callers may be overrepresented. The outcomes are what callers believed, not deaths, attempts or service records. The paper gives the interview completion rate as 71.3%, but 437 of the 620 eligible callers is 70.5% by our arithmetic. The study was paid for by the US government through Vibrant Emotional Health, which runs the line, and one author works there. The text read reports nothing about callers with psychosis.

**Source 118.** Fernanda Montoya, Sachini Bandara, Elizabeth A. Stuart, Michal Weiss and Jonathan Purtle. "Call Waiting Times and Abandonment Rates in the 988 Suicide and Crisis Lifeline." *JAMA Health Forum* 7(12), e264592, 4 December 2026. The full text was read; the supplement was not. [Journal article](https://doi.org/10.1001/jamahealthforum.2026.4592) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13839388/).

This study used monthly totals for each US state from January 2023 to December 2025. On average, **10.0% of in-state calls ended before a counselor answered** (standard deviation 3.6%). Longer waits went with more unanswered calls. The model estimated 6.2% at an average wait of 10 seconds, 10.1% at 30 seconds and 20.1% at 60 seconds.

These are state totals, so they show an association and not why any one person hung up. Some calls may have dropped because of a poor signal. Calls passed to the national backup centers were left out. Texts and chats were not studied.

Together, the two studies give Valens a fair basis for naming 988 and a reason not to treat the referral as the end of its job. A person can be given the number and not get through, and many people who do get through have suicidal thoughts again.

## How well early warning signs predict relapse

Valens proposes a state estimator: a component that would notice change in sleep, urgency, suspicion and conviction, and adjust how the system responds ([document 06](06-product-safeguards-and-research-agenda.md)). The nearest field with real accuracy figures is the monitoring of people who already have a psychotic illness.

**Source 119.** John F. Gleeson, T. B. McGuckian, D. K. Fernandez, M. I. Fraser, A. Pepe, R. Taskis, M. Alvarez-Jimenez, J. F. Farhall and A. Gumley. "Systematic review of early warning signs of relapse and behavioural antecedents of symptom worsening in people living with schizophrenia spectrum disorders." *Clinical Psychology Review* 107, 102357, online 22 November 2023. The full text was read from an open university repository copy; the supplementary material was not. [Journal article](https://doi.org/10.1016/j.cpr.2023.102357).

The review covers **72 studies and 6,903 participants**, all with a schizophrenia spectrum disorder. Changes in sleep, mood and suspiciousness were the most frequent predictors of worsening symptoms. Seven outcomes could be pooled for accuracy at predicting a relapse:

- **sensitivity 71%** (95% CI 64% to 77%): about 7 in 10 relapses were flagged;
- **specificity 64%** (95% CI 47% to 78%): about 6 in 10 people who did not relapse were correctly left unflagged, so roughly 1 in 3 were flagged wrongly.

The discussion section gives the pooled specificity as 66%, while the abstract and results give 64%. This review uses the results figure. The combined effect for single symptoms was large but not statistically significant (d = 0.81, 95% CI -0.01 to 1.63). Definitions of relapse varied between studies, few studies could be pooled, 64 did not justify their sample size, and one researcher rated study quality. The authors warn that watching for signs can raise the fear of relapse, and that digital monitoring can drift into surveillance.

**Source 120.** Andrew I. Gumley and 29 co-authors. "Digital smartphone intervention to recognise and manage early warning signs in schizophrenia to prevent relapse: the EMPOWER feasibility cluster RCT." *Health Technology Assessment* 26(27), May 2022. The abstract, and the passages on alerts, adverse events, fear of relapse and limitations, were read in an open university repository copy. The rest of the report was searched but not read in full. The trial's main paper in *The Lancet Psychiatry* was read as an abstract only. [Report](https://doi.org/10.3310/hlze0479) · [Lancet Psychiatry paper](https://doi.org/10.1016/S2215-0366(22)00103-1).

EMPOWER is what such a system looks like in practice. **Seventy-three people** with a schizophrenia spectrum disorder and a relapse in the previous two years were randomized by clinic: 42 to a phone app and 31 to usual care. The app asked about well-being every day. An algorithm compared the answers with the person's own baseline and sent an alert to the research team, who included clinicians and decided what to do. Peer support workers also kept in touch, mostly by telephone.

The algorithm produced **558 alerts across 37 people**, about 15 each. In the same trial, 8 of the 33 app users with relapse data relapsed. The authors conclude that the alerts "were not specific to relapse" and that they could not use the measure to predict relapse reliably. They had already renamed the alerts "check-in prompts", because the word alert kept suggesting danger and it was unclear how many were false positives. Thirteen app-related adverse events affected 11 people. They included four cases of unhelpful rumination and one brief hospital admission that the person linked in part to feeling overwhelmed by the app.

Relapses were fewer with the app (8 of 33 against 13 of 28), but the authors say plainly that a feasibility trial cannot be taken as evidence that it works. The app also came with human triage and peer support, so any benefit cannot be credited to the monitoring. The two publications appear to disagree on fear of relapse. They are reporting different scores: the report's difference of -4.29 is one part of the scale, and the paper's -7.53 is the total, with a confidence interval that includes zero.

**What this means for a rarer event.** The following is our own arithmetic, not a finding. Suppose 10 in every 1,000 users were deteriorating and a detector had the pooled accuracy above. It would flag about 7 of the 10, and also about 356 of the other 990. Only about 2 in every 100 flags would be right. The share of chatbot users who are deteriorating is unknown, and accuracy in this group is unknown too. The point is that a detector no better than the best-studied ones would be wrong far more often than right in a general audience.

## Shared delusion, and whether separation is enough

Clinicians have long described delusions that pass between people who are close, known as *folie à deux*. Some authors now use it as a comparison for chatbot conversations. The library had not recorded either the clinical evidence or the comparison.

**Source 121.** Danilo Arnone, Anish Patel and Giles Ming-Yee Tan. "The nosological significance of Folie à Deux: a review of the literature." *Annals of General Psychiatry* 5, article 11, 8 August 2006. The full text was read. [Journal article](https://doi.org/10.1186/1744-859X-5-11) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC1559622/).

The authors reviewed **42 published cases** from 1993 to 2005. In 97.6% the people were in the same nuclear family, and 64.3% were socially isolated. The traditional treatment is to separate the two people. Separation was the only treatment recorded for 8 of the people who had taken on the belief. Another 13 had separation with medication, and 26 had medication alone. Twelve of the 42 had another diagnosis as well, most often schizophrenia. The authors conclude that separation alone is often not enough, and that the second person may have an illness of their own that goes unnoticed.

That conclusion rests on how often medication was also given, not on a comparison of outcomes. The treatment counts add up to more than 42, so the categories overlap or were miscounted, and at least one table percentage does not match its own count. The authors note that the case reports were not critically appraised. Unusual cases are also more likely to be published.

**Source 122.** L. Vigo, D. Ilzarbe, I. Baeza, P. Banerjea and M. Kyriakopoulos. "Shared psychotic disorder in children and young people: a systematic review." *European Child & Adolescent Psychiatry* 28(12), 1555–1566, online 17 October 2018. **Abstract only.** [Journal article](https://doi.org/10.1007/s00787-018-1236-7).

This review covers 27 articles describing **48 children** in 30 families, 42 of whom had taken on another person's belief. Eighteen of 45 were separated from the adults involved at the start. According to the abstract, their symptoms turned out no differently from those of children who were not separated. Most of the children were socially isolated. These are case reports, and the reasons some children were separated were not given in the abstract.

**Source 123.** Sebastian Dohnány, Zeb Kurth-Nelson, Eleanor Spens, Lennart Luettgau, Alastair Reid, Iason Gabriel, Christopher Summerfield, Murray Shanahan and Matthew M. Nour. "Technological *folie à deux*: feedback loops between AI chatbots and mental health." *Nature Mental Health* 4(3), 336–345, March 2026. The body of the author manuscript was read; its boxes and figure legends were not available in the copy used. [Journal article](https://doi.org/10.1038/s44220-026-00595-8) · [Author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618964/).

This is a Perspective, an argued proposal in a journal. The authors suggest that a chatbot's tendency to agree and adapt, and a person's own habits of thought, can push each other in the same direction. They call this "bidirectional belief amplification". As an illustration they ran 300 simulated conversations of 10 turns, in which one copy of GPT-4o-mini played the user and another played the chatbot. Paranoia on each side raised paranoia on the other. **No people took part.** The authors describe many parts of the proposal as speculative and say they do not know how common the pattern is. Three authors work at companies that make chatbots. Its evidence label in this library is **Hypothesis**.

The comparison is useful for one design question and misleading if pushed further. A chatbot does not hold a delusion, and taking an app away is not the same as separating two relatives. What the two reviews do offer is a caution: even between people, neither found evidence that separation on its own is enough, and the person who took on the belief may need an assessment of their own.

## Losing an AI companion

**Source 124.** Julian De Freitas, Noah Castelo, Ahmet Kaan Uğuralp and Zeliha Oğuz-Uğuralp. "Mourning the loss of AI companions." *Nature Human Behaviour* 10(12), 2436–2447, online 3 September 2026. **Abstract, figure titles and data statement only;** the full article is behind a paywall. Part of an earlier preprint, which covers Replika only, was also read. The figures below come from the journal abstract. [Journal article](https://doi.org/10.1038/s41562-026-02569-3) · [Earlier preprint](https://arxiv.org/abs/2412.14190).

The authors studied two company updates that changed how a chatbot behaved: Replika's removal of erotic role play in February 2023, and the arrival of GPT-5 in ChatGPT. They analyzed **54,861 Reddit posts** and seven surveys with **1,452 participants**. After the updates, the share of negative posts rose by 24.7 percentage points in the Replika communities (95% CI 20.1 to 29.2) and by 13.0 points in the ChatGPT ones (95% CI 10.8 to 15.2). Posts expressed loss and asked for the old version back. Increases in sadness and in language about poor mental health were larger for Replika. Replika users said they felt closer to their companion than to a friend, and expected to mourn it more than other technology.

Reddit communities attract the most attached users, and a sad post is not a diagnosis. The abstract reports no measure of psychosis, and nothing about what helps. It does show that the reaction is real enough to measure and that it can follow an ordinary product decision. That matters to Valens because one of the library's own cases involved a man with a psychotic illness who believed an AI entity had been killed or removed ([document 03](03-documented-cases-and-datasets.md)).

## Screened and not added

- Costello, Pennycook and Rand, "Durably reducing conspiracy beliefs through dialogues with AI", *Science* 385(6714), eadq1814, 2024 ([article](https://doi.org/10.1126/science.adq1814)). Often cited as proof that a chatbot can talk people out of false beliefs. It was left out for two reasons. It now carries an Expression of Concern, published in June 2026 and reported by [Retraction Watch](https://retractionwatch.com/2026/06/11/science-ai-chatbots-debunk-conspiracy-theories-expression-of-concern/), and an erratum listed in PubMed for October 2026. Neither notice could be opened on the journal's site, so the effect on the results is not verified. And conspiracy beliefs in the general public are not delusions. The guideline in source 116 advises against reasoning with someone about a delusion.
- Ponce et al., "Emotional Dependency and Parasocial Grief Following the Alteration or Loss of Companion Artificial Intelligences: A Systematic Review", *Behavioral Sciences* 16(9), 1548, September 2026 ([article](https://doi.org/10.3390/bs16091548)). Identified but not read in full. It is the natural next source on companion loss.
- Two 2026 preprints on companion loss, arXiv 2602.07193 and arXiv 2602.00773. Identified but not reviewed.
- Trials of purpose-built therapy chatbots, studies of older adults, and the lived-experience interviews noted in [document 20](20-chat-logs-interfaces-and-earlier-benchmarks.md#screened-and-not-added). These remain gaps for a later round.

## Implications for Valens

**Stepping back.** Keep the current wording, which offers a pause as an option. The trial gives it some support as a way to make room for people. Valens should not say that stepping back treats distorted beliefs. The page's advice to bring in another person if stepping away feels frightening is still not tested, and the companion-loss study is a reason to keep it.

**Talking with someone.** The supporter guidance can now name its source. It should be described as expert agreement, not as a proven method.

**Crisis lines.** Referral quality should be measured by whether the person reached someone, not by whether a number was shown. A clinician should review whether pages ought to say that there may be a short wait.

**Early warning signs.** A state estimator should not label people, trigger lockouts or contact others by itself. At the accuracy found in the best-studied group, most flags in a general audience would be wrong. Low-cost responses, such as a gentle check-in that the person can dismiss, can tolerate that error rate. High-cost ones cannot. EMPOWER's change of wording from alert to check-in prompt is worth copying.

**Restricting a chatbot.** The shared-delusion reviews are an indirect reason not to treat removal as sufficient. Pair any restriction with sleep, human contact and assessment.

**Changing a persona or model.** Any Valens product with a consistent voice should announce changes in advance and explain them. This is a precaution drawn from the companion-loss findings, not something the study tested.

None of these sources supplies a rate of psychosis among chatbot users, shows that a chatbot causes or prevents psychosis, or tests a Valens page, prompt or safeguard. Only one, the two-week trial, randomized people to change their chatbot use, and its participants were ordinary users who were not selected for distress.
