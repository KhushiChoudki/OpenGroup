# STEP 2 CONTINUED: BPMN DIAGRAMS FOR FLOWS #7-11 & MASTER DIAGRAM

---

## FLOW #7: WATER TANK CONTAMINATION

**Swimlanes:** Resident | FM | RWA | Water Testing Lab | Tank Cleaning Vendor | Platform | PMC

```
START: Resident notices taste/smell/color anomaly
  ↓
[Resident] Reports via app: "Water tastes strange" / "Yellow water" / "Smell from tap"
  ↓
[Platform] Creates ID, classifies as HEALTH-RISK
  ↓
[Platform] Auto-alerts: [RWA] + [FM] + [PMC] (parallel alerts)
  ↓
IMMEDIATE ADVISOR OPTION:
  [RWA] can choose resident advisory template (within 5 minutes):
  ├─ "Do not consume tap water—use stored/bottled"
  ├─ "Boil water before consumption"
  └─ "Do not use for drinking, showering OK"
  ↓
[Platform] Auto-pushes:
  ├─ App notification to all residents
  ├─ SMS to primary resident
  ├─ Building PA announcement
  └─ Notice at all water outlets
  ↓
PARALLEL PATHS:
  ├─ PATH 1: Water Testing
  │   ├─ [FM] Contacts certified water testing lab
  │   ├─ [FM] Collects water samples (multiple outlets)
  │   ├─ Lab SLA: Test within 24 hours, results in 48 hours
  │   ├─ [Lab] Tests: bacterial, TDS, pH, chlorine, clarity
  │   └─ [Lab] Uploads results (immutable, blockchain-backed)
  │
  └─ PATH 2: Precaution
      └─ [Resident Advisory] remains active
  ↓
[Platform] Receives test results
  ↓
DECISION: Test results?
  │
  ├─ SAFE (all parameters normal)
  │   ↓
  │   [Platform] Auto-lifts resident advisory
  │   ↓
  │   [RWA] gets notification: "Tank cleared safe. Resume normal usage."
  │   ↓
  │   [Resident] gets notification: "Water is safe to use"
  │   ↓
  │   Incident closes
  │
  ├─ CONTAMINATED (bacteria or chemical found)
  │   ↓
  │   [FM] Requests tank cleaning from pre-approved vendor
  │   ↓
  │   [RWA] Approves cost (if >₹X)
  │   ↓
  │   [Vendor] Receives job card: Drain, scrub, disinfect, refill
  │   ├─ SLA: Start within 24 hours, complete within 48 hours
  │   └─ Required proof: before/after photos, disinfectant used, completion date
  │   ↓
  │   [Vendor] Completes cleaning
  │   ├─ Takes before photo (dirty tank interior)
  │   ├─ Scrubs and disinfects interior
  │   ├─ Takes after photo (clean interior)
  │   └─ [Platform] Validates photos with QR code linking
  │   ↓
  │   [FM] Re-orders water sample from lab (SLA: 24-48 hours for results)
  │   ↓
  │   DECISION: Re-test results?
  │   ├─ SAFE: Advisory lifted, incident closes
  │   └─ STILL CONTAMINATED: Investigate root cause (damaged tank? municipal supply?)
  │
  └─ ROOT CAUSE: MUNICIPAL SUPPLY CONTAMINATION
      ├─ (Contamination persists after cleaning)
      ├─ [FM] Escalates to [PMC]: "Tank cleaned but water still contaminated. Municipal supply issue?"
      ├─ [PMC] Checks: Do other societies in area report similar contamination?
      ├─ IF YES: [PMC] → [Municipal Water Authority]: "Area-wide water contamination. Multiple societies affected."
      └─ [Municipal] Investigates municipal treatment plant / supply line
  ↓
RECURRING CONTAMINATION:
  DECISION: If contamination >1x in 12 months?
  ├─ YES: [RWA] receives recommendation: "Tank needs structural repair or UV treatment system installation"
  └─ NO: Incident closes normally
  ↓
EVIDENCE PACK (for insurance/claims):
  [Platform] Auto-generates:
  ├─ Contamination date + report
  ├─ Test results (immutable lab report)
  ├─ Photos (before cleaning, after cleaning)
  ├─ Resident advisory (issued when)
  ├─ Cleaning vendor proof
  ├─ Re-testing results
  └─ Timeline: contamination detection → resolution
  ↓
[Resident] receives notification: "Tank contamination resolved. Water is safe."
  ↓
CLOSE

SLA TIMERS:
  Lab testing: 24-48 hours
  Tank cleaning start: 24 hours
  Tank cleaning complete: 48 hours
  Re-testing: 24-48 hours
```

