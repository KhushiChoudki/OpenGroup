# SAMRIDDHI — THE COMMUNITY GRID
## Incident Flow Analysis, Critique & Refined Flows
### With Federated Governance Clarity

---

## EXECUTIVE ASSESSMENT

### Current Strengths
1. **Clear As-Is/To-Be structure** — Effectively contrasts WhatsApp-based chaos with platform-driven workflows
2. **Coverage** — 11 incident types address 65% of monthly RWA operational failures
3. **Evidence-first mindset** — Correctly emphasizes immutability and audit trails
4. **Multi-stakeholder acknowledgment** — Mentions residents, RWA, facility managers, vendors, and PMC

### Critical Gaps Requiring Remediation

#### 1. **Federated Governance is Unclear**
**Problem:** Flows show steps but don't clarify WHO DECIDES WHAT at each level
- Nowhere does it say "Society RWA decides X; PMC escalates Y; Platform enforces Z"
- No clear boundary between society autonomy and platform standard rules
- Municipal integration appears ad-hoc, not systemic
- No escalation matrix or decision rights hierarchy

**Impact:** Real implementation will see conflicts over authority, unclear ownership, and delayed decisions

#### 2. **Governance Roles Are Conflated**
**Problem:** "RWA," "facility manager," and "PMC" are mentioned but their decision rights overlap
- Step 4: "RWA sees complaint and decides whether urgent action needed" — but by what criteria? Using which rules?
- Step 6: "Society applies its own local governance rules" — which rules? Where are they defined? Who enforces consistency?
- PMC appears only for visibility, not active decision-making in most flows

**Impact:** Each society will interpret differently; no portfolio-level governance

#### 3. **Platform-Enforced Rules vs. Society-Specific Rules Not Separated**
**Problem:** The flows don't distinguish between:
- **Platform-standard** (all societies must follow): incident ID creation, timestamping, immutability, SLA tracking framework
- **Society-configurable** (each society sets): approval thresholds, vendor preferences, escalation timing, communication templates
- **Municipal/regulatory** (imposed externally): safety compliance, insurance requirements, legal hold periods

**Example from Basement Waterlogging flow:**
- Step 2: "Platform creates incident ID and applies common workflow rules" ← Platform-standard ✓
- Step 6: "Society applies its own local governance rules" ← Vague. Which rules? What are the options?
- Step 9: "PMC or society representative escalates" ← Who decides? PMC or society?

#### 4. **Escalation Pathways Are Missing**
**Problem:** Flows mention escalation but don't show decision trees
- Who escalates to PMC? Under what conditions?
- Who escalates to municipality? What's the trigger?
- What happens if society disagrees with PMC recommendation?
- No escalation timeline or SLA for escalated items

#### 5. **Incident Triage Logic Not Specified**
**Problem:** "Severity classification" is mentioned but the rules are absent
- Example from Lift Breakdown: "Platform marks incident as critical if passengers trapped" — but who confirms they're trapped? How?
- Water Scarcity: "affected zone and services impacted" — how does the system know which services are affected?
- No mention of automated vs. manual classification

#### 6. **Vendor Assignment Rules Are Vague**
**Problem:** "Society assigns approved vendor through Samriddhi" — but what if:
- Approved vendor is unavailable?
- Society has no pre-approved vendor for this issue?
- Multiple vendors can handle the same issue?
- Vendor disputes the job assignment?
- No mention of vendor SLA contractual basis or enforcement

#### 7. **Closure Criteria Are Weak**
**Problem:** Most flows say "resident sees closure status" but don't define closure rigor
- Who verifies the issue is truly fixed?
- What if resident disputes closure?
- Who signs off on "issue resolved"?
- Is closure different for municipal escalations vs. internal fixes?

#### 8. **No Data Lineage for Cross-Society Insights**
**Problem:** "PMC can monitor repeated incidents" — but how?
- Is data aggregated automatically or manually?
- How is privacy maintained when comparing incidents across societies?
- Can PMC see society-specific data, or only anonymized patterns?
- Who owns the aggregated pattern analysis?

---

## DETAILED CRITIQUE BY FLOW

### Flow 1: Basement Waterlogging
**Issue 1.1:** Step 5-7 don't clarify triage
- Current: "Facility manager triages the issue to decide whether it is internal drainage failure, sump malfunction, or external municipal backflow."
- **Improved:** "Facility manager performs triage using Samriddhi's diagnostic checklist (water level in sump, last municipal supply interruption, recent rainfall data from IoT sensors). Samriddhi AI suggests classification; facility manager confirms triage result or escalates to PMC water operations team if uncertain."

**Issue 1.2:** Step 9 muddies society vs. PMC decision
- Current: "If the issue seems external or city-side, the PMC or society representative escalates it through the municipal integration path"
- **Improved:** "IF (triage identifies municipal backflow AND this is first occurrence) THEN facility manager notifies residents and monitors. IF (repeats >2x in 30 days OR blocks resident access) THEN facility manager escalates to PMC water operations team. PMC determines whether to escalate to municipal water authority based on portfolio-wide patterns."

