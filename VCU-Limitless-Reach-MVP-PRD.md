# Product Requirements Document
## Limitless Reach: VCU Enrollment & Professional Education Platform
**Version:** 1.0 MVP  
**Date:** January 2026  
**Target Go-Live:** End of Q1 2026  
**Primary Contact:** Jennifer Sisane, Director of Continuing Education (Nurse Anesthesia), VCU  
**Internal Owner:** Greg (Lake B2B)

---

## 1. PRODUCT OVERVIEW

**Limitless Reach** is a unified enrollment and professional education campaign management platform purpose-built for VCU. It orchestrates multi-channel campaigns across three distinct audience segments (Undergraduate/Graduate Enrollment, Professional Education/CE, Alumni Outreach) with built-in CRM integration, lead qualification via SDR workflow, and real-time performance tracking.

**Core Value Prop:**
- Single platform to manage separate lead funnels and campaign workflows
- Cost per enrolled student/CE participant as the north star metric
- Qualified leads only (pre-vetted via SDR process before CRM handoff)
- Real-time visibility into campaign performance and funnel health

**Success Definition:** Full, production-ready functionality across all three segments with zero broken workflows. Not feature-rich, but everything present is flawless.

---

## 2. USER PERSONAS & ROLES

### Persona 1: Jennifer Sisane (Influencer / Decision-Maker)
**Title:** Director of Continuing Education, Nurse Anesthesia Program, VCU  
**Primary Goal:** Increase CE participant enrollment and manage cost per participant  
**Needs:**
- Monthly dashboard showing qualified CE participants acquired, cost per participant, campaign ROI
- Visibility into which campaigns are driving Nurse Anesthesia CE enrollments
- Confidence that leads handed off to her team are pre-qualified and meet VCU standards

**Access Level:** Dashboard (read-only reporting + campaign performance view)

### Persona 2: Greg (Campaign Owner / Operator)
**Title:** Growth/Marketing Strategist (Lake B2B)  
**Primary Goal:** Launch and iterate campaigns, track funnel health, optimize for cost per enrollment  
**Needs:**
- Full platform access to create/edit campaigns
- Command Center view for campaign orchestration and lead management
- Real-time funnel visibility (leads by stage, conversion rates, cost metrics)
- CRM sync status and lead handoff records

**Access Level:** Command Center (full admin + campaign creation/editing)

### Persona 3: SDR/Lead Qualifier (Lake B2B or VCU)
**Title:** Sales Development Representative  
**Primary Goal:** Qualify leads to VCU standards before CRM handoff  
**Needs:**
- Queue of unqualified leads to work through
- Simple qualification workflow (approve/reject + notes)
- Visibility into which qualified leads have been handed off

**Access Level:** Command Center (qualification workflow only)

### Persona 4: VCU Admissions/Enrollment Team (Optional Future)
**Title:** Enrollment Counselor or Admissions Staff  
**Primary Goal:** Track inbound qualified leads and manage follow-up  
**Needs:**
- Dashboard view of qualified leads assigned to them
- Basic lead notes and history from SDR process

**Access Level:** Dashboard (read-only, optional MVP scope)

---

## 3. CORE FEATURES & WORKFLOWS

### 3.1 Home Interface (United Hub)
**Description:** Single entry point with tabbed navigation to all three campaign types.

**Layout:**
- Top navigation: three tabs (Undergraduate/Graduate Enrollment | Professional Education/CE | Alumni Outreach)
- Each tab loads a distinct dashboard/command center experience
- Persistent user profile menu (top right)
- Quick stats banner showing key metrics for active tab (qualified leads this month, cost per acquisition, conversion rate)

**MVP Requirement:** Navigation is stable and fast; tab switching doesn't lose context.

---

### 3.2 TAB 1: UNDERGRADUATE/GRADUATE ENROLLMENT

#### 3.2.1 Command Center (Admin/Operator View)
**Purpose:** Full campaign orchestration for undergraduate and graduate programs.

**Key Sections:**

A. **Campaign Builder & Management**
- List view of all active enrollment campaigns
- Create new campaign (basic: name, target audience segment, start/end date, budget)
- Edit campaign settings (budget, targeting, status)
- Delete or pause campaigns
- Campaign status indicator (Active | Scheduled | Paused | Completed)

