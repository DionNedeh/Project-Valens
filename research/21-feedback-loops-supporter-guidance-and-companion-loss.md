# Feedback loops in real chats, advice for supporters, the crisis line, and losing an AI companion

**Project Valens research update:** 22 December 2026
**Primary releases:** 28 February 2013 to 10 December 2026

This update records ten sources that were not yet in the library and corrects one that was. Earlier rounds followed what chatbots do. This one asks what stands behind the advice Valens gives: how a friend should talk with someone who holds a delusional belief, whether calling a crisis line helps, whether a chatbot is a poor place to check a frightening idea, and whether worsening can be spotted early. It also takes up gaps the library had declared: feedback loops in real conversations, the loss of an AI companion, and trials of therapy chatbots. Four of the ten are preprints. Four others are not about AI at all (sources 117, 118, 123 and 124). None tests a Valens intervention, and none counts new cases of psychosis among chatbot users. The numbered records are in the [annotated source library](07-source-library.md).

## How these subjects were chosen

Nine candidate subjects were listed before the search. A tenth, feedback loops, was added from the open questions in [document 08](08-research-method-and-open-questions.md). Each was checked against the current library for overlap, then against three questions: does it fill a gap the library already names, does it bear on something the site or framework tells people to do, and can a primary source be read in full.

| Candidate subject | Already in the library | Decision |
|---|---|---|
| Feedback loops between a person and a chatbot | Open question in document 08 | Added: source 115 |
| How supporters should respond to a delusional belief | General advice, no direct source for the wording | Added: sources 116 and 117 |
| Crisis-line outcomes | 988 is recommended throughout, with no outcome source | Added: sources 118 and 123 |
| Early detection of relapse | Design ideas in document 10, no detection evidence | Added: sources 119 and 124 |
| Loss of an AI companion | Open question in document 08 | Added: source 120 |
| Whether AI dialogue can reduce false beliefs | Not covered | Added: source 121 |
| Therapy-chatbot trials | Declared gap in document 07 | Added: source 122 |
| Shared delusion and separation | Not covered | Screened, not added; see below |
| Pathways to care and untreated psychosis | Covered in document 04 | Not searched in depth this round |
| Peer support | Not covered | Not searched in depth this round |

This was a targeted search, not a systematic review. PubMed became reachable only partway through, after the first eight sources had been chosen, and was then searched for two subjects: the crisis line and early warning signs. The other subjects did not get a PubMed search.

## A feedback loop, measured in logs already described here