**Issue 1.3:** Step 11-12 lack verification rigor
- Current: "Vendor attends site... facility manager or society verifier checks the repair and confirms"
- **Improved:** "Vendor uploads: (a) location-verified photos before/after, (b) work log with timestamps, (c) materials used, (d) root cause analysis. System cross-checks photos against incident location metadata. Facility manager OR independent society-appointed verifier (if repair cost >₹50k) reviews evidence. Verifier can reject incomplete repairs; vendor must re-do work at own cost if rejection due to quality."

**Issue 1.4:** No PMC analytics ownership
- Current: "PMC can monitor repeated incidents across societies"
- **Improved:** "PMC Operations Dashboard shows: (a) incident heat map by tower/zone across all societies, (b) seasonal waterlogging patterns (e.g., monsoon weeks 1-8), (c) vendor performance for drainage work. PMC can trigger portfolio-wide advisory (e.g., 'increase pump capacity in low-lying zones') which is pushed to all affected societies' RWAs for local action."

---

### Flow 2: Sewage Leak
**Issue 2.1:** Health risk designation lacks automated trigger
- Current: "Platform creates incident ID and marks it as a hygiene or health-risk event"
- **Improved:** "IF (sewage smell OR visible overflow OR backup from multiple units) THEN system auto-marks as health-risk. IF (health-risk) THEN: (a) instant alert to RWA, facility manager, AND PMC health officer, (b) system suggests resident advisory template, (c) timeline for closure compressed to 4 hours vs. standard 24 hours."

**Issue 2.2:** Housekeeping/repair task separation not detailed
- Current: "Housekeeping is assigned a cleanup task, while the plumbing vendor is assigned the repair task"
- **Improved:** "System creates TWO linked but independent incidents: (a) Cleanup task assigned to housekeeping supervisor with disinfection SLA (1 hour after repair completion), (b) Repair task assigned to plumber with root-cause SLA (2 hours diagnosis, 4 hours repair). Both tasks must close before incident is marked resolved. If housekeeping fails cleanup SLA, health-risk status remains open."

**Issue 2.3:** Municipal backflow detection is manual
- Current: "If external, PMC or society escalates the issue to the municipal side"
- **Improved:** "IF (blockage clearing doesn't stop overflow) OR (multiple towers report simultaneously) THEN system flags as potential municipal sewer backflow. Facility manager can auto-escalate to PMC or municipal water authority using template message. PMC receives alert and can coordinate with multiple affected societies to file joint complaint to municipal authority."

**Issue 2.4:** Recurring pattern alert missing
- Current: "If this repeats in the same area, Samriddhi highlights it as a recurring hygiene risk"
- **Improved:** "System auto-detects: IF (same shaft/drain has >2 incidents in 90 days) THEN issue marked RECURRING. RWA receives alert: 'Shaft G has blocked 3x in last quarter; recommend preventive descaling.' PMC can also trigger portfolio advisory: 'If your society has similar 80-year-old drainage, consider proactive line replacement.'"

---

### Flow 3: Lift Breakdown
**Issue 3.1:** Emergency protocol not structured
- Current: "If someone is trapped or distressed, people start calling guards, committee members, and vendors directly"
- **Improved:** "IF (lift button shows 'EMERGENCY' or sensor detects stopped lift + no motion for 2 min) THEN system auto-creates critical incident with EMT escalation flag. Guard receives mobile alert with: (a) exact lift location, (b) trapped passenger count (if known from building sensors), (c) elevator vendor emergency contact, (d) nearest fire department contact. Guard confirms situation via 2-way app message before activating external rescue."

**Issue 3.2:** Rescue priority not explicit
- Current: "Vendor records response time, diagnosis, repair, rescue steps, and test run"
- **Improved:** "IF (passengers trapped) THEN rescue is highest priority regardless of repair complexity. System tracks: (a) time-to-first-responder, (b) time-to-passenger-release, (c) time-to-safe-exit, (d) time-to-lift-operational. Each metric has contractual SLA (e.g., passenger release within 20 min). If vendor exceeds SLA, RWA can invoke penalty clause in contract."

**Issue 3.3:** Post-repair verification lacks rigor
- Current: "Facility manager verifies safe operation before closure"
- **Improved:** "After repair, vendor must: (a) run 10 unloaded test cycles, (b) run 5 loaded test cycles (staff standing inside), (c) obtain facility manager sign-off PLUS independent 3rd-party elevator auditor sign-off (quarterly audit already due anyway). Both sign-offs are immutable in blockchain registry. Only then can closure be marked."

**Issue 3.4:** PMC lift portfolio management not specified
- Current: "PMC can compare lift reliability across societies and vendors"
- **Improved:** "PMC Lift Dashboard shows: (a) mean-time-between-failures (MTBF) by vendor across portfolio, (b) response time SLA compliance rates, (c) repeat failures by specific lift models. If vendor MTBF falls below 2000 hours or SLA compliance <95%, PMC flags to RWAs: 'Consider replacing Vendor X in your society.' PMC can also negotiate bulk maintenance contracts with top-performing vendors on behalf of all societies."

---