B. **Funnel Visualization**
- Real-time funnel view: Impressions → Clicks → Leads → Qualified Leads → CRM Handoff → Enrolled
- Show count and conversion rate at each stage
- Drill-down capability (click on a stage to see underlying leads)

C. **Lead Queue & Qualification Workflow**
- Unqualified leads queue (newest first)
- Lead card shows: Name, Email, Phone, Campaign Source, Date Added
- Approve/Reject buttons with optional notes field
- Once approved, auto-sync to VCU CRM (handoff status shows "Synced" + timestamp)
- SDR can bulk-qualify multiple leads at once

D. **Campaign Performance**
- Table showing: Campaign Name | Leads This Month | Qualified Leads | Cost Per Lead | Cost Per Enrollment (if available from CRM)
- Sortable by any column
- Export to CSV option

#### 3.2.2 Dashboard (Jennifer's View / Read-Only)
**Purpose:** Executive visibility into enrollment campaign performance.

**Key Metrics:**
- Total qualified leads this month (by enrollment type if applicable)
- Cost per qualified lead
- Cost per enrolled student (requires CRM data feedback loop)
- Conversion rate from qualified lead to enrollment (estimated based on historical CRM data)
- Trending chart: qualified leads over last 90 days

**Drill-Down:**
- Click on any metric to see underlying leads or campaigns contributing to it

---

### 3.3 TAB 2: PROFESSIONAL EDUCATION / CE (Nurse Anesthesia Focus)

#### 3.3.1 Command Center (Admin/Operator View)
**Purpose:** Dedicated campaign orchestration for Nurse Anesthesia CE and other professional education programs.

**Key Sections:**

A. **CE Campaign Builder**
- List view of all active CE campaigns
- Create new CE campaign: CE Program Name, Target Audience (CRNA, Healthcare Professionals, etc.), Program Duration, Start/End Date, Budget
- Edit campaign settings
- Status tracking

B. **CE Funnel Visualization**
- Real-time funnel: Impressions → Clicks → Leads → Qualified Leads → CRM Handoff → CE Enrolled
- Same drill-down as enrollment

C. **Lead Queue & Qualification (CE-Specific)**
- Unqualified CE leads queue
- Lead card shows: Name, Email, Phone, Professional Background (if available), Campaign Source
- Approve/Reject with notes (e.g., "Professional license not current" or "Not healthcare background")
- Jennifer is the primary stakeholder for acceptance criteria; SDR qualifies to her standards

D. **CE Performance Dashboard (Same as Enrollment)**
- CE Qualified Leads This Month
- Cost Per CE Participant
- Cost Per CE Enrollment (from CRM feedback)
- 90-day trending

#### 3.3.2 Dashboard (Jennifer's View / Read-Only)
**Purpose:** Jennifer's primary interface to track CE program performance.

**Key Metrics:**
- Qualified CE participants acquired this month
- Cost per CE participant
- Cost per CE enrollment (once enrolled in program)
- Conversion rate qualified CE lead → CE enrollment
- Breakdown by CE program if running multiple programs
- 90-day trending chart

**Additional Feature:**
- Jennifer can download monthly reports (PDF or CSV) with qualified lead summaries and cost metrics

---

### 3.4 TAB 3: ALUMNI OUTREACH

#### 3.4.1 Command Center (Admin/Operator View)
**Purpose:** Campaign orchestration for alumni-targeted campaigns (upskilling, continuing education, career development, etc.).

**Key Sections:**

A. **Alumni Campaign Builder**
- List view of all active alumni campaigns
- Create new alumni campaign: Campaign Name, Target Alumni Cohort (Year Range, Degree Type), Offer Type (CE, New Program, Networking, etc.), Start/End Date, Budget
- Edit campaign settings
- Status tracking

B. **Alumni Funnel**
- Real-time funnel: Impressions → Clicks → Leads → Qualified Leads → CRM Handoff → Engaged (program signup, CE enrollment, etc.)
- Drill-down capability