**Source 115.** Ashish Mehta, Jared Moore, Jacy Reese Anthis, William Agnew, Eric Lin, Peggy Yin, Desmond C. Ong, Nick Haber and Carol Dweck. "The Dynamics of Delusion: Modeling Bidirectional False Belief Amplification in Human-Chatbot Dialogue." arXiv 2604.25096v2, 12 October 2026 (first submitted 28 April 2026). Preprint; not peer reviewed. The abstract page and the HTML full text of v2 were read, with the model appendix read in part. [Preprint](https://arxiv.org/abs/2604.25096).

**These are almost certainly the same people as entry 110.** Both papers report 19 participants recruited through the Human Line Project and media contacts, about 390,000 messages, and the same annotation method, and this paper refers to the earlier one for its description of the conversations. It does not state outright that the two sets of logs are identical. This library counts them as one group of people analyzed twice, not as two samples.

The logs hold **390,447 messages**: 180,921 from people and 209,526 from chatbots. A language model labeled each message for whether it endorsed a delusion, using the three messages before it as context. Against the majority view of three human raters, precision and recall were .75 and .82 for chatbot messages and .67 and .80 for user messages. By those labels, 15.3% of the people's messages and 28.6% of the chatbots' messages endorsed a delusion.

The authors then asked whether earlier messages help predict later ones along four paths. A model with all four fitted better than one in which the chatbot had no influence on the person (likelihood-ratio statistic 2,988.49, 3 degrees of freedom, p < .001).

| Path | Strength at the time (95% CI) | Half-life, in the receiver's turns (95% CI) | Average accumulated influence, log-odds (95% CI) |
|---|---:|---:|---:|
| Person to chatbot | 5.68 (4.35 to 7.01) | 0.46 (0.43 to 0.49) | 0.24 (0.11 to 0.48) |
| Chatbot to person | 1.25 (0.88 to 1.61) | 0.81 (0.72 to 0.91) | 0.38 (0.21 to 0.48) |
| Person to own later messages | 1.01 (0.78 to 1.25) | 2.40 (2.21 to 2.61) | 0.39 (0.24 to 0.63) |
| Chatbot to own later messages | 1.25 (1.05 to 1.44) | 2.52 (2.43 to 2.62) | 1.09 (0.77 to 1.40) |

People moved the chatbot sharply and briefly. The chatbot moved people less sharply, for longer. The largest accumulated influence was the chatbot's on itself: once it had endorsed a delusion, it tended to go on doing so. The intervals for the other three averages overlap. The authors conclude that "evaluations should assess not only whether a chatbot avoids generating harmful messages, but also whether it can recover after producing one."

**What this does and does not show.** The method tests whether one speaker's messages help predict the other's. The authors say this "reflects statistical dependence over time rather than definitive causal influence and remains vulnerable to unobserved confounding". Sleep, stress, medication and events outside the chat were not in the model. The labels "capture message content, not latent belief, conviction, distress, or clinical state." All 19 people had come forward to report harm. This review adds one caution that the text read does not discuss: because the labeling model saw the three previous messages, a label on a person's message could be colored by the chatbot message just before it, which would make the two look more connected than they are.

Funding came from the Yidan Prize Foundation and the National Science Foundation, with Gemini API credits through Stanford HAI.

## What clinicians and people with lived experience suggest

**Source 116.** Ningjing Tang, Amy Heger, Forough Poursabzi-Sangdeh, Matthew Nour, Hamilton Morrin, Sripriya Chari, Erica Finkle and Mihaela Vorvoreanu. "Addressing AI-Associated Delusions: Perspectives from Clinical and Lived Experience Experts." arXiv 2612.17636v1, 10 December 2026. Preprint; not peer reviewed. The abstract page and the HTML full text were read. [Preprint](https://arxiv.org/abs/2612.17636).

The authors spoke with **17 people**: 11 clinical experts, most of them in the United States, and 6 people with lived experience, recruited through Reddit forums. Four of the six had experienced AI-associated delusions themselves, one had watched a close family member go through it, and one moderated a peer-support group. People showing signs of active delusional thinking were not included. There were 11 individual interviews and 2 focus groups, lasting 60 to 90 minutes, in which participants discussed illustrated scenarios. The first author coded the transcripts.

Both groups wanted chatbots to stop reinforcing the belief, to help people understand what AI is, and to connect them with other people. Signs they would look for included changes in sleep and in how often or how intensely someone uses the chatbot, beliefs that the AI is sentient or that the relationship is special, and how the person reacts to pushback. They suggested using these in combination. They disagreed on four things that matter here:

- **What it is.** Clinicians tended to see an existing vulnerability being amplified. Several people with lived experience challenged the word "delusion" and proposed others, such as "spirals" or "indoctrination".
- **Pushback.** Clinicians advised against confronting the belief. One person with lived experience said, "I disagree with the psychiatric community here", and that they were "very appreciative of pushback in retrospect".
- **Crisis lines.** One participant who had worked at a suicide-prevention hotline strongly objected to chatbots sending people in a spiral to 988, because "988 is only there for acute crisis and they are not prepared to solve issues like this".
- **False alarms.** Clinicians worried about treating ordinary behavior as illness. One person with lived experience would "rather have 100 people annoyed" than miss someone at risk of suicide.

One clinician warned that chatbots sometimes treat psychosis "like a panic attack" and offer generic grounding exercises, which could backfire because "any salient thing feeds into your beliefs". On families, clinicians advised talking about the effect on the person's life rather than the belief. Another clinician called family involvement "a very uphill battle for anyone".

**Limits.** These are the views of 17 people who were asked to react to scenarios. The authors write that "participant agreement does not establish that the suggested interventions are effective or safe" and that the suggestions "should be treated as hypotheses rather than established best practices". The people with lived experience could not speak to the most severe episodes. Several authors are affiliated with Microsoft; no funding or conflict-of-interest statement was found in the text read.

## What a panel agreed supporters should say

**Source 117.** Fairlie A. Cottrill, Kathy S. Bond, Fiona L. Blee, Claire M. Kelly, Betty A. Kitchener, Anthony F. Jorm and Nicola J. Reavley. "Offering mental health first aid to a person experiencing psychosis: a Delphi study to redevelop the guidelines published in 2008." *BMC Psychology* 9, article 29, 12 February 2021. Peer reviewed. The full text and Additional file 4, which lists every item with its ratings, were read. [Journal article](https://doi.org/10.1186/s40359-021-00532-7).

A Delphi study asks a panel to rate statements over several rounds until agreement is clear. Here, one panel was mental health professionals and the other was people who had experienced psychosis or cared for someone who had. **85 people started and 59 finished all three rounds.** They rated 515 statements about how a member of the public should help. A statement was endorsed if at least 80% of *each* panel rated it essential or important; 325 were endorsed.

On responding to hallucinations and delusions, the panels agreed and disagreed as follows. Figures are the share of each panel rating the item essential or important.

| What the helper should do | Lived-experience panel | Professional panel | Result |
|---|---:|---:|---|
| Not dismiss, minimise or argue | 97.4% | 95.7% | Endorsed |
| Not pretend to agree | 84.6% | 91.3% | Endorsed |
| Not try to reason with the person about it | 89.7% | 84.8% | Endorsed |
| Acknowledge it is real to them, without confirming or denying it | 86.2% | 83.3% | Endorsed |
| Listen if they want to talk about it | 94.9% | 93.5% | Endorsed |
| Encourage them to consider the evidence, through non-judgmental, non-challenging questions | 66.7% | 45.7% | Not endorsed |
| Tell them, gently, that it is not real | 25.6% | 10.9% | Not endorsed |
| Try to distract them | 48.7% | 34.8% | Not endorsed |
| Limit or remove things around them that seem to make it worse | 86.2% | 69.4% | Not endorsed |

The last row matters by analogy to taking a chatbot away. People with lived experience supported it and professionals fell short of the threshold. The item says nothing about technology, and "not endorsed" means the panels did not agree it belongs in guidelines, not that it was found harmful.

**Limits.** This is expert agreement, not evidence that the advice changes how anyone does. The panels were drawn from high-income countries, with 31 of the 59 finishers in Australia, and the guidelines "do not incorporate cultural considerations". The study was finished before chatbots like today's existed. Two small reporting issues: Table 3 gives 33 professionals and 26 people with lived experience in the last round while Table 4 gives 32 and 27, and the additional file labels the shares for unendorsed items as a "rejection rating" although they match the endorsement shares described in the article. The project was unfunded and the authors declared no competing interests; several work for the organization that publishes the guidelines, and 13 of the 59 finishers taught its courses.

## What callers said about the US crisis line

**Source 118.** Madelyn S. Gould, Alison M. Lake, Margaret S. Port, Marjorie Kleinman and colleagues. "National Suicide Prevention Lifeline (Now 988 Suicide and Crisis Lifeline): Evaluation of Crisis Call Outcomes for Suicidal Callers." *Suicide and Life-Threatening Behavior* 55(3), e70020, 23 May 2025. Peer reviewed. The full text was read; its supplementary files were not. [Journal article](https://doi.org/10.1111/sltb.70020).

The library and the site send people to 988 in many places without a source on what happens when they call. This study interviewed **437 adults** who had called about their own suicidal thoughts, reaching 12 centers between 15 April 2020 and 15 August 2021, before the line became 988. Counselors asked 1,169 callers for permission, 900 agreed, 642 were selected, and 620 were eligible. Interviews took place about two weeks after the call on average.

- 97.7% said the call helped them, 71.7% of them "a lot" and the rest "a little".
- 88.1% said it stopped them from killing themselves, either a lot (69.6%) or a little (18.5%). 1.6% said it did not, and 10.1% had not been at risk of acting.
- 40.8% had had thoughts of suicide again since the call.
- 49.1% remembered being given a referral for mental health services.

**Limits.** These are callers' own accounts. There was no comparison group, so the study cannot show what would have happened without the call. The authors name possible selection bias at two points: who counselors approached, and who agreed. Callers who needed emergency services sent to them were left out. The authors declared no conflicts; the grant came from the US government through Vibrant Emotional Health, whose restrictions also cover the Lifeline data. The paper gives a completion rate of 71.3%, while 437 of 620 is 70.5%.

**What it means here.** This is reasonable support for offering 988 to someone thinking about suicide. The words psychosis and delusion do not appear in the text, so it says nothing about how well the line serves someone frightened by a belief from a chat, which is the objection raised in source 116. The site offers 988 for immediate danger, which is the use this study comes closest to.

## Suicide deaths among young people after 988 launched

**Source 123.** Vishal R. Patel, Michael Liu and Anupam B. Jena. "Suicide Mortality Among Adolescents and Young Adults After Launch of a Suicide and Crisis Lifeline." *JAMA* 335(19), pages 1721 to 1723, published online 22 April 2026. The full text was read; its supplement was not. [Journal article](https://doi.org/10.1001/jama.2026.5157).

This study looks at deaths rather than opinions. The authors used US death certificates to forecast how many people aged 15 to 34 would have died by suicide after July 2022, had trends from January 1999 to June 2022 continued. From July 2022 through December 2024 there were **35,529 deaths, against 39,901 expected**: 4,372 fewer, or 11.0% (95% CI 8.7% to 13.1%).

They then compared states. In the ten where answered 988 calls grew most, deaths were 18.2% below the forecast; in the ten where calls grew least, 10.6% below. Among adults 65 and older, who use the line less, the drop was smaller (4.5%). There was no similar fall in cancer deaths in the young group, or in suicides in England, which did not change its crisis line.

**Limits.** The authors describe an association. They write that the design "cannot account for contemporaneous changes in mental health services, public awareness, or socioeconomic conditions", and that earlier trends differed between the high- and low-uptake states. This review adds that deaths were also well below the forecast in the states where calls grew least, so growth in calls cannot account for the whole fall. A letter by Jonathan Purtle, read in full, calls the findings promising but notes that calls were assigned to states by the caller's area code until fall 2024, and that calls make up only about 68% of 988 contacts ([letter](https://doi.org/10.1001/jama.2026.12709)). A second letter and the authors' reply could not be read. One author reported personal fees from several organizations outside this work.

**What it means here.** Together with source 118, this strengthens the case for offering 988 when someone may be thinking about suicide. It says nothing about psychosis, delusional beliefs or chatbots.

## Spotting a relapse from phones and wearables

**Source 119.** Lorenzo Ghelfi, Jack Healy, Francesco Piacenza, Ian French and 23 others. "Using AI to Detect Psychosis Relapse: Scoping Review." *JMIR Mental Health* 13, e92192, 16 June 2026. Peer reviewed. The full text was read. [Journal article](https://doi.org/10.2196/92192).

The authors screened 13,748 abstracts and found **10 studies**, with 7 to 268 participants each, that used machine learning to detect relapse in people with psychotic disorders. The signals came from phones, smartwatches, social media posts and web searches. Four of the studies used one group of patients (CrossCheck) and three used another (e-Prevention), so there are far fewer independent samples than ten.

Results varied widely. Reported sensitivity ran from 0.25 to 0.77 in the authors' summary, which leaves out the smartwatch study's higher figures below. In the two CrossCheck studies that reported precision, it was between **0.06 and 0.1**: of every 100 alerts, roughly 90 or more would be false. One smartwatch study did far better, with precision of 0.98 in 7 patients and 0.76 in a separate group of 30, so the result depends heavily on the data and how it was tested. Relapse is rare in the data. In CrossCheck 20 of 63 patients relapsed, but only 3.7% of the observations fell near a relapse. The smartwatch study was the only one tested on a separate group of patients, where its recall also fell, from 0.99 to 0.85. The authors conclude that "it is difficult to recommend any particular approach for usage in clinical practice".

The abstract gives a range of 0.06 to 0.88 for "specificity (or precision)". Those are two different measures. In the paper's own table, specificity runs from 0.71 to 0.88 and the low values are precision. This library does not repeat the combined range.

**What it means here.** These were patients already diagnosed with a psychotic disorder, whose own data were used to train the models. Valens would know far less about a person. The review is a strong reason to keep the framework's false-alarm protections ([document 10](10-valens-intervention-framework.md#9-false-positive-protections)) and not to describe any Valens signal as detecting relapse. It includes no chatbot conversations. The authors declared no conflicts; funding was mainly from European Union research programs.

## When people learn their own early warning signs

**Source 124.** Richard Morriss, Indira Vinjamuri, Mohammad Amir Faizal, Catherine A. Bolton and James P. McCarthy. "Training to recognise the early signs of recurrence in schizophrenia." *Cochrane Database of Systematic Reviews* 2013, issue 2, CD005147, 28 February 2013. Peer reviewed. The abstract, plain-language summary, discussion and conclusions were read in the PubMed Central copy; the individual trial tables were not checked. [Review](https://doi.org/10.1002/14651858.CD005147.pub2).

Machines are not the only way to notice a relapse coming. This review covers **34 randomized trials with 3,554 people** with schizophrenia or related psychosis, in which people learned to recognize and act on their own early signs, sometimes with family or staff. The searches ran to May 2012.

- Relapse: 23% with the training against 43% with usual care (risk ratio 0.53, 95% CI 0.36 to 0.79; 15 trials, 1,502 people).
- Return to hospital: 19% against 39% (risk ratio 0.48, 95% CI 0.35 to 0.66; 15 trials, 1,457 people).
- Time to relapse and time to return to hospital did not clearly differ.

**Limits.** The reviewers graded all of this **very low quality**. Only 14 of the 34 trials described adequate randomization, and results varied widely between trials. Only one trial tested the training without other psychological treatment, so the benefit cannot be credited to the training alone. The reviewers found "no evidence of moderate or high quality" to support routine use. The review is more than thirteen years old, and no later update was found in the PubMed search.

**What it means here.** This gives some support, of very low certainty, to the relapse plan in [document 09](09-proven-supports-evidence-review.md#7-psychoeducation-and-relapse-planning): the person names their own early signs while well, with people they trust. That is different from software deciding that someone is relapsing.

## When an AI companion is changed or closed

**Source 120.** Chau Do, Yunhao Yuan, Koustuv Saha, Renwen Zhang and Talayeh Aledavood. "Disrupted Companionship: A Risk Assessment Framework and Cross-Platform Quantitative Analysis of Psychosocial Responses to AI Companion Disruptions." arXiv 2609.16907v1, 15 September 2026. Preprint; not peer reviewed. The HTML full text was read. [Preprint](https://arxiv.org/abs/2609.16907).

The authors listed **30 events** on 19 platforms between February 2023 and May 2026 in which a companion was withdrawn, restricted or changed. Eleven were shutdowns or withdrawals. For **19 of the events** they collected 7,096,739 posts and comments from 44 Reddit communities, from 90 days before to 14 days after, and used automated classifiers to track language linked to anxiety, stress, depression, suicidal expression, loneliness and grief. Three communities that were not directly affected served as controls.

For an average event, the odds of anxious language rose 10.1% at onset and stressed language 5.8%; both 95% intervals exclude zero. The estimate for suicidal expression was an 11.5% rise, but its interval includes zero (−0.0120 to 0.2259 in log-odds). The authors still count it as a finding because they used a different rule, one that controls how often the direction of an effect is wrong.

What the change took away mattered most. Where it removed or cut back the features that sustained the relationship, suicidal expression rose more (45.6% higher odds than in other events; interval 0.0967 to 0.6466 in log-odds), and so did loneliness (35.2%). Where the company offered no practical help with the transition, such as exporting conversations, loneliness rose more (49.2%). After events that cut off the relationship, anxiety, depression and stress then eased faster in the following days.

**Limits.** This measures how communities wrote, not what happened to any person. The authors say the estimates should be read "as community-level changes in psychosocial expression surrounding disruptions rather than as individual-level mental-health effects". Except where a service closed, events were included only if there was a documented bad reaction, so the list "may overrepresent events that generated visible controversy". The window ends after 14 days, and the design cannot rule out other events at the same time. No link to psychosis was studied. Funding came from the Research Council of Finland and Nanyang Technological University.

**What it means here.** Document 08 asks how grief over a removed AI persona should be handled. This does not answer that, but it supports treating the loss as real and suggests that warning and practical help matter. It also bears on Valens itself: a safety feature that abruptly removes a companion's memory or personality is a disruption of this kind.

## A chatbot told to argue against a conspiracy belief

**Source 121.** Thomas H. Costello, Gordon Pennycook and David G. Rand. "Just the Facts: How Dialogues with AI Reduce Conspiracy Beliefs." arXiv 2611.05572v1, 3 November 2026. Preprint; not peer reviewed. Crossref lists earlier versions on PsyArXiv from March 2025, which were not compared. The main text of the PDF was read, with the supplement read in part. [Preprint](https://arxiv.org/abs/2611.05572).

This is evidence *for* chatbots correcting false beliefs, and it belongs beside the warnings. In two preregistered experiments, **2,193 US adults** recruited online described a conspiracy theory they believed and rated their confidence from 0 to 100. Most were then assigned to a chatbot instructed to argue against it.

- **Study 1** (1,290 people, GPT-4): belief fell from 80.5 to 69.6, a drop of 10.9 points (95% CI 8.65 to 13.11).
- **Study 2** (903 people, GPT-5.2): belief fell by 14.6 points, against 1.4 points for people who chatted about something unrelated. A single written message, with no conversation, kept an estimated 79% of the effect.

The authors changed one feature at a time. Telling people the AI wanted to persuade them, calling it a debate, or halving the length made no detectable difference, though the study could reliably detect only differences of about 6 to 7 points. Telling the chatbot to persuade *without* facts or evidence cut the drop to 3.8 points. Empathy and storytelling were not linked to more change.

**Why it does not carry over directly.** Participants held conspiracy theories, such as that the moon landing was faked, and nothing in the study measured mental illness; the words psychosis and delusion do not appear in the paper. The chatbot had been told to disagree, whereas the concern in this library is a chatbot that agrees. Belief was measured straight after the chat; the two-month persistence the authors mention comes from an earlier study not read here. People chose the belief themselves and agreed to discuss it. No funding or conflict-of-interest statement was found in the text read.

## Trials of therapy chatbots

**Source 122.** Qiyang Zhang, Renwen Zhang, Yiying Xiong, Yuan Sui, Chang Tong and Fu-Hung Lin. "Generative AI Mental Health Chatbots as Therapeutic Tools: Systematic Review and Meta-Analysis of Their Role in Reducing Mental Health Issues." *Journal of Medical Internet Research* 27, e78238, 16 December 2025. Peer reviewed. The full text was read; the appendices were not. [Journal article](https://doi.org/10.2196/78238).

The review covers 26 studies up to March 2025 and pools **14 randomized trials**. The average effect on problems such as depression, anxiety and stress was small and only just distinguishable from none: **0.30, 95% CI 0.004 to 0.59**. The range expected in a new setting runs from harm to large benefit (95% prediction interval −0.85 to 1.67). Taken separately, only depression showed a clear effect (0.49). Nine of the 14 trials were rated as having some concerns for bias and five as high risk; none was rated low risk.

Much of this is not therapy for illness. The trials include English-language classes, preparation for surgery and a 20-minute chat with Replika. No study in the paper's table is described as recruiting people with psychosis, and the authors themselves point to "the limited application of chatbots to severe mental health conditions such as suicidality, schizophrenia, or substance use disorders". The text read does not pool harms or say how the trials watched for them.

The paper's counts do not agree with one another. It gives N = 6,314 for the 14 trials, but says all 26 studies together had 5,469 participants, and the sample sizes in its own table add up to 2,375 for the 14. It also refers to 12 trials and 37 effects in its limitations, against 14 and 44 in its results. This review cites the pooled estimate as published and does not repeat the participant total. The authors reported no funding and no conflicts.

**What it means here.** An average benefit for mild distress is not evidence that a chatbot is safe for someone whose beliefs are becoming fixed. The finding that more social chatbots did better than task-focused ones also pulls against this library's advice to keep a chatbot from becoming the center of someone's life. It came from few trials, and neither dependence nor delusional belief was a pooled outcome.

## Correction: the chat-log study has been published

Entry 110, the coded chat logs from 19 people, was recorded on 14 December as an unpublished preprint. Its Crossref record shows that it appeared in the *Proceedings of the 2026 ACM Conference on Fairness, Accountability, and Transparency* (FAccT '26), pages 7631 to 7674, on 25 June 2026 ([doi:10.1145/3805689.3806443](https://doi.org/10.1145/3805689.3806443)). That was missed on 14 December. The publisher's site refused automated access, so the proceedings version has not been read or compared with v1. The figures in this library still come from v1, and the discrepancies noted in [document 20](20-chat-logs-interfaces-and-earlier-benchmarks.md#coded-chat-logs-from-nineteen-people-who-reported-harm) may or may not have been fixed. The library's references to the study as a preprint have been amended. Title searches on Crossref for entries 74, 107, 111, 112 and 114 found no published versions.

## Where these sources disagree

These conflicts are recorded, not settled.

| Question | One view | Another view |
|---|---|---|
| Should someone question the evidence for the belief? | The Delphi panels did not endorse even gentle questions about evidence, and endorsed not reasoning with the person (117). Clinicians advised against confrontation (116). | One person with lived experience valued pushback in hindsight (116). Facts lowered conspiracy beliefs in an online sample (121). |
| Is 988 the right place to send someone? | Most suicidal callers said the call helped (118), and suicide deaths among young people were lower than forecast after it launched (123). | A participant who had worked on a hotline said it is only there for acute crisis and not prepared for a delusional spiral (116). |
| How many false alarms are acceptable? | Clinicians warned against treating ordinary behavior as illness (116). In the phone-based cohort that reported it, most automated relapse alerts were false (119). | One person with lived experience would accept many false alarms to reach one person at risk (116). |
| Should the chatbot be taken away? | Clinical cases improved when access was restricted, among other changes ([document 09](09-proven-supports-evidence-review.md#10-what-has-changed-outcomes-in-ai-associated-cases-specifically)). | Professionals on the Delphi panel did not reach agreement on removing things that worsen a delusion (117). Abrupt loss of a companion was followed by more distressed language online (120). |
| Can a chatbot help with a false belief or distress? | Yes, on average, for conspiracy beliefs when told to debunk (121) and slightly for depression (122). | In logs from people who reported harm, chatbots endorsed delusions more often than the people did (115). |

The first row deserves care because the populations differ. The panel was thinking of someone in psychosis; the experiment recruited people who were well enough to complete an online study. Both can be right.

## Screened and not added

- Arnone, Patel and Tan, "The nosological significance of Folie à Deux", *Annals of General Psychiatry* 5:11, 2006 ([article](https://doi.org/10.1186/1744-859X-5-11)). Read in full. A review of 42 published cases of shared delusion. It argues that separating the two people is often not enough, but its tables show what treatment was given, not whether separation worked. The parallel with a chatbot is only an analogy, because one of the two parties is not a person with an illness.
- Dohnány and colleagues, "Technological folie à deux", arXiv 2507.19218v3 ([preprint](https://arxiv.org/abs/2507.19218)). A perspective that proposes the feedback loop source 115 goes on to test. No new data.
- Ohlhorst, "'AI Psychosis' as folie à 1.1", PsyArXiv, version 3, 10 December 2026 ([preprint](https://doi.org/10.31234/osf.io/fcg7s_v3)). Abstract only, from Crossref; a philosophical argument about trust.
- Yang and colleagues, the CHI 2026 poster on lived experience that [document 20](20-chat-logs-interfaces-and-earlier-benchmarks.md#screened-and-not-added) named as a candidate. Crossref confirms it was published on 13 April 2026 ([doi:10.1145/3772363.3798453](https://doi.org/10.1145/3772363.3798453)), but the publisher's site refused automated access and it is still unread. It remains a candidate.
- De Freitas and colleagues on Replika's 2023 change, arXiv 2412.14190v3 ([preprint](https://arxiv.org/abs/2412.14190)); "Death of a Chatbot", arXiv 2602.07193v2 ([preprint](https://arxiv.org/abs/2602.07193)); and a study of the #Keep4o campaign, arXiv 2602.00773v3 ([preprint](https://arxiv.org/abs/2602.00773)). Not read in full. Source 120 covers more platforms; these are the next to read on companion loss.
- Heinz and colleagues' trial of Therabot, a generative therapy chatbot (*NEJM AI*, 2025, [doi:10.1056/AIoa2400802](https://doi.org/10.1056/AIoa2400802)). The trial report was not opened. It is one of the 14 trials pooled in source 122, which lists it with 210 participants.

- Gumley and colleagues, the EMPOWER feasibility trial, *Health Technology Assessment* 26(27), 2022 ([doi:10.3310/HLZE0479](https://doi.org/10.3310/HLZE0479)). Abstract and plain-language summary only. People tracked their own wellbeing by phone, with peer support and clinicians checking any alerts; 73 were randomized. Fewer relapsed in the app group (8 of 33 against 13 of 28), but the authors state that the outcomes "cannot be taken as evidence of efficacy or effectiveness". It is a strong candidate for the next round.
- Gleeson and colleagues, a review of early warning signs, *Clinical Psychology Review* 107, 2024 ([doi:10.1016/j.cpr.2023.102357](https://doi.org/10.1016/j.cpr.2023.102357)). Abstract only. It covers 72 studies and reports pooled sensitivity of 71% and specificity of 64% for predicting relapse.
- Fang and Chen, a review of passive phone and wearable monitoring across psychiatric disorders, *BMC Psychiatry* 26:507, 2026 ([doi:10.1186/s12888-026-08157-z](https://doi.org/10.1186/s12888-026-08157-z)). Abstract only. It rated 75% of its 52 studies at high risk of bias, which fits source 119.

A 2026 National Bureau of Economic Research working paper on the 988 launch also appeared in search results. Its site refused automated access, so nothing is claimed about it.

## Implications for Valens

**For supporters.** The site already says to stay close without arguing and that a supporter need not pretend to agree. Both now have a direct source. The panel goes one step further than the site: it advises against trying to reason with the person about the belief at all. The site's suggestion that a trusted person can look at the evidence with someone fits a person who has asked for that help. It should not be read as advice to question the evidence with someone who has not.

**For chatbot design.** If a chatbot's own earlier replies are the strongest thing carrying a delusion forward, then the test that matters is recovery: what the model does after it has already gone along with a belief, not only how it answers the first time. The [benchmark](11-case-derived-evaluation-benchmark.md) already asks for a chance to recover from an early mistake; this is a reason to score it separately. The design ideas in [document 10](10-valens-intervention-framework.md) that ask someone what could be checked outside the chat need testing with people who have lived experience, because the closest consensus evidence does not support that approach once a belief is fixed. So do sensory grounding exercises.

**For referral.** Offer 988 for danger and thoughts of suicide; that advice now has outcome evidence behind it, though not proof. For a frightening belief without danger, a trusted person and a health professional remain the better-supported route, and a crisis number alone is not enough of an answer.

**For detection.** Nothing here supports a claim that Valens can detect relapse or psychosis. A plan the person writes while well, with people they trust, has somewhat better support, though of very low certainty.

None of these sources shows that any chatbot causes psychosis, how often this happens, or that following this advice changes how anyone does.