### Flow 4: Power Outage
**Issue 4.1:** Root cause detection is manual
- Current: "Facility manager triages the issue to determine whether it is internal equipment failure or external utility outage"
- **Improved:** "System auto-detects: (a) Check IoT power meter for incoming utility voltage. IF (voltage zero) THEN external outage. IF (voltage normal but internal breaker tripped) THEN internal failure. IF (inverter is on) THEN partial outage. System suggests root cause with confidence level and recommends next step. Facility manager confirms or overrides."

**Issue 4.2:** Utility escalation process not clear
- Current: "If the issue is utility-side, the society or PMC escalates it to the electricity provider"
- **Improved:** "IF (external outage detected) THEN system auto-generates complaint to electricity provider with: (a) outage start time (from sensor), (b) affected zone in society, (c) complaint reference ID. System sends this via municipal integration API to electricity complaint portal. Society RWA receives copy. System tracks electricity provider's ETA for restoration and alerts residents when restoration is 95% complete."

**Issue 4.3:** Backup system failover not detailed
- Current: "Security staff monitor the site and backup systems until restoration"
- **Improved:** "System monitors backup systems (inverter SOC, generator fuel level) in real-time via IoT sensors. IF (inverter SOC drops below 20%) THEN alert facility manager to activate generator. System logs all failover events for SLA compliance verification. After restoration, system confirms power restoration with 5-minute continuous stability check before clearing outage alert."

**Issue 4.4:** Impact on critical services not quantified
- Current: "System identifies affected zone and services impacted, such as lifts, pumps, or security systems"
- **Improved:** "System maps which critical services depend on power: (a) water pumps (impact: water supply cut-off in X hours), (b) lifts (impact: disabled for elderly residents), (c) CCTV (impact: 2-hour security blind spot). System prioritizes restoration by impact severity. If external outage >4 hours, PMC notifies municipal disaster management for city-wide coordination."

---

### Flow 5: Garbage Overflow
**Issue 5.1:** Vendor performance tracking is missing
- Current: "Vendor's response time and pickup performance are recorded"
- **Improved:** "System auto-tracks: (a) scheduled pickup time, (b) actual pickup time, (c) photos of overflow before/after, (d) weight/volume collected. IF (pickup missed) THEN system auto-penalizes vendor score (e.g., 5-point deduction). IF (3 missed pickups in 90 days) THEN vendor flagged for RWA to consider replacement. PMC can also see: which vendors have <95% on-time performance and recommend replacement to societies."

**Issue 5.2:** Root cause of overflow not distinguished
- Current: "RWA can see whether the issue is first-time or recurring"
- **Improved:** "System distinguishes causes: (a) Missed pickup (vendor no-show), (b) Increased generation (event in society), (c) Collection bin defect (needs repair), (d) Municipal collection delayed (city-side). Each cause triggers different remediation: (a) → vendor penalty, (b) → temporary additional pickup, (c) → maintenance task, (d) → escalate to PMC and municipal waste authority."

**Issue 5.3:** Resident feedback not actionable
- Current: "Residents receive closure status and can provide feedback"
- **Improved:** "After closure, system shows photos of cleaned area and asks residents: 'Was overflow cleared satisfactorily?' Feedback <3/5 stars auto-triggers RWA review and vendor re-work at vendor's cost. Positive feedback (≥4 stars) counts toward vendor's performance scorecard."

**Issue 5.4:** PMC sanitation analytics missing
- Current: "PMC can compare sanitation performance across multiple societies"
- **Improved:** "PMC Sanitation Dashboard shows: (a) overflow incident frequency (target <1 per 100 units per month), (b) average resolution time by vendor, (c) residents' cleanliness satisfaction scores by society. PMC can identify best-performing societies and share their waste management practices (e.g., compactor technology, segregation systems) with others."

---

### Flow 6: Fire Safety Non-Compliance
**Issue 6.1:** Compliance timeline automation is basic
- Current: "Compliance tracker flags the expiry before it becomes overdue"
- **Improved:** "System maintains compliance calendar for each society: (a) extinguisher expiry dates (annual), (b) fire safety audit dates (annual), (c) emergency light battery replacement (6-monthly), (d) exit signage inspection (quarterly). Each item gets 3-tier alert: (1) 60 days prior = yellow alert to RWA, (2) 30 days prior = orange alert to RWA + facility manager, (3) on expiry date = red alert + auto-escalate to PMC compliance officer."

**Issue 6.2:** Vendor assignment and proof not detailed
- Current: "Fire safety vendor is assigned through the platform"
- **Improved:** "RWA selects vendor from PMC-approved fire safety vendor list. Vendor receives job card with: (a) specific extinguishers to service, (b) compliance deadline, (c) proof-of-completion requirements (photos, service tags, test certificates). Vendor uploads proof. System validates completeness. Incomplete submissions are returned to vendor automatically."

**Issue 6.3:** Audit readiness not quantified
- Current: "Record is kept audit-ready for regulatory or insurance review"
- **Improved:** "System generates 3-part audit pack: (a) Compliance calendar with all due dates and completion dates, (b) Service certificates and inspection reports (with vendor stamp and RWA counter-signature), (c) Deviation log (if any compliance deadline was missed, reason, and corrective action). Pack is always ready for instant download for regulatory inspection or insurance audit. Late completions are flagged as 'corrective action required.'"