C. **Lead Queue & Qualification (Alumni-Specific)**
- Unqualified alumni leads queue
- Lead card shows: Name, Email, Alumni Status (Class Year, Degree), Campaign Source
- Approve/Reject with notes (e.g., "Invalid alumni record" or "Email bounced")
- Auto-validation against VCU alumni database (if available) to ensure alumni status

D. **Alumni Performance**
- Alumni Qualified Leads This Month
- Cost Per Alumni Engaged
- Conversion rate qualified alumni lead → action (CE enrollment, program signup, etc.)
- Breakdown by cohort or offer type

#### 3.4.2 Dashboard (Read-Only, Alumni View)
**Purpose:** High-level alumni campaign performance visibility.

**Key Metrics:**
- Qualified alumni leads acquired this month
- Cost per alumni engaged
- Conversion rate (qualified lead to desired action)
- 90-day trending
- Breakdown by alumni cohort or offer type (if multiple campaigns)

---

## 4. TECHNICAL INTEGRATION & ARCHITECTURE

### 4.1 CRM Integration (VCU's Existing System)
**Requirement:** Direct integration with VCU's existing CRM (assume Salesforce or HubSpot; confirm with VCU).

**Workflow:**
1. SDR approves a lead in Limitless Reach
2. Lead is auto-synced to VCU CRM with qualification status and timestamp
3. CRM contact record includes: Lead Source (Limitless Reach), Campaign Name, Qualified Date, SDR Notes
4. CRM assigns lead to appropriate VCU team member (enrollment counselor, CE coordinator, alumni engagement specialist)
5. (Optional Future) CRM sends back enrollment/enrollment status updates to Limitless Reach for cost-per-enrollment calculations

**MVP Scope:** One-way sync (Limitless Reach → VCU CRM). Two-way sync for enrollment feedback is Phase 2.

### 4.2 Lead Source & Campaign Tracking
**Requirement:** Every lead must include:
- Campaign source (which campaign generated the lead)
- Channel (if known: email, social, direct, referral, etc.)
- Date added to platform
- Qualification status
- SDR notes (if approved/rejected)
- Handoff timestamp to CRM

**Implementation:** UTM parameters and form submissions capture campaign source; platform tags each lead accordingly.

### 4.3 Database Schema (High-Level)
- **Campaigns table:** Campaign ID, Name, Type (Enrollment | CE | Alumni), Budget, Start Date, End Date, Status
- **Leads table:** Lead ID, First Name, Email, Phone, Campaign ID, Source, Date Added, Qualification Status, SDR Notes, CRM Sync Status, CRM Sync Timestamp
- **Users table:** User ID, Name, Email, Role (Admin | SDR | Dashboard Viewer), Access Permissions
- **Analytics table:** Campaign ID, Date, Impressions, Clicks, Leads, Qualified Leads, Cost

---

## 5. SUCCESS METRICS & MEASUREMENT

### Primary Metrics (MVP)
1. **Cost Per Qualified Lead** (by campaign and segment)
   - Formula: Total Campaign Spend / Qualified Leads Generated
   - Target: TBD with Jennifer (benchmark from Limitless Reach case studies)

2. **Cost Per Enrolled Student / CE Participant** (Phase 2, requires CRM feedback)
   - Formula: Total Campaign Spend / Enrolled Students or CE Participants
   - Tracked via CRM integration once enrollment status is updated

3. **Conversion Rate: Qualified Lead → Enrollment** (Phase 2, requires CRM feedback)
   - Formula: Enrolled Students / Qualified Leads
   - Expected benchmark: 30-50% for highly qualified leads

4. **Lead Queue Velocity**
   - Average time from lead generation to qualification (SDR SLA)
   - MVP Target: <24 hours for initial review

5. **CRM Handoff Success Rate**
   - % of qualified leads successfully synced to VCU CRM without error
   - MVP Target: 100%

### Reporting
- Jennifer receives monthly automated dashboard report (email or in-app download)
- Greg has real-time command center access to all metrics
- Metrics dashboard updates in real-time (not batch)

---

## 6. USER FLOWS & WORKFLOWS

### 6.1 Campaign Launch Workflow (Greg, Command Center)
1. Greg selects tab (Enrollment | CE | Alumni)
2. Clicks "Create Campaign"
3. Fills in: Campaign Name, Target Audience, Budget, Start/End Dates, Channel(s) to run on
4. Confirms and campaign goes live (or scheduled)
5. Campaign immediately begins generating leads (from external channels: email, social, etc.)

