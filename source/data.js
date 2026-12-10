const MODULES = [
  {
    "name": "Dashboard",
    "pages": [
      {
        "name": "Operations Overview",
        "tabs": [
          "Business Overview",
          "Subscriber Operations",
          "Billing & Collections",
          "Workforce Operations",
          "Job Order Board"
        ],
        "desc": "Branch/period filters; business key figures cards; outstanding job counts and board open details",
        "id": "operations-overview"
      },
      {
        "name": "Action Center",
        "tabs": [
          "Pending Approvals",
          "Pending Payments",
          "Billing Exceptions",
          "Upcoming Disconnections",
          "Outstanding Jobs",
          "Attendance Exceptions",
          "System Alerts"
        ],
        "desc": "Open source record; review actionable items",
        "id": "action-center"
      }
    ]
  },
  {
    "name": "Subscribers",
    "pages": [
      {
        "name": "Subscriber Directory",
        "tabs": [
          "All Subscribers",
          "Active",
          "Disconnected",
          "Pending Activation",
          "Inactive"
        ],
        "desc": "Register/edit subscriber; activate; change recurring due date; upgrade request. Profile: Overview, Subscription, Billing, Payments, Equipment, Job Orders, Location, History.",
        "id": "subscriber-directory"
      },
      {
        "name": "Internet Plans",
        "tabs": [
          "Active Plans",
          "Inactive Plans",
          "Pricing History"
        ],
        "desc": "Create/update plan; branch availability",
        "id": "internet-plans"
      },
      {
        "name": "Plan Upgrades",
        "tabs": [
          "Requests",
          "Approved & Scheduled",
          "Completed",
          "History"
        ],
        "desc": "Approve, schedule and confirm upgrade",
        "id": "plan-upgrades"
      },
      {
        "name": "Equipment Records",
        "tabs": [
          "Installed Equipment",
          "Retrieved Equipment",
          "Replacement History"
        ],
        "desc": "Record type, model, serial, MAC and IP addresses, dates and condition",
        "id": "equipment-records"
      },
      {
        "name": "Customer Map",
        "tabs": [
          "Interactive map",
          "missing coordinates"
        ],
        "desc": "Google Maps pins; branch/area/plan/status filters; set/update coordinates; open directions",
        "id": "customer-map"
      }
    ]
  },
  {
    "name": "Applications & Booking",
    "pages": [
      {
        "name": "Applications",
        "tabs": [
          "New Applications",
          "Under Review",
          "Approved",
          "Rejected & Cancelled"
        ],
        "desc": "Create; contact applicant; verify coverage; approve/reject",
        "id": "applications"
      },
      {
        "name": "Installation Bookings",
        "tabs": [
          "Pending Scheduling",
          "Scheduled",
          "Pending Activation",
          "Completed",
          "Cancelled"
        ],
        "desc": "Schedule/reschedule; create installation job; confirm activation",
        "id": "installation-bookings"
      },
      {
        "name": "Installation Calendar",
        "tabs": [
          "Daily",
          "Weekly",
          "Monthly"
        ],
        "desc": "Branch filters; technician availability",
        "id": "installation-calendar"
      }
    ]
  },
  {
    "name": "Job Orders",
    "pages": [
      {
        "name": "Job Order Records",
        "tabs": [
          "All Jobs",
          "Outstanding",
          "Scheduled",
          "Ongoing",
          "For Verification",
          "Completed",
          "Cancelled"
        ],
        "desc": "Create, prioritize, assign team/technician, reschedule, verify, print; job details, instructions, schedule, customer/location, materials, photos and completion remarks",
        "id": "job-order-records"
      },
      {
        "name": "Job Calendar",
        "tabs": [
          "Daily",
          "Weekly",
          "Monthly"
        ],
        "desc": "Technician availability; team workload; job location map",
        "id": "job-calendar"
      }
    ]
  },
  {
    "name": "Website Management",
    "pages": [
      {
        "name": "Website Content",
        "tabs": [
          "Internet Plans",
          "Service Coverage",
          "Announcements",
          "Business Information"
        ],
        "desc": "Edit, preview, publish/unpublish supported content",
        "id": "website-content"
      },
      {
        "name": "Website Preview",
        "tabs": [
          "Public Website",
          "Application Form",
          "Installation Request Form",
          "Customer Portal Access"
        ],
        "desc": "Preview supported pages and forms",
        "id": "website-preview"
      }
    ]
  },
  {
    "name": "Billing",
    "pages": [
      {
        "name": "Monthly Billings",
        "tabs": [
          "Overview",
          "All Bills",
          "Paid",
          "Unpaid",
          "Overdue"
        ],
        "desc": "Month/branch/plan/status filters; view bill, statement and subscriber; download statement",
        "id": "monthly-billings"
      },
      {
        "name": "Billing Schedule",
        "tabs": [
          "Upcoming Billings",
          "Billing Calendar",
          "Generation History",
          "Exceptions"
        ],
        "desc": "Preview; review exception; recalculate draft; approve/release; restart missed billing (authorized)",
        "id": "billing-schedule"
      },
      {
        "name": "Billing Adjustments",
        "tabs": [
          "All Adjustments",
          "Pending Approval",
          "Approved",
          "History"
        ],
        "desc": "Individual/bulk adjustments; credits, discounts and billing corrections",
        "id": "billing-adjustments"
      }
    ]
  },
  {
    "name": "Payments",
    "pages": [
      {
        "name": "Payment Records",
        "tabs": [
          "All Payments",
          "Cash",
          "GCash",
          "Refunds & Reversals"
        ],
        "desc": "Record cash; upload screenshot; acknowledgment; authorized refund/reversal",
        "id": "payment-records"
      },
      {
        "name": "Payment Verification",
        "tabs": [
          "Pending Verification",
          "On Hold",
          "Exceptions",
          "Verified",
          "Rejected"
        ],
        "desc": "Default screenshot grid; table view; enlarge; review; Verify & Next; hold/reject; branch/source, date and status filters",
        "id": "payment-verification"
      },
      {
        "name": "Reconciliation",
        "tabs": [
          "Daily Summary",
          "Transactions",
          "Discrepancies",
          "Closing History"
        ],
        "desc": "Review/close daily collections; export",
        "id": "reconciliation"
      }
    ]
  },
  {
    "name": "Collections",
    "pages": [
      {
        "name": "Outstanding Accounts",
        "tabs": [
          "All Outstanding",
          "Overdue",
          "Payment Extensions",
          "Collection Holds"
        ],
        "desc": "Review balances, extensions and holds",
        "id": "outstanding-accounts"
      },
      {
        "name": "Collection Follow-Up",
        "tabs": [
          "For Contact",
          "For Disconnection",
          "Promised Payments",
          "Follow-Up History"
        ],
        "desc": "Contact customer; log attempts/remarks; record commitment; request extension; refer payment",
        "id": "collection-follow-up"
      },
      {
        "name": "Service Management",
        "tabs": [
          "For Disconnection",
          "Disconnected",
          "For Reconnection",
          "Reconnected"
        ],
        "desc": "Authorize/confirm remote disconnection; hold; confirm restoration; request reinstallation",
        "id": "service-management"
      },
      {
        "name": "Equipment Pull-Out",
        "tabs": [
          "Waiting Period",
          "Eligible for Scheduling",
          "Scheduled",
          "Retrieved"
        ],
        "desc": "Schedule/reschedule/cancel; create linked job order",
        "id": "equipment-pull-out"
      }
    ]
  },
  {
    "name": "SMS & Notifications",
    "pages": [
      {
        "name": "Notification Center",
        "tabs": [
          "Overview",
          "Scheduled",
          "Queue",
          "Sent",
          "Failed"
        ],
        "desc": "Preview, retry and authorized announcement",
        "id": "notification-center"
      },
      {
        "name": "Message Templates",
        "tabs": [
          "Billing & Payments",
          "Collections",
          "Applications & Jobs",
          "Service Notifications"
        ],
        "desc": "Edit English/Cebuano templates; preview sample messages",
        "id": "message-templates"
      },
      {
        "name": "SMS Logs",
        "tabs": [
          "Phone Gateway Status",
          "Delivery Statistics",
          "SMS Logs"
        ],
        "desc": "Monitor message counts, phone gateway status and SMS logs.",
        "id": "sms-logs"
      }
    ]
  },
  {
    "name": "Employees",
    "pages": [
      {
        "name": "Employee Directory",
        "tabs": [
          "All Employees",
          "Active",
          "Inactive"
        ],
        "desc": "Register/edit; branch/position/account assignment. Profile: Overview, Personal, Employment, Biometric ID, Schedule, Attendance, Overtime & Leave, Payroll, Cash Advances, History.",
        "id": "employee-directory"
      },
      {
        "name": "Shift Management",
        "tabs": [
          "Shift Templates",
          "Weekly Roster",
          "Schedule Calendar",
          "Schedule History"
        ],
        "desc": "Create shift; assign individually/in bulk; change shift; assign rest days",
        "id": "shift-management"
      }
    ]
  },
  {
    "name": "Attendance",
    "pages": [
      {
        "name": "Attendance Records",
        "tabs": [
          "Daily Attendance",
          "Weekly Attendance",
          "Raw Biometric Logs"
        ],
        "desc": "View attendance/time records; request correction; export",
        "id": "attendance-records"
      },
      {
        "name": "Biometric Import",
        "tabs": [
          "Import History",
          "Employee Mapping",
          "Import Exceptions"
        ],
        "desc": "Upload biometric attendance export; save file mapping; match employee IDs; check and preview",
        "id": "biometric-import"
      },
      {
        "name": "Attendance Review",
        "tabs": [
          "Pending Review",
          "Exceptions",
          "Approved",
          "Locked Periods"
        ],
        "desc": "Compute/recalculate; correct; approve and lock period",
        "id": "attendance-review"
      }
    ]
  },
  {
    "name": "Overtime & Leave",
    "pages": [
      {
        "name": "Overtime Management",
        "tabs": [
          "Pending Requests",
          "Approved",
          "Rejected",
          "History"
        ],
        "desc": "Review request; verify worked hours; approve/reject",
        "id": "overtime-management"
      },
      {
        "name": "Leave Management",
        "tabs": [
          "Requests",
          "Leave Balances",
          "Approved",
          "History"
        ],
        "desc": "Review; approve/reject; classify paid/unpaid; authorized balance adjustment",
        "id": "leave-management"
      }
    ]
  },
  {
    "name": "Payroll",
    "pages": [
      {
        "name": "Weekly Payroll",
        "tabs": [
          "Summary",
          "Computation",
          "Exceptions",
          "Approval",
          "Salary Release",
          "History"
        ],
        "desc": "Generate/preview/recalculate draft; review adjustments; approve; record release",
        "id": "weekly-payroll"
      },
      {
        "name": "Digital Payslips",
        "tabs": [
          "Draft Payslips",
          "Published",
          "History"
        ],
        "desc": "Preview; publish; download PDF; print",
        "id": "digital-payslips"
      }
    ]
  },
  {
    "name": "Cash Advances",
    "pages": [
      {
        "name": "Advance Records",
        "tabs": [
          "Requests",
          "Pending Approval",
          "Active Advances",
          "Completed",
          "History"
        ],
        "desc": "Record request; approve; confirm actual release",
        "id": "advance-records"
      },
      {
        "name": "Repayments",
        "tabs": [
          "Outstanding Balances",
          "Scheduled Deductions",
          "Direct Repayments",
          "Repayment History"
        ],
        "desc": "Set repayment schedule; record direct repayment; authorized payroll deduction",
        "id": "repayments"
      }
    ]
  },
  {
    "name": "Reports",
    "pages": [
      {
        "name": "Report Center",
        "tabs": [
          "Subscribers",
          "Billing & Collections",
          "Payments",
          "Applications & Installations",
          "Job Orders",
          "SMS",
          "Employees & Attendance",
          "Payroll & Cash Advances"
        ],
        "desc": "Branch/date/period/employee/plan/status/category filters; generate, preview, export Excel/CSV/PDF, print",
        "id": "report-center"
      }
    ]
  },
  {
    "name": "Settings",
    "pages": [
      {
        "name": "General",
        "tabs": [
          "Business Information",
          "Branches & Service Areas",
          "Regional Settings",
          "Document Templates"
        ],
        "desc": "Business identity, numbering and branch configuration",
        "id": "general"
      },
      {
        "name": "Business Rules",
        "tabs": [
          "Subscribers",
          "Billing",
          "Payments",
          "Collections",
          "SMS",
          "Job Orders",
          "Attendance",
          "Payroll",
          "Website"
        ],
        "desc": "Configure approved policies and effective dates",
        "id": "business-rules"
      },
      {
        "name": "Users & Access",
        "tabs": [
          "Users",
          "Roles",
          "Permissions",
          "Approval Rules",
          "Access History"
        ],
        "desc": "Create/deactivate user; assign roles/branches; reset password; modify permissions",
        "id": "users-access"
      },
      {
        "name": "System Administration",
        "tabs": [
          "Automation",
          "Integrations",
          "Data Import",
          "Backup & Recovery",
          "Security",
          "Audit Logs"
        ],
        "desc": "Monitor and retry automatic tasks; configure integrations; import existing records; manage backups and audits",
        "id": "system-administration"
      }
    ]
  }
];
const TODAY='2027-01-20', BRANCHES=['Balilihan','Catigbian'], ROLES=['Owner / Super Admin','Branch Manager','Administrative Staff','Accounting Staff','Customer Support Staff','HR / Payroll Officer','Technician / Team Leader','Employee','Customer / Subscriber','Technical Administrator'];
const dt=(y,m,d)=>new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10), add=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10), days=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000), nextDue=(d,n=1,anchor=Number(d.slice(8)))=>{let x=new Date(d+'T00:00:00Z'),y=x.getUTCFullYear(),m=x.getUTCMonth()+n;return new Date(Date.UTC(y,m,Math.min(anchor,new Date(Date.UTC(y,m+1,0)).getUTCDate()))).toISOString().slice(0,10)};
const PLAN_SEED=[{id:'PL-01',name:'Home 35 Mbps',rate:799,speed:'35 Mbps',status:'Active',branch:'All branches'},{id:'PL-02',name:'Home 50 Mbps',rate:999,speed:'50 Mbps',status:'Active',branch:'All branches'},{id:'PL-03',name:'Home 100 Mbps',rate:1299,speed:'100 Mbps',status:'Active',branch:'All branches'},{id:'PL-04',name:'Home 150 Mbps',rate:1499,speed:'150 Mbps',status:'Active',branch:'All branches'},{id:'PL-05',name:'Legacy 20 Mbps',rate:599,speed:'20 Mbps',status:'Inactive',branch:'All branches'}];
const FIRST=['Maria','Jose','Lorna','Ramon','Ana','Daniel','Grace','Marvin','Elena','Joel','Carmen','Rico','Teresa','Paolo','Jessa','Arnold','Rhea','Nestor','Cynthia','Leo','Mila','Carlo','Liza','Rodel'], LAST=['Santos','Dela Cruz','Reyes','Bautista','Garcia','Flores','Torres','Mendoza','Ramos','Villanueva','Castro','Aquino','Navarro','Gonzales','Fernandez','Mercado','Dizon','Rivera','Cruz','Lim','Pascual','Morales','Lopez','Perez'];
const seed=()=>{
let plans=structuredClone(PLAN_SEED),subs=[],bills=[],payments=[],proofs=[],jobs=[],logs=[],contacts=[],adjustments=[],employees=[],punches=[],attendance=[],imports=[],apps=[],bookings=[],upgrades=[],advances=[],requests=[],repayments=[],audit=[],reconciliations=[];
for(let i=0;i<60;i++){let id='JF-'+String(i+1).padStart(4,'0'),branch=i%5<3?'Balilihan':'Catigbian',plan=plans[i%4],anchor=[5,10,15,17,19,20,23,25,29,30,31,2][i%12],status=i>=57?'Pending Activation':i===8||i===13||i===25?'Disconnected':i===56?'Inactive':'Active';if(status==='Disconnected')anchor=i===8?10:i===13?5:15;let activated=dt(2026,10,anchor),due=dt(2027,1,anchor),disconnected=i===8?'2026-12-16':i===13?'2027-01-10':i===25?'2027-01-20':'';let sub={id,name:FIRST[i%24]+' '+LAST[(i+Math.floor(i/24)*7)%24],branch,area:branch==='Balilihan'?['Poblacion','Cabad','Del Carmen Weste','Hanopol Norte'][i%4]:['Poblacion','Baang','Bagtic','Liboron'][i%4],plan:plan.id,rate:plan.rate,anchor,activated:status==='Pending Activation'?'':activated,status,disconnected,equipment:status==='Pending Activation'?'Not installed':i===8?'Retrieved':'Installed',serial:status==='Pending Activation'?'':'ONU-DEMO-'+String(i+1).padStart(4,'0'),phone:'09XX-XXX-'+String(1000+i),lat:i%17===0?null:+((branch==='Balilihan'?9.755:9.85)+(i%7-3)*.0031).toFixed(5),lng:i%17===0?null:+((branch==='Balilihan'?123.973:123.999)+(i%9-4)*.0032).toFixed(5),restored:'',hold:'',notes:'Fictional subscriber for demonstration'};subs.push(sub);
if(status==='Pending Activation'||status==='Inactive')continue;
let periods=i===8?['2026-12']:['2026-12','2027-01'];for(let mo of periods){let [y,m]=mo.split('-').map(Number),d=dt(y,m,anchor),gen=add(d,-5);if(gen>TODAY)continue;let old=mo==='2026-12',paid=old?i!==8:status==='Active'&&i%4===0&&i!==0,exception=!old&&i===30;let inv={id:'INV-'+mo.replace('-','')+'-'+String(i+1).padStart(3,'0'),sub:id,branch,month:mo,due:d,issued:gen,periodStart:nextDue(d,-1,anchor),amount:plan.rate,paid:paid?plan.rate:0,status:exception?'Exception':paid?'Paid':'Published',reason:exception?'Plan rate differs from approved pricing':''};bills.push(inv);if(paid){payments.push({id:'PAY-'+String(payments.length+1).padStart(4,'0'),sub:id,bill:inv.id,branch,amount:plan.rate,method:i%3?'GCash':'Cash',date:old?add(d,-1):d>TODAY?TODAY:add(d,-1),ref:i%3?'DEMO-'+(600000+payments.length):'CASH-'+(600000+payments.length),status:'Posted'});}}
}
for(let i of [0,2,5,9,15,18,27,33,41]){let s=subs[i],inv=bills.find(b=>b.sub===s.id&&b.month==='2027-01'&&b.status==='Published');if(!inv)continue;proofs.push({id:'SUBM-'+String(proofs.length+1).padStart(3,'0'),sub:s.id,bill:inv.id,branch:s.branch,amount:inv.amount,ref:'DEMO-GC-'+(810021+proofs.length),date:'2027-01-19',source:i%2?'Messenger':'Customer Portal',status:i===27?'On Hold':i===41?'Exceptions':'Pending Verification',reason:i===27?'Receipt not located in receiving account':i===41?'Reference needs clarification':'',image:''});}
let postedSample=payments.find(p=>p.method==='GCash'&&p.date.startsWith('2027-01'));if(postedSample)proofs.push({id:'SUBM-VER-01',sub:postedSample.sub,bill:postedSample.bill,branch:postedSample.branch,amount:postedSample.amount,ref:postedSample.ref,date:postedSample.date,source:'Customer Portal',status:'Verified',reason:'Matched to the received transaction.',image:''});proofs.push({id:'SUBM-REJ-01',sub:subs[5].id,bill:'',branch:subs[5].branch,amount:subs[5].rate,ref:'DEMO-REJECTED-01',date:'2027-01-10',source:'Messenger',status:'Rejected',reason:'Reference not found; customer asked to resubmit.',image:''});
const empNames=['Miguel Cruz','Janelle Flores','Mark Villanueva','Alyssa Reyes','Ruben Torres','Katrina Lim','Dennis Ramos','Nina Castro','Eric Bautista','Lourdes Garcia','Jun Mendoza','Celine Aquino'];let positions=['Technician','Accounting Staff','Technician','Customer Support Staff','Team Leader','HR / Payroll Officer','Technician','Administrative Staff','Technician','Branch Manager','Technician','Accounting Staff'];for(let i=0;i<12;i++){let branch=i<6?'Balilihan':'Catigbian',id='EMP-'+String(i+1).padStart(3,'0');employees.push({id,name:empNames[i],branch,position:positions[i],device:branch+' Device 01',bio:String(1001+i%6),shift:i===2?'Night 22:00–06:00':'Day 08:00–17:00',rate: i===4||i===9?720:600,status:i===11?'Inactive':'Active',team:branch==='Balilihan'?'Team A':'Team B'});if(i===11)continue;for(let d=11;d<=16;d++){let date=dt(2027,1,d),night=i===2,missing=i===6&&d===15,late=i===1&&d===12?15:0,ot=i===0&&d===14?1:0;if(i<2&&d===16){attendance.push({id:'ATT-'+id+'-'+date,emp:id,branch,date,in:'—',out:'—',regular:0,ot:0,night:0,late:0,status:'Exception',reason:'Biometric export not yet imported'});continue;}let ins=date+' '+(night?'22:00':late?'08:15':'08:00'),outs=(night?add(date,1):date)+' '+(night?'06:00':ot?'18:00':'17:00');punches.push({id:'LOG-'+(punches.length+1),emp:id,device:branch+' Device 01',bio:String(1001+i%6),timestamp:ins,type:'IN',branch});if(!missing)punches.push({id:'LOG-'+(punches.length+1),emp:id,device:branch+' Device 01',bio:String(1001+i%6),timestamp:outs,type:'OUT',branch});attendance.push({id:'ATT-'+id+'-'+date,emp:id,branch,date,in:ins.slice(11),out:missing?'—':outs.slice(11),regular:missing?0:8-late/60,ot:missing?0:ot,night:night?8:0,late,status:missing?'Exception':i<4?'Approved':'Pending Review',reason:missing?'Missing time-out':''});}}
const kinds=['New Installation','Customer Repair','Equipment Pull-Out','Network Maintenance','Equipment Replacement','Plan Upgrade','Site Inspection','Service Interruption','Equipment Reinstallation','Customer Repair','New Installation','Customer Repair'];const st=['Pending','Assigned','Scheduled','In Progress','For Verification','Assigned','On Hold','En Route','Pending','Completed','Scheduled','Completed'];let ids=[57,4,8,6,12,14,21,32,25,45,58,50];for(let i=0;i<kinds.length;i++){let s=subs[ids[i]],branch=s.branch;jobs.push({id:'JO-2027-'+String(i+1).padStart(3,'0'),sub:kinds[i]==='Network Maintenance'?'':s.id,branch,category:kinds[i],status:st[i],priority:i%4===1?'High':'Normal',team:branch==='Balilihan'?'Team A':'Team B',assigned:st[i]==='Pending'?'':employees.find(e=>e.branch===branch&&e.position==='Technician').id,date:add(TODAY,(i%5)-2),notes:['Confirm signal and provision service','Intermittent connection reported','Retrieve ONU and power adapter','Inspect distribution cabinet','Replace defective ONU','Confirm new speed profile'][i%6],completion:st[i]==='For Verification'||st[i]==='Completed'?'Work completed; sample evidence reviewed.':'',photo:''});}jobs[0].date='2027-01-21';jobs[0].status='Scheduled';jobs[0].assigned='';jobs[2].sub=subs[13].id;jobs[2].branch=subs[13].branch;jobs[2].team=jobs[2].branch==='Balilihan'?'Team A':'Team B';jobs[2].date='2027-01-27';jobs[2].status='Scheduled';jobs[2].assigned=employees.find(e=>e.branch===jobs[2].branch&&e.position==='Technician').id;jobs[8].category='Customer Repair';jobs[8].sub=subs[22].id;jobs[8].branch=subs[22].branch;jobs[8].team=jobs[8].branch==='Balilihan'?'Team A':'Team B';
for(let i=0;i<6;i++){let s=subs[57+i%3],branch=s.branch;apps.push({id:'APP-'+String(i+1).padStart(3,'0'),name:i<3?s.name:['Emil Abad','Rosalie Yap','Julius Tan'][i-3],branch,plan:plans[i%4].id,date:add(TODAY,-i),status:i<2?'Approved':i===2?'Under Review':i===5?'Rejected':'New Applications',sub:i<3?s.id:'',fee:0});if(i<2)bookings.push({id:'BK-00'+(i+1),sub:s.id,branch,date:add(TODAY,i+1),status:i===0?'Scheduled':'Pending Scheduling',job:i===0?jobs[0].id:'',fee:0});}
for(let i of [10,14,35]){let s=subs[i];upgrades.push({id:'UP-'+i,sub:s.id,branch:s.branch,from:s.plan,to:'PL-04',date:nextDue(dt(2027,1,s.anchor)),status:i===14?'Approved & Scheduled':'Requests'});}
for(let i of [0,2,5,13,25,32]){let s=subs[i];contacts.push({id:'CALL-'+(i+1),sub:s.id,branch:s.branch,date:'2027-01-19',status:i===2?'Promised Payments':i===5?'No response':'Contacted',notes:i===2?'Customer intends to settle on Jan 21. No extension approved.':'Reminder sent; awaiting response.'});}
for(let i of [1,4,9]){let e=employees[i];advances.push({id:'CA-00'+i,emp:e.id,branch:e.branch,amount:1500+i*100,balance:i===9?0:1000,weekly:250,status:i===1?'Pending Approval':i===9?'Completed':'Active Advances',date:'2027-01-12'});}
for(let i of [0,3,4,7,8]){let e=employees[i];requests.push({id:'REQ-'+i,emp:e.id,branch:e.branch,type:i%2?'Leave':'Overtime',date:'2027-01-21',detail:i%2?'Personal leave · 1 day':'Network maintenance · 2 hours',status:i===4?'Approved':'Pending Requests'});}
for(let b of bills.filter(b=>b.month==='2027-01'&&b.status!=='Exception')){logs.push({id:'SMS-'+(logs.length+1),sub:b.sub,branch:b.branch,event:'Monthly billing notice',date:b.issued,status:'Sent',message:'Your JFTECH bill is due '+b.due+'. Amount PHP '+b.amount+'.'});if(b.paid===0&&add(b.due,3)<=TODAY)logs.push({id:'SMS-'+(logs.length+1),sub:b.sub,branch:b.branch,event:'Overdue / disconnection warning',date:add(b.due,3),status:b.sub==='JF-0006'?'Failed':'Sent',message:'Please settle PHP '+b.amount+' to avoid service disconnection.'});}
for(let p of payments.filter(p=>p.date.startsWith('2027-01')))logs.push({id:'SMS-'+(logs.length+1),sub:p.sub,branch:p.branch,event:'Payment confirmation',date:p.date,status:'Sent',message:'Payment of PHP '+p.amount+' verified.'});for(let b of bills.filter(b=>b.month==='2027-01'&&b.status==='Published'&&add(b.due,-3)<=TODAY))logs.push({id:'SMS-'+(logs.length+1),sub:b.sub,branch:b.branch,event:'Upcoming due reminder',date:add(b.due,-3),status:'Sent',message:'Your bill is due '+b.due+'.'});logs.push({id:'SMS-'+(logs.length+1),sub:'JF-0007',branch:subs[6].branch,event:'Upcoming due reminder',date:'2027-01-20',status:'Queued',message:'Your upcoming bill is due Jan 23.'});logs.push({id:'SMS-'+(logs.length+1),sub:'JF-0008',branch:subs[7].branch,event:'Upcoming due reminder',date:'2027-01-22',status:'Scheduled',message:'Your upcoming bill is due Jan 25.'});imports.push({id:'IMP-001',branch:'Balilihan',file:'balilihan_jan11-16.csv',date:'2027-01-18',rows:punches.filter(x=>x.branch==='Balilihan').length,status:'Imported'},{id:'IMP-002',branch:'Catigbian',file:'catigbian_jan11-16.csv',date:'2027-01-18',rows:punches.filter(x=>x.branch==='Catigbian').length,status:'Imported'});adjustments.push({id:'ADJ-001',sub:subs[30].id,branch:subs[30].branch,amount:-100,reason:'Sample service credit request',status:'Pending Approval',date:'2027-01-19'});return {plans,subs,bills,payments,proofs,jobs,logs,contacts,adjustments,employees,punches,attendance,imports,apps,bookings,upgrades,advances,requests,repayments,audit,reconciliations,settings:{lead:5,warning:3,disconnect:5,pullStart:15,pullEnd:30,gateway:'Online',business:'JFTECH',smsPhone:'09XX-XXX-0101',payrollStatus:'Draft',attendanceLocked:false},templates:[{id:'TPL-01',category:'Billing & Payments',name:'Monthly billing notice',english:'JFTECH: Your bill of PHP {amount} is due {due_date}. Thank you.',cebuano:'JFTECH: Ang imong bayranan nga PHP {amount} kay sa {due_date}. Salamat.',status:'Enabled'},{id:'TPL-02',category:'Billing & Payments',name:'Upcoming due reminder',english:'Your bill is due {due_date}. Please settle your balance.',cebuano:'Palihog bayri ang imong balanse sa {due_date}.',status:'Enabled'},{id:'TPL-03',category:'Collections',name:'Advance disconnection warning',english:'Please settle PHP {amount} before {disconnect_date} to avoid disconnection.',cebuano:'Palihog bayri ang PHP {amount} aron malikayan ang pagputol sa serbisyo.',status:'Enabled'},{id:'TPL-04',category:'Billing & Payments',name:'Payment confirmation',english:'Payment of PHP {amount} verified. Thank you.',cebuano:'Nakumpirma ang imong bayad nga PHP {amount}. Salamat.',status:'Enabled'},{id:'TPL-05',category:'Applications & Jobs',name:'Installation schedule',english:'Your installation is scheduled for {date}.',cebuano:'Ang installation nimo kay sa {date}.',status:'Disabled'},{id:'TPL-06',category:'Service Notifications',name:'Service restored',english:'Your service has been restored.',cebuano:'Nibalik na ang imong serbisyo.',status:'Disabled'}],content:[{id:'WEB-01',name:'Service coverage',category:'Service Coverage',text:'Selected areas in Balilihan and Catigbian, subject to site verification.',status:'Published'},{id:'WEB-02',name:'Maintenance advisory',category:'Announcements',text:'Scheduled maintenance will be announced to affected customers.',status:'Draft'},{id:'WEB-03',name:'Business introduction',category:'Business Information',text:'Local internet service for homes and businesses.',status:'Published'}]};};
