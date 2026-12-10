JFTECH CENTRALIZED SYSTEM
Phase 1 — Final scope demonstration
=================================

OPEN THE DEMO
1. Extract the ZIP to a folder.
2. Double-click JFTECH_Admin_Prototype_Final.html in a recent Chrome or Edge browser.
   Alternatively open source/index.html. Both use the same demonstration logic.
3. Use the left menu to access modules and the tabs across the top of each page.
4. Use the Preview selectors at the top to switch roles or workspaces.
5. Use the branch filter for Balilihan, Catigbian or all branches.
6. To reset, click the circular arrow at top right and confirm. A browser reload also resets the session.

CONTENTS
- JFTECH_Admin_Prototype_Final.html: portable self-contained admin/workspace prototype.
- source/index.html, styles.css, data.js, app.js: editable application source.
- Public_Website.html: the supplied existing Public Website, retained as a separate reference.
- samples/sample_biometric.csv: fictional biometric file for the import demonstration.
- README.txt: this guide.

SCOPE
16 Central Admin modules / 43 primary submenus / 188 grouped tab views.
The main menu hierarchy follows the scope of work Rev 1.1, with SMS Logs replacing SMS Usage & Costs.
Four core Technician Team menus, Employee Portal, Customer Portal, and a Public Website preview are also included.
Optional QR/field attendance is not included.

The demo uses a fixed business date of January 20, 2027, 60 fictional subscriber accounts,
12 fictional employees, sample plans, bills, receipts, jobs, biometric time records and SMS logs.
All names, amounts, phone placeholders, transaction references and plotted coordinates are fictional.
The numbers are representative of the sample dataset, not JFTECH's actual 2,000-subscriber operations.

RECOMMENDED CLIENT WALKTHROUGH
A. Management / outstanding jobs
  Dashboard > Operations Overview > Job Order Board.
  Review unassigned jobs, work in progress, overdue jobs, and jobs for verification.
  Switch Preview workspace to Technician Team > Team Job Board.
  Select a technician in the board's employee selector. Open one of that technician's
  assigned jobs, choose In Progress, then For Verification and add completion remarks.
  Switch back to Central Admin and open the Job Order Board. The same job is visible.
  Open it and set Completed after checking its evidence.

B. Payment screenshot verification
  Payments > Payment Verification > Pending Verification.
  Open the Maria Santos (JF-0001) sample receipt. Match the displayed demo amount and reference.
  Check the actual-transaction confirmation box and select Verify.
  Verify & Next is checked by default. The verified item moves to Verified, and its balance updates.
  Open Subscribers > Subscriber Directory > JF-0001 > Billing or Payments to see the linked history.
  Customer Portal > My Payments > Submit Payment simulates the customer's submission route.
  Staff can also upload Messenger screenshots using Payments > Upload screenshot.
  The example receipt is a clearly labelled illustration, not an actual GCash screenshot.
  For real uploaded demo images, the file is held in the browser session only.

C. Automatic billing and collections
  Billing > Monthly Billings: view monthly summary, all bills, paid and overdue tabs.
  Billing > Billing Schedule: see upcoming generation dates and held exceptions.
  Change the billing month to February to see future scheduled bills.
  Subscribers > Subscriber Directory > profile > Change due day shows administrator-only changes.
  Collections > Collection Follow-Up: record calls, promises and remarks.
  Collections > Service Management: JF-0002 is an eligible sample account at initial reset.
  Open the record and simulate disconnection by confirming notice, payment recheck and actual action.
  The subscriber's service status changes and recurring billing is paused.
  Record full cash payment or verified GCash receipt to settle the balance; return to Service Management
  > For Reconnection and confirm actual remote restoration. No reconnection fee is added, and the new
  billing cycle begins from the restoration date. Pending retrieval jobs are cancelled upon settlement.
  Collections > Equipment Pull-Out shows the separate 15–30 day retrieval process.

D. Biometric attendance to weekly payroll
  Attendance > Biometric Import > Upload attendance file.
  Choose Balilihan Device 01; use the included sample CSV or upload samples/sample_biometric.csv.
  Map columns > review employee IDs > validate > confirm import.
  Four new punches are imported, a duplicate is skipped and one unknown ID is held for review.
  The two previously missing Jan 16 attendance entries are computed for the Jan 11–16 pay period.
  Attendance > Attendance Review > Exceptions: review the remaining missing time-out for Dennis Ramos
  and enter an illustrative time-out of 17:00, regular hours 8 and a reason.
  Review the period, then Approve attendance period and confirm to lock the demo dataset.
  Payroll > Weekly Payroll > Computation: see sample pay; Approval > Approve payroll;
  Salary Release > Record salary release > Publish payslips.
  Switch to Employee Portal > My Payslips to view the published sample payslip.

E. Android SMS gateway
  SMS & Notifications > SMS Logs > Phone Gateway Status.
  Simulate offline/online to illustrate gateway status; use Delivery Statistics and SMS Logs.
  Notification Center > Failed: retry a sample failed SMS. No SMS is sent.
  The client's phone, SIM and connectivity are the intended production delivery channel.
  SMS usage cost tracking is not included.

F. Customer mapping
  Subscribers > Customer Map: select a pin, search by name or account, inspect coordinates and
  open Google Maps directions. The offline illustrative map is not an actual Google Maps layer.
  Live plotting requires approved Google Maps credentials and connectivity.

DEMONSTRATION LIMITS
- This is an interactive browser-only prototype, not a production system or acceptance-ready software.
  Session changes are in memory and reset on reload. No actual payments, SMS, network commands,
  payroll payments, database writes or backend authorization are executed.
- The role and branch filters illustrate intended navigation and visibility; they are not security controls.
- The public website source is retained as a separate reference. The admin preview demonstrates linked
  content and form flow; live website integration is not implemented.
- Google Maps opens external directions for fictional coordinates. No actual maps API is connected.
- CSV biometric demo supports a combined timestamp and IN/OUT column; real device export and Excel
  support require actual files and implementation validation. Simple illustrative shift calculations only.
- Payroll figures and pay rules are fictional; actual compensation, holidays, deductions and applicable
  statutory rules need HR validation. This is not a payroll compliance calculator.
- CSV export and browser print are demonstrated; dedicated Excel/PDF exports and production document
  templates are not implemented here. Billing adjustment approval is simulated, not an actual ledger.
- Backup, security, integration, and selected administrative configuration views are explanatory previews.
  The implementation remains subject to the approved scope, contract, data sources and testing.
