export type Post={slug:string;title:string;excerpt:string;date:string;updated:string;readTime:string;category:string;leadMagnet:string;hideResourceGate?:boolean;tag:string;primaryKeyword:string;secondaryKeywords:string[];questions:string[];sources?:{label:string;href:string}[];relatedSlugs?:string[];content:{type:'h2'|'h3'|'p'|'ul';text:string}[]};

export const posts:Post[]=[
{
 "slug": "why-customer-acquisition-cost-is-rising",
 "title": "Why your customer acquisition cost is rising (and what to check first)",
 "excerpt": "Use a worked $20-to-$30 CAC example to tell whether you are paying more for traffic, converting fewer people, or comparing incomplete data.",
 "date": "2026-12-18",
 "updated": "2026-12-18",
 "readTime": "5 min read",
 "category": "Marketing Measurement",
 "leadMagnet": "Marketing Strategy Canvas",
 "hideResourceGate": true,
 "tag": "Measurement",
 "primaryKeyword": "why customer acquisition cost is rising",
 "secondaryKeywords": [
  "rising CAC",
  "how to diagnose high customer acquisition cost",
  "paid media CAC",
  "conversion lag"
 ],
 "questions": [
  "Why is my customer acquisition cost rising?",
  "How do I separate click costs from conversion changes?",
  "What should I check before changing my budget?"
 ],
 "sources": [
  {
   "label": "Google Ads Help: About conversion lag reporting",
   "href": "https://support.google.com/google-ads/answer/9347141?hl=en"
  }
 ],
 "relatedSlugs": [
  "marketing-measurement-framework-business-outcomes",
  "landing-page-conversion-decision-problem"
 ],
 "content": [
  {
   "type": "p",
   "text": "When customer acquisition cost (CAC) rises, first check that both periods use the same costs, count unique first-time paying customers, and give those customers the same amount of time to convert. Then work out whether you paid more for the same traffic, bought a different mix of traffic, or converted fewer people after they arrived. Each problem calls for a different response."
  },
  {
   "type": "h2",
   "text": "Make the comparison fair before changing budgets"
  },
  {
   "type": "p",
   "text": "Write the numerator and denominator next to the number. For this example, media CAC is ad spend divided by distinct first-time paying customers attributed to those paid clicks. A blended CAC that includes agency, creative or sales costs is a different measure. Keep cost scope, attribution rules and refund treatment consistent. Use the order system or CRM to check that repeat orders and duplicated purchase events are not counted as new customers."
  },
  {
   "type": "p",
   "text": "Compare cohorts at the same age. For instance, compare what each weekly group did in its first 14 days if 14 days covers a useful share of your normal purchase lag. Report the number of customers as well as CAC. If the latest cohort is only five days old, label it provisional and give the next read date. Google Ads notes that conversion delays can make recent CPA look inflated."
  },
  {
   "type": "h2",
   "text": "Work through a $20 to $30 CAC increase"
  },
  {
   "type": "p",
   "text": "Here is an illustrative comparison, not a client result. In the first mature cohort, 1,000 impressions cost $12. At a 1.5% click-through rate, that is 15 clicks and a $0.80 cost per click. With 4% of clicks becoming first purchases, media CAC is $0.80 ÷ 0.04 = $20."
  },
  {
   "type": "p",
   "text": "In the second mature cohort, the same 1,000 impressions cost $13.50 and click-through stays at 1.5%, so a click now costs $0.90. At a 3% click-to-first-purchase rate, CAC is $0.90 ÷ 0.03 = $30, up 50%."
  },
  {
   "type": "p",
   "text": "At the higher $0.90 click cost and the old 4% purchase rate, CAC would be $22.50. That leaves a $7.50 gap between this comparison and the observed $30. Start by investigating the lower purchase rate, not by assuming the landing page is at fault. This calculation holds one input constant. It is not proof of what caused the change."
  },
  {
   "type": "h2",
   "text": "Pick the first place to look"
  },
  {
   "type": "ul",
   "text": "Click cost rose but purchase rate held: check whether impressions cost more or whether fewer people clicked. Compare the same campaigns or search themes before rewriting creative or changing bids.; Click cost held but purchase rate fell: check ad clicks against recorded visits, then compare landing page, checkout and first paid orders by device and destination.; Both moved: separate brand from non-brand or prospecting from retargeting. A shift in where you spent can change blended performance even if each segment is steady.; One small segment looks terrible: check how many first-time customers the number represents before drawing a conclusion."
  },
  {
   "type": "h2",
   "text": "Use this checklist at the next growth review"
  },
  {
   "type": "ul",
   "text": "Put spend scope, attribution, cohort dates and cohort age next to the reported CAC.; Pull spend, impressions, click-through rate, cost per click, landing sessions and deduplicated first-paid customers from the relevant sources.; Identify the largest comparable gap. Check traffic mix before attributing the change to the website or the ads.; Choose one test. Set an owner, a spending limit, a success measure and the date the cohort will be old enough to read."
  },
  {
   "type": "p",
   "text": "If the biggest gap is between clicks and recorded visits, fix or verify that measurement before testing checkout. If checkout starts are stable but fewer customers pay, review that step first. The useful output is one decision your team can act on, with a date to see whether it helped."
  }
 ]
},
{slug:'how-to-build-a-marketing-strategy',title:'How to build a marketing strategy when the real problem is not your channels',excerpt:'A strategy should explain where growth is constrained, which customer decision needs to change, and where the business should place its next few bets.',date:'2026-09-15',updated:'2026-09-15',readTime:'18 min read',category:'Marketing Strategy',leadMagnet:'Marketing Strategy Canvas',tag:'Strategy',primaryKeyword:'marketing strategy',secondaryKeywords:['marketing strategy framework','how to build a marketing strategy','growth strategy','marketing plan'],questions:['What should a marketing strategy include?','How do you know where a marketing problem is actually stuck?','How do you choose marketing priorities?'],content:[
{type:'p',text:`A surprising number of marketing strategies are not strategies at all. They are inventories: SEO, paid media, social, content, CRM, partnerships, events, influencers, a content calendar and a dashboard of KPIs. Every line may be reasonable. The document can still be strategically weak because it does not explain what matters more than something else.`},
{type:'p',text:`A business has finite money, attention and execution capacity. A useful marketing strategy therefore has to make choices under constraint. It should tell the leadership team which commercial problem deserves attention, what customer behaviour needs to change, which growth bets are worth funding, and what evidence would cause the team to change direction.`},
{type:'h2',text:`Start with the commercial outcome, not the marketing activity`},
{type:'p',text:`Start with a sentence that has nothing to do with channels: increase qualified pipeline from a priority segment; improve activation of newly acquired users; increase repeat purchase frequency; reduce dependence on founder-led sales; or establish a credible position in a new category.`},
{type:'p',text:`This changes the diagnosis. If the business already has enough traffic but poor conversion, buying more traffic is not a strategy. If customers buy once and disappear, acquisition may be amplifying a retention problem. If salespeople repeatedly explain what the product actually does, the constraint may be positioning rather than lead generation.`},
{type:'h2',text:`Find the constraint in the growth system`},
{type:'p',text:`Think about growth as discovery, problem recognition, consideration, trust, conversion, activation, repeat behaviour and economics. The point is not to draw another funnel. It is to find the stage where improvement would create the largest commercial effect.`},
{type:'ul',text:`If the right people do not know you exist, the constraint is discovery; if they know you but do not feel urgency, the constraint is demand; if they want the outcome but do not believe you can deliver it, examine proof and positioning; if they believe you but do not act, examine risk and friction; if they buy but fail to reach value, examine activation; if they reach value but do not return, examine retention; if revenue grows but contribution does not, examine growth economics.`},
{type:'h2',text:`Define the customer by situation, not by demographic label`},
{type:'p',text:`SME, enterprise, millennials, healthcare and fintech are categories, not useful buying situations. A SaaS company that has just raised a growth round and needs predictable enterprise pipeline is a different marketing problem from a SaaS company trying to reduce churn in a self-serve base.`},
{type:'p',text:`Write down what has changed, what the customer is trying to accomplish, what they use today, who influences the decision, and what happens if they do nothing. That description gives content, sales, product and performance marketing a common target.`},
{type:'h2',text:`Turn positioning into a commercial choice`},
{type:'p',text:`Positioning is not a clever sentence written at the end of a workshop. It is a choice about who you want to be especially useful to, which problem you want to be associated with, which alternatives you want to beat, and what evidence gives you permission to make that claim.`},
{type:'p',text:`A real position creates consequences. You may stop targeting some customers. You may replace generic claims such as best-in-class with a narrower promise that can actually be demonstrated. That loss of breadth is often the price of becoming easier to choose.`},
{type:'h2',text:`Choose a small number of growth bets`},
{type:'p',text:`A good strategy rarely needs fifteen priorities. It might have three: improve conversion of existing high-intent demand, build authority around a commercially important problem, and create a lifecycle system that increases the value of customers already acquired.`},
{type:'p',text:`For every bet, define the hypothesis, why you believe it, the customer behaviour that should change, the leading indicator, the business outcome, and the condition under which you will stop or redirect investment.`},
{type:'h2',text:`Measure decisions, not activity`},
{type:'p',text:`Start measurement with decisions. What would make you increase budget? What would make you reduce it? What evidence would make you change the target customer? Metrics are useful when they answer those questions. Traffic, reach and clicks are often diagnostics, not outcomes.`},
{type:'h2',text:`Make the next 90 days obvious`},
{type:'p',text:`The final test is simple. Can the leadership team answer five questions without opening a forty-slide deck: who are we prioritising, what problem are we solving, why should customers choose us, what are the few things we will do now, and what evidence will tell us whether they are working? If not, the document is probably still a plan rather than a strategy.`}]},

{slug:'b2b-marketing-strategy-pipeline',title:'B2B marketing strategy: what to do when pipeline depends on referrals',excerpt:'Referrals are valuable, but a B2B company becomes fragile when relationships are the only repeatable source of demand. The answer is a better system for becoming relevant before the introduction.',date:'2026-09-15',updated:'2026-09-15',readTime:'17 min read',category:'B2B Marketing',leadMagnet:'B2B Marketing Canvas',tag:'B2B',primaryKeyword:'B2B marketing strategy',secondaryKeywords:['B2B demand generation','B2B lead generation strategy','B2B pipeline strategy','B2B marketing funnel'],questions:['How do you build a B2B marketing strategy?','How can a B2B company reduce dependence on referrals?','What makes B2B demand generation work?'],content:[
{type:'p',text:`Referrals are one of the strongest acquisition sources a B2B business can have. Trust is transferred and the sales conversation starts with context. I would not try to replace referrals. The problem is dependence: if a large share of pipeline exists because a small group of people remember to introduce you, the business is difficult to forecast and difficult to scale.`},
{type:'h2',text:`Reverse-engineer the referrals that already work`},
{type:'p',text:`Look at your best recent referred customers. What triggered the purchase? What problem were they trying to solve? Who referred you? What did that person actually say? Which competitor or alternative was being considered? What evidence reduced perceived risk?`},
{type:'p',text:`This often uncovers a sharper proposition than the website. A company may call itself a full-service technology partner while customers consistently refer it when a specific product or delivery problem appears. That repeated language is evidence about positioning.`},
{type:'h2',text:`Define the ideal account around a trigger`},
{type:'p',text:`Industry is a weak proxy for need. A technology company can be an excellent prospect or a terrible one depending on stage, commercial model, growth pressure and internal capability. A trigger creates urgency: funding, a new market, a stalled pipeline, a leadership change, a cost problem, a launch or a regulatory shift.`},
{type:'h2',text:`Translate capability into business language`},
{type:'p',text:`Buyers do not wake up wanting a CRM workflow, an SEO programme or a digital transformation project. They want the business outcome those things are supposed to create. If your service improves conversion, explain where the conversion loss occurs. If it reduces operating cost, show the mechanism. If it reduces risk, define the risk.`},
{type:'h2',text:`Build demand before you ask for a meeting`},
{type:'p',text:`A common B2B mistake is turning every piece of content into a disguised sales pitch. Useful B2B content can explain why a problem happens, show how to diagnose it, compare approaches, expose a hidden trade-off, provide a decision framework, or show what good looks like. The commercial value is created before the meeting request.`},
{type:'h2',text:`Treat sales as part of the marketing data system`},
{type:'ul',text:`Capture the buying trigger; record the problem in the customer's own language; classify objections; record the alternative the buyer considered; connect content exposure to opportunity quality where possible; review performance by account situation rather than total lead count.`},
{type:'p',text:`Sales conversations are one of the richest sources of market intelligence a company has. Marketing should know which problems create urgency, which objections recur, why opportunities are lost and which segments become revenue.`},
{type:'h2',text:`Build one new source of demand at a time`},
{type:'p',text:`If search is where buyers investigate the problem, build serious problem-led search content. If the category is misunderstood, build education. If the market is relationship-heavy, build a deliberate partner strategy. If proof is the constraint, build case studies that explain the mechanism of the result, not just the result.`},
{type:'p',text:`The objective is not to make referrals less important. It is to make the business less fragile when referrals slow down.`}]},

{slug:'landing-page-conversion-decision-problem',title:'Landing page conversion: diagnose the decision before redesigning the page',excerpt:'A landing page is not a design object. It is part of a buying decision. Before changing headlines, colours or forms, work out what the visitor still needs to believe.',date:'2026-09-15',updated:'2026-09-15',readTime:'16 min read',category:'Growth',leadMagnet:'Landing Page Checklist',tag:'Conversion',primaryKeyword:'landing page conversion',secondaryKeywords:['landing page optimisation','conversion rate optimisation','landing page checklist','improve landing page conversion'],questions:['Why is my landing page not converting?','What should a high-converting landing page include?','How should you diagnose a landing page before redesigning it?'],content:[
{type:'p',text:`When a landing page underperforms, the default response is often a redesign. New hero image, new colours, shorter form, different button. Sometimes that works. But many pages have a decision problem rather than a design problem.`},
{type:'p',text:`The visitor is trying to answer: Is this for me? Does it solve the problem I have? Is the claim credible? Is the value worth the effort or risk? What happens if I take the next step? A good page reduces uncertainty in that sequence.`},
{type:'h2',text:`Start with the promise that brought the visitor here`},
{type:'p',text:`A visitor from search, an ad, a referral and a sales email can arrive with very different expectations. If the landing page resets the conversation instead of continuing it, relevance falls. Compare the source message with the first screen. The visitor should recognise the problem or outcome immediately.`},
{type:'h2',text:`Write down the beliefs required for action`},
{type:'p',text:`The customer must believe the problem is relevant, the offer is appropriate, the provider is credible, the expected value is worth the cost, and the next step is safe enough to take. Map each belief to evidence. A claim about speed needs evidence about speed. A claim about results needs a case or mechanism.`},
{type:'h2',text:`Do not optimise for the highest form-completion rate`},
{type:'p',text:`A page that converts ten percent of visitors is not automatically better than one that converts three percent. If the first generates poor-fit enquiries and the second produces opportunities sales can actually close, the second may be doing the better commercial job. Measure qualified pipeline, activated users, purchases, retention or contribution when those are the real outcomes.`},
{type:'h2',text:`Match the CTA to the buyer's certainty`},
{type:'p',text:`Someone diagnosing a problem may want a framework. Someone comparing suppliers may want a consultation. Someone who already understands the product may want to start. Asking everyone for a demo is not funnel design. It is a refusal to acknowledge different decision states.`},
{type:'h2',text:`Reduce risk, not just friction`},
{type:'p',text:`Marketers often remove form fields while ignoring a larger issue: the visitor does not know what happens after submitting. Explain response time, the next step and what will not happen. Reducing uncertainty can be more powerful than removing one field.`},
{type:'h2',text:`Test hypotheses about customers, not cosmetic preferences`},
{type:'p',text:`A useful experiment begins with a belief. For example: mid-market visitors are not converting because they cannot see evidence that the service works at their scale. Change the page to address that uncertainty and measure conversion quality, not just completion rate.`},
{type:'p',text:`A sequence of such tests creates learning. A sequence of button-colour changes creates activity.`}]},

{slug:'brand-positioning-framework-business',title:'How to position a business when every competitor sounds the same',excerpt:'If your website says innovative, trusted, customer-centric and world-class, the problem is probably not copy. You need a position that creates a meaningful choice for a specific customer.',date:'2026-09-15',updated:'2026-09-15',readTime:'17 min read',category:'Brand Strategy',leadMagnet:'Brand Positioning Worksheet',tag:'Positioning',primaryKeyword:'brand positioning',secondaryKeywords:['brand positioning strategy','positioning framework','how to position a brand','brand differentiation strategy'],questions:['What is a useful brand positioning framework?','How do you differentiate a business in a crowded market?','What makes positioning commercially useful?'],content:[
{type:'p',text:`There is a particular kind of website that should make a marketer nervous. It looks polished, the photography is good, the headline is confident, and the company describes itself as innovative, trusted, customer-centric and world-class. The problem is that the competitor can say exactly the same thing.`},
{type:'h2',text:`Positioning is a choice about meaning`},
{type:'p',text:`A useful position answers four commercial questions: who is this especially for, what problem or outcome does it own, which alternatives is it trying to beat, and why should the customer believe it? Positioning therefore requires exclusion.`},
{type:'h2',text:`Start with the situation where your advantage matters`},
{type:'p',text:`Do not begin with demographics. Begin with a buying situation. What changed for the customer? What are they trying to achieve? What alternatives are available? What makes the decision risky? What would make one option clearly more attractive?`},
{type:'p',text:`The narrower the situation, the easier it becomes to discover a meaningful advantage. A consultancy for everyone is difficult to differentiate. A consultancy for businesses whose growth has stalled because acquisition, positioning and conversion are pulling in different directions has a clearer job.`},
{type:'h2',text:`Your competition includes doing nothing`},
{type:'p',text:`Alternatives include keeping the current process, building internally, delaying the project, using a cheaper generalist, or solving one part of the problem without changing the system. Understanding these alternatives changes the proposition.`},
{type:'h2',text:`Turn differentiation into proof`},
{type:'p',text:`If you claim speed, show the process and time to value. If you claim expertise, show the depth of decisions you can make. If you claim better outcomes, explain the mechanism and evidence. A case study should explain what changed and why the change plausibly produced the result, not merely display a percentage.`},
{type:'h2',text:`Make the position change the business`},
{type:'p',text:`A position that only changes website copy is branding theatre. A useful position should influence targeting, product emphasis, sales language, proof, partnerships, content and sometimes what the business refuses to sell.`},
{type:'p',text:`The strongest test is behavioural: after adopting the position, did the company make different choices? If nothing changed except the headline, the positioning work is unfinished.`}]},

{slug:'gtm-strategy-new-product',title:'GTM strategy for a new product: start with the buying decision, not the launch calendar',excerpt:'A go-to-market plan can have every launch asset ready and still fail. The missing work is the buying decision: who needs to change behaviour, why now, and what must be true for adoption.',date:'2026-09-15',updated:'2026-09-15',readTime:'18 min read',category:'Product Marketing',leadMagnet:'GTM Planning Template',tag:'GTM',primaryKeyword:'GTM strategy',secondaryKeywords:['go to market strategy','product launch strategy','GTM plan','product marketing strategy'],questions:['What should a go-to-market strategy include?','How do you build a GTM plan for a new product?','Why do product launches fail after launch day?'],content:[
{type:'p',text:`Launch plans create a comforting illusion of progress. The date is set, the landing page exists, the campaign is approved, sales has a deck and product has a release note. Yet a product can launch perfectly and still fail to create meaningful adoption.`},
{type:'h2',text:`Define the change in behaviour`},
{type:'p',text:`Write down what customers do today and what you want them to do instead. This exposes whether the product requires a new habit, a supplier change, a budget change, an internal approval or a new workflow. The larger the behaviour change, the more the GTM plan must account for education, proof, implementation and internal alignment.`},
{type:'h2',text:`Choose a trigger that makes the problem urgent`},
{type:'p',text:`A broad market definition is not enough. Identify the moment when the customer's existing solution becomes inadequate: a regulation, a growth stage, a product launch, a cost increase, a change in customer expectations or a performance failure. The best demand content can explain the trigger before it explains the product.`},
{type:'h2',text:`Map the buying group, not only the user`},
{type:'ul',text:`The user asks whether the product works; the manager asks whether the team will adopt it; finance asks whether the economics make sense; procurement asks whether the supplier is acceptable; security asks whether risk is controlled; the executive sponsor asks whether the outcome matters enough to prioritise.`},
{type:'h2',text:`Build proof around the hardest belief`},
{type:'p',text:`Identify the belief most likely to block adoption and create evidence for that belief. If the concern is implementation, show implementation. If it is reliability, show reliability data. If it is ROI, show the calculation and assumptions. If it is fit, show examples from similar situations.`},
{type:'h2',text:`Treat activation as part of GTM`},
{type:'p',text:`Launch does not end when the customer signs up or signs the contract. Define the first valuable outcome and the shortest route to it. If customers need education, the product experience and lifecycle communication should carry it. If they need configuration, onboarding should make the work explicit.`},
{type:'h2',text:`Measure the journey, not the launch`},
{type:'p',text:`Track awareness, qualified interest, buying progression, activation and retention, but do not treat them as independent dashboards. The point is to find where the intended behaviour change breaks.`}]},

{slug:'ai-marketing-strategy-redesign-workflows',title:'AI marketing strategy: stop asking what AI can generate and redesign the work instead',excerpt:'The useful AI question is not which tool to add. It is which marketing workflows should now work differently because intelligence is cheaper and more available.',date:'2026-09-15',updated:'2026-09-15',readTime:'19 min read',category:'AI & Marketing',leadMagnet:'Marketing Strategy Canvas',tag:'AI Marketing',primaryKeyword:'AI marketing strategy',secondaryKeywords:['AI in marketing','AI marketing workflow','generative AI marketing strategy','AI marketing operating model'],questions:['How should companies use AI in marketing?','What should marketing teams automate with AI?','How do you measure AI marketing ROI?'],content:[
{type:'p',text:`The first years of generative AI in marketing were dominated by production questions: how quickly can a team write a post, generate an image, summarise a report or create ten ad variants? Those capabilities matter. They are not the strategic shift.`},
{type:'p',text:`The more consequential question is which parts of the marketing system should now work differently because intelligence is cheaper and more available. That is the central argument of The Sovereign Brand: use AI to redesign work without outsourcing judgement.`},
{type:'h2',text:`The bottleneck has moved from production to judgement`},
{type:'p',text:`Gartner reported in 2025 that 27% of surveyed CMOs had limited or no GenAI adoption in marketing campaigns, while 77% of adopters used it for creative development. Another Gartner survey found that 77% of marketers explored GenAI but only 44% realised significant benefits. Access to generation is not the same as commercial transformation.`},
{type:'p',text:`BCG reported a similar gap in 2025: 44% of marketing leaders said easier workflow integration would accelerate AI use, while only 19% pointed to end-to-end reinvention of content execution. Integration asks where AI fits into the old process. Reinvention asks whether the old process still makes sense.`},
{type:'h2',text:`Use the Sovereign Intelligence Loop`},
{type:'p',text:`A useful marketing operating loop is: Sense, Interpret, Decide, Create, Deploy, Measure, Learn. The model forces the team to ask where the signal came from, who interpreted it, what decision was made, what was created, what happened, and whether the result changed the next decision.`},
{type:'h2',text:`Decide what to automate, augment, delegate or keep human-led`},
{type:'ul',text:`Automate repetitive, structured, low-risk work; augment research synthesis, customer-theme analysis and creative exploration; delegate multi-step workflows only when boundaries, approvals and monitoring are explicit; keep high-risk, ambiguous or identity-defining decisions human-led.`},
{type:'h2',text:`The real asset is organisational memory`},
{type:'p',text:`A model can produce a plausible answer from fragmented documents, but plausibility is not institutional knowledge. A useful marketing system needs current customer truth, product truth, evidence, positioning, decision rules and examples. The Sovereign Brand calls this Brand Soul: identity, customer truth, product truth, decision logic and expression.`},
{type:'h2',text:`Measure recovered attention, not the number of outputs`},
{type:'p',text:`Suppose a team can produce three times as many assets. If demand stays flat and the team spends the recovered time making even more assets, the economic value may be close to zero. Measure cost, human time, quality, business outcome and risk.`},
{type:'h2',text:`Start with one bottleneck`},
{type:'p',text:`Pick one workflow, establish the old baseline, redesign it, run old and new processes in parallel, measure the difference, and feed the learning into the next workflow. The objective is not an AI-heavy marketing department. It is a better marketing system.`}]},

{slug:'how-to-optimise-content-for-ai-search',title:'How to optimise content for AI search without writing generic SEO pages',excerpt:'AI search changes the discovery problem from winning a click to becoming a source worth citing. The answer is not more keyword stuffing. It is clearer expertise, evidence and useful answers.',date:'2026-09-15',updated:'2026-12-11',readTime:'18 min read',category:'SEO · AEO · GEO',leadMagnet:'Marketing Strategy Canvas',tag:'Search',primaryKeyword:'AI search optimisation',secondaryKeywords:['AEO','GEO','AI SEO','optimise content for AI search','generative engine optimisation'],questions:['How do you optimise content for AI search?','What is the difference between SEO, AEO and GEO?','How can a website become a source for AI answers?'],content:[
{type:'p',text:`Start with the buyer’s question, not the keyword. Give a direct answer, show the evidence behind it and say when your advice does not apply. If a founder asks whether rising acquisition costs come from ads or from the landing page, show how to separate the two instead of telling them to improve both.`},
{type:'p',text:`That does not make traditional SEO irrelevant. It changes the job. SEO helps a page become discoverable. Answer-oriented content helps the page become useful enough to be surfaced, understood and cited when a system constructs an answer.`},
{type:'h2',text:`SEO, AEO and GEO are different jobs`},
{type:'p',text:`SEO is the broad discipline of making content discoverable and useful in search. AEO focuses on producing clear answers to questions that can be surfaced directly. GEO is the broader effort to make a brand and its information legible and citable across generative answer systems.`},
{type:'p',text:`For Google’s AI Overviews and AI Mode, the usual SEO foundations still apply. Make the page crawlable and indexable, and give readers something worth finding. Google does not require special AI schema or an llms.txt file for these features. Use structured data when it accurately describes the page, not as a shortcut to a citation.`},
{type:'h2',text:`Build around the questions a buyer actually asks`},
{type:'p',text:`A keyword such as marketing strategy is useful, but a buyer's real question is richer: How do I know whether I have an acquisition problem or a conversion problem? What should a B2B marketing strategy include when most pipeline comes from referrals? How much should I spend before I know which channel is working? Those questions contain context, constraints and a desired outcome.`},
{type:'h2',text:`Give the answer early, then earn the depth`},
{type:'p',text:`An AI system needs to understand the main answer quickly. A human reader needs the reasoning underneath. Start with a clear thesis, then explain the mechanism, evidence, exceptions and practical application. This structure serves both readers and answer engines.`},
{type:'h2',text:`Make claims easy to verify`},
{type:'p',text:`If you cite a market statistic, name the source and date. If you make a claim about a product, explain the basis. If you compare approaches, define the criteria. If you present a framework, explain where it comes from and how it should be used. Narrow, well-supported claims are more useful than vague authority.`},
{type:'h2',text:`Create original information where possible`},
{type:'p',text:`The strongest GEO asset is information competitors cannot reproduce by asking the same model. That can be original research, a proprietary framework, first-hand case evidence, customer observations, experiments, benchmark data or a distinctive point of view. Your consulting experience is therefore an SEO asset.`},
{type:'h2',text:`Build an answerable website, not just an article library`},
{type:'p',text:`AI systems and human buyers both need basic facts to be easy to find. What do you do? Who is it for? What problems do you solve? What evidence supports the claim? What do you not do? What does the process look like? What happens after someone contacts you? Case studies, services, resources and the book page provide the entity context around the articles.`},
{type:'h2',text:`Measure citation and discovery, not just rankings`},
{type:'p',text:`Separate visibility, visits and outcomes. Use Search Console’s regular Performance report for queries and landing pages. Its Generative AI report shows clicks, impressions and click-through rate for Google’s AI search features, but not query-level rankings. Bing AI Performance shows cited pages and sample grounding queries, not rankings. For other answer engines, log the prompt, platform, locale, date and which source was actually cited.`},
{type:'p',text:`If impressions rise but visits do not, ask whether the page offers something people need to see in full, such as a worksheet, a worked example or original data. If visits rise without more qualified enquiries, check whether the next step matches the problem that brought readers to the page.`},
{type:'p',text:`The goal is not to make an article look optimised. It is to make the site increasingly difficult to replace when someone asks an important question in your category.`}],sources:[{label:'Google: Optimising for generative AI features in Search',href:'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide'},{label:'Google: Generative AI performance data in Search Console',href:'https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms'},{label:'Bing: AI Performance in Bing Webmaster Tools',href:'https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/'}],relatedSlugs:['marketing-measurement-framework-business-outcomes','ai-marketing-strategy-redesign-workflows']},

{slug:'marketing-measurement-framework-business-outcomes',title:'Marketing measurement: how to build a system that connects activity to business outcomes',excerpt:'A marketing dashboard can contain hundreds of numbers and still fail the CEO. The useful measurement system connects customer signals, marketing decisions, commercial outcomes and the evidence needed to change course.',date:'2026-09-21',updated:'2026-09-21',readTime:'19 min read',category:'Marketing Strategy',leadMagnet:'Marketing Strategy Canvas',tag:'Measurement',primaryKeyword:'marketing measurement framework',secondaryKeywords:['marketing measurement','marketing performance measurement','marketing KPI framework','marketing analytics strategy','measure marketing ROI'],questions:['What is a good marketing measurement framework?','How do you connect marketing metrics to business outcomes?','Which marketing KPIs should a leadership team actually track?'],content:[
{type:'p',text:`Most marketing dashboards have the wrong starting point. They begin with the data that is easiest to collect: impressions, clicks, sessions, followers, leads, cost per click, conversion rate and return on ad spend. None of these numbers is useless. The problem appears when the dashboard stops there. A leadership team does not need more evidence that marketing produced activity. It needs to understand what changed in the business, why it changed, what marketing contributed, and what decision should happen next.`},
{type:'p',text:`A useful measurement system is therefore not a bigger dashboard. It is a chain of reasoning: customer signal, business question, marketing action, observed outcome, causal confidence, and decision. The stronger the chain, the easier it becomes to defend investment without pretending that every sale can be attributed to one click.`},
{type:'h2',text:`Start with the business decision the measurement system must support`},
{type:'p',text:`Before choosing KPIs, write down the decisions leadership expects marketing measurement to improve. Should we increase investment? Which segment deserves more attention? Is the problem acquisition, conversion or retention? Should a campaign continue? Is the brand creating enough future demand? Does a new channel deserve another quarter? Which part of the customer journey is limiting growth?`},
{type:'p',text:`This changes the role of analytics. Instead of reporting that LinkedIn generated 4,200 clicks, the team can ask whether the LinkedIn programme is creating qualified opportunities in the segment it was designed to reach. Instead of reporting email open rates, it can ask whether lifecycle communication is increasing activation or repeat purchase. The metric becomes useful because it sits inside a decision.`},
{type:'h2',text:`Use four layers of measurement`},
{type:'p',text:`I use four layers: exposure, behaviour, business outcome and economics. Exposure tells you whether the intended audience encountered the message. Behaviour tells you what they did next. Business outcomes tell you whether the behaviour mattered. Economics tells you whether the result justified the resources used.`},
{type:'ul',text:`Exposure: reach, impressions, qualified traffic, search visibility and audience coverage; Behaviour: engagement, landing-page progression, lead quality, activation, repeat visits or product usage; Business outcome: qualified pipeline, revenue, retention, purchase frequency, market penetration or contribution; Economics: cost per qualified opportunity, customer acquisition cost, contribution margin, payback, incremental revenue and return on investment.`},
{type:'p',text:`Do not force every channel to have the same KPI. Search may be valuable because it captures existing demand. Brand activity may work by changing future consideration. Lifecycle marketing may matter because it improves the economics of customers already acquired. Measurement should respect the job each activity is meant to perform.`},
{type:'h2',text:`Separate diagnostic metrics from outcome metrics`},
{type:'p',text:`A diagnostic metric helps you understand a mechanism. An outcome metric tells you whether the business moved. Click-through rate is diagnostic. Qualified pipeline is an outcome. Landing-page conversion can be diagnostic or an outcome depending on the business model. Revenue is an outcome, but revenue alone cannot explain what to change.`},
{type:'p',text:`This distinction prevents a common failure mode: optimising the dashboard instead of the business. A team can improve CTR, reduce cost per click and increase lead volume while making the sales pipeline worse. The measurement system should expose that possibility rather than celebrate each local improvement.`},
{type:'h2',text:`Build the measurement chain from source to revenue`},
{type:'p',text:`At the acquisition layer, use consistent campaign tagging and platform integrations. Google Analytics documentation recommends standard campaign parameters such as utm_source, utm_medium, utm_campaign and, where relevant, utm_id and utm_source_platform. These fields give Analytics a structured way to classify manually tagged traffic and campaigns.`},
{type:'p',text:`But campaign tagging is not attribution. A UTM tells you how a visit was labelled. It does not prove that the labelled interaction caused the purchase. Keep those concepts separate. The first is data hygiene. The second is causal inference.`},
{type:'h2',text:`Do not confuse attribution with incrementality`},
{type:'p',text:`Attribution asks which touchpoints received credit under a chosen model. Incrementality asks what would probably have happened without the marketing activity. The second question is harder and often more valuable.`},
{type:'p',text:`Imagine a paid search campaign that receives credit for customers who were already searching for your brand. Last-click attribution may make the campaign look excellent. A controlled holdout may show that many of those customers would have converted anyway. Conversely, a content or brand programme may receive little direct conversion credit while increasing the number of people who later enter high-intent journeys.`},
{type:'p',text:`The practical answer is not to abandon attribution. Use it for operational optimisation and use experiments, holdouts, matched markets, lift studies or other suitable methods when the business decision requires stronger causal evidence.`},
{type:'h2',text:`Measure the whole customer journey`},
{type:'p',text:`Bain's research on marketing measurement found that leading organisations were almost twice as likely as laggards to have a full view of the customer journey and to connect measurement platforms with a unified view. The underlying lesson is more important than the exact benchmark: channel reports are not the same thing as a customer-level business view.`},
{type:'p',text:`For a B2B consultancy, the chain might be search or referral → article → resource download → qualified conversation → proposal → closed business. For a consumer subscription product, it might be ad or organic discovery → landing page → trial → activation → paid subscription → renewal. The measurement architecture should follow that journey rather than mirror the org chart of the marketing department.`},
{type:'h2',text:`Keep short-term and long-term effects in the same system`},
{type:'p',text:`Short-term metrics are attractive because they move quickly. That makes them useful for optimisation, but dangerous when they become the only definition of effectiveness. The IPA has repeatedly argued for evaluating both immediate effects and longer-term measures such as penetration, market share, brand perceptions and future demand. Its 2026 work on effectiveness again warned against narrow metrics and short-termism.`},
{type:'p',text:`A practical dashboard can handle this without becoming academic. Put today's operating metrics next to a small set of longer-horizon indicators: branded search, direct traffic quality, consideration or trust measures where available, share of qualified demand, repeat purchase, retention, pricing power or pipeline from previously exposed audiences.`},
{type:'h2',text:`Use a KPI tree instead of a KPI pile`},
{type:'p',text:`A KPI tree makes relationships explicit. Start with the commercial outcome, then decompose it into the behaviours that drive it, then into the marketing levers that can influence those behaviours.`},
{type:'ul',text:`Revenue can be decomposed into customers multiplied by average revenue per customer; customers can be decomposed into qualified opportunities multiplied by win rate; qualified opportunities can be decomposed into qualified demand multiplied by sales progression; qualified demand can be influenced by audience coverage, proposition relevance, proof, conversion and follow-up.`},
{type:'p',text:`The exact tree depends on the business. The discipline is universal: every important metric should have a place in a causal or operational chain. If a number has no decision attached to it, it probably does not belong on the executive dashboard.`},
{type:'h2',text:`Create a measurement brief before launching a campaign`},
{type:'p',text:`Before launch, document five things: the business objective, the intended customer behaviour, the primary outcome metric, the diagnostic metrics and the decision rule. Add the measurement method and known limitations.`},
{type:'p',text:`For example: objective, increase qualified consulting conversations from founders of B2B companies with stalled pipeline; behaviour, consume a strategy article and request the diagnostic; primary outcome, qualified conversations and proposal rate; diagnostics, search impressions, engaged sessions and resource completion; decision rule, scale only if qualified opportunity quality improves without unacceptable acquisition cost.`},
{type:'p',text:`This makes post-campaign analysis much harder to manipulate. The team agreed in advance what success meant and what evidence would change the next action.`},
{type:'h2',text:`Make data quality part of marketing strategy`},
{type:'p',text:`Broken UTMs, duplicate events, inconsistent campaign names, missing CRM stages and disconnected revenue data can make sophisticated analysis meaningless. Measurement maturity therefore starts with boring work: naming conventions, ownership, event definitions, source-of-truth decisions, QA and documentation.`},
{type:'p',text:`Google's Analytics guidance is explicit that inconsistent campaign parameters can lead to fragmented or incomplete reporting. Standardisation is not administrative overhead. It is part of the measurement product.`},
{type:'h2',text:`The executive dashboard should fit on one screen`},
{type:'p',text:`A useful leadership view can be surprisingly small. Show the commercial outcome, the major growth drivers, the economics, the strongest positive or negative movement, and the decision required. Keep the channel-level detail available for diagnosis, not as the headline.`},
{type:'p',text:`A CEO should be able to look at the dashboard and answer: Are we growing the right demand? Are customers moving through the journey? Are we creating durable demand or only harvesting existing intent? Is the economics improving? What should we do differently next?`},
{type:'h2',text:`A practical 30-day measurement reset`},
{type:'ul',text:`Week 1: write the business outcomes and decisions; audit tracking, UTMs, CRM stages and revenue definitions; remove metrics nobody uses; Week 2: map the customer journey and build one KPI tree for the main growth motion; Week 3: define campaign measurement briefs, source-of-truth rules and a small executive dashboard; Week 4: review one live programme using attribution and, where feasible, an incrementality or holdout approach; document what the team learned and what will change.`},
{type:'h2',text:`The standard is not perfect attribution`},
{type:'p',text:`Marketing operates in a system where customers see multiple messages, talk to people, search independently, return later and make decisions for reasons that are not all observable. Pretending otherwise produces false precision.`},
{type:'p',text:`The better standard is disciplined evidence. Know what the data can establish. Know what it cannot. Use consistent instrumentation for operational decisions. Use experiments when the investment decision requires causal confidence. Keep long-term effects visible. Then turn the evidence into action.`},
{type:'p',text:`That is what a marketing measurement system should do. Not produce more numbers. Help a business make better bets.`},
{type:'p',text:`Sources and further reading: Google Analytics Help, Traffic-source dimensions, manual tagging and auto-tagging: https://support.google.com/analytics/answer/11242870 ; Google Analytics URL builders: https://support.google.com/analytics/answer/10917952 ; Bain & Company, The Measurement Advantage: https://www.bain.com/contentassets/b949a7651a3243ffbafff04b1ded9d40/bain_brief_the_measurement_advantage.pdf ; IPA, Go Big or Go Home, 27 May 2026: https://ipa.co.uk/news/go-big-or-go-home-2026 ; IPA, Why evaluation is a key component to communications planning: https://ipa.co.uk/knowledge/ipa-blog/why-evaluation-is-a-key-component-to-communications-planning.`}]}
];

export function getPost(slug:string){return posts.find(p=>p.slug===slug);}
