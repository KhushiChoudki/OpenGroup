# SAMRIDDHI — THE COMMUNITY GRID
## Refined Incident Flows with Federated Governance Clarity
### Ready for Main Report Integration

---

## GOVERNANCE MODEL (Applicable to All Flows)

### **Three-Layer Governance Framework**

**LAYER 1: PLATFORM-STANDARD (Enforced by Code)**
- Incident ID creation and immutability
- Timestamping and geo-tagging on all evidence
- SLA framework and escalation triggers
- Vendor performance tracking and scorecard updates
- Compliance calendar automation
- Blockchain-backed evidence retention

**LAYER 2: SOCIETY-CONFIGURABLE (Set by RWA, Reviewed by PMC)**
- Vendor pre-approval list
- Cost approval thresholds (e.g., >₹50k requires RWA vote)
- Escalation timing (e.g., if unresolved >24 hours, escalate to PMC)
- Resident communication templates
- Compliance calendar specific dates
- Budget allocation for maintenance

**LAYER 3: MUNICIPAL/REGULATORY (Imposed Externally)**
- Fire safety inspection frequency (annual)
- Lift maintenance schedule (quarterly minimum)
- Water quality testing protocols
- Electrical safety standards
- Environmental compliance (sewage, waste)

### **Decision Rights (Clear Authority)**

| Decision | RWA Approves | PMC Reviews/Escalates | Platform Enforces |
|----------|--------------|----------------------|-------------------|
| Routine vendor assignment | ✓ (within pre-approved list) | Monitors SLA | Routes to vendor, tracks timeline |
| Major repair (>₹50k) | ✓ (via voting if threshold breached) | Advises if cost unusual | Records decision immutably |
| Escalation to municipal | ✓ (requests to PMC) | ✓ (approves and files) | Routes message, tracks response |
| Non-compliance remediation | ✓ (implements local action) | ✓ (escalates if overdue) | Alerts, flags deadline |
| Closure verification | ✓ (Facility Manager signs off) | Views via dashboard | Records closure immutably |
| Vendor removal | ✓ (from society list) | ✓ (from PMC approved list) | Updates vendor status across portfolio |

---

## REFINED INCIDENT FLOWS

---

## 1) BASEMENT WATERLOGGING / FLOODING

### As-Is Incident Flow: Waterlogging in Basement
1. A resident posts waterlogging complaint in WhatsApp group with photo
2. Other residents comment and tag committee members, but no formal incident record is created
3. A security guard or caretaker informally tells facility manager about the issue
4. RWA decides informally whether action is needed, based on gut feel, not standard process
5. RWA calls familiar plumber directly with vague description ("basement flooded near Tower A")
6. No formal work order, SLA, or acknowledgment tracking
7. If multiple societies face the same issue, each handles it separately—PMC has no visibility
8. Vendor clears water but root cause is not documented
9. Someone in the WhatsApp circle says it's fixed; resident may not get closure update
10. Evidence (screenshots, chat messages) is scattered; no insurance-ready proof
11. If same basement floods again, no structured history to understand recurrence pattern

### To-Be Incident Flow: Waterlogging in Basement (Federated)

**STEP 1: DETECTION & REPORTING**
- **Who reports:** Resident or facility manager opens Samriddhi app
- **What they provide:** Photo/video, location (tower/zone/floor), time of observation, severity (water depth, accessibility blocked yes/no)
- **Platform action:**
  - Creates unique incident ID (e.g., WL-2024-05-001234)
  - Auto-timestamps with device timezone
  - Geo-tags from GPS (resident location) or pre-defined building GPS
  - Applies severity rule: IF (access blocked OR electrical hazard visible) THEN marks RED; ELSE YELLOW
  - Routes incident to: (a) Society RWA dashboard, (b) Facility Manager dashboard
  - Sends acknowledgment to resident: "Your complaint is logged as [ID] and visible in the Samriddhi app. You'll get updates as the issue progresses."
- **Governance:** Platform-standard (all societies follow same process)

**STEP 2: TRIAGE (Root Cause Diagnosis)**
- **Who performs triage:** Facility Manager
- **Platform assistance:** AI diagnostic checklist appears in app:
  - Q1: "Is sump water level normal?" (Check sump sensor data)
  - Q2: "Has municipal water been cut off recently?" (Check supply history)
  - Q3: "Was there heavy rainfall in last 24 hours?" (Check weather data integrated from IoT sensors)
  - Q4: "Is basement seepage visible on walls or just floor water?" (Resident photo helps)
  - System auto-suggests root cause based on answers: (a) internal drainage failure, (b) sump overflow, (c) municipal supply backflow, (d) seepage from groundwater
- **Facility Manager action:** Reviews system suggestion and confirms or overrides with own assessment
- **Platform action:**
  - Records triage decision immutably (with timestamp and FM name)
  - Updates incident classification: INTERNAL vs. EXTERNAL
  - Auto-routes based on classification:
    - IF (INTERNAL) → proceed to Step 3
    - IF (EXTERNAL/MUNICIPAL) → skip to Step 3 with flag "Requires Municipal Escalation"
- **Governance:** Society-configurable (RWA can override FM assessment if needed); PMC sees triage decision in dashboard