**Issue 6.4:** Multi-society fire risk not addressed
- Current: No mention of PMC oversight
- **Improved:** "PMC Fire Safety Dashboard shows: (a) portfolio-wide compliance status (% of societies meeting all fire safety requirements), (b) societies at risk (any non-compliance >30 days overdue), (c) common violations by society age/type. If >20% of portfolio is non-compliant, PMC escalates to municipal fire department and insurance provider. PMC can also negotiate bulk fire safety audits at reduced cost for all societies."

---

### Flow 7: Water Tank Contamination
**Issue 7.1:** Health advisory process not systematic
- Current: "Society can issue a resident advisory through the platform"
- **Improved:** "IF (contamination suspected) THEN facility manager can select from advisory templates: (a) 'Do not consume tap water—use stored water until testing complete,' (b) 'Boil water before consumption,' (c) 'Use bottled water for drinking/cooking.' Template auto-sends to all residents via app + SMS + building speakers in <5 minutes. Advisory remains visible in resident dashboard until contamination cleared and testing confirms safety."

**Issue 7.2:** Testing and cleaning SLA not specified
- Current: "Facility manager assigns water testing and tank cleaning"
- **Improved:** "System creates parallel tasks: (a) Water testing by certified lab (SLA: 24 hours from sample collection, results in app), (b) Tank cleaning by approved vendor (SLA: 48 hours from confirmation). Both tasks have cost approval workflows (if cost >₹10k, RWA approval required). Testing results are immutable and blockchain-backed. Tank cleaning completion is verified via before/after photos and water quality re-testing."

**Issue 7.3:** Repeat contamination lacks root cause analysis
- Current: "Repeat contamination is visible as a pattern"
- **Improved:** "IF (contamination recurs within 6 months) THEN system flags root cause investigation. Facility manager must determine: (a) Tank sealing defect? (b) Cleaning procedure inadequate? (c) External water source contamination? Each cause triggers escalation: (a) → maintenance/replacement, (b) → retraining/process change, (c) → escalate to PMC and municipal water authority. Root cause analysis is documented and becomes institutional knowledge for similar societies."

**Issue 7.4:** Municipal water quality escalation missing
- Current: No mention of municipal involvement
- **Improved:** "IF (contamination is in municipal supply source, not tank) THEN facility manager can escalate via PMC to municipal water authority. PMC coordinates with multiple affected societies to file joint complaint. System tracks municipal authority response and timeline for water quality restoration."

---

### Flow 8: CCTV Outage or Security Incident
**Issue 8.1:** Downtime tracking not precise
- Current: "Repair proof and downtime are recorded"
- **Improved:** "System auto-tracks: (a) exact time of outage detection (from health check ping), (b) exact time of repair completion (from vendor status update), (c) downtime duration in minutes. IF (downtime >1 hour) THEN security gap log is created showing blind spot zones and timing. Vendors are penalized based on repair SLA: <30 min = no penalty, 30-60 min = 2% fine, 60-120 min = 5% fine, >120 min = 10% fine."

**Issue 8.2:** Security incident linkage not clear
- Current: "If there is a related security event, the incident can be linked to an evidence pack"
- **Improved:** "System allows tagging CCTV outage incident with security incidents (e.g., 'theft reported in Zone A'). If theft occurs during CCTV downtime, system auto-flags: 'CCTV coverage gap—potential evidence loss.' RWA can submit incident + CCTV downtime report to police as evidence of security vulnerability. For insurance claims, this proves 'reasonable care taken despite equipment failure.'"

**Issue 8.3:** PMC-level camera coverage gaps not tracked
- Current: No PMC role mentioned
- **Improved:** "PMC Security Dashboard shows: (a) portfolio-wide CCTV availability (target >99%), (b) cameras with >3 outages in 6 months (flagged for replacement), (c) vendor SLA compliance (response time, repair time). PMC can negotiate bulk CCTV maintenance contracts or equipment replacement with top-performing vendors."

---

### Flow 9: Stray Animal Intrusion
**Issue 9.1:** Security response is ad-hoc
- Current: "Security staff receive instructions to control access and protect residents"
- **Improved:** "System auto-triggers security protocol: (a) guard alert with animal type (dog/cattle/wild) and location, (b) recommended response (containment vs. deterrent vs. removal), (c) pre-loaded contact for municipal animal control. Guard logs actions taken in real-time. IF (animal remains >30 min) THEN system auto-notifies PMC, who can escalate to municipal animal control with incident photo evidence."

**Issue 9.2:** Municipal coordination missing
- Current: "RWA or PMC can escalate to municipality if required"
- **Improved:** "IF (stray animal intrusion >2 times in 30 days) THEN system auto-escalates to PMC. PMC maintains contact list for municipal animal control and can file coordinated complaint from multiple societies: 'Multiple housing societies in Zone X report recurring stray intrusion; recommend area-wide animal round-up.' PMC tracks municipal response time and effectiveness."

**Issue 9.3:** Repeat pattern not actionable
- Current: "Incident history shows repeat intrusion patterns"
- **Improved:** "System auto-detects: IF (>3 intrusions from same access point in 90 days) THEN RWA receives alert: 'Boundary breach at Entry Gate B—recommend perimeter reinforcement.' System tracks which access points are vulnerable and provides cost estimates for reinforcement. PMC can also recommend best-practice animal deterrent systems used successfully in other portfolio societies."

