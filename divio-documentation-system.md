# The Documentation System (Divio)

> Source root: <https://docs.divio.com/documentation-system/>
> "The Grand Unified Theory of Documentation" — David Laing
> Extracted 2026-07-01. Page titles kept as on the original source. Links preserved.

There isn't one thing called documentation, there are **four**: [tutorials](#tutorials), [how-to guides](#how-to-guides), [technical reference](#reference-guides), and [explanation](#explanation). Each serves a different purpose and needs a different way of writing. Understanding this improves most documentation, often immensely.

Video presentation: PyCon Australia 2017 talk (linked on the source page).

---

## Table of contents (original nav)

- [About](https://docs.divio.com/documentation-system/)
- [Introduction](https://docs.divio.com/documentation-system/introduction/)
- [Tutorials](https://docs.divio.com/documentation-system/tutorials/)
- [How-to guides](https://docs.divio.com/documentation-system/how-to-guides/)
- [Reference guides](https://docs.divio.com/documentation-system/reference/)
- [Explanation](https://docs.divio.com/documentation-system/explanation/)
- [About the structure](https://docs.divio.com/documentation-system/structure/)
- [Who is using the system?](https://docs.divio.com/documentation-system/adoption/)

---

## Introduction

> <https://docs.divio.com/documentation-system/introduction/>

**The problem it solves.** If documentation isn't good enough, people won't use your product effectively. Most people know they need good docs, most try, and most fail — usually not for lack of effort, but because they aren't doing it the right way. The right way is also the easier way: easier to write and to maintain.

**The 'secret'.** Documentation has four different functions — *tutorials*, *how-to guides*, *technical reference*, and *explanation*. Each requires a distinct mode of writing. People need these four kinds at different times, so software usually needs them all, kept separate and distinct.

| | [Tutorials](https://docs.divio.com/documentation-system/tutorials/) | [How-to guides](https://docs.divio.com/documentation-system/how-to-guides/) | [Reference](https://docs.divio.com/documentation-system/reference/) | [Explanation](https://docs.divio.com/documentation-system/explanation/) |
|---|---|---|---|---|
| *oriented to* | learning | a goal | information | understanding |
| *must* | allow the newcomer to get started | show how to solve a specific problem | describe the machinery | explain |
| *its form* | a lesson | a series of steps | dry description | discursive explanation |
| *analogy* | teaching a small child how to cook | a recipe in a cookery book | a reference encyclopedia article | an article on culinary social history |

This division tells the author how to write, what to write, and where to write it. Each kind of documentation has only one job. Any documentation that fails to maintain this structure suffers, because it's pulled in different directions at once. It serves authors (clear scope and style) and readers (the right kind of help at each moment).

---

## Tutorials

> <https://docs.divio.com/documentation-system/tutorials/>

Tutorials are *lessons* that take the reader by the hand through a series of steps to complete a project. They are wholly **learning-oriented** — learning *how* rather than *what*. **You are the teacher** and are responsible for what the student does. A bad or missing tutorial will prevent your project from acquiring new users. This is the longest section because tutorials are the most misunderstood and hardest to do well.

*Analogy from cooking:* teaching a child to cook. *What* they cook doesn't matter — what matters is that they enjoy it, gain confidence, and want to do it again. Software, like cooking, is practical knowledge, a craft learned by doing.

**How to write good tutorials**

- **Allow the user to learn by doing** — give them things to *do*, from simplest to more complex.
- **Get the user started** — hand-held baby steps are fine; it needn't be the "correct" or expert way.
- **Make sure that your tutorial works** — the single most important thing. If the learner hits an error, the tutorial has failed.
- **Ensure the user sees results immediately** — every action should accomplish something comprehensible; end on a meaningful accomplishment.
- **Make your tutorial repeatable** — it must work for everyone, every time; test it regularly.
- **Focus on concrete steps, not abstract concepts** — learning proceeds from the particular to the general.
- **Provide the minimum necessary explanation** — link explanations elsewhere; don't digress.
- **Focus only on the steps the user needs to take** — omit other options and paths for now.

*Example:* [Divio's tutorials](https://docs.divio.com/introduction/) — the Django tutorial promises a working app if you follow the steps. It says what you'll *do*, not what you'll *learn*; the learning comes out of the doing.

---

## How-to guides

> <https://docs.divio.com/documentation-system/how-to-guides/>

How-to guides take the reader through the steps to solve a real-world problem. They are recipes — wholly **goal-oriented**. They are distinct from tutorials: a tutorial is what *you* decide a beginner needs to know; a how-to guide answers a question only a user with some experience could even formulate. You can assume some knowledge.

*Analogy from cooking:* a recipe. It has a defined end and addresses a specific question, assuming basic knowledge. A beginner can't be expected to follow it, and an experienced cook would be irritated by basics or irrelevant discussion.

**How to write good how-to guides**

- **Provide a series of steps** — followed in order, from a reasonable starting point (not necessarily the very beginning).
- **Focus on results** — a practical goal; anything else is a distraction.
- **Solve a particular problem** — answer *How do I…?* The reader knows *what* they want, not *how*.
- **Don't explain concepts** — link to explanations instead; they get in the way of action.
- **Allow for some flexibility** — enough that users can adapt it to slightly different cases.
- **Leave things out** — practical usability beats completeness; a bloated guide slows the user down.
- **Name guides well** — the title should say exactly what it does. *How to create a class-based view* (good) vs. *Class-based views* (bad).

*Example:* [Divio's how-to guides](https://docs.divio.com/how-to/) — each answers a "how do I…?" question. Tutorials are author-led; how-to guides are user-led.

---

## Reference guides

> <https://docs.divio.com/documentation-system/reference/>

Reference guides are technical descriptions of the machinery and how to operate it. They have **one job only: to describe**. They are code-determined — key classes, functions, APIs, fields, attributes, methods — and are **information-oriented**. They may include examples to illustrate usage, but should not explain basic concepts or how to achieve common tasks. Reference material should be simple and to the point. (Describing correct *usage* of software is not the same as showing how to use it to achieve an end — that's a how-to guide.)

*Analogy from cooking:* an encyclopedia article about an ingredient (say, ginger) — its provenance, behaviour, chemistry, how it can be cooked, presented consistently, alerting you to problems (e.g., it may interfere with anticoagulants).

**How to write good reference guides**

- **Structure the documentation around the code** — mirror the codebase so users can navigate both together, and maintainers can spot gaps.
- **Be consistent** — structure, tone, and format as consistent as an encyclopaedia or dictionary.
- **Do nothing but describe** — explanation, discussion, instruction, opinion are all distractions; link out instead. Provide examples when appropriate.
- **Be accurate** — kept up-to-date; any discrepancy with the machinery leads users astray.

*Example:* the Divio CLI reference — pure description of functions, commands, and options. Not a friendly read; its purpose is swift, distraction-free lookup.

---

## Explanation

> <https://docs.divio.com/documentation-system/explanation/>

Explanation (or discussion) *clarifies and illuminates a particular topic*, broadening coverage. It is **understanding-oriented** and discursive — a chance to step back and take a wider view, read at leisure rather than over the code. It's rarely created explicitly; snippets often get scattered under names like *Background* or *Other notes*. It's harder than it looks: without the starting point of someone's question, you face a blank page. A topic is defined by what *you* think is a reasonable area to cover, so the division can be a little arbitrary.

*Analogy from cooking:* a work on the history, science, and technology of food. It doesn't teach, isn't a set of recipes, and doesn't just describe — it analyses and considers multiple perspectives, deepening knowledge even if not directly applicable.

**How to write a good explanation**

- **Provide context** — background and the *why*: design decisions, historical reasons, technical constraints.
- **Discuss alternatives and opinions** — weigh different approaches, even contrary opinions.
- **Don't instruct, or provide technical reference** — do what the other sections don't; those jobs are already covered.

*Example:* [Divio's explanation section](https://docs.divio.com/background/) (titled "Background information") — articles that don't teach, instruct, or serve as reference; they discuss topics to give the bigger picture and a deeper, more satisfying understanding.

---

## About the structure

> <https://docs.divio.com/documentation-system/structure/>

**Why isn't this obvious?** Because each quadrant's characteristics overlap with its neighbours:

- *tutorials* and *how-to guides* both **describe practical steps**
- *how-to guides* and *technical reference* are both **what we need while coding**
- *reference guides* and *explanation* are both concerned with **theoretical knowledge**
- *tutorials* and *explanation* are both **most useful when studying**, not working

**The tendency to collapse.** Given the overlaps, the types are pulled toward each other — a natural gravitational pull that collapses the structure, which is why so much documentation is muddled.

**Adoption.** Clear full examples are rare, but much documentation recognises the four functions. Substantial examples include the [Divio Developer Handbook](https://docs.divio.com), [Django's documentation](https://docs.djangoproject.com/en/4.2/#how-the-documentation-is-organized), and [django CMS's documentation](http://docs.django-cms.org).

**Basis.** The analysis draws on years of writing and maintaining documentation, plus sound principles from other disciplines (e.g., a pedagogical basis for tutorials: a tutor and a learner, treating software use as a craft where abstract understanding follows from concrete steps).

---

## Who is using the system?

> <https://docs.divio.com/documentation-system/adoption/>

An incomplete list of projects and organisations that have adopted the system (some partially or in progress):

- [BrachioGraph](https://www.brachiograph.art)
- [BeeWare](https://beeware.org) — [Toga](https://toga.readthedocs.io), [Briefcase](https://briefcase.readthedocs.io), [Rubicon](https://rubicon-objc.readthedocs.io), Rubicon Java
- Bosch (internal)
- [Ciw](https://ciw.readthedocs.io)
- [Cloudflare Workers docs](https://blog.cloudflare.com/new-and-improved-workers-docs/)
- [Divio](https://docs.divio.com/)
- [Django](https://docs.djangoproject.com/en/dev/#how-the-documentation-is-organized)
- [django CMS](https://docs.django-cms.org)
- [edo](https://edo.readthedocs.io)
- Ericsson (internal)
- [Gensim](https://radimrehurek.com/gensim/auto_examples/index.html)
- [Snowpack](https://www.snowpack.dev/)
- [StrongLoop/LoopBack](https://loopback.io/doc/en/lb4) (IBM)
- [Lisk](https://lisk.io)
- [NashPy](https://nashpy.readthedocs.io)
- [nbchkr](https://nbchkr.readthedocs.io)
- [NumPy](https://numpy.org/devdocs/) — [related article](http://labs.quansight.org/blog/2020/03/documentation-as-a-way-to-build-community/)
- [PDFminer.six](https://pdfminersix.readthedocs.io)
- [PostgREST](http://postgrest.org)
- [PIconnect](https://piconnect.readthedocs.io)
- Tesla Motors (internal)
- [WebAccess/DMP](https://docs.wadmp.com)
- [Wechaty](https://wechaty.js.org/docs/)
- Zalando (internal)
- [Attune Automation](https://docs.attuneautomation.com/)

**Other mentions of interest:** [Django Axes proposal](https://github.com/jazzband/django-axes/issues/410), [Julia language proposal](https://github.com/JuliaLang/julia/pull/33936#issuecomment-606966229), [Why You Should Document Your Work As a Data Scientist](https://towardsdatascience.com/why-you-should-document-your-work-as-a-data-scientist-a265af8a373), [Koninklijke Bibliotheek research software lab](https://lab.kb.nl/about-us/blog/documentation), [Tutorials in Jenkins user documentation](https://www.jenkins.io/blog/2017/11/27/tutorials-in-the-jenkins-user-documentation/), [How to Identify Software Documentation Audience](https://softwarephilosopher.com/2023/06/12/how-to-identify-software-documentation-audience/).