### 6.2 Lead Qualification Workflow (SDR, Command Center)
1. SDR logs into Command Center
2. Sees unqualified leads queue (ordered by date added, newest first)
3. Reviews lead details: name, email, phone, campaign source
4. Reads campaign qualification criteria (should be visible on lead card or pop-up)
5. Approves or Rejects lead with optional notes
6. If Approved: Lead is flagged as "Qualified" and auto-synced to VCU CRM
7. If Rejected: Lead is marked "Not Qualified" and removed from handoff queue
8. SDR moves to next lead in queue
9. (Future enhancement: Lead enrichment data to help qualification decision)

### 6.3 Jennifer's Monthly Check-In Workflow (Dashboard, Read-Only)
1. Jennifer logs in, navigates to CE tab
2. Sees dashboard with: Qualified CE Participants (MTD), Cost Per Participant, Cost Per Enrollment (if available), 90-day trend
3. Clicks on a metric to drill down and see underlying leads or campaigns
4. Downloads monthly report (CSV or PDF) with qualified lead summary and cost breakdown
5. Shares report with VCU finance/admissions leadership

### 6.4 CRM Handoff Workflow (Automated, Backend)
1. SDR approves lead in Limitless Reach
2. Platform queues lead for CRM sync
3. API call to VCU CRM with lead details: Name, Email, Phone, Campaign Source, Qualified Flag, Qualification Date, SDR Notes
4. CRM returns success/error status
5. Limitless Reach logs sync status on lead record (Synced | Error) + timestamp
6. If error, SDR sees alert and can retry or manually escalate
7. CRM assigns lead to appropriate team member (e.g., enrollment counselor for enrollment campaigns, CE coordinator for CE campaigns)

---

## 7. MVP SCOPE & PHASING

### MVP (End of Q1 2026)
**In Scope:**
- Home interface with three tabs (Enrollment, CE, Alumni)
- Command Center for each tab (campaign builder, funnel view, lead queue)
- Basic dashboard for each tab (key metrics + trending)
- Lead qualification workflow (approve/reject)
- One-way CRM sync (Limitless Reach → VCU CRM)
- Real-time metrics dashboard (no batch delays)
- User authentication and role-based access (Admin | SDR | Dashboard Viewer)
- Mobile-responsive design (works on tablet/mobile for lead qualification on the go)

**Out of Scope (Phase 2+):**
- Two-way CRM sync (enrollment status feedback from CRM)
- Cost per enrollment calculation (requires Phase 2 CRM feedback)
- Lead enrichment (additional data fields)
- Multi-user campaign collaboration or approval workflows
- Advanced reporting (cohort analysis, attribution modeling)
- A/B testing interface
- Predictive lead scoring

### Functional Requirements by Component

#### A. Authentication & Authorization
- User login (email + password, with option for SSO via VCU if available)
- Role-based access control: Admin (full access) | SDR (qualification workflow only) | Dashboard Viewer (read-only dashboard)
- Session management and logout

#### B. Campaign Management (Command Center)
- Create campaign (name, target audience, budget, start/end date, status)
- Edit campaign (change budget, status, dates)
- Delete campaign (soft delete, retain historical data)
- List all campaigns (with status indicator)
- Campaign status workflow: Scheduled → Active → Paused → Completed

#### C. Funnel & Lead Management
- Real-time funnel visualization (Impressions → Clicks → Leads → Qualified → CRM Synced → Enrolled)
- Lead queue sorted by date added (newest first)
- Lead details card: Name, Email, Phone, Campaign Source, Date Added, Qualification Status
- Approve/Reject lead with optional SDR notes (max 500 chars)
- Bulk qualify option (checkbox multiple leads, then bulk approve/reject)

#### D. Dashboard & Reporting
- Real-time metrics cards: Qualified Leads (MTD) | Cost Per Qualified Lead | Cost Per Enrollment (Phase 2) | Conversion Rate (Phase 2)
- 90-day trending line chart for qualified leads
- Campaign performance table: Campaign Name | Leads | Qualified Leads | Cost Per Lead | Status
- Sortable/filterable table
- Monthly report export (CSV or PDF)
- Date range filter (MTD, Last 30 Days, Custom)