**Key Governance Points:**
- RWA can issue health advisory immediately ✓
- Escalation to municipal if area-wide ✓
- Evidence pack ready for insurance claims ✓

---

## FLOW #8: CCTV OUTAGE

**Swimlanes:** Guard | FM | RWA | Security Vendor | Platform | PMC

```
START: CCTV outage detected
  ↓
DETECTION METHODS:
  ├─ [Guard] manually notices camera light off / no live feed
  ├─ [System] health check fails (automated ping to camera)
  └─ [Resident] reports: "Camera at gate appears down"
  ↓
[Platform] Creates ID (CCTV-XXXX)
  ↓
[Platform] Auto-determines: Which camera? Which zones covered? Security gap?
  ↓
[Guard/FM] Verifies camera is truly offline
  ├─ Tries unplugging/replugging PoE cable
  └─ If still offline → call vendor
  ↓
[FM] Assigns IT/security vendor from pre-approved list
  ↓
[Platform] Sends job card:
  ├─ Camera ID, location, zone covered
  ├─ SLA: Acknowledge in 1 hour, arrive in 4 hours, resolve in 8 hours
  └─ Coverage gap: From [time] to now = N minutes (security exposure)
  ↓
ESCALATION: If coverage gap >30 minutes
  [RWA] receives alert: "Security coverage gap for 45 minutes. Risk assessment: entry gate unmonitored."
  ↓
[Vendor] Arrives and diagnoses:
  ├─ Power cable damaged → Replace
  ├─ PoE switch issue → Reset / repair
  ├─ Camera sensor failure → Replace camera
  └─ Network configuration → Reconfigure
  ↓
[Vendor] Repairs issue
  ↓
[Vendor] Tests: Camera comes online, feed transmits, resolution acceptable
  ↓
[FM] Verifies: Can see live feed on monitor, recording active
  ↓
[Platform] Records:
  ├─ Outage start time (from sensor alert or manual report)
  ├─ Repair arrival time
  ├─ Resolution time
  ├─ Total downtime duration
  ├─ Root cause
  └─ SLA compliance (on-time vs. late)
  ↓
INCIDENT LINKAGE (If security incident occurred during outage):
  DECISION: Was theft/trespassing reported during CCTV gap?
  ├─ YES: [Platform] links incidents: [Theft incident] ← → [CCTV outage]
  │   ├─ Incident notes: "Security gap—potential evidence loss"
  │   ├─ [Police report] can include: "CCTV was offline during incident due to [root cause]"
  │   ├─ [Insurance claim] can show: "Reasonable care taken despite equipment failure"
  │   └─ Incident automatically gets high priority for investigation
  │
  └─ NO: Incident closes normally
  ↓
VENDOR SCORECARD UPDATE:
  [Platform] Updates vendor metrics:
  ├─ Uptime rate: (total hours - downtime hours) / total hours
  ├─ Response time compliance: On-time % vs. SLA
  ├─ Repeat failures: Same camera failing >2x in 6 months? Flag.
  └─ [PMC] can see: Vendor A has 99.2% uptime vs. Vendor B has 97.8%
  ↓
[PMC] PORTFOLIO VIEW:
  ├─ Portfolio-wide CCTV uptime (target >99%)
  ├─ Cameras with recurring failures (>3 outages in 12 months)
  ├─ Vendor SLA compliance by contractor
  ├─ If vendor SLA compliance <95%: Recommend replacement to RWAs
  └─ If >5 societies use same vendor with poor uptime: Consider bulk replacement
  ↓
CLOSE

SLA TIMERS:
  Vendor acknowledgment: 1 hour
  Vendor arrival: 4 hours
  Vendor resolution: 8 hours
  SLA breach penalties: 2-5% depending on severity
```