**Issue 9.4:** Resident safety not prioritized
- Current: No mention of health/safety impact
- **Improved:** "System asks: 'Was any resident injured or threatened?' IF (yes) THEN incident escalated to PMC, health/safety is flagged, and first aid/medical report is attached. For aggressive animals, incident is flagged as high-risk and PMC is notified within 5 minutes. Medical costs are tracked separately for potential municipal liability claim."

---

### Flow 10: Contractor Safety Incident During Maintenance
**Issue 10.1:** First response not structured
- Current: "Guard, facility manager, or vendor supervisor logs the incident in Samriddhi"
- **Improved:** "BEFORE contractor work begins, system shows: (a) contractor's insurance status, (b) safety briefing checklist (has contractor reviewed site hazards?), (c) emergency contact info. During incident: (a) nearest person calls 911 + facility manager + RWA, (b) system auto-creates incident with 'SAFETY-CRITICAL' tag, (c) system alert goes to PMC risk/safety team within 30 seconds. All emergency response actions are logged with timestamps."

**Issue 10.2:** Liability chain broken
- Current: "Evidence and timeline are preserved for liability, audit, or insurance review"
- **Improved:** "System auto-collects: (a) contractor signed safety agreement before work (immutable), (b) work authorization signed by RWA (immutable), (c) incident photos/video/audio, (d) eyewitness statements, (e) emergency medical report (if injured), (f) workers' compensation claim (if filed). All evidence is timestamped and blockchain-backed. Insurance adjuster can access within 24 hours via secure portal."

**Issue 10.3:** Insurance claim process not aligned
- Current: No specific process mentioned
- **Improved:** "System auto-triggers insurance claim workflow: (a) incident evidence pack generated automatically, (b) contractor's insurance provider contacted via API, (c) claim form pre-filled with incident data, (d) RWA receives claim status tracking. If contractor's insurance denies (contractor was uninsured), society's liability insurance is filed instead with full evidence trail. System calculates liability exposure for RWA review."

**Issue 10.4:** Contractor de-rating not linked
- Current: No mention of vendor scorecard impact
- **Improved:** "System auto-updates contractor's performance scorecard: (a) safety incident on record, (b) if injury occurred, contractor flagged for RWA review before re-hiring, (c) if contractor's negligence caused incident (safety briefing skipped), contractor is recommended for removal from PMC vendor list. PMC maintains safety incident register across all societies and shares patterns (e.g., 'Contractor X has 3 incidents in 6 months')."

---

### Flow 11: Water Scarcity / Low Municipal Supply
**Issue 11.1:** Internal vs. External triage not automated
- Current: "Facility manager checks whether issue is caused by: internal pump failure, sump level problem..."
- **Improved:** "System auto-diagnoses using IoT: (a) Check sump level sensor—if <10% capacity, mark as sump issue, (b) Check pump pressure sensor—if abnormal, mark as pump failure, (c) Check municipal supply meter—if zero flow for >30 min, mark as municipal outage. System suggests diagnosis with confidence level. Facility manager confirms or overrides. Diagnosis triggers different escalation paths: (a) & (b) → assign internal vendor, (c) → escalate to PMC water authority liaison."

**Issue 11.2:** Tanker vendor assignment vague
- Current: "Vendor management module assigns or alerts the approved water tanker vendor"
- **Improved:** "IF (municipal supply cut-off >4 hours expected) THEN system auto-queries tanker vendors from approved list: 'Request delivery of X liters by Y time to Location Z.' System shows vendor availability and ETA. Facility manager selects vendor and confirms. System tracks: (a) delivery time vs. requested time, (b) water quality (TDS, chlorine), (c) delivery proof (GPS location + timestamp + photo + weight). Vendor SLA: deliver within 2 hours of confirmation."

**Issue 11.3:** Resident communication not transparent
- Current: "Society can issue a resident advisory through the platform"
- **Improved:** "System auto-generates resident message: 'Water shortage reported in your tower. Expected supply restoration: [time]. Interim action: [rationing/tanker/borewell]. Updates every 30 minutes.' Message is pushed via app + SMS + building speakers. Residents can track (a) shortage duration, (b) cause (municipal/internal/tanker), (c) expected resolution time. Feedback option: 'Did you have adequate water today?' aggregates resident experience across society."

**Issue 11.4:** Multi-society coordination missing
- Current: "System can also notify other societies if municipal shortage is area-wide"
- **Improved:** "IF (>5 societies report water shortage within 30 min in same zone) THEN system auto-detects area-wide shortage. PMC water operations team is auto-notified with: (a) affected societies count, (b) total residents impacted, (c) estimated shortage duration (from municipal data feed). PMC can file coordinated complaint to municipal water authority with evidence from multiple societies. PMC can also coordinate bulk tanker deployment or water supply from other zones."

**Issue 11.5:** Backup source prioritization not clear
- Current: "System records whether backup measures were used"
- **Improved:** "System maintains society-specific water backup hierarchy: (1st priority) reduce supply pressure to non-essential areas, (2nd) activate borewell supply, (3rd) activate tanker delivery, (4th) implement water rationing. Each priority has cost/impact trade-off. When shortage detected, facility manager selects which measures to activate based on shortage severity. System tracks cost of each measure for monthly expense report."