#### E. CRM Integration
- Lead sync trigger: When SDR approves a lead, send to VCU CRM immediately
- Sync payload: Name, Email, Phone, Campaign Name, Campaign Type (Enrollment | CE | Alumni), Qualified Flag, Qualification Date, SDR Notes, Lead Source
- Sync status tracking: Show "Synced" + timestamp on lead record, or "Error" if sync failed
- Retry mechanism for failed syncs (SDR can manually trigger retry)

#### F. Data Validation & Error Handling
- Email validation (must be valid email format before CRM sync)
- Phone number validation (optional, but if provided, must be valid format)
- Required fields: Name, Email, Campaign Source
- Error messages clear and actionable (e.g., "Invalid email format. Please correct before approving.")
- CRM sync error logging (visible to SDR if sync fails)

---

## 8. ACCEPTANCE CRITERIA

### Enrollment Tab
- [ ] Command Center loads with no errors
- [ ] Can create and edit enrollment campaign
- [ ] Funnel displays real-time counts for all stages
- [ ] Can approve/reject leads with notes
- [ ] Approved leads sync to VCU CRM within 30 seconds
- [ ] Dashboard shows accurate qualified lead count and cost per lead
- [ ] Tab switching doesn't lose context or cause data loss

### Professional Education / CE Tab
- [ ] Command Center loads with no errors
- [ ] Can create and edit CE campaign
- [ ] Funnel displays real-time counts for all stages
- [ ] Can approve/reject leads with notes
- [ ] Approved leads sync to VCU CRM (with CE program designation)
- [ ] Jennifer's dashboard shows accurate CE qualified leads and cost metrics
- [ ] Jennifer can export monthly CE report (CSV or PDF)

### Alumni Outreach Tab
- [ ] Command Center loads with no errors
- [ ] Can create and edit alumni campaign
- [ ] Funnel displays real-time counts for all stages
- [ ] Can approve/reject leads with notes
- [ ] Approved leads sync to VCU CRM
- [ ] Dashboard shows accurate alumni qualified leads and cost metrics

### General (All Tabs)
- [ ] User authentication works (login/logout)
- [ ] Role-based access control enforced (SDRs can't access full Command Center, Dashboard Viewers can't create campaigns)
- [ ] No broken links or 404s
- [ ] No console errors (JavaScript)
- [ ] Mobile responsive (works on tablet/phone)
- [ ] All metrics calculate correctly (no formula errors)
- [ ] CRM sync error handling works (failed syncs logged and visible)
- [ ] Database backups working
- [ ] Load times <2 seconds for all pages
- [ ] All forms validate input before submission

---

## 9. NON-FUNCTIONAL REQUIREMENTS

### Performance
- Page load time: <2 seconds on 4G connection
- Real-time metrics update: <5 second delay from data generation to display
- CRM sync: Complete within 30 seconds of SDR approval
- Support concurrent users: minimum 5 simultaneous (SDRs + Jennifer)

### Security
- HTTPS only (no HTTP)
- Password hashing (bcrypt or equivalent)
- CRM API credentials stored securely (encrypted environment variables)
- No sensitive data logged (emails, phones)
- SQL injection prevention (parameterized queries)
- CSRF protection on all forms

### Reliability
- 99% uptime SLA (maintenance windows excluded)
- Database backups daily
- Error logging and alerting (critical errors notify dev team)
- Graceful error handling (user-friendly error messages, not stack traces)

### Usability
- Mobile-first responsive design (works on iPhone, iPad, desktop)
- Accessible color contrast (WCAG AA minimum)
- Keyboard navigation support
- Clear, jargon-free labels
- Context-sensitive help tooltips for complex features

---

## 10. TIMELINE & MILESTONES

### Phase 1: MVP (End of Q1 2026, ~10-12 weeks)
- **Week 1-2:** Requirements finalization, design mockups, CRM API documentation review
- **Week 3-4:** Database schema finalization, user authentication setup, API skeleton
- **Week 5-6:** Command Center build (campaign builder, funnel view, lead queue)
- **Week 7-8:** Dashboard build (metrics cards, charts, trending)
- **Week 9-10:** CRM integration, lead qualification workflow, testing
- **Week 11-12:** QA, bug fixes, deployment, training for Greg and SDR team