**Key Governance Points:**
- Automatic security gap detection ✓
- Incident linkage for evidence loss ✓
- Vendor performance tracked portfolio-wide ✓

---

## FLOW #9: STRAY ANIMAL INTRUSION

**Swimlanes:** Resident/Guard | Security | RWA | Municipal Animal Control | Platform | PMC

```
START: Stray animal observed on premises
  ↓
[Resident/Guard] Reports via app: "Stray dog in premises" / "Cattle near parking"
  ├─ Provides: Animal type, location, behavior (calm vs. aggressive)
  └─ Optional: Photo/video
  ↓
[Platform] Creates ID (SAI-XXXX), classifies as SAFETY/NUISANCE
  ↓
SEVERITY CLASSIFICATION:
  DECISION: Is animal aggressive / resident threatened?
  ├─ YES: RED (safety issue) → Immediate alert to [Security] + [RWA]
  └─ NO: YELLOW (nuisance) → Alert to [Security] + [RWA]
  ↓
[Security] Receives protocol checklist:
  ├─ Step 1: Assess threat—Is animal aggressive?
  ├─ Step 2: Containment—Prevent entry to residential areas
  ├─ Step 3: Resident safety—Alert residents to avoid animal
  ├─ Step 4: Documentation—Take photo/video of animal
  ├─ Step 5: Locate entry point—Where did it get in?
  └─ Step 6: Escalation—If aggressive or won't leave after 30 min → Call animal control
  ↓
[Security] Executes protocol:
  ├─ Secures vulnerable areas (closes gates, blocks corridors)
  ├─ Alerts residents via app / PA: "Stray animal in [zone]. Avoid area, keep children indoors."
  ├─ Takes evidence photo/video
  ├─ Logs actions in app with timestamps
  └─ [Platform] records all security actions
  ↓
ESCALATION: If animal remains >30 minutes OR aggressive
  ├─ [Security] / [RWA] calls [Municipal Animal Control]
  ├─ [Platform] auto-generates escalation message: Animal type, location, behavior, photo
  ├─ Message routed to municipal animal control contact
  └─ [RWA] receives acknowledgment
  ↓
[Animal Control] Arrives and:
  ├─ Captures / removes animal
  ├─ OR Animal leaves on its own
  ↓
[Security] Confirms: Animal has left premises
  ↓
VERIFICATION:
  DECISION: Any resident injured / threatened?
  ├─ YES: [Platform] escalates to [RWA] + [PMC] + [Medical]
  │   ├─ Medical incident tracked separately
  │   └─ Escalation to municipal / police if threat/assault
  │
  └─ NO: Continue
  ↓
RECURRING PATTERN ANALYSIS:
  DECISION: Is this >3 intrusions in 90 days from same entry point?
  ├─ YES: [RWA] receives recommendation:
  │   ├─ "Gate B has 4 intrusions in 90 days"
  │   ├─ Recommend: Perimeter reinforcement, fence repair, secure fencing
  │   └─ [RWA] approves maintenance task
  │
  └─ NO: Incident closes
  ↓
[PMC] PORTFOLIO TRACKING:
  ├─ Stray animal incident frequency (target <1 per quarter per 100 units)
  ├─ Vulnerable entry points (if >3 societies report same issue)
  ├─ Municipal animal control effectiveness (response time, prevention)
  ├─ IF multiple societies in same area: [PMC] → [Municipal]
  │   "Zone [X] has chronic stray intrusions. Request area-wide animal round-up."
  └─ [Municipal] Provides action plan / timeline
  ↓
[Resident] rates security response: "Did security handle safely?" 1-5 stars
  ↓
CLOSE

SLA TIMERS:
  Security response: 10 minutes
  Animal control acknowledgment: 30 minutes (emergency escalation)
  Animal control arrival: 2 hours
```

**Key Governance Points:**
- Security protocol is systematic ✓
- Municipal escalation is automatic for persistent issues ✓
- Perimeter vulnerability tracked ✓

---

## FLOW #10: CONTRACTOR SAFETY INCIDENT