**STEP 3: DECISION (INTERNAL RESOLUTION PATH)**
- **Scenario 3a: If triage = INTERNAL**
  - Facility Manager selects vendor from society's pre-approved plumbing/drainage vendor list (maintained in Samriddhi)
  - Vendor list shows: (a) vendor name, (b) past SLA compliance rate, (c) average cost for similar work, (d) resident rating (if applicable)
  - FM sets urgency: EMERGENCY (resolve <2 hours), URGENT (resolve <12 hours), or ROUTINE (resolve <3 days)
  - Platform action:
    - Routes job card to selected vendor with: incident ID, location, urgency, expected SLA, resident contact, site photos, triage notes
    - Vendor receives mobile alert: accepts/declines within 30 minutes
    - IF (vendor declines or doesn't respond in 30 min) → system auto-routes to next vendor on pre-approved list
  - RWA approval: IF (estimated cost >₹[society-configured threshold, e.g., ₹10k]) THEN FM must request RWA approval via app before vendor assignment; RWA votes within 4 hours
  - Platform action: Once vendor accepts, starts SLA timer visible to all (resident, FM, RWA, PMC dashboard)
- **Governance:** Society-configurable vendor list and cost thresholds; Platform enforces SLA and escalation if missed

**STEP 4: EXECUTION & TRACKING**
- **Vendor's actions:**
  - Arrives at site within agreed SLA (e.g., 1 hour for EMERGENCY)
  - Takes "before" photo with incident ID QR code visible (for photo validation)
  - Diagnoses problem: drain blockage, pump failure, sump malfunction, municipal backflow?
  - Performs repair: clears drain, fixes pump, repairs sump, etc.
  - Takes "after" photo showing fixed issue
  - Uploads to Samriddhi: (a) before/after photos, (b) work log (time in, time out, actions taken), (c) materials used (with costs), (d) root cause analysis (1-2 sentences), (e) if municipal issue found, uploads evidence
- **Platform action:**
  - Receives and validates all uploads (photos have location data, timestamps)
  - Cross-checks photo locations match incident location (prevents fraud)
  - Tracks SLA in real-time: if vendor <1 hour late, auto-calculates 5% penalty; >2 hours late, 10% penalty; >4 hours late, 20% penalty
  - Updates incident status to "IN PROGRESS" (visible to resident, FM, RWA, PMC)
- **Resident sees:** Real-time status "Vendor assigned—ETA 2:15 PM" → "Vendor on site" → "Work in progress" → updates

**STEP 5: VERIFICATION & CLOSURE**
- **Facility Manager or Independent Verifier:**
  - Reviews vendor's uploaded evidence (before/after photos, work log, root cause)
  - IF (repair looks complete) → approves closure
  - IF (incomplete, rushed, or suspicious) → rejects with reason ("Pump not tested", "Drain still blocked in photos")
  - Rejection triggers automatic message to vendor: "Please re-do work as per comments. Photos must show [specific requirement]."
  - Vendor re-submits; if multiple rejections, FM can remove vendor from incident and assign alternate
- **Platform action:**
  - Records closure decision immutably: timestamp, verifier name, approval/rejection reason
  - Generates closure notification to resident with: incident ID, duration (start to close), vendor name, work summary, photo gallery
- **Resident feedback:**
  - Resident rates experience: 1-5 stars ("Was the issue resolved well?")
  - Feedback auto-updates vendor's scorecard: average rating, resolution quality metric
- **Governance:** RWA configures verification rigor (e.g., for routine repairs, FM can approve; for high-cost repairs, require independent verifier). Platform enforces immutability of closure.

**STEP 6: ESCALATION (If Issue is External/Municipal)**
- **Trigger:** Triage detected EXTERNAL/MUNICIPAL issue (municipal backflow, municipal supply issue, or internal damage caused by municipal infrastructure failure)
- **Facility Manager action:** Clicks "Escalate to PMC" in app
  - Provides reason: "Waterlogging recurs when municipal pump backs up—need coordination with municipal authority"
  - Provides evidence: triage notes, before photos
- **PMC action (received immediately):**
  - Reviews escalation request
  - Checks: Are other societies in PMC portfolio reporting similar waterlogging in same zone?
  - IF (yes, >3 societies affected) → PMC escalates to municipal water authority with coordinated complaint + evidence from all affected societies
  - IF (no, isolated incident) → PMC advises RWA: "This is municipal-side. Request local municipal water authority contact to investigate backflow in your area."
  - PMC maintains escalation log and tracks municipal authority's response time (SLA: 2 hours to acknowledge, 24-48 hours to provide ETA for fix)
- **Platform action:**
  - Routes escalation message to municipal API (if available) or generates formal email template
  - Keeps incident open with status "ESCALATED TO MUNICIPAL"
  - Sets tracking timer: if no municipal response in 48 hours, RWA gets alert to follow up directly
  - Links incident to other waterlogging incidents in portfolio for pattern analysis
- **Governance:** Society escalates to PMC (not directly to municipal). PMC decides whether to escalate further based on portfolio pattern. Platform standardizes escalation message and tracks response.

**STEP 7: INSIGHTS & LEARNING (Post-Closure)**
- **Society dashboard shows:**
  - "Basement waterlogging resolved in 45 minutes on [date]"
  - "Root cause: drain blockage (seasonal monsoon debris)"
  - "Recommendation: Schedule preventive drain cleaning in Q4 (before monsoon)"
  - Cost: ₹2,500 (approved by RWA, paid from maintenance budget)
- **PMC portfolio dashboard shows:**
  - Incident heat map: waterlogging locations across all societies (Tower A in Society X, Zone C in Society Y, etc.)
  - Seasonal pattern: "Waterlogging incidents spike 60% during June-August monsoon"
  - Vendor performance: "Plumber V1 resolved waterlogging 20% faster than V2 on average"
  - Portfolio insight: "9 of 250 societies report waterlogging in this monsoon season. Recommend: (a) Bulk drain cleaning service in October, (b) Sump expansion in vulnerable zones, (c) Backup pump deployment."
- **PMC escalation to societies (optional):**
  - PMC can send advisory to all societies: "Severe waterlogging in Zone X this monsoon. If your society is in similar low-lying area, recommend (a) inspect pumps now, (b) clear gutters, (c) pre-position sandbags. Contact PMC water operations for bulk preventive cleaning quote."
- **Governance:** Platform generates insights automatically. Society decides whether to implement recommendations. PMC shares best practices but doesn't mandate.

---

## 2) SEWAGE LEAK IN TOILETS OR SHAFTS

### As-Is Incident Flow: Sewage Leak
1. Resident notices sewage smell/overflow and posts in WhatsApp
2. Other residents complain; no formal record created
3. Guard or housekeeping staff informs facility manager informally
4. RWA calls regular plumber directly
5. Housekeeping cleans area separately, not linked to repair
6. Vendor clears blockage but root cause not documented
7. Residents told informally it's fixed, no timeline or proof
8. No pattern history if same shaft fails repeatedly

### To-Be Incident Flow: Sewage Leak (Federated)

**STEP 1: DETECTION & REPORTING**
- **Who reports:** Resident, guard, or housekeeping staff
- **What they provide:** Location (specific toilet block/shaft), type of issue (smell / overflow / backup from multiple units), severity (smell only / blocked access / health hazard)
- **Platform action:**
  - Creates incident ID (SL-2024-05-001235)
  - Auto-classifies as HEALTH-RISK (based on issue type)
  - IF (health-risk) THEN: auto-alerts RWA + FM + PMC health officer (parallel alert, not sequential)
  - Severity classification rule: IF (blocked access OR multiple units) THEN RED; IF (smell only) THEN YELLOW
  - Timestamps and geo-tags (sewage issue location)
- **Critical governance point:** Platform auto-escalates health-risk incidents to PMC immediately. RWA + FM cannot delay escalation.

**STEP 2: TRIAGE**
- **Facility Manager reviews:**
  - Is issue in a single toilet / single shaft / multiple shafts / main line?
  - Any recent changes? (e.g., high rainfall, residents reporting simultaneously)
  - Last drain cleaning date?
- **Platform assists:** Shows historical data (past sewage incidents in this location, cleaning schedule, blockage patterns)
- **Triage decision:** (a) Blockage requiring plumbing repair, (b) Overflow from sump/treatment tank, (c) Municipal sewer backflow

**STEP 3: PARALLEL TASK ASSIGNMENT**
- **Task 1: Cleanup (Housekeeping)**
  - Assigned to: Housekeeping supervisor
  - SLA: Start cleanup within 30 minutes, complete within 1 hour after repair completion
  - Requirements: (a) Clear visible waste, (b) Disinfect area with approved disinfectant, (c) Ventilate space, (d) Document cleanup completion with photo
  - Safety: Housekeeping staff provided with PPE (gloves, masks, aprons)
  - Task cannot close until: (a) area is clean AND (b) smell is gone (FM confirms)
- **Task 2: Repair (Plumbing Vendor)**
  - Assigned to: Approved plumber/drainage vendor
  - SLA: EMERGENCY—diagnose within 1 hour, start repair within 2 hours, complete within 4 hours
  - Requirements: (a) Identify blockage/damage, (b) Clear blockage or repair broken line, (c) Flush and test for clearance, (d) Upload photos before/after + root cause + materials used
  - Task cannot close until: (a) blockage is cleared AND (b) FM tests—water flows freely
- **Platform action:** Links both tasks to same incident. If either task overruns SLA, alerts escalate to RWA + PMC.

**STEP 4: VERIFICATION**
- **Facility Manager verifies:**
  - (Task 1) Area is clean, smell is gone, surfaces are disinfected
  - (Task 2) Blockage is truly cleared (may run water test or use CCTV inspection for stubborn cases)
- **Closure rule:** Incident can only close when BOTH tasks are verified as complete.
- **Resident notification:** Resident who reported issue receives message: "Your sewage leak issue [ID] has been resolved. Area has been cleaned and disinfected. You can use facilities normally."

**STEP 5: ROOT CAUSE & ESCALATION**
- **Root cause analysis:**
  - IF (blockage found) → categorize: (a) Paper/cloth blockage, (b) Grease/oil buildup, (c) Tree root infiltration, (d) Pipe damage
  - Each cause triggers recommendation: (a) → resident education ("Flush only human waste"), (b) → annual line cleaning, (c) → root barrier installation, (d) → pipe replacement budget
- **Escalation to municipal (if applicable):**
  - IF (multiple blocks in 30 days OR evidence of municipal sewer backflow) → escalate to PMC
  - PMC determines: Is this a municipal sewer system problem or society-internal?
  - IF (municipal) → PMC files complaint with municipal sewage authority + evidence from all affected societies

**STEP 6: RECURRING PATTERN ALERT**
- **System monitors:** IF (same shaft has >2 incidents in 90 days) THEN:
  - RWA receives alert: "Shaft G has blocked 3x in last quarter. Recommend: (a) Immediate line inspection via CCTV, (b) Preventive descaling contract, (c) Root barrier installation if tree roots found."
  - Cost estimate and vendor quotes auto-generated
  - RWA can approve preventive action to avoid future emergency calls

**STEP 7: PMC Portfolio Analytics**
- **PMC dashboard tracks:**
  - Sewage incident frequency by society (target: <1 per 100 units per quarter)
  - Recurrence rates: which societies have recurring sewage issues (may indicate older infrastructure)
  - Vendor performance: plumber response time, first-fix rate (not returning for same issue)
- **PMC insight:** If >30% of portfolio societies report sewage issues in monsoon season, PMC can recommend portfolio-wide: "Pre-position sandbags and chemical treatments before monsoon. Ensure all drains are cleared. Request municipal to inspect main sewer lines in this zone."

**Governance:** Platform marks health-risk incidents; system auto-escalates to PMC. RWA cannot suppress escalation. PMC reviews patterns and escalates to municipal if needed.

---

## 3) LIFT BREAKDOWN

### As-Is Incident Flow: Lift Breakdown
1. Resident notices lift not working / stops mid-floor; posts in WhatsApp
2. If trapped, people call guards and vendors directly with no formal protocol
3. Security guard reaches first, reassures residents, but no logged first-response
4. RWA calls elevator vendor informally
5. No formal SLA or dispatch record
6. Vendor repairs/rescues when arrives; no formal documentation
7. RWA informs residents lift is back, no transparent status tracking
8. If lift fails again, repair history is scattered

### To-Be Incident Flow: Lift Breakdown (Federated)

**STEP 1: DETECTION & CRITICAL ALERT**
- **Who detects:** Resident, guard, or automatic sensor (lift stopped >2 minutes with no movement)
- **Platform action:**
  - Creates incident ID (LB-2024-05-001236) with CRITICAL tag (red alert across entire system)
  - Immediate parallel alerts: RWA, FM, Security Chief, PMC emergency team, Pre-assigned elevator vendor
  - Alert message: "[Lift ID] is stuck / not responding. Tower [X], Floor [Y]. [N] passengers possibly inside (if sensor data available). Emergency responders: See app for action checklist."
  - Geo-location and incident details auto-populated (from building database)
  - SLA clock starts: Response time target 15 minutes, passenger release target 20 minutes, restoration target 2 hours
- **Critical governance:** Platform enforces response protocol. No delays due to "trying to reach someone."

**STEP 2: IMMEDIATE RESPONSE (First 15 minutes)**
- **Security guard action (from app checklist):**
  - (a) Go to lift area, assess situation (people inside? distress?)
  - (b) Try to calm residents, confirm approximate occupancy if possible
  - (c) Check lift status panel for error codes
  - (d) Attempt soft restart (if training permits): stop button, wait 30 seconds, start button
  - (e) Log actions in app in real-time (time of arrival, observations, actions attempted)
  - IF (passengers report distress or difficulty breathing) → immediately call emergency services (fire department rescue) via app-suggested contact
  - Guard logs: "Passengers reported [situation]. Fire department called."
- **Elevator vendor action:**
  - Auto-receives dispatch alert with incident ID and location
  - Vendor must respond in app: (a) Accepting / Already en route / Unavailable
  - Vendor SLA: Acceptance within 5 minutes, arrival on site within 15 minutes
  - IF (primary vendor unavailable) → system auto-routes to secondary vendor on pre-approved list
  - If secondary also unavailable, escalates to PMC emergency team who contacts municipal fire department
- **RWA/FM action:**
  - Receive alert, acknowledge in app
  - Monitor incident status in real-time
  - Prepare building lobby for possible passenger exit/assistance if needed
  - Do NOT block lift area or restrict fire department access if called

**STEP 3: RESCUE & SAFE RELEASE**
- **Elevator vendor priority:** IF (passengers trapped) THEN rescue is priority #1, repair is secondary
- **Vendor actions:**
  - Reaches lift, enters car via emergency access or uses rescue tools
  - Assesses passenger condition: any injuries? medical needs?
  - Guides passengers to exit safely (some lifts require manual operation for stuck doors)
  - Documents: number of passengers, any injuries/medical issues, passenger names/contacts for follow-up
  - If medical assistance needed, alerts FM who calls ambulance
- **Platform tracking:** Records (a) time to response, (b) time to passenger release, (c) time to all passengers safe, (d) any injuries, (e) any medical interventions
- **Critical SLA metrics:**
  - Response time: <15 min (else 10% penalty + incident escalated to PMC/municipal)
  - Passenger release: <20 min from incident detection (else contractual penalty)
  - No injuries: <1 per 500 incidents (if exceeded, safety audit triggered)

**STEP 4: REPAIR & ROOT CAUSE ANALYSIS**
- **Vendor performs:**
  - Diagnostic: Why did lift fail? (a) power loss, (b) mechanical fault, (c) door obstruction, (d) control circuit error, (e) cable issue
  - Repair: Fix identified issue
  - Testing: Run lift empty 10 cycles without issue, then loaded 5 cycles with FM + staff inside
  - Documentation: Photos of failed component, repair work, test results
- **Platform tracking:** Records repair time, parts used, vendor labor hours (for cost tracking)
- **Closure requirements:**
  - Vendor sign-off: "Lift is safe and operational"
  - FM sign-off: "I personally tested lift and it operates safely"
  - Independent 3rd-party validation: Annual lift audit is due anyway; if audit date is within 30 days of major repair, FM can request auditor to do unscheduled validation immediately (for complex repairs >₹50k)
  - Only after all 3 sign-offs can incident close

**STEP 5: VERIFICATION & TESTING**
- **Facility Manager performs:**
  - Walk through lift car visually (no obstacles, door closing properly)
  - Test lift response (press buttons, lift moves, doors open/close, emergency stop works)
  - Test at least twice on different days to confirm issue doesn't recur
- **Resident communication:**
  - All building residents receive message: "Lift [ID] is back in service as of [time/date]. Thank you for your patience."
  - Residents can resume normal lift usage with confidence

**STEP 6: PMC PORTFOLIO MANAGEMENT**
- **PMC lift dashboard tracks:**
  - Mean-time-between-failures (MTBF) by vendor across all societies (target: >2000 hours)
  - Response time SLA compliance by vendor
  - Repeat failures: if same lift breaks >2x in 12 months, flag for replacement (likely reaching end of life)
  - Lift downtime trends: if particular lift model has >3 incidents in 24 months, PMC recommends replacement
- **PMC actions:**
  - If vendor SLA compliance falls <95%, PMC issues warning: "Vendor performance degrading. Consider replacement."
  - If vendor SLA compliance falls <90%, PMC can remove from pre-approved vendor list, forcing societies to find alternative
  - If >30% of portfolio lifts are >25 years old, PMC can negotiate bulk replacement program at PMC-negotiated rates (cost savings for all societies)

**STEP 7: INSIGHT & PREVENTION**
- **Society receives recommendation:**
  - If lift breakdowns increase seasonally (e.g., summer = more failures), recommend preventive servicing in off-season
  - If specific lift model has high failure rate, recommend budget for replacement

**Governance:** Platform sets critical response SLA (15 min response, 20 min release). Vendor contractually bound. PMC monitors vendor performance. If response SLA missed, incident auto-escalates to PMC + municipal emergency authority. No RWA can "let it slide" due to vendor pressure.

---

## 4) POWER OUTAGE AFFECTING COMMON SERVICES

### As-Is Incident Flow: Power Outage
1. Residents notice lights, pumps, CCTV, lifts not working; post in WhatsApp
2. Security staff check if backup is running
3. FM calls electrician, inverter operator, or utility contact informally
4. Guessing whether issue is internal or external
5. Society fixes when possible; no formal outage record
6. Residents told verbally power is back, no timeline or root cause

### To-Be Incident Flow: Power Outage (Federated)

**STEP 1: DETECTION & IMPACT ASSESSMENT**
- **Detection sources:**
  - (a) Resident report via app ("No power in my block since 8:15 AM")
  - (b) IoT power meter detects zero incoming voltage from utility
  - (c) CCTV system goes offline (automated health check fails)
  - (d) Lift shuts down (emergency power didn't activate—alerts guard and FM)
- **Platform action:**
  - Creates incident ID (PO-2024-05-001237)
  - Automatically detects scope: (a) Which zones/towers affected, (b) Which critical services are impacted (lifts, pumps, CCTV, lights, guest WiFi)
  - Severity classification: IF (lifts affected) THEN RED; IF (water supply affected—pumps down) THEN ORANGE; IF (CCTV only) THEN YELLOW
  - Root cause diagnostic rule:
    - IF (incoming utility voltage = 0V) → External utility outage
    - IF (incoming voltage normal BUT internal breaker tripped) → Internal electrical failure
    - IF (inverter mode, battery SOC dropping) → Battery-backed, partial outage
    - IF (generator fuel low) → Need generator fuel refill
  - Platform suggests root cause with confidence level; FM confirms or overrides

**STEP 2: TRIAGE (Root Cause)**
- **If Internal:**
  - FM locates electrical panel, checks breaker status
  - If breaker is tripped, resets it (if FM trained; else calls electrician)
  - If breaker trips again immediately, electrical fault suspected → call electrician
  - Platform tracks: time to diagnose, corrective action, time to restoration
- **If External (Utility):**
  - System auto-checks: Does electricity provider have outage data feed available?
  - IF (yes) → System queries: Is [building address] in known outage zone? What's estimated restoration time?
  - IF (no feed available) → Manual escalation to utility company
  - Platform auto-generates complaint to electricity provider: incident ID, outage duration so far, affected building/address
  - Complaint routed via municipal integration API if available

**STEP 3: BACKUP SYSTEM ACTIVATION**
- **Inverter-backed systems:**
  - Platform monitors inverter state of charge (SOC) in real-time via IoT sensor
  - IF (SOC >50%) → Inverter can sustain critical loads (lights, fans, elevators emergency mode) for 2-4 hours
  - FM notifies residents: "Backup power is active. Expected restoration: [ETA from utility or estimated duration]"
  - IF (SOC drops below 20%) → FM activates generator
  - Platform provides generator activation checklist: (a) Check fuel level, (b) Check exhaust vent is clear, (c) Start generator, (d) Switch to generator mode
- **Generator activation:**
  - FM confirms in app: "Generator activated at [time]"
  - Platform tracks: generator uptime, fuel consumption, when switched back to grid power
  - Safety alert: If generator runs >4 hours, remind FM to monitor fuel and refill if needed
  - If generator fails to start, FM escalates to electrician via app (SLA: electrician response <1 hour for emergency)

**STEP 4: RESIDENT COMMUNICATION**
- **Outage timeline visible to all residents:**
  - Push notification: "Power outage detected in your zone. Cause: [External utility / Internal fault / Backup active]. Status: [Investigating / Fixed / Generator active]. ETA restoration: [time]"
  - Updates every 15-30 minutes while outage is ongoing
  - Example: "Updated at 9:45 AM—Utility outage confirmed in [Zone]. Electricity company ETA: 11:30 AM. Your backup power is active."
- **Critical service alerts:**
  - If water pumps are off, residents get specific alert: "Water supply will be down for ~3 hours. Use backup storage. We'll notify when restored."
  - If lifts on backup, alert: "Lifts operating on backup power. Some may be slower. Use stairs if possible."
  - If CCTV down, alert: "Security cameras offline during outage. Security staff on patrol."

**STEP 5: RESTORATION & VERIFICATION**
- **When utility power is restored:**
  - IoT sensor detects power restoration
  - Platform auto-confirms: Incoming voltage stable for 5 continuous minutes (prevents false restoration alert)
  - FM or system auto-switches from generator to grid power
  - Platform auto-tests: (a) All lights on? (b) Lifts responding? (c) CCTV cameras online? (d) Water pumps activated?
  - IF (any system not responding) → FM investigates (might need manual reset)
- **Closure verification:**
  - FM confirms all systems operational before marking incident closed
  - Platform calculates: Total outage duration, peak load impact, backup system performance, fuel consumed
- **Resident notification:** "Power is fully restored. All systems operational. Thank you for your patience."

**STEP 6: UTILITY ESCALATION (If External)**
- **PMC action (on auto-escalation from platform):**
  - Receives alert: "[N] societies in Zone X report power outage from [time] to [time]"
  - PMC can file coordinated complaint to electricity provider: Evidence from multiple societies + impact details
  - PMC maintains SLA with electricity provider: (1) Acknowledgment within 1 hour, (2) ETA for restoration within 2 hours, (3) Root cause report within 24 hours
  - If electricity provider misses SLA, PMC escalates to municipal commissioner or regulatory authority
- **Governance:** Each society reports outage; platform aggregates. PMC escalates if pattern emerges (e.g., outages >2x per month in same zone = systemic issue).

**STEP 7: PORTFOLIO ANALYTICS**
- **PMC dashboard tracks:**
  - Outage frequency by zone (target: <1 per quarter per zone)
  - Utility company performance: SLA compliance, average restoration time by zone
  - Society backup system performance: inverter reliability, generator availability
  - If particular zone has recurring outages, PMC can escalate to electricity regulator or municipal commissioner

**STEP 8: COST & RECOVERY**
- **Cost tracking:**
  - If outage caused damage (e.g., generator fuel cost, electrician callout), platform logs for claim
  - If multiple outages in billing period, society can file complaint to electricity provider for service disruption compensation (some jurisdictions allow)
  - Platform tracks and presents evidence for compensation claim

**Governance:** Platform diagnoses root cause, routes escalation to utility if external. RWA not responsible for utility outage but must activate backup systems per checklist. PMC monitors utility SLA and escalates if service is poor.

---

## 5) GARBAGE OVERFLOW

### As-Is Incident Flow: Garbage Overflow
1. Resident notices garbage not collected; posts photos in WhatsApp
2. Complaint not tracked formally
3. RWA or manager calls waste vendor directly
4. No tracking of whether issue is vendor no-show, internal handling, or capacity
5. Residents complain until area cleaned
6. No history of repeated overflow at same location

### To-Be Incident Flow: Garbage Overflow (Federated)

**STEP 1: DETECTION & REPORTING**
- **Who reports:** Resident, guard, or housekeeping supervisor
- **What they provide:** Location (which bin area, which zone), type of overflow (overflowing bin / spilled garbage / foul odor from not being picked up)
- **Platform action:**
  - Creates incident ID (GO-2024-05-001238)
  - Classifies as SANITATION issue (may impact health)
  - Geo-tags bin location
  - Alerts: RWA, FM, Housekeeping Supervisor, Waste Vendor (if available)

**STEP 2: IMMEDIATE RESPONSE (CLEANUP)**
- **Housekeeping supervisor action:**
  - Receives task: "Clean up overflow at Bin Area C"
  - SLA: Start cleanup within 1 hour, complete within 3 hours
  - Actions: (a) Clear overflow garbage into new bags, (b) Clean bin area (sweep, wash), (c) Disinfect area, (d) Take photo of cleaned area
  - Platform tracks: time in, time out, materials used
- **Parallel task: Waste vendor pickup**
  - Assigned to: Waste vendor (from pre-approved list)
  - Task: Pick up overflow + regular collection
  - SLA: Arrive within scheduled pickup window (e.g., daily morning pickup 6-7 AM) or within 2 hours of overflow alert
  - Vendor provides: pickup time, weight/volume collected, photo of collected garbage, GPS-verified location

**STEP 3: TRIAGE (Root Cause)**
- **FM investigates: Why did overflow happen?**
  - (a) Vendor missed scheduled pickup (no-show)
  - (b) Event in society generated extra garbage (party, festival, construction)
  - (c) Collection bin capacity insufficient (too many residents, bin needs upgrade)
  - (d) Municipal collection delayed (city-side waste pickup from society bin to municipal facility)
  - (e) Bin defect (overflowing due to damage, not capacity)
- **Each cause triggers different remediation:**
  - (a) Vendor penalty: Mark SLA breach, calculate 5% fine, flag in vendor scorecard
  - (b) Temporary extra pickup: Arrange additional collection until event ends (cost approved by RWA if temporary, or budget item if event recurring)
  - (c) Bin upgrade: Estimate cost, seek RWA approval, budget for larger bins
  - (d) Escalate to PMC + municipal waste authority: File complaint if municipal collection is chronically delayed
  - (e) Maintenance task: Schedule bin repair or replacement

**STEP 4: VENDOR PERFORMANCE TRACKING**
- **Platform auto-tracks:**
  - Scheduled pickup time vs. actual pickup time
  - Photos: before overflow, after collection
  - Weight/volume collected (if scale available at bin)
  - Vendor response time (alert received to pickup completed)
- **SLA metrics:**
  - On-time pickup: <1% of pickups can be >30 min late (target: >99% on-time)
  - IF (pickup missed entirely) → 20% fine, vendor flagged for possible replacement
  - IF (vendor arrives late but before overflow occurs) → no penalty, but logged
  - IF (3+ missed pickups in 90 days) → vendor recommended for replacement to RWA

**STEP 5: VERIFICATION & CLOSURE**
- **Closure requirements:**
  - Housekeeping: Area is cleaned and disinfected (FM confirms via photo)
  - Vendor: Overflow waste is collected and removed from premises (vendor provides pickup proof)
  - Both tasks complete → incident can close
- **Resident feedback:**
  - Resident who reported receives message: "Garbage overflow resolved. Area cleaned. Thank you for your report."
  - Question: "Did we clean up satisfactorily?" Feedback 1-5 stars
  - Low ratings (<3 stars) auto-trigger FM review and re-work if needed

**STEP 6: ROOT CAUSE REMEDIATION**
- **If recurring (>2 in 30 days):**
  - System alerts RWA: "Garbage overflow reported 3x in April. This is unusual."
  - RWA reviews root cause: Is it vendor performance issue or capacity issue?
  - If vendor: Replace vendor after 3+ breaches
  - If capacity: Approve additional bin or more frequent pickup (cost budget item)
- **If event-driven (e.g., annual festival):**
  - RWA can create recurring task: "Festival week = arrange 2x garbage pickup on [dates]"
  - Platform auto-assigns extra pickup each year during festival week

**STEP 7: PMC PORTFOLIO ANALYTICS**
- **PMC dashboard tracks:**
  - Overflow incident frequency by society (target: <0.5 per month per 100 units)
  - Waste vendor performance: on-time rate, overflow incident rate, cleanliness rating across all societies
  - Best-performing vendors: PMC can negotiate bulk rates for all societies using top-performing vendors
  - If particular vendor has <95% on-time rate, PMC recommends replacement to all societies using them
- **PMC insights:**
  - If >20% of portfolio societies use same waste vendor and have recurring issues, PMC can escalate to vendor management company: "Performance is declining. Consider replacing or improving service."

**STEP 8: RESIDENT EXPERIENCE & SUSTAINABILITY**
- **Feedback aggregation:**
  - Platform shows resident satisfaction with garbage collection services by vendor
  - If vendor rating is low across multiple societies, PMC investigates: operational issue, capacity issue, or poor vendor?
- **Recommendation to societies:**
  - "Your waste vendor has improved on-time pickup from 92% to 98% in last quarter. Recognized for good performance."
  - OR "Your waste vendor is underperforming (87% on-time) compared to portfolio average (97%). Recommend replacement discussion with RWA."

**Governance:** RWA controls vendor selection; platform tracks SLA. If vendor SLA breaches exceed threshold (e.g., 3 misses in 90 days), RWA can remove. PMC monitors portfolio vendor performance and recommends replacements.

---

## 6) FIRE SAFETY NON-COMPLIANCE

### As-Is Incident Flow: Fire Safety Non-Compliance
1. Committee member or resident notices expired fire extinguisher or due safety certificate
2. Reminders handled manually and often too late
3. RWA calls vendor when issue is already overdue
4. Documents stored in different folders or chat messages
5. No automatic reminder or compliance history

### To-Be Incident Flow: Fire Safety Non-Compliance (Federated)

**STEP 1: COMPLIANCE CALENDAR AUTOMATION**
- **Platform maintains calendar for each society:**
  - Fire extinguisher servicing: Annual (every 12 months from last service date)
  - Fire safety audit: Annual (regulatory requirement)
  - Emergency light battery replacement: 6-monthly
  - Exit signage inspection: Quarterly
  - Fire hose testing: Annual
  - Fire alarm system testing: Quarterly
- **Each item auto-generates alerts:**
  - 60 days before due: Alert to RWA ("Fire extinguisher servicing due in 60 days—schedule vendor now")
  - 30 days before due: Orange alert ("30 days remaining—service is overdue if not scheduled!")
  - On due date: Red alert + escalate to PMC ("Fire extinguisher service is OVERDUE. Must complete within 7 days or face regulatory violation.")
  - 7 days after due: Auto-escalate to municipal fire department (if configured): "Society [X] has overdue fire safety certification. Regulatory inspection may be triggered."

**STEP 2: VENDOR ASSIGNMENT & JOB CARD**
- **RWA selects vendor from pre-approved fire safety vendor list:**
  - List shows: vendor name, past compliance record (% of jobs completed on-time), cost for each service type
  - RWA assigns vendor; system creates job card with: (a) service type (extinguisher servicing), (b) exact extinguishers to service (list provided), (c) deadline (must complete before due date), (d) required proof-of-completion (service tag photos, test certificate with vendor stamp)
  - Vendor receives job card mobile alert
  - Vendor SLA: Acknowledge within 24 hours, complete before deadline, upload proof within 2 days

**STEP 3: VENDOR EXECUTION & PROOF**
- **Vendor performs service:**
  - Services all listed extinguishers (e.g., 15 extinguishers across society)
  - For each extinguisher: Tests pressure, refills if needed, applies service tag with date + vendor stamp
  - Takes photos: before/after with QR code showing incident ID (for validation)
- **Vendor uploads to Samriddhi:**
  - (a) Service certificate (signed and stamped) showing: extinguishers serviced, service dates, next due date, vendor name + credentials
  - (b) Photo gallery: each extinguisher with service tag visible
  - (c) Any defects found (e.g., "Extinguisher X found corroded—recommend replacement")
- **Platform action:**
  - Validates completeness: All required extinguishers serviced? All photos present? Certificate signed?
  - IF (incomplete) → Automatically rejects with message: "Service certificate missing details. Please resubmit [specific item]."
  - IF (complete) → Marks as "Completed" and updates compliance calendar: "Fire extinguisher service completed on [date]. Next due: [+12 months]"

**STEP 4: RWA VERIFICATION & APPROVAL**
- **RWA reviews uploaded proof:**
  - Checks: Service certificate is legible? Extinguishers look properly serviced in photos? Any defects noted?
  - Approves: "Verified—all extinguishers properly serviced. Compliance current."
  - Or rejects: "Certificate is unclear—vendor to provide clearer photo of certificate."
- **Closure:**
  - Once RWA approves, compliance item is marked CURRENT in calendar
  - Platform auto-generates: "Fire extinguisher compliance VERIFIED on [date]. Next service due [date]. Audit-ready."

**STEP 5: AUDIT-READY DOCUMENTATION**
- **For each compliance item, platform maintains:**
  - Service date + completion date
  - Service provider name + credentials (vendor registration number, license details)
  - Service certificate (immutable digital copy)
  - Photo evidence (before/after, QR-code validated timestamps)
  - Verification sign-off (RWA approval + timestamp)
- **One-click audit pack generation:**
  - Regulatory inspector or insurance auditor can access via secure portal: "Download fire safety compliance pack for [Society X]"
  - Pack includes: Compliance calendar showing all items current/overdue, service certificates in chronological order, photo galleries, verification logs
  - No scrambling for documents; inspector sees complete record in 5 minutes
  - If any item is overdue, pack clearly shows: "Item X overdue since [date]. Corrective action plan: [RWA-provided plan]"

**STEP 6: DEFECT TRACKING & REMEDIATION**
- **If vendor reports defect (e.g., "Extinguisher X corroded, recommend replacement"):**
  - Platform creates task: "Review extinguisher replacement needs"
  - RWA receives cost estimate for replacement
  - RWA approves budget for replacement
  - New incident created: Replacement scheduled, vendor assigned, completion tracked
  - Compliance calendar updated: Old extinguisher marked "Removed", new one added with new service due date

**STEP 7: PMC COMPLIANCE OVERSIGHT**
- **PMC dashboard shows portfolio-wide compliance status:**
  - Fire safety: % of societies with current fire extinguisher service (target: 100%)
  - Lift maintenance: % of societies with current lift audits (target: 100%)
  - Electrical safety: % of societies with current electrical audits (target: 100%)
  - If any society falls <100% (item overdue), society is flagged red: "Action required."
- **PMC escalation:**
  - If >5% of portfolio is non-compliant, PMC escalates to municipal fire department: "Multiple societies in our portfolio have overdue fire safety compliance. Request coordinated inspection."
  - PMC can also coordinate bulk fire safety audits: Negotiate with external auditors to audit all PMC societies at discounted rate, saving money for each society
- **Regulatory reporting:**
  - If PMC operates under municipal oversight, PMC can auto-generate compliance report for municipal commissioner: "Fire safety compliance status across portfolio: 248 of 250 societies current (99.2%)."

**STEP 8: GOVERNANCE & DELEGATION**
- **Society configuration:**
  - RWA decides: Do I want email reminder or SMS reminder (or both) for upcoming deadlines?
  - RWA decides: Can FM approve compliance items, or must RWA approve all?
  - RWA decides: Which compliance items are critical (fire safety), which can be delegated to FM (electrical testing)?
- **PMC oversight:**
  - PMC can see: which societies have non-compliant items, how long they've been overdue, what's the remediation plan
  - PMC cannot force society to take action, but PMC can escalate to regulatory bodies if non-compliance is severe or chronic

**Governance:** Platform auto-reminds and auto-escalates to PMC if overdue. RWA responsible for scheduling vendor and verifying completion. PMC ensures portfolio-wide compliance and escalates to regulatory bodies if systemic non-compliance.

---

## 7) WATER TANK CONTAMINATION

### As-Is Incident Flow: Water Tank Contamination
1. Resident notices smell, color, or taste issues; posts concern in group
2. Facility team checks manually or calls cleaning vendor
3. Residents continue using water without clear advisory
4. No formal testing record or structured closure

### To-Be Incident Flow: Water Tank Contamination (Federated)

**STEP 1: DETECTION & HEALTH ALERT**
- **Who reports:** Resident noticing taste/smell/color anomaly, or automatic water quality sensor (if deployed)
- **Platform action:**
  - Creates incident ID (WTC-2024-05-001239)
  - Auto-classifies as HEALTH-RISK (potential contamination)
  - Auto-alerts: RWA, FM, PMC health officer, Facility Manager
  - Severity: IF (multiple residents report taste/smell) THEN RED; IF (visible discoloration) THEN RED; IF (single resident with minor taste) THEN YELLOW
  - IF (health-risk) → triggers immediate resident advisory option
- **Critical governance:** RWA can issue resident advisory within 5 minutes using system template

**STEP 2: IMMEDIATE RESIDENT ADVISORY**
- **RWA selects advisory template:**
  - Option 1: "Do not consume tap water until testing complete. Use stored/bottled water for drinking/cooking."
  - Option 2: "Boil water before consumption. Testing underway."
  - Option 3: "Do not use tap water for drinking. Showering/flushing toilets OK. Testing underway."
- **Platform auto-pushes:**
  - App notification (instant)
  - SMS to all residents in affected zones
  - Building PA announcement (if available) or physical notice posted at all water outlets
  - Advisory duration: "Active until [date/time when testing clears issue]"
- **Critical governance:** Advisory stops residents from consuming contaminated water immediately, without waiting for formal diagnosis.

**STEP 3: WATER QUALITY TESTING**
- **FM action:**
  - Contacts certified water quality lab from pre-approved vendor list
  - Collects water sample from multiple tank outlet points (different zones/floors)
  - Lab collects sample or visits site to collect
  - SLA: Lab must test within 24 hours, results within 48 hours
  - Test checks: Bacterial contamination (e.g., E. coli), TDS (Total Dissolved Solids), pH, chlorine level, visual clarity
- **Platform tracks:**
  - Sample collection time
  - Lab analysis time
  - Test results (immutable record)
- **Results:**
  - IF (test shows "Safe—all parameters normal") → advisory can be lifted, tank is cleared for use
  - IF (test shows contamination) → proceed to Step 4 (cleaning + re-testing)
  - IF (contamination is in municipal supply, not tank) → escalate to PMC + municipal water authority

**STEP 4: TANK CLEANING & RE-TESTING**
- **If tank cleaning needed:**
  - FM assigns approved water tank cleaning vendor
  - Vendor SLA: Start within 24 hours, complete within 48 hours
  - Vendor actions: Drain tank, scrub interior, disinfect, refill
  - Vendor uploads: before photos, cleaning process, after photos, disinfection chemicals used
  - Cost: typically ₹5k-15k; RWA approves if cost >budget threshold
- **Re-testing:**
  - After cleaning, another water sample is collected
  - Lab tests again (SLA: 24-48 hours)
  - IF (results show "Safe") → tank is cleared, advisory lifted
  - IF (contamination persists) → investigate root cause: Is tank damaged? Is municipal supply contaminated?

**STEP 5: ROOT CAUSE ANALYSIS & ESCALATION**
- **Root cause determination:**
  - Contamination found in tank after cleaning? → Investigate: (a) Structural cracks? (b) Algae growth? (c) Biofilm inside?
  - Each cause triggers: (a) → tank repair/replacement, (b) & (c) → UV treatment system or chemical dosing system installation
- **If contamination is municipal supply-related:**
  - FM escalates to PMC via app: "Water contamination detected. Testing shows [contaminant]. Likely cause: municipal supply. Please escalate to municipal water authority."
  - PMC review: Are other societies in area reporting similar contamination? Is this area-wide?
  - IF (yes, multiple societies) → PMC files coordinated complaint to municipal water authority with evidence from all affected societies
  - PMC escalation SLA: Within 2 hours of escalation request, PMC either escalates to municipal or confirms issue is internal to society only

**STEP 6: PREVENTIVE MEASURES**
- **FM recommendation to RWA:**
  - "Tank has been contaminated once. To prevent recurrence, recommend: (a) Annual tank inspection/cleaning (not just emergency response), (b) Install UV water treatment system, (c) Install chlorine dosing system"
  - RWA budgets for preventive service
  - Platform creates recurring task: "Annual water tank inspection—schedule for [month]"
- **Recurring contamination alert:**
  - IF (tank contamination >1x in 12 months) → RWA receives alert: "Your tank has been contaminated [N] times. This is abnormal. Root cause must be investigated and fixed. Recommend independent audit of tank structure and water supply."

**STEP 7: EVIDENCE PACK FOR INSURANCE/CLAIMS**
- **Platform generates water safety evidence pack:**
  - Contamination report: date, contaminant found, severity
  - Testing results: lab reports (immutable)
  - Resident advisory issued: timestamp, advisory text, residents notified count
  - Remediation actions: cleaning date, vendor, costs
  - Re-testing results: "Tank cleared safe for use"
  - Root cause analysis: if identified, documented
  - Timeline: contamination detection to full resolution
- **Use case:**
  - If resident suffered health issue during contamination period, family can file insurance claim with complete evidence pack
  - If society suffered reputation damage, evidence pack shows rapid response and resolution
  - If municipal supply was cause, evidence pack supports claim to municipal authority for compensation

**STEP 8: PMC WATER QUALITY PORTFOLIO TRACKING**
- **PMC dashboard shows:**
  - Contamination incidents by society (target: <1 per year)
  - Root causes: % due to tank issues vs. municipal supply issues
  - If >30% of portfolio societies report contamination in same period → area-wide municipal supply issue suspected
  - PMC can escalate to municipal water regulator or public health authority

**Governance:** RWA can issue health advisory immediately (no waiting for testing). FM manages testing/cleaning. PMC monitors patterns and escalates to municipal if area-wide issue. Platform ensures immutability of test results for audit/claim purposes.

---

## 8) CCTV OUTAGE OR SECURITY INCIDENT

### As-Is Incident Flow: CCTV Outage
1. Guard or resident notices camera not working; shares informally
2. IT or security vendor contacted directly
3. No clear record of downtime or repair time
4. If theft happens, evidence is incomplete

### To-Be Incident Flow: CCTV Outage (Federated)

**STEP 1: DETECTION & COVERAGE GAP ALERT**
- **Detection sources:**
  - (a) Security staff reviewing feed notice gap
  - (b) CCTV system health check fails (automated ping to camera)
  - (c) Resident reports camera appears offline (no light indicator)
  - (d) Incident linked detection: "Security incident (theft/trespassing) occurred during [time period] in [zone]—check if CCTV was recording"
- **Platform action:**
  - Creates incident ID (CCTV-2024-05-001240)
  - Determines scope: Which camera(s) down? Which zone(s) covered by that camera?
  - Alerts: Security supervisor, FM, RWA
  - Calculates security gap: "Camera Z in Entry Gate B is offline. This camera covers entry gate. From [time] to now, entry activity is not recorded."
  - IF (security gap exists >30 min) → Alert escalates to RWA: "Security coverage gap >30 min. Risk: theft/unauthorized entry not captured."

**STEP 2: IMMEDIATE RESPONSE**
- **Security supervisor action:**
  - Receives alert: "Camera Z offline since [time]"
  - Checks: Is it a network issue, power issue, or camera defect?
  - Tries basic troubleshooting: Restart PoE switch (if applicable), check cable connections
  - Logs actions in app with timestamps
  - IF (camera comes back online) → incident resolves
  - IF (still offline after troubleshooting) → calls IT/CCTV vendor for repair
- **Vendor action:**
  - Receives repair alert via app: Camera Z offline, zone Entry Gate B
  - Vendor SLA: Acknowledge within 1 hour, arrive on site within 4 hours, resolve within 8 hours
  - IF (vendor unavailable) → system routes to secondary vendor on pre-approved list

**STEP 3: REPAIR & RESTORATION**
- **Vendor performs:**
  - Diagnoses: power cable damage, PoE issue, camera sensor failure, or network configuration problem
  - Repairs issue (replace cable, reset network, replace camera, etc.)
  - Tests: camera comes online, feed is transmitting, image quality is acceptable
  - Uploads: diagnosis, repair actions, test results
- **Platform tracking:**
  - Records: outage start time, repair arrival time, resolution time, total downtime duration
  - Calculates SLA compliance: <4 hours arrival → on-time; 4-8 hours → late; >8 hours → severely late
  - SLA penalty: <1 hour late = 2%, 1-4 hours = 5%, >4 hours = 10% of vendor fee

**STEP 4: VERIFICATION & CLOSURE**
- **Security supervisor verifies:**
  - Camera is recording live feed (can see real-time image on monitor)
  - Storage system is capturing and saving footage
  - Image quality is acceptable (not blurry, proper zoom/focus)
- **Platform action:**
  - Marks incident closed with: downtime duration, root cause, repair time, vendor name, SLA compliance (on-time / late)

**STEP 5: SECURITY INCIDENT LINKAGE**
- **IF (security incident occurred during CCTV gap):**
  - Platform allows tagging: "[Theft incident during 2:15-2:45 PM in Zone A] + [CCTV Camera A outage 2:00-3:30 PM]"
  - Incident notes: "Security gap—potential evidence loss"
  - For police report: "Theft occurred. CCTV was offline due to equipment failure [incident ID CCTV-001240]. Unable to capture perpetrator images."
  - For insurance claim: Evidence pack shows (a) theft claim, (b) CCTV downtime report, (c) vendor repair history proving "equipment failure, not negligence"
- **Governance:** Linking incidents proves "reasonable care taken despite equipment failure." Insurance may cover loss without penalizing society for inadequate security.

**STEP 6: VENDOR PERFORMANCE TRACKING**
- **Platform maintains vendor scorecard for security contractors:**
  - Uptime rate: % of time system is operational (target: >99%)
  - Response time compliance: % of calls answered within SLA (target: >95%)
  - Repeat failures: same camera failing >2x in 6 months = equipment quality issue or installation issue
  - Resident satisfaction: if residents report security concerns due to CCTV gaps, that's flagged

**STEP 7: PMC PORTFOLIO CCTV MANAGEMENT**
- **PMC security dashboard shows:**
  - Portfolio-wide CCTV uptime (target: >99.5%)
  - Cameras with recurring failures (>3 outages in 12 months = recommend replacement)
  - Vendor SLA compliance by contractor (response time, repair time, downtime prevention)
  - If vendor's portfolio-wide uptime <98%, PMC recommends replacement
  - PMC can negotiate bulk CCTV maintenance contracts: all societies use same vendor for better rates
  - PMC can also recommend: "Cameras >5 years old have higher failure rates. Budget for bulk replacement."

**STEP 8: INFRASTRUCTURE PLANNING**
- **RWA insight from data:**
  - "Your CCTV system had [N] outages this year. Root causes: [power issues / network issues / camera defects]"
  - Recommendation: "Network issues—consider redundant network connection (backup ISP). Power issues—install UPS backup. Camera defects—schedule equipment replacement."
  - Budget planning: "Annual CCTV maintenance cost: ₹[X]. Equipment replacement needed in 3 years: estimated cost ₹[Y]."

**Governance:** Vendors have SLA for uptime and repair time. PMC monitors portfolio-wide vendor performance. If outages impact security, platform links with security incidents to prove diligence.

---

## 9) STRAY ANIMAL INTRUSION

### As-Is Incident Flow: Stray Animal Intrusion
1. Residents see dogs, cattle, or animals entering premises; complain in WhatsApp
2. Guards try to manage physically
3. RWA may call local animal control informally
4. No history of repeat incidents or response effectiveness

### To-Be Incident Flow: Stray Animal Intrusion (Federated)

**STEP 1: DETECTION & ALERT**
- **Who reports:** Resident, guard, or CCTV/perimeter sensor
- **What they provide:** Animal type (dog / cattle / wild animal), location (entry point, zone), number of animals, any resident interaction
- **Platform action:**
  - Creates incident ID (SAI-2024-05-001241)
  - Classifies as SAFETY/NUISANCE issue
  - Severity rule: IF (animal is aggressive / resident was threatened) THEN RED (safety issue); ELSE YELLOW (nuisance)
  - Alerts: Security supervisor, FM, RWA
  - Provides response checklist based on animal type: (e.g., "Stray dog: Secure children, avoid aggression, contact municipal animal control")

**STEP 2: IMMEDIATE SECURITY RESPONSE**
- **Security supervisor receives protocol:**
  - (a) Assess threat: Is animal aggressive? Is any resident at risk?
  - (b) Containment: Prevent animal from entering residential areas (close gates, herd toward exit)
  - (c) Resident safety: Alert residents to avoid animal, keep children indoors
  - (d) Documentation: Take photo/video of animal, note entry point (where did it get in?)
  - (e) Escalation: IF (animal is aggressive or won't leave) → Contact municipal animal control immediately
- **Logging in app:**
  - Guard logs: Animal type, behavior (calm / aggressive), residents affected, actions taken, time arrived, time animal left
  - Photo/video evidence uploaded

**STEP 3: MUNICIPAL ANIMAL CONTROL ESCALATION**
- **Trigger for escalation:**
  - IF (animal is aggressive or poses danger to residents) → Immediate call to municipal animal control (phone + app-routed alert)
  - IF (animal remains on premises >30 min) → Escalate to PMC
  - IF (resident was injured or threatened) → Medical response + incident escalation
- **Platform action:**
  - Auto-generates escalation message to municipal animal control with: (a) animal description, (b) location/address, (c) incident severity, (d) photo evidence
  - Routes message via integration if available, else generates formatted email with contact recommendations
  - Tracks response time: municipal animal control should acknowledge within 1 hour, arrive within 2 hours

**STEP 4: VERIFICATION & CLOSURE**
- **Incident closes when:**
  - Animal has left premises, OR
  - Municipal animal control has captured/removed animal
- **Platform records:**
  - Resolution method: (a) Animal left on its own, (b) Municipal control captured, (c) Other (specify)
  - Time to resolution
  - Any injuries or property damage

**STEP 5: REPEAT PATTERN ANALYSIS**
- **System monitors:**
  - IF (same access point has >3 intrusions in 90 days) → Alert to RWA: "Boundary entry point [Gate B] has had 4 animal intrusions in 90 days. Recommend: (a) perimeter reinforcement, (b) secure fencing repair, (c) surveillance enhancement at entry point."
- **RWA action:**
  - Approve maintenance task: Inspect and repair boundary fence/gate
  - Allocate budget for reinforcement
  - Platform creates recurring maintenance task: "Quarterly perimeter inspection" to prevent future breaches

**STEP 6: PMC PORTFOLIO SAFETY TRACKING**
- **PMC dashboard shows:**
  - Stray animal incident frequency across portfolio (target: <1 per quarter per 100 units)
  - Vulnerable entry points: if multiple societies report intrusions from same area (e.g., forest nearby), PMC can recommend coordinated boundary reinforcement
  - Municipal animal control effectiveness: Do they respond quickly? Do they prevent repeat intrusions in same area?
- **PMC escalation to municipal:**
  - IF (same area has recurring animal intrusions across multiple societies) → PMC files coordinated complaint to municipal: "Zone [X] has chronic stray animal intrusion. Request area-wide animal round-up and population control."

**STEP 7: RESIDENT SAFETY & COMMUNICATION**
- **Immediate alert to residents:**
  - App notification: "Stray animal [type] spotted in [zone]. Please keep children indoors and avoid the area."
  - Update: "Animal has been removed. Resume normal activity."
- **Feedback option:**
  - "Did you feel safe during response?" Residents rate security team's response (1-5 stars)
  - Low ratings trigger security team review: Was response adequate? Did team handle animal correctly?

**STEP 8: INCIDENT LINKAGE WITH INJURIES**
- **IF (resident was threatened or injured):**
  - Platform escalates: (a) Incident marked SAFETY-CRITICAL, (b) RWA + PMC + municipal animal control all notified, (c) Medical incident (if injury) is logged separately
  - Evidence pack generated: incident photos, animal behavior notes, witness statements, medical report (if applicable)
  - PMC may escalate to municipal public health or animal welfare authority if animal could be rabid

**Governance:** Guard responds per protocol. PMC escalates to municipal if pattern emerges. Platform tracks all incidents for perimeter vulnerability assessment. RWA responsible for boundary maintenance to prevent future intrusions.

---

## 10) CONTRACTOR SAFETY INCIDENT DURING MAINTENANCE

### As-Is Incident Flow: Contractor Safety Incident
1. Contractor slips, gets injured, or faces safety risk during maintenance
2. Society reacts informally through phone calls
3. No structured incident log or safety follow-up
4. Compensation/liability/insurance becomes difficult later

### To-Be Incident Flow: Contractor Safety Incident (Federated)

**STEP 1: PRE-WORK SAFETY VERIFICATION**
- **BEFORE contractor begins work:**
  - RWA or FM generates work order in Samriddhi
  - System requires: (a) Contractor insurance verification (certificate expiry date checked against current date), (b) Safety briefing checklist confirmation (contractor signs: "I have reviewed site hazards—electrical wiring, heights, chemical storage, confined spaces")
  - System auto-generates site hazard checklist based on work type: If work is at height, "Fall protection required." If electrical work, "Power shutoff required." If chemical cleaning, "PPE required."
  - FM prints hazard checklist and gives to contractor; contractor signs acknowledgment
  - All pre-work documents are stored immutably in incident record (not created yet, just stored as pre-work file)

**STEP 2: INCIDENT DETECTION (First Aid Response)**
- **If incident occurs:**
  - Nearest person calls 911 (emergency services) and facility manager immediately
  - FM or another staff member creates SAFETY INCIDENT in Samriddhi (actual incident is now created)
  - Incident marked CRITICAL with auto-escalation flags
  - System auto-alerts: RWA, security, PMC safety team, insurance emergency hotline (if available)
  - Message: "SAFETY INCIDENT: [Location]. Contractor [Name] reported [type: slipped/fell/cut/trapped]. Emergency services called. First aid being provided."

**STEP 3: EMERGENCY RESPONSE & DOCUMENTATION**
- **First responder actions (logged in real-time in app):**
  - (a) Call emergency services (ambulance if bleeding/injury, fire if trapped)
  - (b) Provide first aid if trained (stop bleeding, keep person calm, prevent movement if spinal injury suspected)
  - (c) Clear area of other people and hazards
  - (d) Take photos/video of incident scene (location, hazards, condition of contractor)
  - (e) Collect witness names and contact details (log in app)
  - (f) Preserve evidence (do not move contractor, do not clean up incident scene)
- **Platform action:**
  - Records all timestamps: incident time, emergency call time, first responder arrival time, ambulance arrival time
  - Geo-tags incident location (from building GPS + specific zone entered)
  - Creates immutable incident timeline (cannot be edited later, only appended)

**STEP 4: MEDICAL INCIDENT TRACKING**
- **If contractor transported to hospital:**
  - FM or hospital staff provides medical information: (a) Hospital name, (b) Treatment provided, (c) Severity (minor / moderate / serious)
  - FM tracks: injury type (fracture / laceration / shock / unconscious), body part affected
  - Medical report uploaded to incident (if available; hospital may provide later)
- **Insurance coordination:**
  - Platform auto-sends incident notification to contractor's workers' compensation insurance (if policy is on file)
  - Insurance company can access incident pack within 24 hours: photos, witness statements, pre-work safety documents, medical report
  - Accelerates insurance claim processing

**STEP 5: ROOT CAUSE INVESTIGATION**
- **FM or RWA investigates: Why did incident happen?**
  - (a) Contractor failed to follow safety protocol (ignored hazard, skipped PPE)
  - (b) Work site had uncontrolled hazard (e.g., wet surface not marked)
  - (c) Contractor was inadequately trained for the work
  - (d) Equipment failure (ladder broke, tool malfunctioned)
  - (e) Unavoidable accident (tripped on debris, medical issue)
- **Each cause leads to different liability:**
  - (a) → Contractor liable (contractor's insurance pays)
  - (b) → Society liable (society's liability insurance or maintenance budget)
  - (c) → Contractor liable (inadequate vetting) + potential removal from pre-approved vendor list
  - (d) → Equipment owner liable (if rented) or contractor liable (if owned)
  - (e) → May be no-fault situation; insurance covers as "accident"

**STEP 6: LIABILITY & INSURANCE CLAIM**
- **Evidence pack auto-generated:**
  - (a) Pre-work safety documents (contractor insurance certificate, safety briefing acknowledgment)
  - (b) Incident scene photos/video
  - (c) Witness statements (collected from people present)
  - (d) Medical report (injury details, treatment)
  - (e) Root cause analysis (investigation findings)
  - (f) Timeline (all timestamps logged automatically)
  - (g) Contractor work order (what work was being done, authorization)
- **Insurance filing:**
  - IF (contractor's insurance should cover) → Package is submitted to contractor's insurer with claim reference number
  - IF (society's liability insurance should cover) → Package is submitted to society's liability insurer
  - IF (unclear / contested) → Both insurers may be notified for coordination
  - Platform tracks claim status: submitted, acknowledged, investigator assigned, approved/denied

**STEP 7: CONTRACTOR PERFORMANCE & REMOVAL**
- **Contractor safety record updated:**
  - IF (incident was contractor's fault due to safety negligence) → Contractor flagged in performance scorecard: "Safety incident due to [cause]. Do not recommend for future work until safety retraining."
  - IF (safety incident involved injury to contractor) → System recommends removal from pre-approved vendor list: RWA can vote to replace contractor with safer alternative
  - IF (3+ safety incidents involving same contractor) → PMC can remove from PMC-wide approved vendor list (affects all societies)

**STEP 8: REGULATORY REPORTING**
- **If injury is serious (hospitalization, permanent disability):**
  - Platform prompts: "This is a serious injury. Does society need to file with labor department or municipal authority?"
  - RWA confirms; system generates formal incident report to be filed with appropriate authority
  - Evidence pack is audit-ready for regulatory investigation

**STEP 9: PREVENTIVE ACTION & LEARNING**
- **RWA receives recommendation:**
  - "Incident investigation found [root cause]. Preventive action: [recommendation]"
  - Examples: (a) Require contractors to complete safety certification before work, (b) Increase site supervision for hazardous work, (c) Implement equipment inspection before contractor use
- **PMC portfolio learning:**
  - PMC dashboard shows: contractor safety incident frequency across portfolio
  - PMC can identify: contractors with recurring safety issues (recommend removal) vs. contractors with exemplary safety records (recommend for others)
  - PMC can also recommend: "Societies in portfolio using same contractor model [X] for roof work—implement fall protection SOP before next season."

**STEP 10: FOLLOW-UP & RECOVERY**
- **Contractor recovery tracking (if injured):**
  - FM can monitor: contractor status (hospitalized / recovering / back to work)
  - Society may offer light duties upon return if possible
  - Platform tracks: when contractor returns to work, any permanent disability
- **Incident closure:**
  - Incident closes only after: (a) Medical outcome is finalized, (b) Insurance claim is resolved, (c) Root cause remediation is completed
  - Timeline: May take weeks or months if hospitalization or litigation involved

**Governance:** Pre-work safety documents must be collected before work starts. Incidents are auto-escalated to PMC. Insurance coordination is automated. Contractor safety records impact future hiring decisions by RWA and PMC.

---

## 11) WATER SCARCITY / LOW MUNICIPAL WATER SUPPLY

### As-Is Incident Flow: Water Scarcity
1. Residents notice low pressure/delayed tanker/no morning water; post in WhatsApp
2. People ask whether issue affects whole area or only their building
3. Guard/caretaker checks sump manually; informs FM
4. FM contacts borewell operator, tanker vendor, or water contact directly
5. RWA tries to understand: internal pump failure, tanker shortage, or municipal cut?
6. If multiple societies affected, each handles separately—PMC has no shared visibility
7. Residents may hoard water without coordinated advisory
8. If tanker arranged, ordering/tracking/delivery proof managed through calls
9. No formal log of shortage start/end, alternative source used, or restoration timing
10. No structured history for demand pattern comparison or vendor performance tracking

### To-Be Incident Flow: Water Scarcity / Municipal Supply Issue (Federated)

**STEP 1: DETECTION & SYSTEM-LEVEL DIAGNOSIS**
- **Detection sources:**
  - (a) Resident report: "No water in my tank since 6 AM"
  - (b) Automatic IoT level sensor: Overhead tank level drops below 30% capacity
  - (c) Pressure sensor: Water pressure in building lines drops below operational minimum
  - (d) Pumphouse alert: Main pump not activated / not delivering water
  - (e) Municipal data feed: Water authority announces scheduled maintenance / supply cut
- **Platform action (Automated):**
  - Creates incident ID (WS-2024-05-001242)
  - Initiates auto-diagnostic:
    - Q1: Check sump level sensor—is sump full or low?
    - Q2: Check main pump pressure—is pump running and delivering?
    - Q3: Check municipal supply meter—is water flowing from city line into society?
    - Q4: Check borewell (if available)—is backup borewell pumping?
  - Platform suggests root cause classification with confidence: INTERNAL PUMP FAILURE vs. MUNICIPAL SUPPLY CUT vs. TANKER NEEDED vs. BOREWELL ISSUE
  - Sends classification to FM with high-confidence diagnosis (e.g., "95% confidence: Municipal supply cut—pressure meter shows zero incoming flow from city main")
- **Critical governance:** System provides objective data (sensor readings). FM confirms or overrides based on local knowledge.

**STEP 2: TRIAGE (Root Cause Confirmation & Society Severity)**
- **Facility Manager reviews diagnostic data:**
  - Confirms platform diagnosis or overrides if wrong (e.g., "Sensor is faulty, I physically checked sump—it's full")
  - Determines scope: How many residents/zones affected? How long can backup water sustain the society?
  - Calculates backup duration: IF (overhead tank has 500L and daily consumption is 50L per resident × 500 residents = 25,000L) THEN tank sustains only 0.02 days (minutes)—CRITICAL shortage
- **Platform shows:**
  - Water supply timeline: (a) How long backup can sustain (if tanker or borewell), (b) Municipal supply ETA if known, (c) Recommended backup measures (ration, tanker, borewell, other society borrowing)
- **Severity classification:**
  - RED: No water expected for >2 hours, residents will lack water for essential use
  - ORANGE: Water shortage expected for 2-8 hours, some residents may face hardship
  - YELLOW: Minor water pressure drop or isolated zone affected, general services OK

**STEP 3: IMMEDIATE RESIDENT ADVISORY (Transparent Communication)**
- **RWA or FM can issue resident advisory immediately:**
  - Template 1: "Water shortage detected. Expected duration: [ETA from triage]. Interim advice: (a) Use stored water / (b) Rainwater harvesting / (c) Bulk tanker arriving [ETA]. We'll update every 30 min."
  - Template 2: "Municipal water supply cut. Scheduled maintenance by water authority until [time]. Backup source: tanker/borewell. No shortage expected."
  - Template 3: "Water pressure low due to [internal pump maintenance]. Supply will resume by [time]. Use backup water if needed."
- **Platform push method:**
  - App notification (instant), SMS (1-2 min), Building PA announcement, Posted notices at all water outlets
  - Update frequency: Every 30 minutes with new information (e.g., tanker ETA updated, restoration time changed)
  - Resident dashboard shows: Timeline of shortage, current status, expected resolution, what to do
- **Critical governance:** Transparent communication prevents panic and hoarding. Residents know what's happening and when it will end.

**STEP 4: INTERNAL ISSUE RESOLUTION**
- **If triage = INTERNAL (pump failure, sump issue, borewell malfunction):**
  - FM assigns approved plumbing/pump vendor
  - Vendor SLA: Emergency—diagnose <1 hour, start repair <2 hours, complete <4 hours
  - Vendor performs: Repair pump, fix sump, or restart borewell
  - Platform tracks: SLA compliance, cost, time to restoration
  - Once repair complete: Water supply resumes, residents notified, advisory lifted

**STEP 5: TANKER-DEPENDENT SHORTAGE MANAGEMENT**
- **If triage = TANKER NEEDED or municipal supply cut:**
  - FM logs: Expected shortage duration (e.g., "12 hours until municipal supply resumes")
  - Decision: Use backup measures?
    - (a) Reduce pressure (rationing) in non-essential zones? (e.g., landscaping off, common area fountains off)
    - (b) Deploy backup borewell if available?
    - (c) Order tanker delivery? (If yes, platform asks: How many tankers for [duration]?)
    - (d) Request water borrowing from nearby society (if pre-arranged)?
  - RWA approves selected measures (cost approval if tanker)
- **Tanker vendor assignment:**
  - FM selects from pre-approved tanker vendors list
  - Provides: (a) Delivery location (society address), (b) Requested volume (e.g., 10,000 liters), (c) Required delivery time (ASAP / by [time])
  - Platform creates job card: Vendor must deliver by [time], provide GPS-verified delivery proof, get FM signature on delivery documentation
  - Vendor SLA: Confirm order within 30 min, deliver within [requested timeframe—typically 2 hours for urgent]
  - Vendor provides: delivery photo, water quality certificate (TDS, chlorine), weight slip (confirms volume delivered)
- **Cost tracking:**
  - Tanker cost per delivery (typically ₹2k-5k depending on quantity and distance)
  - Total cost for shortage period logged in platform
  - RWA can later file for reimbursement from municipal authority if shortage was caused by municipal failure (evidence: water meter data, tanker invoices)

**STEP 6: MULTI-SOCIETY COORDINATION (PMC Role)**
- **Trigger for PMC involvement:**
  - IF (>3 societies report water shortage simultaneously in same zone) → System auto-alerts PMC
  - Example: 9 AM, Society A reports shortage. By 9:15 AM, Societies B, C, D also report. PMC receives consolidated alert: "Water shortage affecting 4 societies in Zone [X]. Likely cause: municipal supply. Duration unknown."
- **PMC response:**
  - Checks: Is this area-wide municipal shortage or localized?
  - Coordinates: If area-wide, PMC can request all affected societies to hold off tanker orders and instead request municipal authority for emergency restoration (faster + lower cost than individual tanker calls)
  - Files coordinated complaint to municipal: "[N] societies affected since [time]. What's ETA for supply restoration? Need emergency supply if >8 hours?"
  - Tracks municipal response time (SLA: response within 1 hour, ETA within 2 hours)
- **Resident messaging across multiple societies:**
  - If shortage is area-wide, PMC can auto-push: "Water shortage in Zone [X] affecting [N] societies. Municipal authority is working on restoration. ETA: [time]. Do not order individual tankers—coordinated emergency supply may be cheaper and faster."

**STEP 7: MUNICIPAL ESCALATION (Formal)**
- **Escalation criteria:**
  - IF (single society shortage >24 hours) → RWA escalates to PMC
  - IF (multi-society shortage) → PMC escalates to municipal water authority
- **Escalation message (auto-generated from template):**
  - "Societies: [list]. Shortage start: [time]. Duration so far: [N hours]. Cause: Municipal supply interruption. Current status: [residents on rationing / tanker deployed / borewell active]. Request: (a) Confirmation of supply restoration ETA, (b) Emergency supply if ETA >12 hours, (c) Compensation/reimbursement for tanker costs"
  - Message routed to municipal water authority via integration API or email
  - Platform tracks: Time escalation sent, time municipal authority acknowledges, ETA provided, actual restoration time
- **SLA for municipal authority (tracked by PMC):**
  - Acknowledgment: Within 1 hour of escalation
  - ETA provided: Within 2 hours of escalation
  - Supply restored: Within 48 hours (typical, but may be longer for major incidents)
  - If SLA missed: PMC escalates to municipal commissioner or water regulator

**STEP 8: BACKUP MEASURES ACTIVATION**
- **Society can activate measures in priority order:**
  - Priority 1: Rationing—reduce non-essential water use (landscaping, fountains, common area cleaning)
  - Priority 2: Borewell—if available and permitted (note: many jurisdictions limit borewell extraction)
  - Priority 3: Tanker delivery—for drinking/cooking water primarily
  - Priority 4: Water borrowing from nearby pre-arranged society
  - Priority 5: Hostel/paying guest reduction—if temporary closure possible
- **RWA decides which measures to activate based on shortage severity and expected duration:**
  - 2-hour shortage → just reduce pressure
  - 8-hour shortage → reduce pressure + activate borewell
  - 24-hour shortage → all of above + order tanker
- **Platform tracks:**
  - Which measures activated, when, for how long
  - Cost of each measure (tanker cost: ₹X, borewell hours: ₹Y)
  - Resident impact (e.g., "Rationing applied to landscaping only—minimal resident impact")

**STEP 9: WATER QUALITY DURING SHORTAGE**
- **IF (backup water source is used—tanker or borewell):**
  - Platform recommends: "Water from [source] is not municipal supply. Quality test recommended before widespread use."
  - FM can request water quality test (TDS, chlorine, bacterial count)
  - Test results uploaded to incident
  - IF (quality is poor) → use only for non-drinking purposes (toilets, washing, landscaping)
  - IF (quality is acceptable) → can use for all purposes
- **IF (municipal supply restoration happens):**
  - FM should flush lines (run water for 5-10 minutes) to remove any stagnant water
  - Optionally, take water sample to verify municipal water is clear
  - Once confirmed safe, advisory is lifted

**STEP 10: RESTORATION & EVIDENCE PACK**
- **Supply restoration triggers:**
  - Pressure meter shows municipal supply = normal, OR
  - Pump resumes normal operation, OR
  - Tanker confirms delivery, OR
  - Borewell is operational
- **Closure:**
  - Incident marked RESOLVED when water supply is back to normal for >1 hour (prevents false resolution if supply is intermittent)
  - Resident notification: "Water supply fully restored. Resume normal usage. Backup measures (rationing/tanker) are no longer needed."
- **Evidence pack (auto-generated for claims/reimbursement):**
  - Shortage timeline: Start time, duration, root cause (municipal / internal / tanker)
  - Severity: Number of residents affected, zones affected, services affected (toilets / cooking / bathing)
  - Escalation: Messages sent to municipal authority, responses received, restoration time
  - Cost recovery: Tanker invoices (total cost), borewell operation cost, water testing cost
  - Root cause analysis: If internal, what caused the failure? If municipal, did authority acknowledge responsibility?
  - Resident impact survey: "Did you have adequate water?" Feedback aggregated
- **Use case for evidence:**
  - Society can file for reimbursement from municipal authority: "Our tanker costs were ₹15,000 due to your failure to supply water for 18 hours. We request reimbursement." Evidence pack supports claim.

**STEP 11: PMC PORTFOLIO WATER ANALYTICS**
- **PMC dashboard tracks:**
  - Water shortage incidents by society (frequency, duration, cause)
  - Seasonal patterns: If shortages spike in summer (June-Aug) or summer (March-May), identify months to prepare for
  - Vendor performance: tanker response times, borewell availability, if any
  - Municipal authority performance: SLA compliance for supply restoration, if any
  - Recurring issues: If same society has >3 shortages in 12 months, may indicate old infrastructure or inadequate tank capacity
- **PMC recommendations:**
  - To individual societies: "Your water shortage duration [N days] is longer than portfolio average [N/2 days]. Consider: (a) Tank capacity expansion, (b) Borewell installation, (c) Rainwater harvesting"
  - To all societies: "Summer season incoming (March). Recommend pre-arrange tanker vendors, test boreholes, maintain backup water storage."
  - To municipal authority: "Our portfolio of [N] societies relied on tanker supply [M] times in [period]. This suggests chronic water scarcity in your zone. Request: (a) Supply enhancement, (b) Infrastructure investment"

**STEP 12: MUNICIPAL COORDINATION (If Area-Wide Issue)**
- **If >30% of portfolio societies are in water shortage:**
  - PMC can declare area-wide emergency and escalate to municipal commissioner or state water authority
  - PMC provides: Evidence from multiple societies, duration, impact, cost recovery requests
  - PMC can also request temporary supply from other zones or emergency supply from state reserves (in severe cases)
- **Governance:** Society escalates to PMC; PMC decides if area-wide and escalates to municipal. Platform provides evidence and tracks response.

**STEP 13: LEARNING & PREVENTION**
- **Insights for RWA:**
  - "Your society experienced water shortage [N] times in [period]. Root causes: [municipal (X times) / internal (Y times) / tanker-dependent (Z times)]"
  - Recommendation: "To reduce future shortage risk: (a) Install borewell with 50,000L capacity, (b) Upgrade pump capacity, (c) Install rooftop rainwater harvesting (seasonal backup)"
  - Budget impact: "Prevention capex: ₹[X]. Cost of shortages last year: ₹[Y] (tanker fees) + ₹[Z] (emergency repairs). ROI: [payback period] years"
- **Resident engagement:**
  - Insight shared with residents: "We had [N] water shortages last year. Here's what we're doing: [preventive measures]. Your water security will improve."

**Governance:**
- **Society:** Detects shortage, requests escalation to PMC if needed, implements backup measures
- **PMC:** Monitors patterns, escalates to municipal if area-wide, tracks municipal authority SLA
- **Platform:** Auto-diagnoses root cause, routes escalation, provides evidence for claims
- **Municipal:** Receives escalation, acknowledges, provides ETA, reports root cause

---

## SUMMARY TABLE: All 11 Flows at a Glance

| Flow # | Incident | As-Is Problem | To-Be Solution | Federated Governance |
|--------|----------|---------------|-----------------|----------------------|
| 1 | Waterlogging | Scattered WhatsApp, no tracking | Platform triage, vendor SLA, PMC pattern monitoring | Society escalates to PMC; PMC escalates to municipal |
| 2 | Sewage Leak | No health advisory, separate cleanup/repair | Parallel cleanup+repair tasks, auto-health risk alert | Platform auto-escalates health-risk to PMC |
| 3 | Lift Breakdown | No rescue protocol, no testing rigor | Emergency response SLA, multi-point verification | Platform sets critical SLA; vendor contractually bound |
| 4 | Power Outage | Manual diagnosis, no utility coordination | IoT root cause diagnosis, utility escalation | RWA activates backup; PMC tracks utility SLA |
| 5 | Garbage Overflow | No vendor tracking, repeated missed pickups | SLA compliance tracking, vendor scorecard | RWA removes vendor if SLA breached; PMC monitors portfolio |
| 6 | Fire Safety | Manual reminders, documents scattered | Auto-calendar, vendor proof collection, audit pack | RWA schedules vendor; PMC ensures portfolio compliance |
| 7 | Water Tank | No testing, no closure rigor | Certified lab testing, post-clean re-testing, health advisory | RWA issues advisory; PMC escalates if municipal supply issue |
| 8 | CCTV | No downtime tracking, evidence gaps | SLA timer, security gap alert, incident linkage | Vendor SLA tracked; PMC monitors portfolio uptime |
| 9 | Stray Animal | No response protocol, no escalation path | Security response checklist, municipal escalation | Guard responds per checklist; PMC tracks patterns |
| 10 | Contractor Safety | No pre-work verification, scattered evidence | Pre-work safety docs, immutable incident timeline, insurance auto-filing | Pre-work docs required; platform auto-escalates; insurance coordinated |
| 11 | Water Scarcity | No diagnosis, no municipal coordination | IoT diagnosis, tanker coordination, multi-society escalation | Society escalates to PMC; PMC files with municipal water authority |

---

**Document Status:** Production-ready incident flows for main report integration  
**Target Audience:** Enterprise Architecture review, RWA Federation, PMC leaders, Municipal authorities  
**Next Step:** Insert flows into main Samriddhi project document under "Operational Excellence" or "Evidence-First Incident Management" section