**Issue 11.6:** Municipal escalation governance not clear
- Current: "PMC or society representative escalates it through the municipal interface"
- **Improved:** "Escalation rules: (1) IF single society shortage <24 hours, RWA contacts municipal water authority directly, (2) IF single society shortage >24 hours, escalate to PMC, (3) IF multi-society shortage, PMC file coordinated complaint. PMC maintains SLA with municipal authority: acknowledgment within 2 hours, ETA within 8 hours, restoration within 24-48 hours. System tracks municipal authority's performance and reports monthly to RWAs."

**Issue 11.7:** Evidence pack for claims missing
- Current: "Samriddhi can generate an evidence pack showing shortage duration"
- **Improved:** "System auto-generates Water Scarcity Evidence Pack: (a) shortage start/end times (sensor data), (b) cause determination (internal/external), (c) escalation actions taken (screenshots of messages to authorities), (d) backup measures activated (tanker invoices, borewell hours), (e) resident impact (surveys, complaints count), (f) cost recovery (tanker expenses for municipal reimbursement claim). Pack is blockchain-backed and audit-ready for claim submissions to municipal authority."

---

## FEDERATED GOVERNANCE FRAMEWORK

### The Three-Layer Model (Explicit)

#### **LAYER 1: PLATFORM-STANDARD (Non-negotiable)**
These rules apply to ALL societies. The platform enforces them technically.

| Rule | Applies To | Who Enforces |
|------|-----------|---------------|
| Incident ID creation and immutability | All incidents | Platform (code-level) |
| Timestamp and geo-tagging | All incidents | Platform (IoT/GPS) |
| Evidence attachment (photos/videos) | All incidents | Platform (storage validation) |
| SLA framework (response, resolution targets) | All incidents | Platform (timer + alerts) |
| Vendor performance scorecard tracking | All vendors | Platform (automation) |
| Escalation to PMC on defined triggers | High-severity, multi-society, recurring | Platform (automatic escalation) |
| Compliance calendar maintenance | Fire safety, lift, electrical | Platform (database + alerts) |
| Data retention and immutability | All data >90 days | Platform (blockchain/versioning) |

#### **LAYER 2: SOCIETY-CONFIGURABLE (Federated)**
Each society sets these within platform guardrails. PMC reviews but doesn't override without cause.

| Rule | Society Controls | PMC Reviews For |
|------|------------------|-----------------|
| Approval thresholds (e.g., maintenance cost >₹X requires RWA vote) | Exact thresholds, vote type, timeline | Consistency with peer societies, reasonableness |
| Vendor selection and pre-approval list | Which vendors society prefers, terms | Vendor quality, insurance status, conflict of interest |
| Escalation timing (e.g., if issue unresolved >24 hours, escalate) | Time thresholds for different issue types | Fairness (not too lenient), alignment with SLAs |
| Resident communication templates | Tone, frequency, language, channels | Accuracy, no misinformation |
| Compliance calendar deadlines (e.g., fire safety audit in Q1 vs. Q2) | Specific dates within regulatory window | Regulatory deadlines not missed |
| Budget allocation for routine maintenance | Monthly/annual maintenance budget | Sufficiency for preventive maintenance |

#### **LAYER 3: MUNICIPAL/REGULATORY (Imposed)**
External bodies set these. Samriddhi facilitates compliance.

| Rule | Regulator | Samriddhi Role |
|------|-----------|-----------------|
| Fire safety inspection frequency (annual) | Municipal fire department | Auto-remind, collect proof, enforce deadlines |
| Lift maintenance schedule (quarterly) | Lift regulator (DOPT/state) | Auto-track service dates, immutable records |
| Water quality testing (if using municipal supply) | Municipal water authority | Record test results, flag violations |
| Sewage treatment compliance | State pollution control board | Track discharge quality, maintain records |
| Electrical safety standards | Electricity regulator | Track safety audits, immutable certificates |

---

### Decision Rights Matrix

| Situation | Society RWA Decides | PMC Reviews / Escalates | Platform Enforces |
|-----------|-------------------|------------------------|--------------------|
| **New incident reported** | N/A | N/A | Create ID, timestamp, classify severity, assign to society RWA |
| **Issue is internal (e.g., plumbing)** | Approve vendor, set budget, approve closure | Monitors via dashboard, can suggest re-work | Track SLA, collect evidence, immutable audit trail |
| **Issue is recurring (>2x in 90 days)** | Decide on root cause analysis; approve any building upgrades | Notifies PMC, provides portfolio-wide pattern analysis | Flag as recurring, link to previous incidents, suggest best practices |
| **Issue requires municipal escalation** | Request escalation to PMC | Determines if portfolio-wide, files coordinated complaint, tracks municipal response | Provide escalation template, route to municipal API, track response time |
| **Vendor fails SLA or causes damage** | Invoke penalty clause, seek replacement | Reviews penalty reasonableness, can recommend removal from PMC vendor list | Calculate penalty automatically, flag in vendor scorecard, disable rehiring until resolved |
| **Insurance claim needed** | Provide local incident context | Reviews completeness, coordinates with PMC risk team | Auto-generate evidence pack, submit to insurance, track claim status |
| **Compliance deadline missed (e.g., fire safety)** | Explain reason, submit corrective action plan | Reviews plan adequacy, escalates to municipal if necessary | Flag as non-compliance, retain evidence, generate audit pack |

