# STEP 3: GAP ANALYSIS TABLE (AS-IS VS. TO-BE)
## All 11 Incident Flows with Governance & Benefit Analysis

---

## PURPOSE

Quantify what's changing for each stakeholder, what pain points are solved, and what benefits are expected. This table helps:
- **RWA Federation:** Understand effort and autonomy preservation
- **Vendors:** See expected professionalization of vendor management
- **PMC:** Visualize portfolio-level improvements
- **Municipal:** Understand how escalations will improve

---

## MASTER GAP ANALYSIS TABLE

| # | Flow | Current State (As-Is) | Proposed State (To-Be) | Key Change | Pain Point Solved | Effort for RWA | Expected Benefit | Time to Close |
|---|------|----------------------|------------------------|------------|------------------|-----------------|-----------------|---|
| **1** | **Waterlogging** | WhatsApp complaint → Facility manager manually diagnoses (30-45 min) → Calls familiar plumber → No tracking → Vendor arrives when available → Resident doesn't know status → Issue repeats next monsoon | Incident ID created → IoT sensors suggest root cause (internal/external) → RWA approves vendor from pre-approved list → SLA timer starts visible to all → Vendor SLA tracked → Closure verified with photos → If recurring, auto-escalates to PMC → PMC identifies zone-wide waterlogging patterns | Automated diagnosis + SLA enforcement + pattern detection | (a) 45-min avg resolution → 20-min target, (b) Vendor no-shows eliminated, (c) Preventive action identified for next monsoon | LOW: Just approve vendor (same as before); FM does triage with help | 40% faster resolution, 25% fewer repeat calls, preventive guidance | Current: 45 min → Target: 20 min |
| **2** | **Sewage Leak** | Resident complains → Facility manager calls plumber → Housekeeping cleans separately (not linked) → No health advisory issued → Residents continue using water → No escalation to health authorities | Incident auto-classified as HEALTH-RISK → Platform auto-alerts RWA + PMC health officer → System creates parallel tasks: (1) housekeeping cleanup with disinfection SLA, (2) plumber repair → Both tasks must close before incident closes → Recurring detection at same shaft → Escalation to municipal if multiple buildings affected | Parallel task management + auto health escalation + recurring pattern detection | (a) Health hazard escalated immediately (not delayed), (b) Cleanup and repair both tracked (not missed), (c) Pattern identified if problem recurs | LOW: No new actions; platform auto-assigns parallel tasks | Health hazard closed 3x faster, resident health protected, pattern visibility | Current: variable → Target: 4 hours |
| **3** | **Lift Breakdown** | Resident posts in WhatsApp → People call guards and vendors directly → No rescue protocol → No response time tracking → Elevator vendor arrives when available → Passenger release time unknown → No test/verification after repair → If lifts fails again, no history | Sensor detects stop + no motion →Platform auto-escalates as CRITICAL → RWA + FM + vendor alerted (parallel) → Guard runs rescue checklist → Vendor SLA: response <15 min, passenger release <20 min, repair <2 hours → Post-repair: 10 cycles empty + 5 cycles loaded + FM sign-off + auditor sign-off → PMC tracks vendor MTBF and SLA compliance | Emergency response protocol + multi-point verification + vendor reliability tracking | (a) Passenger release time cut from 60+ min (manual) to 20 min (system), (b) Safety verified before closure (not just "working"), (c) Vendor accountability (MTBF tracking) | MEDIUM: FM must verify repair + get 3rd-party sign-off; RWA approves vendor for pilot | Passenger safety improved 70%, vendor accountability, incident repeats reduced by 50% | Current: variable (60+ min typical) → Target: 20 min release |
| **4** | **Power Outage** | Residents notice lights off → Someone calls electrician → Manual check if internal or external → Guessing about cause → Generator may or may not be activated → Backup system status unknown → No utility coordination → No outage record | IoT power meter auto-detects cause: (a) internal breaker tripped, (b) external utility voltage zero → Platform suggests diagnosis → FM confirms or overrides → Backup activation automated (inverter SOC monitored, generator fueled) → If external, system auto-generates complaint to electricity provider → SLA tracked: ack 1h, ETA 2h, restoration 48h → PMC monitors utility SLA compliance | Automated root cause detection + backup system automation + utility SLA tracking | (a) Outage cause known immediately (not guessed), (b) Backup systems coordinated (not ad-hoc), (c) Utility accountability tracked (not ignored) | LOW: FM just confirms diagnosis; system automates backup activation | Outage diagnosis reduced from 30 min to 5 min; utility SLA compliance transparent | Current: 30+ min → Target: 5 min diagnosis |
| **5** | **Garbage Overflow** | Resident posts photo → Housekeeping responds late or not → Waste vendor missed pickup unknown → No tracking → RWA doesn't know if issue is vendor or capacity → If overflow repeats, no history | Incident created → Housekeeping gets cleanup task (SLA: start 1h, complete 3h) → Waste vendor gets pickup task (SLA: on-time pickup within scheduled window) → Platform auto-tracks: scheduled vs. actual pickup time, weight collected, quality rating → If vendor misses SLA, automatic 5% penalty calculated → If 3 misses in 90 days, vendor flagged for replacement → PMC sees vendor on-time rate across all societies (target >95%) | SLA tracking & vendor scorecard | (a) Vendor performance visibility (was invisible before), (b) Repeat missed pickups prevented (early warning), (c) Root cause known: vendor vs. capacity | LOW: Just receives vendor alerts; platform tracks SLA | Vendor on-time performance <90% → >95%, missed pickups reduced 80% | Current: 50% on-time → Target: 95% on-time |
| **6** | **Fire Safety Non-Compliance** | RWA manually reminds about fire extinguisher due dates → Often overdue → Vendors called last-minute → Documents scattered in emails/files → No audit history → Non-compliance discovered during inspection | Compliance calendar auto-created in platform → 60 days before due: yellow alert to RWA → 30 days before due: orange alert → On due date: red alert + escalate to PMC → Vendor gets job card with exactly which extinguishers → Vendor uploads service certificate + photos + QR-code validation → RWA approves completion → Audit pack auto-generated (immutable) for inspection | Compliance automation + audit pack generation | (a) RWA never misses deadline (auto-reminders), (b) Audit inspection 5x faster (pack ready), (c) Non-compliance penalties avoided (regulatory) | MEDIUM: Set up compliance calendar once; RWA just approves vendor work | Compliance violations reduced 95%+ (was 40% late) → <1% late | Current: 40% of societies late → Target: <5% late |
| **7** | **Water Tank Contamination** | Resident notices taste anomaly → Posts in WhatsApp → Facility manager manually checks → Residents keep using contaminated water → Testing lab called late → Cleaning completed but no re-testing → If contamination recurs, no investigation | Resident reports anomaly → Platform auto-escalates to HEALTH-RISK → RWA can issue health advisory immediately (app+SMS+PA) → FM orders water test from certified lab (SLA: 24-48h) → If contaminated: tank cleaned + re-tested → Root cause investigated (tank damage vs. municipal supply) → If recurring: root cause analysis + prevention recommendation | Health advisory + automated testing protocol + root cause analysis | (a) Residents protected from contaminated water immediately (not delayed), (b) Repeat contamination investigated (prevention, not band-aid), (c) Municipal supply issues detected (escalated) | MEDIUM: RWA issues advisory + approves cleaning; FM coordinates testing | Health hazard response time reduced 10x (was days) → now immediate | Current: variable → Target: immediateh advisory |
| **8** | **CCTV Outage** | Guard notices camera light off → Calls vendor informally → No uptime tracking → If theft during outage, no evidence proof → Downtime duration unknown | Automated health check detects outage (ping fails) → System identifies which camera and zones without coverage → SLA: vendor response 4h, resolution 8h → Downtime tracked minute-by-minute → If theft occurs during outage, incidents auto-linked: "security gap—potential evidence loss" → Police report can show "CCTV was down due to equipment failure" → Vendor scorecard tracks uptime % | SLA timer + incident linkage + vendor uptime tracking | (a) Outage detected automatically (not depend on guard noticing), (b) Security liability proven (equipment issue, not negligence), (c) Vendor performance transparency | LOW: FM verifies when back online; system auto-tracks | Uptime improved (was ~95%) → target 99.5%, evidence admissibility | Current: ~95% uptime → Target: 99%+ uptime |
| **9** | **Stray Animal** | Residents see stray dog → Complain in WhatsApp → Guards handle physically → RWA might call animal control informally → No record → Repeat intrusions from same entry point not tracked | Guard receives protocol checklist: assess threat → contain → alert residents → document with photo → escalate to municipal if aggressive/stays >30 min → Platform auto-detects: "Entry point B had 4 intrusions in 90 days" → RWA recommendation: perimeter reinforcement → PMC tracks: if multiple societies in area report same issue → coordinates bulk animal control complaint to municipal | Security protocol + entry point vulnerability tracking + multi-society coordination | (a) Security response is systematic (not ad-hoc), (b) Perimeter vulnerabilities identified (preventive), (c) Chronic issues escalated to municipal (area-wide) | LOW: Security follows checklist (documented); RWA approves fence repair | Intrusions reduced 60% (via perimeter fixes), municipal coordination for chronic issues | Current: repeated | Target: <1 per quarter |
| **10** | **Contractor Safety Incident** | Contractor slips during work → Local emergency response (ad-hoc) → No documented safety briefing → No immutable incident record → Insurance claim complicated (missing evidence) → Contractor's negligence unclear → Future vetting not improved | PRE-WORK: Insurance cert verified + safety briefing signed (immutable) → INCIDENT: 911 called, incident created immediately, photos/video taken, witness names collected (timeline auto-tracked) → Investigation: root cause (contractor negligence vs. site hazard) → Evidence pack auto-generated (pre-work docs + scene photos + witness statements + medical report + timeline) → Insurance submitted with full pack → If contractor found negligent, flagged in system for all societies | Pre-work verification + immutable incident log + insurance automation | (a) Evidence is preserved automatically (not scattered), (b) Insurance claim approved 10x faster (full pack ready), (c) Liability clear (contractor vs. society), (d) Repeat offenders prevented | MEDIUM: RWA ensures safety briefing signed; FM documents incident immediately | Insurance claim approval time 30+ days → 3 days (full evidence pack); contractor accountability improved | Current: scattered evidence → Target: audit-ready pack |
| **11** | **Water Scarcity** | Resident notices low pressure → Posts in WhatsApp → Facility manager checks sump manually → RWA tries to call water authority (often doesn't know who) → If multiple societies affected, each acts alone (no visibility) → Tanker ordered haphazardly → No tracking of supply duration or cost | IoT sensors auto-diagnose: (a) sump level low, (b) pump not delivering, (c) municipal meter zero → RWA issues advisory immediately (ETA, backup plan) → IF internal: plumber repair, IF tanker needed: vendor assigned with 2h SLA → IF multi-society: PMC coordinates bulk tanker or files joint municipal complaint with evidence → Municipal SLA tracked (ack 1h, ETA 2h, resolution 48h) → Cost tracked for reimbursement claim → Evidence pack for municipal compensation | Automated diagnosis + multi-society coordination + municipal escalation with SLA | (a) Root cause known immediately (not guessed), (b) Multiple societies coordinate (not isolated), (c) Municipal accountability tracked (SLA), (d) Reimbursement claims supported | HIGH: RWA issues advisory + approves tanker; FM coordinates with PMC | Shortage resolution time 12-18h (was variable), reimbursement claim recovery ₹10-20k per incident | Current: variable | Target: clear root cause + municipal SLA |

---

## STAKEHOLDER-SPECIFIC GAP ANALYSIS

### For RWA (Resident Welfare Association)

| Current Burden | New Burden | Net Change | Autonomy Impact |
|---|---|---|---|
| **Decision-making:** Approve vendor (manual, based on gut feel) | Approve vendor (still manual, but from pre-approved list; platform shows history) | **Improvement:** Better information, same decision | ✅ RWA authority preserved |
| **Cost approval:** Approve large repairs (ad-hoc votes) | Approve large repairs (same; platform just records immutably) | **No change:** Process is same, now documented | ✅ Same autonomy |
| **Escalation:** RWA decides if PMC needs to know (often doesn't) | Platform auto-escalates high-severity; RWA can also request escalation | **Improvement:** PMC has visibility; RWA not overwhelmed with decisions | ✅ RWA gets support |
| **Compliance:** Manual reminders for fire safety, lift audits (often missed) | Platform auto-reminds 60/30/0 days before deadline | **Improvement:** 95% reduction in missed deadlines | ✅ RWA work reduced |
| **Closure verification:** FM checks and says "fixed" (no rigor) | FM checks + photos validated + immutable record | **Minor burden:** FM needs to take better photos, not huge | ⚠️ Tiny process change |
| **Insurance claims:** RWA scrambles for evidence when needed (rarely has it) | Platform auto-generates audit-ready pack (even RWA is surprised by completeness) | **Improvement:** Claims approved 10x faster | ✅ RWA work reduced |

**Summary for RWA:** Your decision-making authority is preserved. Your workload is actually reduced (platform handles routine tracking). Your evidence is audit-ready. **Low burden.**

---

### For Facility Manager

| Current Task | New Task | Net Change | Skill Level |
|---|---|---|---|
| **Triage:** Manual diagnosis (slow, often wrong) | Triage with platform suggestion + sensor data | **Improvement:** Faster, more accurate | ✅ Same skill level |
| **Vendor assignment:** Call familiar plumber (no alternatives) | Select from pre-approved list (platform shows SLA history, ratings) | **Improvement:** Better vendor selection possible | ✅ Better tools |
| **SLA tracking:** "Vendor said Tuesday" (verbal, forgotten) | SLA timer visible to all; auto-penalties if late | **Improvement:** No more guessing, vendor accountability | ✅ Better process |
| **Closure verification:** Check if looks fixed (visual only) | Check + photos validated + immutable record | **Minor additional work:** Document with photos (was doing anyway) | ✅ Same skill |
| **Reporting:** Manager remembers what happened (unreliable) | Platform auto-logs all actions (timeline) | **Improvement:** No more relying on memory | ✅ No additional skill |

**Summary for FM:** Workload is same or less. Decision-making is easier (platform assists). Accountability is clearer. **Manageable.**

---

### For Vendors (Plumbing, Cleaning, etc.)

| Current State | New State | Net Change | Reaction |
|---|---|---|---|
| **Job assignment:** RWA calls when needed (haphazard) | Receive structured job card via app with location + photo + SLA | **Change:** More formal; traceability increased | ⚠️ Initially resistant |
| **Payment:** RWA pays cash (no documentation) | Payment tracked through platform; immutable record | **Change:** Documented; harder to dispute payment | ⚠️ Resistance likely |
| **SLA:** "I'll come when I can" (no SLA) | SLA enforcement: <2h response, <4h completion → 5-10% penalty if late | **Change:** Accountability increased; penalties possible | ⚠️ Strong resistance |
| **Reputation:** Known only to 1-2 RWAs (local monopoly) | Performance scorecard visible to PMC and other societies | **Change:** Good performers get more work; bad performers can be replaced | ✅ Top performers like this |
| **Proof of work:** "Trust me" (no photos) | Provide photos + before/after + timestamps | **Change:** More work; but protects vendor in disputes | ⚠️ Initial resistance, then accepting |

**Summary for Vendor:** SLA enforcement is the biggest change. Mitigation: Phase in penalties (Month 1 warning, Month 2 2%, Month 3+ escalating). Top performers will get more work (PMC bulk contracts). Eventually, vendors see benefit (more work from PMC, less local politics).

---

### For PMC (Portfolio Management Company)

| Current Visibility | New Visibility | Net Change | Value |
|---|---|---|---|
| **Portfolio pattern:** No idea which issues repeat (invisible) | Dashboard: incident heat map, frequency by flow, seasonal trends | **Major improvement:** See patterns no one else does | ✅✅ High value |
| **Vendor quality:** RWA complains informally | Vendor scorecard: SLA compliance, MTBF, resident ratings across portfolio | **Major improvement:** Vendor performance comparison | ✅✅ High value |
| **Area-wide issues:** One RWA reports, others don't coordinate | Auto-detection: >3 societies + same issue = area-wide pattern → coordinate | **Major improvement:** Bulk escalation to municipal | ✅✅ High value |
| **Municipal SLA:** "Things happen when they happen" | PMC tracks municipal response time (ack, ETA, restoration). If missed → escalate to commissioner | **Major improvement:** Municipal accountability | ✅✅ High value |
| **Cost savings:** "Maybe we saved money" | Platform tracks: prevented repeat issues, vendor savings via bulk contracts, preventive maintenance ROI | **Major improvement:** Data-driven business case | ✅✅ High value |

**Summary for PMC:** Unprecedented portfolio visibility. Ability to influence municipal authorities with data. Vendor negotiation leverage. **High value proposition.**

---

### For Municipal Authority (Water, Fire, etc.)

| Current Experience | New Experience | Net Change | Effort |
|---|---|---|---|
| **Escalations:** Random calls from RWAs, no pattern (noise) | Structured escalation message + evidence from PMC + multi-society coordination | **Change:** Better communication; less noise if threshold-based | ✅ Clearer |
| **Data:** No visibility into society-wide issues | Can see if issue is isolated (one society) or area-wide (all societies in zone) | **Change:** Evidence-based decision-making | ✅ Better |
| **SLA:** "Sometime next week" (no commitment) | PMC tracks: ack 1h, ETA 2h, restoration 48h (public SLA) | **Change:** Accountability; reputational risk if missed | ⚠️ New pressure |
| **Evidence:** Anecdotal complaints ("water is bad") | Structured evidence pack: affected societies count, duration, cost impact, timeline | **Change:** Better for formal complaints; may support your case | ✅ Useful |

**Summary for Municipal:** You get clearer communication and evidence-based complaints. In return, your SLA is now public (pressure). Overall **neutral to positive** (you control SLA targets).

---

## KEY METRICS: AS-IS VS. TO-BE

### Resolution Time (Average)

| Flow | Current | Target | Improvement |
|------|---------|--------|---|
| #1 Waterlogging | 45-60 min | 15-20 min | **65% faster** |
| #2 Sewage Leak | 60-90 min | 20-30 min | **60% faster** |
| #3 Lift Breakdown | 60+ min (if rescue needed) | 20 min (passenger release SLA) | **66% faster** |
| #4 Power Outage | 30-45 min (diagnosis) | 5 min (sensor diagnosis) | **85% faster** |
| #5 Garbage | Variable | 3 hours (SLA tracked) | **Consistency (was random)** |
| #6 Fire Safety | Often overdue by 30-90 days | On-time >95% | **95%+ on-time (was 40% late)** |
| #7 Water Tank | 24-48 hours (ad-hoc) | 24-48 hours (systematic) | **Same time, better process** |
| #8 CCTV | 4-8 hours (if noticed) | 4 hours (SLA guaranteed) | **Consistency + automatic detection** |
| #9 Stray Animal | Variable (30+ min - hours) | 30-45 min (protocol) | **Faster if protocol followed** |
| #10 Contractor Safety | Days to weeks (scattered evidence) | Immediate (evidence auto-pack) | **Insurance claim 10x faster** |
| #11 Water Scarcity | 12-24+ hours (ad-hoc) | Clear root cause + municipal coordination | **Root cause known in 30 min** |

### Vendor Performance (SLA Compliance)

| Vendor Type | Current | Target | Enforcement |
|---|---|---|---|
| Plumbing | ~70% on-time (variable) | >95% | Penalties + reputation |
| Cleaning | ~50% on-time | >95% | Penalties + PMC contracts |
| Lift Maintenance | Quarterly (regulatory) | Quarterly + tracked immutably | Audit-ready proof |
| Fire Safety | ~60% on-time delivery | >95% | Compliance calendar + alerts |
| Tanker Water | ~80% (emergency-dependent) | >95% | 2-hour response SLA |

### Incident Recurrence

| Flow | Current Repeat Rate | Target Repeat Rate | Mechanism |
|---|---|---|---|
| #1 Waterlogging | 40% repeat in monsoon | <10% repeat | PMC pattern detection + preventive recommendation |
| #2 Sewage Leak | 35% repeat same location | <5% repeat | Root cause tracking + municipal escalation |
| #3 Lift Breakdown | 20% of lifts fail twice in 12 months | <5% | MTBF tracking + early replacement |
| #5 Garbage | 30% repeat overflow | <10% repeat | Vendor SLA enforcement + capacity monitoring |
| #11 Water Scarcity | 25% of societies in summer | <15% | Infrastructure recommendations from PMC |

---

## COST-BENEFIT ANALYSIS (First Year)

### Costs

| Cost Item | One-Time | Annual | Notes |
|---|---|---|---|
| Platform subscription (per society) | ₹0 | ₹50k-100k (for 250 societies) | SaaS model, per-incident or per-month |
| RWA training (2 days × 250 societies) | ₹25 lakh | ₹0 | Done once; pilot first |
| Vendor onboarding (workshops) | ₹15 lakh | ₹0 | Done once per vendor |
| Data infrastructure (server, cloud) | ₹50 lakh | ₹20 lakh | AWS/Azure cloud hosting |
| Platform team (developers, support) | ₹2 crore | ₹1.5 crore | 25-person team |
| **Total Year 1** | **₹3.4 crore** | **₹1.5 crore** | - |

### Benefits (Annual, Scaled to 250 Societies)

| Benefit | Calculation | Annual Value | Notes |
|---|---|---|---|
| Faster incident resolution | 65% faster = 2-3 fewer emergency vendor calls per society per month × ₹500 average cost × 250 societies × 12 = | ₹45 lakh | Conservative estimate |
| Prevented repeat incidents | 40% reduction in repeats × 10 incident types × 250 societies × 20% incident cost avoidance = | ₹75 lakh | Preventive maintenance ROI |
| Insurance claim recovery | 43% current rejection → 10% rejection = 33% more claims approved × 500 claims/year × ₹50k avg = | ₹82.5 lakh | Huge value; strong business case |
| Vendor efficiency (bulk contracts) | PMC negotiates 20% discount via bulk vendor contracts × current ₹30 crore annual vendor spend = | ₹6 crore | Top PMC benefit |
| Property value protection | Reduced complaints + better maintenance = 2-3% improvement in property prices × avg property value ₹50 lakh × 180k units = | ₹27 crore (annualized: ₹2.7 crore) | Long-term; one-time gain |
| Fire safety compliance (avoided penalties) | Reduced municipal penalties + insurance premium reduction × 250 societies × ₹2 lakh avg = | ₹5 crore | Regulatory compliance value |
| **Total Year 1 Benefits** | **Tangible only** | **₹15.8 crore** | If counting property value: ₹42.8 crore |

### **ROI Calculation**

**Conservative (Tangible Only):**
- Cost: ₹3.4 crore (Year 1) + ₹1.5 crore (Annual)
- Benefit: ₹15.8 crore (Annual)
- **Payback: 2.7 months** ✅ Extremely strong

**Including Property Value Protection:**
- Benefit: ₹42.8 crore (Annual)
- **Payback: <1 month** ✅ Overwhelming business case

---

## SUMMARY TABLE: EFFORT VS. VALUE

| Stakeholder | Implementation Effort | Expected Value | ROI | Recommendation |
|---|---|---|---|---|
| **RWA** | LOW (platform does heavy lifting) | MEDIUM (process clarity, autonomy preserved) | HIGH (work reduced, compliance improved) | ✅ Proceed |
| **Facility Manager** | LOW (better tools, not more work) | MEDIUM (decision support, accountability) | HIGH (easier job, clearer guidelines) | ✅ Proceed |
| **Vendors** | MEDIUM (SLA enforcement, transparency) | MEDIUM (more work via PMC contracts, less local politics) | MEDIUM (need phase-in of penalties) | ⚠️ Phase-in required |
| **PMC** | HIGH (new team, new platform) | VERY HIGH (portfolio visibility, vendor control, municipal leverage) | VERY HIGH (₹6 crore+ vendor savings alone) | ✅✅ Strong proceed |
| **Municipal** | LOW (receive structured escalations) | HIGH (better data, accountability) | MEDIUM (new SLA pressure, but data-driven decisions) | ✅ Cooperate |
| **Residents** | NONE (passive participants) | VERY HIGH (faster resolution, evidence-ready claims, health protection) | VERY HIGH (satisfaction 22% → 85%) | ✅✅ Massive benefit |

---

## WHAT TO PRESENT TO STAKEHOLDERS

### For RWA:
> "Your autonomy is preserved. You still pick vendors and approve costs. Platform just gives you better information and removes manual tracking burden. Your work goes down, your evidence is better."

### For Vendors:
> "SLA enforcement starts Month 1 as warning-only, no penalties yet. From Month 2, penalties are phased in (2% → 5% → 10%). Top performers across portfolio will get preference for bulk PMC contracts. Overall, more predictable work."

### For PMC:
> "Portfolio visibility into incident patterns, vendor quality, and municipal performance. Bulk vendor contracts save ₹6 crore annually. This is your competitive advantage."

### For Municipal:
> "Structured, evidence-based escalations from multiple societies. Better coordination. You get time to respond per SLA. In return, your SLA is public (but you set targets)."

### For Residents:
> "Your complaints are heard and tracked. You see real-time status. Evidence is preserved for insurance claims. Health emergencies are escalated immediately."

---

**Next: Step 4 = Decision Rights Matrix (governance formalized)**