**Swimlanes:** Contractor | Guard/FM | RWA | Emergency Services | Insurance | Platform | PMC

```
START: BEFORE WORK BEGINS
  ↓
[RWA] initiates maintenance work (e.g., roof repair)
  ↓
[Platform] (or FM) checks pre-work requirements:
  ├─ Contractor insurance: Valid & current (verified against policy database)
  ├─ Safety briefing: Contractor reads site hazards checklist + signs acknowledgment
  └─ All docs stored immutably in pre-work file
  ↓
[Contractor] Confirms receipt of safety briefing
  ↓
Work begins [scheduled date/time]
  ↓
START: INCIDENT OCCURS
  ↓
[Contractor] has accident: Slips, gets cut, falls, or feels unsafe
  ↓
IMMEDIATE RESPONSE (First 5 minutes):
  ├─ [Contractor/Guard/FM] calls 911 (emergency services)
  ├─ [Contractor/Guard/FM] provides first aid if trained
  ├─ [Guard/FM] clears area, prevents others from entering
  └─ [Guard/FM] creates SAFETY INCIDENT in [Platform] immediately
  ↓
[Platform] Creates critical incident:
  ├─ Marks CRITICAL with auto-escalation flags
  ├─ Auto-alerts: [RWA], [FM], [PMC Safety Team], [Contractor Insurance] (if on file)
  ├─ Incident message: "[Location]. Contractor [Name]. Type: [slip/fall/cut]. Emergency services called."
  └─ System starts immutable timeline
  ↓
REAL-TIME DOCUMENTATION (happening as first responders act):
  ├─ [Guard/FM] logs in app: Emergency call time, responder arrival, first aid given
  ├─ [Guard/FM] takes photos/video of: Scene, injury, hazards
  ├─ [Guard/FM] collects witness names/contacts (log in app)
  ├─ [Ambulance/Fire] arrives and takes contractor to hospital
  ├─ [Guard/FM] logs: Hospital name, transport time, condition
  └─ [Platform] timestamps EVERYTHING automatically
  ↓
POST-INCIDENT INVESTIGATION (within 24 hours):
  [FM/RWA] reviews: Why did incident happen?
  DECISION: Root cause?
  │
  ├─ Contractor NEGLIGENCE (ignored safety, no PPE, didn't follow protocol)
  │   ↓
  │   [Platform] flags: Contractor liable
  │   ↓
  │   [Contractor's insurance] should cover
  │   ↓
  │   [RWA] decision: Remove contractor from pre-approved vendor list
  │   ↓
  │   [Platform] updates: Contractor flagged (no future work)
  │
  ├─ SITE HAZARD NOT CONTROLLED (wet surface, exposed edge, etc.)
  │   ↓
  │   [Platform] flags: Society may be liable
  │   ↓
  │   [Society's liability insurance] should cover
  │   ↓
  │   [RWA] approves corrective action: Remove hazard, improve safety procedures
  │
  ├─ INADEQUATE CONTRACTOR (wrongly hired for this work)
  │   ↓
  │   [Platform] flags: Contractor liability (wrong vetting)
  │   ↓
  │   [RWA] removes contractor from pre-approved list
  │   ↓
  │   [Platform] recommends: Vet contractors more carefully
  │
  └─ UNAVOIDABLE ACCIDENT (medical issue, true accident)
      └─ No-fault situation; insurance covers
  ↓
INSURANCE COORDINATION:
  [Platform] generates auto-evidence pack:
  ├─ Pre-work docs: Insurance cert, safety briefing acknowledgment (signed)
  ├─ Incident scene: photos/video (timestamped)
  ├─ Witness statements: collected from people present
  ├─ Medical report: injury details, treatment provided (from hospital if available)
  ├─ Root cause analysis: FM findings + photos + investigation notes
  ├─ Timeline: minute-by-minute log (calls, arrival, actions)
  └─ Contractor work order: What was being done, who authorized
  ↓
[Platform] submits evidence pack to:
  ├─ Contractor's insurance (with claim reference #)
  ├─ OR Society's liability insurance (if contractor's is insufficient)
  └─ [Platform] tracks claim status: submitted → acknowledged → investigated → approved/denied
  ↓
REGULATORY REPORTING (If serious injury / hospitalization):
  [Platform] prompts: "This is serious injury. File with labor department?"
  ├─ [RWA] confirms
  ├─ [Platform] auto-generates labor dept. formal incident report (using evidence pack)
  ├─ Report includes: All evidence, timeline, photos, witness statements
  └─ Report sent to labor dept. (regulatory compliance)
  ↓
[PMC] CONTRACTOR SAFETY TRACKING:
  ├─ Contractor safety record updated (incident on file)
  ├─ [PMC] reviews: Contractor across portfolio has >2 safety incidents?
  │   └─ YES: [PMC] recommends removal from PMC-wide approved vendor list (affects all societies)
  ├─ [PMC] identifies: Contractors with exemplary safety records (zero incidents)
  │   └─ [PMC] recommends these to other societies
  └─ [PMC] provides portfolio insight: "Contractors using Vendor X have 3 incidents in 24 months. Consider replacement."
  ↓
FOLLOW-UP (weeks/months after incident):
  ├─ [FM] monitors contractor recovery (hospitalized? returning to work?)
  ├─ [Platform] tracks: Claim status, insurance settlement
  ├─ [RWA] may offer light duties to contractor if returning & if society is partially liable
  └─ Incident remains open until: medical outcome finalized + insurance claim resolved + corrective actions completed
  ↓
CLOSE

NO SLA TIMERS (depends on medical outcome, investigation, insurance process)
```