---

### Escalation Triggers (Explicit)

#### **Automatic Escalation to PMC**

| Condition | Trigger | PMC Action | Society Retains |
|-----------|---------|-----------|-----------------|
| Issue recurring >2x in 90 days (any type) | Auto-triggered at 2nd recurrence | Analyze portfolio patterns, notify similar societies | Primary ownership; PMC provides guidance |
| Multi-society issue (same issue in >3 societies within 30 days) | Auto-triggered when 3rd society reports | Coordinate across societies, escalate to municipal if needed | Local primary ownership; PMC coordinates |
| Municipal escalation needed (external issue) | Society selects "escalate to municipal" + PMC approves | PMC files with municipal authority with evidence from multiple societies if available | Right to local resolution; escalation is joint |
| Vendor SLA breach with damages >₹50k | Auto-triggered | Reviews penalty clause, monitors claim, may recommend vendor removal | Right to claim damages; PMC enforces against vendor |
| Non-compliance deadline missed (e.g., fire safety) | Auto-triggered 5 days after deadline | Escalates to municipal authority, notifies insurance | Responsibility to remediate; PMC enforces |
| Safety incident with injury | Auto-triggered immediately | Alerts insurance, risk team, municipal if required | Local incident management; PMC ensures compliance |

#### **Manual Escalation by Society**

Society RWA can escalate to PMC by selecting "Escalate to PMC" and providing reason. PMC can:
- **Approve:** PMC takes action (escalates further, coordinates, etc.)
- **Suggest alternative:** PMC recommends local action instead (with rationale)
- **Deny:** PMC explains why PMC involvement not needed (e.g., "This is internal to your society; recommend local resolution")

---

### Governance Roles Clarified

#### **SOCIETY LEVEL**
**RWA (Representative)**
- Approves vendor assignments, budget, major repairs
- Receives alerts for all incidents in their society
- Sets local governance rules (within platform guardrails)
- Escalates to PMC when needed
- Primary owner of society-level closure and verification

**Facility Manager**
- Performs incident triage using platform diagnostic tools
- Triages cause, severity, urgency
- Assigns vendors and tracks SLAs
- Verifies repairs before closure (or engages independent verifier if cost high)
- Reports to RWA on monthly trends

**Residents**
- Report incidents via app (required to use structured form)
- Provide feedback on resolution quality
- Receive real-time status updates
- Cannot escalate directly to PMC (must go through RWA)

#### **PMC LEVEL**
**PMC Operations Team**
- Views portfolio-wide dashboard (not society-specific details, only aggregate patterns)
- Receives automatic escalations (recurring, multi-society, municipal)
- Can escalate to municipal/regulatory bodies
- Recommends best practices to societies (not mandates)
- Negotiates bulk vendor rates and service terms
- Maintains vendor quality standards for PMC-approved list

**PMC Risk/Safety Officer**
- Reviews safety incidents across portfolio
- Tracks regulatory compliance status (fire, lift, etc.)
- Manages relationships with regulatory bodies
- Escalates to municipal authorities for non-compliance

**PMC Water/Utilities Officer** (if applicable)
- Manages municipal water authority relationships
- Tracks area-wide water shortage patterns
- Coordinates multi-society water scarcity escalations
- Tracks municipal authority SLA compliance

#### **PLATFORM LEVEL**
**Platform Team (Samriddhi)**
- Maintains incident classification rules
- Enforces immutability and audit trails
- Calculates SLAs and alerts
- Provides data dashboards (society-specific and aggregate)
- Routes escalations automatically
- Validates evidence (photos, timestamps, blockchain)
- Does NOT make business decisions (triage, closure, vendor selection)

#### **MUNICIPAL/REGULATORY LEVEL**
**Municipal Authority** (e.g., water, waste, fire)
- Sets compliance requirements
- Receives escalations from PMC or society
- Maintains SLA for response (e.g., 2 hours to acknowledge, 24-48 hours to resolve)
- Provides data feeds to platform (e.g., water supply status, planned outages)

---

## REFINED INCIDENT FLOW TEMPLATE

Every flow should follow this structure to ensure clarity on governance:

### **[INCIDENT TYPE]**

#### **As-Is (Current State)**
[2-3 sentences describing WhatsApp chaos, lack of tracking, informal resolution]

#### **To-Be (Desired State)**

**1. DETECTION & REPORTING**
- **Who:** [Resident / Guard / Facility Manager / System (IoT alert)]
- **How:** [App form / Mobile alert / Voice command / Sensor trigger]
- **Platform action:** Create incident ID, assign to society RWA, timestamp, geo-tag, classify initial severity
- **Governance rule:** Platform-standard (all societies follow same)