### Phase 2: Post-MVP (Q2 2026+)
- CRM two-way sync (enrollment status feedback)
- Cost per enrollment calculation
- Lead enrichment
- Advanced reporting and analytics

---

## 11. DEPENDENCIES & RISKS

### Dependencies
1. **VCU CRM Access:** Need API credentials and documentation for VCU's CRM (Salesforce, HubSpot, etc.)
   - **Mitigation:** Confirm CRM platform and get API access by end of Week 1
2. **VCU Data:** Lead allocation rules (which VCU team member gets which lead)
   - **Mitigation:** Align with Jennifer and enrollment leadership by end of Week 1
3. **Lead Source Integration:** How leads enter the platform (forms, API, CSV upload)
   - **Mitigation:** Confirm lead generation channels (email, social, etc.) by end of Week 2

### Risks
1. **CRM Sync Failures:** If VCU's CRM is unstable or has API rate limits
   - **Mitigation:** Build retry logic, error logging, and manual fallback queue
2. **Scope Creep:** Jennifer or VCU leadership asks for features beyond MVP
   - **Mitigation:** Document MVP scope clearly; push advanced features to Phase 2
3. **Lead Data Quality:** Bad email addresses or incomplete lead data
   - **Mitigation:** Implement data validation and error handling; flag incomplete records
4. **Timeline Pressure:** Q1 deadline is aggressive for full functionality
   - **Mitigation:** Focus MVP on core workflows; cut advanced features early if needed

---

## 12. GLOSSARY

| Term | Definition |
|------|-----------|
| **Limitless Reach** | Platform name; unified enrollment + CE + alumni campaign orchestration tool |
| **Command Center** | Admin/operator view for campaign creation, lead qualification, and performance monitoring |
| **Dashboard** | Executive/stakeholder view for metrics and reporting (read-only) |
| **Lead** | Prospect who has expressed interest in a VCU program (enrollment, CE, alumni offer) via campaign |
| **Qualified Lead** | Lead approved by SDR as meeting VCU's admission or participation criteria |
| **CRM Handoff** | Process of syncing qualified lead from Limitless Reach to VCU's CRM system |
| **SDR** | Sales Development Representative; responsible for lead qualification before CRM handoff |
| **Cost Per Qualified Lead** | Total campaign spend divided by number of qualified leads generated |
| **Cost Per Enrollment** | Total campaign spend divided by number of leads who actually enrolled (Phase 2) |
| **Funnel** | Visual representation of lead progression: Impressions → Clicks → Leads → Qualified → CRM Synced → Enrolled |
| **MTD** | Month-to-date |

---

## 13. APPENDIX: SAMPLE DASHBOARD MOCKUP (JENNIFER'S CE VIEW)

```
┌─────────────────────────────────────────────────────────────┐
│ Limitless Reach | Home > Professional Education / CE        │
└─────────────────────────────────────────────────────────────┘

🔴 QUICK STATS
├─ Qualified CE Participants (This Month): 47
├─ Cost Per CE Participant: $342
├─ Cost Per CE Enrollment: $1,025 (Phase 2)
└─ Conversion (Qual → Enrolled): 42% (Phase 2)

📊 90-DAY TREND: Qualified CE Participants
   [Line chart showing trend over 90 days]

📋 CAMPAIGN PERFORMANCE (CE Programs)
┌──────────────────────┬───────┬──────────┬────────────┐
│ CE Program           │ Leads │ Qual     │ Cost/Qual  │
├──────────────────────┼───────┼──────────┼────────────┤
│ CRNA Advanced Module │ 156   │ 47       │ $342       │
│ (Other CE prog...)   │ ...   │ ...      │ ...        │
└──────────────────────┴───────┴──────────┴────────────┘

📥 [Download Monthly Report]
```

---

## 14. SIGN-OFF

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | [Greg / Lake B2B] | ____________ | ________ |
| Stakeholder | Jennifer Sisane | ____________ | ________ |
| Technical Lead | [TBD] | ____________ | ________ |