**Key Governance Points:**
- Pre-work safety docs required before work starts ✓
- Incident is auto-escalated to PMC ✓
- Insurance coordination automated ✓
- Contractor safety record impacts future hiring ✓

---

## FLOW #11: WATER SCARCITY / MUNICIPAL SUPPLY ISSUE (Complex Multi-Society Coordination)

**Swimlanes:** Resident | FM | RWA | Tanker Vendor | Borewell Operator | Platform | PMC | Municipal Water Authority

```
START: Water shortage detected
  ↓
DETECTION (multiple sources):
  ├─ [Resident] notices: Low pressure, delayed tanker, no morning water
  ├─ [IoT sump level sensor] drops below 30%
  ├─ [Pressure sensor] shows pressure <Min operating pressure
  └─ [Pumphouse operator] reports: Main pump not delivering water
  ↓
[Platform] Auto-diagnostic (simultaneous checks):
  ├─ Q1: Check sump sensor—Sump full or empty?
  ├─ Q2: Check pump pressure—Pump running and delivering?
  ├─ Q3: Check municipal meter—Flow from city main?
  ├─ Q4: Check weather—Heavy rainfall, planned maintenance, known cuts?
  └─ [Platform] suggests root cause with confidence level
  ↓
[FM] Reviews platform diagnosis, confirms or overrides
  ↓
[Platform] Calculates: How long can backup sustain society?
  Example: "Sump has 500L, daily need is 25,000L—backup lasts 1 hour"
  ↓
DECISION TREE: Root Cause Type?
  │
  ├─ INTERNAL PUMP FAILURE
  │   ├─ [FM] assigns plumber from pre-approved list
  │   ├─ Plumber repairs pump within 4 hours
  │   ├─ Water supply resumes
  │   └─ Incident closes
  │
  ├─ SUMP/TANK ISSUE
  │   ├─ [FM] checks sump physically
  │   ├─ Repairs / drains / cleans as needed
  │   └─ Incident closes
  │
  ├─ BOREWELL MALFUNCTION
  │   ├─ [FM] engages borewell operator
  │   ├─ Borewell pump restarted or repaired
  │   └─ Incident closes
  │
  └─ MUNICIPAL SUPPLY CUT (Primary cause)
      └─ Continue to escalation path (below)
  ↓
RESIDENT COMMUNICATION (Transparent, Real-time):
  [RWA/FM] issues advisory immediately (template):
  ├─ "Water shortage detected. Expected duration: [ETA if known]"
  ├─ "Interim measures: Use backup storage / rationing / tanker arriving [time]"
  ├─ "Updates every 30 minutes"
  └─ [Platform] pushes via app + SMS + PA announcement
  ↓
BACKUP MEASURES ACTIVATION (Prioritized):
  DECISION: How long will shortage last?
  │
  ├─ <2 hours: Just reduce pressure in non-essential zones
  │   └─ (landscape & fountain off, essential use only)
  │
  ├─ 2-8 hours: Pressure reduction + activate borewell (if available)
  │   └─ [FM] switches to borewell supply
  │
  └─ >8 hours: All of above + order tanker + may restrict guest usage
      ├─ [FM] logs: Which backup measures activated when
      └─ [Platform] tracks: Cost of each measure
  ↓
TANKER VENDOR ASSIGNMENT (If needed):
  ├─ [FM] calculates: Need [X] liters for [duration]
  ├─ [FM] selects vendor from pre-approved tanker list
  ├─ [Platform] creates job card: Location, volume, required delivery time
  ├─ [Vendor] provides ETA (typically 2 hours for urgent)
  ├─ [Vendor] delivers, provides: GPS proof, water quality cert (TDS, chlorine), weight slip
  └─ [FM] verifies delivery, logs in platform
  ↓
MULTI-SOCIETY COORDINATION (Auto-triggered):
  DECISION: >3 societies report shortage within 30 minutes?
  ├─ YES:
  │   ├─ [Platform] auto-alerts [PMC]: "Potential area-wide shortage in Zone [X]"
  │   ├─ [PMC] coordinates: "Don't all order tankers. Municipal says ETA [time]. Wait for municipal fix."
  │   ├─ [PMC] can arrange bulk tanker if municipal ETA is >12 hours
  │   └─ [PMC] files coordinated complaint to [Municipal Water Authority]
  │       With evidence from all 4+ societies
  │
  └─ NO: Single society shortage
      └─ RWA can escalate to PMC (optional)
  ↓
MUNICIPAL ESCALATION:
  [RWA] (or [PMC] if area-wide) escalates:
  ├─ [Platform] auto-generates escalation message:
  │   "Water shortage in [society/zone]. Duration: [time]. Multiple residents affected. Request ETA restoration."
  ├─ Message routed to municipal water authority
  └─ [RWA] receives escalation receipt
  ↓
[Municipal Water Authority] Receives:
  ├─ SLA Target: Acknowledgment within 1 hour
  ├─ SLA Target: ETA within 2 hours
  ├─ SLA Target: Restoration within 48 hours
  ├─ [PMC] tracks: Did municipal meet SLA?
  └─ If missed: [PMC] escalates to municipal commissioner or water regulator
  ↓
WATER QUALITY DURING BACKUP:
  IF (backup water used—tanker or borewell):
  ├─ [FM] recommends: Test quality before widespread use
  ├─ [Lab] tests: TDS, chlorine, bacteria (SLA: 24-48 hours)
  ├─ [Platform] receives results (immutable)
  └─ IF (poor quality): Use only for non-drinking (toilets, washing, landscaping)
  ↓
SUPPLY RESTORATION:
  [Platform] detects: Municipal supply pressure normalized
  ├─ [FM] runs water for 5-10 minutes to flush lines
  ├─ [FM] confirms: No discoloration, normal pressure
  └─ [RWA] announces: "Water supply fully restored. Normal usage resumed. Backup measures deactivated."
  ↓
COST RECOVERY & EVIDENCE PACK:
  [Platform] auto-generates evidence pack:
  ├─ Timeline: Shortage start → detection → escalation → restoration
  ├─ Root cause: Internal vs. municipal supply
  ├─ Cost: Tanker fees, borewell operation cost, water testing, any repair costs
  ├─ Backup measures: Which were activated, duration, cost each
  ├─ Resident impact: Survey—"Did you have adequate water?"
  ├─ Escalation: Messages to municipal, responses received, restoration ETA accuracy
  └─ Evidence pack is audit-ready for municipal reimbursement claim:
      "We incurred ₹15,000 in tanker costs due to your supply failure for 18 hours. Claim for reimbursement attached."
  ↓
[PMC] PORTFOLIO WATER ANALYTICS:
  ├─ Shortage incident frequency (seasonal patterns: more in May-June, Oct-Nov)
  ├─ Recurring issues: Which societies have >3 shortages in 12 months?
  ├─ Vendor performance: Tanker response times, borewell availability
  ├─ Municipal authority performance: SLA compliance, response time, frequency of shortages
  ├─ PMC insight: "Summer incoming. Pre-arrange tanker vendors, test boreholes, prepare backup storage."
  └─ PMC recommendation to societies:
      "You had [N] shortages last year, avg duration [X] hours. To reduce future risk: (a) install borewell, (b) expand tank capacity, (c) install rainwater harvesting."
  ↓
[PMC] Area-Wide Escalation (If endemic):
  IF (>30% of portfolio affected):
  ├─ [PMC] escalates to municipal commissioner or state water authority
  ├─ [PMC] provides: Evidence from multiple societies, cost impact, frequency
  ├─ [PMC] requests: Supply infrastructure investment, emergency supply from other zones
  └─ Multi-month coordination to address systemic water scarcity
  ↓
CLOSE (Incident remains open until supply is restored AND normal usage confirmed)

SLA TIMERS:
  Tanker delivery: 2 hours (urgent)
  Borewell activation: 30 minutes
  Municipal acknowledgment: 1 hour
  Municipal ETA: 2 hours
  Municipal restoration: 48 hours (typical)
  Lab water testing: 24-48 hours
```