**2. TRIAGE (Root Cause Diagnosis)**
- **Who:** [Facility Manager / RWA / External expert if needed]
- **What:** Determine if internal/external/municipal/vendor issue
- **How:** Use diagnostic checklist, review IoT sensor data, escalate if uncertain
- **Platform action:** Suggest root cause, update incident classification, auto-recommend next steps
- **Governance rule:** Society-configurable (RWA can override platform suggestion)

**3. DECISION (Assignment & Approval)**
- **Who:** [RWA for >₹X cost / Facility Manager for routine]
- **What:** Assign vendor, approve budget, set SLA
- **How:** Select from pre-approved vendors, system shows vendor SLA track record
- **Platform action:** Record decision, route to vendor, set timer for SLA
- **Governance rule:** Society-configurable approval thresholds within platform framework

**4. EXECUTION & TRACKING**
- **Who:** [Assigned Vendor / Vendor Vendor / Internal staff]
- **What:** Perform repair/action, document with photos/notes
- **How:** Vendor uploads work log, photos, materials used, timestamps
- **Platform action:** Track SLA compliance, alert if overdue, collect immutable evidence
- **Governance rule:** Platform-standard SLA tracking and evidence collection

**5. VERIFICATION & CLOSURE**
- **Who:** [Facility Manager / Independent Verifier if cost >₹X / RWA sign-off]
- **What:** Confirm issue is truly resolved
- **How:** Review photos, test (if applicable), certify completion
- **Platform action:** Mark closed only after verification, immutable closure record
- **Governance rule:** Society-configurable verification rigor, platform enforces immutability

**6. ESCALATION (If Applicable)**
- **Trigger:** [Recurring? Multi-society? Municipal? Safety?]
- **Who escalates:** [Society RWA → PMC / PMC → Municipal]
- **What is escalated:** Evidence pack with all incident data
- **PMC action:** Analyze portfolio pattern, coordinate response, escalate further if needed
- **Platform action:** Route escalation automatically, track response time
- **Governance rule:** Platform-standard escalation triggers, PMC reviews action

**7. INSIGHTS & LEARNING**
- **PMC Dashboard:** Shows [incident type] frequency, resolution time, vendor performance across societies
- **Society Insights:** Shows if issue is recurring in their building
- **System Recommendation:** Suggest preventive action (e.g., "Drain clearance prevents 80% of waterlogging—schedule proactive cleaning Q4")
- **Governance rule:** Platform-standard analytics, society decides whether to act on recommendations

---

## SUMMARY OF KEY IMPROVEMENTS

### **Clarity Improvements**
1. ✅ **Federated governance now explicit:** Three-layer model (platform-standard, society-configurable, municipal-imposed)
2. ✅ **Decision rights defined:** Clear matrix showing who decides what at each step
3. ✅ **Roles clarified:** RWA, Facility Manager, PMC, Platform, Municipal — no overlap
4. ✅ **Escalation triggers explicit:** Automatic vs. manual, and what happens at each level
5. ✅ **Governance rules separated:** Platform enforces non-negotiables; society sets local rules; municipal sets regulatory requirements

### **Process Improvements**
1. ✅ **Triage automated:** IoT sensors provide objective diagnosis; facility manager confirms
2. ✅ **Vendor assignment formalized:** Pre-approved list, SLA history visible, penalties tracked
3. ✅ **Verification rigorous:** Photos, independent checks, immutable closure
4. ✅ **Escalation systematic:** Triggers defined, templates provided, response tracked
5. ✅ **Evidence immutable:** All key decisions blockchain-backed and audit-ready
6. ✅ **Insights actionable:** PMC provides portfolio patterns; societies implement locally

### **Governance Safeguards**
1. ✅ **Society autonomy preserved:** Local governance rules set by RWA, PMC doesn't override without cause
2. ✅ **PMC portfolio role clear:** Oversight, pattern analysis, best-practice sharing, municipal escalation
3. ✅ **No decision paralysis:** Clear SLAs prevent delays; escalation is automatic if deadlines missed
4. ✅ **Vendor accountability:** Performance tracked, penalties enforced, poor performers flagged
5. ✅ **Regulatory compliance ensured:** Platform enforces deadlines, immutable evidence for audits

---

## NEXT STEPS

With these refined flows in place, the next deliverables should be:

1. **Master Gap Analysis Table:** As-Is vs. To-Be across all 11 incident types, showing:
   - Current pain point (e.g., "vendor no-show, no tracking")
   - Platform solution (e.g., "SLA timer + automatic penalty + replacement vendor routing")
   - Governance owner (e.g., "RWA assigns, PMC monitors vendor scorecard")

2. **Society vs. PMC vs. Platform Governance Matrix:** Table showing decision rights and review rights for each stakeholder across different incident scenarios

3. **Data Model & API Specification:** Canonical incident schema, escalation message format, evidence pack structure

4. **Compliance Mapping:** How each flow supports regulatory requirements (fire safety, insurance, municipal, DPDPA)

5. **Implementation Roadmap:** Phased rollout showing which flows to implement in Phase 1 (core) vs. Phase 2 (intelligence) vs. Phase 3 (scale)

---

**Document Status:** Ready for next iteration
**Prepared for:** Samriddhi — The Community Grid (Open Group INITIATE)
**Classification:** Internal Working Draft