**Key Governance Points:**
- IoT sensors auto-diagnose root cause ✓
- Multi-society coordination is automatic ✓
- Municipal escalation is systematic with SLA ✓
- Evidence pack supports reimbursement claims ✓

---

## MASTER DIAGRAM: INCIDENT LIFECYCLE (All Flows)

```
                    ┌─────────────────────────────────┐
                    │   INCIDENT DETECTED              │
                    │ (Resident / Sensor / Guard)      │
                    └──────────────┬──────────────────┘
                                   │
                    ┌──────────────▼──────────────┐
                    │ Platform Creates ID          │
                    │ Timestamps, Geo-tags        │
                    │ Suggests Severity/Type      │
                    └──────────────┬──────────────┘
                                   │
                    ┌──────────────▼──────────────┐
                    │ AUTO-ESCALATION CHECK        │
                    │ Is this health/safety risk?  │
                    └──────┬───────────────┬───────┘
                           │ YES           │ NO
                           │               │
        ┌──────────────────▼┐    ┌────────▼────────┐
        │ Auto-escalate to  │    │ Continue to      │
        │ PMC immediately   │    │ Triage/Approval  │
        │ (no RWA delay)    │    │                  │
        └────────┬──────────┘    └────────┬─────────┘
                 │                        │
                 │    ┌───────────────────┘
                 │    │
        ┌────────▼────▼────────────────┐
        │ FM Performs Triage           │
        │ (diagnose root cause)        │
        │ Platform assists with data   │
        └────────┬─────────────────────┘
                 │
        ┌────────▼────────────────────┐
        │ RWA Approves Action          │
        │ (if cost > threshold)        │
        └─┬──────────────────┬─────────┘
          │ APPROVED         │ DENIED
          │                  │
          │         ┌────────▼─────────┐
          │         │ Incident closed  │
          │         │ (no action)      │
          │         └──────────────────┘
          │
        ┌─▼──────────────────────────┐
        │ Assign Vendor/Action        │
        │ FM assigns (parallel tasks) │
        └─┬──────────────────────────┘
          │
        ┌─▼───────────────────────────┐
        │ SLA Timer Starts             │
        │ Platform auto-tracking      │
        └─┬───────────────────────────┘
          │
        ┌─▼────────────────────────────┐
        │ Vendor/Team Executes         │
        │ Uploads evidence (photos)    │
        └─┬────────────────────────────┘
          │
        ┌─▼─────────────────────────────┐
        │ FM Verifies Completion        │
        │ Photos validated, work OK?    │
        └─┬──────┬──────────────────────┘
          │ OK   │ NOT OK
          │      │
          │   ┌──▼───────────────────┐
          │   │ Return to Vendor     │
          │   │ for re-work          │
          │   └──┬──────────────────┘
          │      │
          │   (repeat execution)
          │
        ┌─▼────────────────────────────┐
        │ Escalation Check             │
        │ Recurring? Multi-society?    │
        │ Safety-critical? Health-risk?│
        └─┬──────┬────────┬────────────┘
          │      │        │
    ┌─ YES┘      │        └─ YES (recurring)
    │            │
┌───▼──────────────────┐     ┌────────────────────┐
│ Auto-escalate to PMC │     │ Auto-flag to PMC   │
│ (critical incident)  │     │ (pattern detected) │
│                      │     │                    │
└───┬──────────────────┘     └────────┬───────────┘
    │                                 │
    │          ┌──────────────────────┘
    │          │
    ┌──────────▼────────────────────────┐
    │ PMC Reviews Escalation            │
    │ Analyzes portfolio pattern        │
    │ Determines if area-wide           │
    └──┬──────────┬─────────────────────┘
       │ YES      │ NO (area-wide)
       │ (local)  │
       │      ┌───▼───────────────────┐
       │      │ PMC Escalates to      │
       │      │ Municipal/Regulator   │
       │      │                       │
       │      │ Files: Coordinated    │
       │      │ complaint with        │
       │      │ evidence from >3      │
       │      │ societies             │
       │      └───┬───────────────────┘
       │          │
       │   ┌──────▼─────────────────┐
       │   │ Municipal/Regulator    │
       │   │ Receives escalation    │
       │   │                        │
       │   │ SLA: Ack 1h, ETA 2h    │
       │   │ Provides response      │
       │   └──┬─────────────────────┘
       │      │
       │   ┌──▼──────────────────────┐
       │   │ PMC Tracks SLA          │
       │   │ If missed → escalate    │
       │   │ to commissioner         │
       │   └──┬──────────────────────┘
       │      │
       └──────┼──────────────┐
              │              │
    ┌─────────▼─────────┐    │
    │ PMC Provides      │    │
    │ Insights &        │    │
    │ Recommendations   │    │
    └─────────┬─────────┘    │
              │              │
              │   ┌──────────▼──────────┐
              │   │ Municipal Fixes     │
              │   │ Issue (if area-wide)│
              │   └──┬─────────────────┘
              │      │
    ┌─────────▼──────▼────────────────┐
    │ RWA/Society Implements Decision │
    │ (adopt recommendation or not)   │
    │                                 │
    │ (Society autonomy preserved)    │
    └─────────┬──────────────────────┘
              │
    ┌─────────▼──────────────────────┐
    │ Resident Gets Update            │
    │ Status: Closed / Resolved       │
    │ Time taken, vendor rating       │
    └─────────┬──────────────────────┘
              │
    ┌─────────▼──────────────────────┐
    │ Platform Generates Artifacts   │
    │                                │
    │ - Evidence pack (audit-ready)  │
    │ - Cost summary                 │
    │ - SLA compliance               │
    │ - Vendor scorecard update      │
    │ - Portfolio insights           │
    └─────────┬──────────────────────┘
              │
    ┌─────────▼──────────────────────┐
    │ INCIDENT CLOSED                │
    │                                │
    │ Data retained immutably        │
    │ for future reference           │
    └────────────────────────────────┘
```

---

## NOTES ON BPMN IMPLEMENTATION

### Tools to Use:
- **Free:** Draw.io (supports BPMN), Lucidchart (limited free tier)
- **Enterprise:** ArchiMate in Archi, Visio, Signavio

### What to Show:
1. **Swimlanes** (actors): One per stakeholder role
2. **Tasks** (rectangles): What someone does
3. **Decisions** (diamonds): If/then branches
4. **Arrows**: Flow direction with SLA labels
5. **Parallel** (double lines): Tasks that happen together
6. **Escalations**: Arrow color change (black → red) when escalating

### Output Format:
- PDF (for printing, sharing)
- PNG (for presentations)
- BPMN 2.0 XML (for process automation tools)

### Validation:
- Every task must belong to exactly one swimlane (actor)
- Every decision must have clear YES/NO paths
- Escalations must be explicit (not hidden)
- SLA timers must be labeled on arrows
- Start/end clear (green circle = start, red = end)

---

**Next: Step 3 = Gap Analysis Table (what changes, for whom, what benefit)**
