/* BT42.195km Race 2026 — Control Room logic */

(function () {
  // Bootstrap accounts (always available). Chair can create more ops accounts.
  const COMMITTEE_PIN = 'bt42oc';
  const CHAIR_PIN = 'bt42chair';
  const CHAIR_HASH_KEY = 'bt42_chair_password_hash';
  const STAFF_KEY = 'bt42_staff_users';
  const SITE_CONTENT_KEY = 'bt42_site_content';
  const SESSION_USER_KEY = 'bt42_control_user';

  const STORAGE_KEY = 'bt42_checklist_status';
  const SPONSOR_KEY = 'bt42_sponsor_status';
  const NOTES_KEY = 'bt42_control_notes';
  const DASH_KEY = 'bt42_dashboard_metrics';
  const DEADLINE_KEY = 'bt42_deadline_status';
  const CHAIR_NOTES_KEY = 'bt42_chair_meeting_notes_edits';
  const BUDGET_KEY = 'bt42_budget_edits';
  const ROLES_KEY = 'bt42_roles_edits';
  const ATTEND_KEY = 'bt42_meeting_attendance';
  const PAYMENT_KEY = 'bt42_payment_status';
  const SIGS_KEY = 'bt42_esignatures';
  const FINISH_KEY = 'bt42_finish_status';
  const BIB_KEY = 'bt42_bib_numbers';
  const SYNC_TOKEN_KEY = 'bt42_oc_sync_token';
  const SYNC_META_KEY = 'bt42_oc_sync_meta';
  const VOL_KEY = 'bt42_volunteers';
  const SEED_VOLUNTEERS = [
    { fullName: 'Magret Kachingwe', email: 'kachingwemaggie43@gmail.com', phone: '', note: '' },
    { fullName: 'Leah Maliro', email: 'leahmaliro9@gmail.com', phone: '', note: '' },
    { fullName: 'Princess Muleka', email: 'mulekaprincess@gmail.com', phone: '', note: '' },
    { fullName: 'Mphatso Makuwila', email: 'makuwilam@gmail.com', phone: '', note: '' },
    { fullName: 'Pemphero Tembo', email: 'pemphotembo00@gmail.com', phone: '', note: '' },
    { fullName: 'Henry Vesha', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Japhet Shadreck', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'John Nyondo', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Maxon Shadreck', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Peter Wilard', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Christina Banda', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Samuel Gremu', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Chimwemwe Kadumba', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Benson Machilinga', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Christian Lipemba', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Prince Ligomeka', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Abdul Sallam', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Shepard Katsitsi', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Moses Zakeyu', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Malumbo Nyirenda', email: 'malumbonyirenda03@gmail.com', phone: '', note: '' },
    { fullName: 'Ronald Kandulu', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Yvonne Thunga', email: 'Yvonnethunga@gmail.com', phone: '', note: '' },
    { fullName: 'Lackson Gama', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Robert Malanda', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Steven Kachigamba', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Hope Matchado', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Ian Thindwa', email: 'thindwaian@gmail.com', phone: '', note: '' },
    { fullName: 'Precious Kazombo', email: 'preciousjonathan456@gmail.com', phone: '', note: '' },
    { fullName: 'Ledison Chipili', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Mary Luwanya', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Paul Bulaziyo', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Martha Sabola', email: 'marthasabola727@gmail.com', phone: '', note: '' },
    { fullName: 'Thom Kamoto', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Patricia Kambalame', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Linet Kayuni', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Austin Mndolo', email: 'austinmndolo7@gmail.com', phone: '', note: '' },
    { fullName: 'Yamikani Lozi', email: 'loziyamikan@gmail.com', phone: '', note: '' },
    { fullName: 'Andrew Lunda', email: 'lundaandrew99@gmail.com', phone: '', note: '' },
    { fullName: 'Enerst Kapito', email: 'kapitoernest@gmail.com', phone: '', note: '' },
    { fullName: 'Chimwemwe Khoza', email: 'khozachimwemwe3@gmail.com', phone: '', note: '' },
    { fullName: 'Sekelani Makuluni', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Robert Kamwendo', email: 'robertkamwendo2001@gmail.com', phone: '', note: '' },
    { fullName: 'Loveness Thyolani', email: 'thyolaniloveness@gmail.com', phone: '', note: '' },
    { fullName: 'Francis Makuluni', email: 'fmakuluni5@gmail.com', phone: '', note: '' },
    { fullName: 'Angellina Chiphwanya', email: 'angellinachiphwanya@gmail.com', phone: '', note: '' },
    { fullName: 'Mathews Chipapi', email: 'matthewschipapi@gmail.com', phone: '', note: '' },
    { fullName: 'Moffat Mkandawire', email: 'moffatmkandawire202@gmail.com', phone: '', note: '' },
    { fullName: 'Linly Masona', email: 'linlymasona7@gmail.com', phone: '', note: '' },
    { fullName: 'Francisco Machira', email: 'franciscomachila@gmail.com', phone: '', note: '' },
    { fullName: 'Flavia Zamaere', email: 'zamaeref@gmail.com', phone: '', note: '' },
    { fullName: 'Clara Mhone', email: 'claramhone1@gmail.com', phone: '', note: '' },
    { fullName: 'Aaron Wallani', email: 'aaronwallani@gmail.com', phone: '', note: '' },
    { fullName: 'Tusekire Sibale', email: 'sibaletusekire@gmail.com', phone: '', note: '' },
    { fullName: 'Yohane Chikalipo', email: 'yohanechikalipo2@gmail.com', phone: '', note: '' },
    { fullName: 'Jacqueline Chiphwanya', email: 'jacquelinechiphwanya87@gmail.com', phone: '', note: '' },
    { fullName: 'Mphatso Sibu', email: 'Bratsoicecubes@gmail.com', phone: '', note: '' },
    { fullName: 'Samson Nyirenda', email: 'samlasco3085@gmail.com', phone: '', note: '' },
    { fullName: 'Tiwale Tawala  Walleni', email: 'wallanitiwale@gmail.com', phone: '', note: '' },
    { fullName: 'Gitrick Nyambi', email: 'gracianmk@gmail.com', phone: '', note: '' },
    { fullName: 'Taonga Mwale', email: 'taonga.mwale@outlook.com', phone: '', note: '' },
    { fullName: 'Madalitso Brown Sinduwa', email: 'sinduwa21chibwe@gmail.com', phone: '', note: '' },
    { fullName: 'Tiyanjane Kalongonda', email: 'ethapok@gmail.com', phone: '', note: '' },
    { fullName: 'Tinyade Kasinja', email: 'tnyadekasinja@gmail.com', phone: '', note: '' },
    { fullName: 'Merria Ndalama', email: 'meriandalama300@gmail.com', phone: '', note: '' },
    { fullName: 'Sarah Chidambe', email: 'limbikanichiumia@gmail.com', phone: '', note: '' },
    { fullName: 'Lawrence katete', email: 'laurencecestephen3@gmail.com', phone: '', note: '' },
    { fullName: 'Leshina Tepani', email: 'leshinatepani9@gmail.com', phone: '', note: '' },
    { fullName: 'Douglas Sikanyika', email: 'georgeluhanga30@gmail.com', phone: '', note: '' },
    { fullName: 'Emmanuel Mambo', email: 'georgeluhanga30@gmail.com', phone: '', note: '' },
    { fullName: 'Marion Kalea', email: 'Marionkalea95@gmail.com', phone: '', note: '' },
    { fullName: 'Gladys Maluwa', email: 'gladysmaluwa1@gmail.com', phone: '', note: '' },
    { fullName: 'Joyce Pande', email: '', phone: '', note: '' },
    { fullName: 'Innocent Chilongo', email: '', phone: '', note: '' }
  ];
  function volunteerNameKey(v) {
    return String(v.fullName || v.name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }
  function ensureSeedVolunteers() {
    const list = loadVolunteers();
    const have = new Set(list.map(volunteerNameKey).filter(Boolean));
    let added = 0;
    SEED_VOLUNTEERS.forEach((s) => {
      const k = volunteerNameKey(s);
      if (have.has(k)) {
        const cur = list.find((v) => volunteerNameKey(v) === k);
        if (cur) {
          if (s.email && cur.email !== s.email) { cur.email = s.email; added += 1; }
          if (s.phone && !cur.phone) { cur.phone = s.phone; added += 1; }
          if (s.note && !cur.note) cur.note = s.note;
        }
        return;
      }
      list.push({
        fullName: s.fullName,
        email: s.email || '',
        phone: s.phone || '',
        note: s.note || '',
        status: 'selected',
        roles: [],
        source: 'chair-csv-26sep',
        createdAt: new Date().toISOString()
      });
      have.add(k);
      added += 1;
    });
    const allowed = new Set(SEED_VOLUNTEERS.map(volunteerNameKey));
    const pruned = list.filter((v) => allowed.has(volunteerNameKey(v)));
    const removed = list.length - pruned.length;
    if (added || removed) {
      saveVolunteers(pruned);
      if (getSyncToken()) {
        livePush({ volunteers: pruned, replaceVolunteers: true }).catch(() => {});
      }
    }
    return pruned;
  }
  const APPROVALS_KEY = 'bt42_chair_approvals';
  const APPROVALS_SEED = [
    {
      id: 'ap-tents-145',
      requested: '2026-09-18',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'KC Investments / clinic & tents',
      bank: '',
      account: '',
      items: 'Tent + 200 chairs; tent clinic (mobile toilet / transport / attendants as quoted)',
      amount: 145000,
      vat: 0,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-toilet-640',
      requested: '2026-09-18',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Toilet hire (Paws Printing and Allied Works)',
      bank: 'National Bank of Malawi',
      account: '1000841494',
      items: 'Mobile toilet hire MK450,000; transport hire MK100,000; attendants allowance MK90,000',
      amount: 640000,
      vat: 0,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-omega-340750',
      requested: '2026-09-16',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Omega Signs and Graphics',
      bank: 'National Bank of Malawi',
      account: '1006551347',
      items: 'Hanging banners — 5 m × 2 @ MK145,000',
      amount: 290000,
      vat: 50750,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-mphatso-590',
      requested: '2026-09-16',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Mphatso Chakhadza',
      bank: 'National Bank of Malawi',
      account: '100035106',
      items: '20 promotion posters MK15,000; victory stand MK20,000; main poster MK30,000; 2 start/finish arches MK50,000; 3 dummy cheques MK60,000; direction arrow MK20,000; 3 T-shirt chest numbers MK60,000; backdrop banner MK50,000',
      amount: 590000,
      vat: 0,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-medals-456',
      requested: '2026-09-18',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Phatafuli medals',
      bank: '',
      account: '',
      items: '18 winning medals (6 gold, 6 silver, 6 bronze) @ MK9,500 = MK171,000; 30 participation medals (42.195 km) MK285,000',
      amount: 456000,
      vat: 0,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-paws-810',
      requested: '2026-09-16',
      approvedOn: '2026-09-19',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Paws Printing and Allied Works',
      bank: 'National Bank of Malawi',
      account: '1000841494',
      items: '600 vinyl chest numbers @ MK750 = MK450,000; 9 dummy cheques (3 races) @ MK40,000 = MK360,000',
      amount: 810000,
      vat: 0,
      mode: 'Cash',
      status: 'approved',
      comment: 'Approved by Chair — Chifundo Tenthani',
      ref: 'As per quotations'
    },
    {
      id: 'ap-gazette-5500',
      requested: '2026-09-16',
      approvedOn: '',
      requestedBy: 'Marketing Organizing Subcommittee (Makawa)',
      payee: 'Gazette Media',
      bank: 'National Bank of Malawi',
      account: '1687514',
      items: '250 branded pilot T-shirts @ MK22,000',
      amount: 5500000,
      vat: 0,
      mode: 'Cash',
      status: 'pending',
      comment: 'Requisition received — Chair signature line on the form was blank',
      ref: 'As per quotations'
    }
  ];

  let unlocked = sessionStorage.getItem('bt42_control_unlocked') === '1';
  let isChair = sessionStorage.getItem('bt42_control_role') === 'chair';
  let currentUser = sessionStorage.getItem(SESSION_USER_KEY) || '';
  let perms = {
    payment: sessionStorage.getItem('bt42_perm_payment') === '1',
    bibs: sessionStorage.getItem('bt42_perm_bibs') === '1',
    finish: sessionStorage.getItem('bt42_perm_finish') === '1',
    volunteers: sessionStorage.getItem('bt42_perm_volunteers') === '1',
    manageStaff: sessionStorage.getItem('bt42_perm_staff') === '1',
    requisitions: sessionStorage.getItem('bt42_perm_requisitions') === '1'
  };
  // Chair always has all perms
  if (isChair) {
    perms = { payment: true, bibs: true, finish: true, volunteers: true, manageStaff: true, requisitions: true };
  }

  async function sha256(text) {
    try {
      const data = new TextEncoder().encode(String(text));
      const buf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      // Fallback (weak) if subtle unavailable
      let h = 0;
      const s = String(text);
      for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i) | 0;
      return 'x' + Math.abs(h).toString(16);
    }
  }

  function loadStaffUsers() {
    try {
      const list = JSON.parse(localStorage.getItem(STAFF_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  }
  function saveStaffUsers(list) {
    localStorage.setItem(STAFF_KEY, JSON.stringify(list || []));
  }
  const STAFF_SEED = [
    { username: 'nkanyenda', displayName: 'Nkanyenda', canPayment: true, canBibs: true, canFinish: true, canVolunteers: false, canRequisitions: false },
    { username: 'amsowoya', displayName: 'A. Msowoya', canPayment: true, canBibs: true, canFinish: true, canVolunteers: false, canRequisitions: false },
    { username: 'gmkandawire', displayName: 'G.M. Kandawire', canPayment: false, canBibs: false, canFinish: false, canVolunteers: true, canRequisitions: false },
    { username: 'gmkanndawire', displayName: 'G.M. Kandawire', canPayment: false, canBibs: false, canFinish: false, canVolunteers: true, canRequisitions: false }
  ];
  const STAFF_SEED_HASH = '23d2e5c3930ee244592833d76acebaa45a159a301147f885bc6c1c176ccafb28';
  function ensureSeedStaff() {
    const list = loadStaffUsers();
    let added = 0;
    STAFF_SEED.forEach((s) => {
      const existing = list.find((u) => String(u.username || '').toLowerCase() === s.username);
      if (existing) {
        if (!existing.see) {
          existing.see = s.canVolunteers
            ? { dash: true, participants: false, volunteers: true, results: false, survey: false, meetings: false, budget: false, runsheet: false, roles: false, notes: false }
            : { dash: true, participants: true, volunteers: false, results: true, survey: false, meetings: false, budget: false, runsheet: false, roles: false, notes: false };
          added += 1;
        }
        return;
      }
      list.push({
        username: s.username,
        displayName: s.displayName,
        passwordHash: STAFF_SEED_HASH,
        role: 'ops',
        canPayment: !!s.canPayment,
        canBibs: !!s.canBibs,
        canFinish: !!s.canFinish,
        canVolunteers: !!s.canVolunteers,
        canRequisitions: !!s.canRequisitions,
        disabled: false,
        seeded: true,
        see: s.canVolunteers
          ? { dash: true, participants: false, volunteers: true, results: false, survey: false, meetings: false, budget: false, runsheet: false, roles: false, notes: false }
          : { dash: true, participants: true, volunteers: false, results: true, survey: false, meetings: false, budget: false, runsheet: false, roles: false, notes: false },
        createdAt: new Date().toISOString()
      });
      added += 1;
    });
    if (added) {
      saveStaffUsers(list);
      if (typeof getSyncToken === 'function' && getSyncToken()) {
        livePush({ staffUsers: list }).catch(() => {});
      }
    }
    return list;
  }
  function canPayment() { return isChair || !!perms.payment; }
  function canBibs() { return isChair || !!perms.bibs; }
  function canFinish() { return isChair || !!perms.finish; }
  function canManageStaff() { return isChair || !!perms.manageStaff; }
  function canVolunteers() {
    const u = String(currentUser || '').toLowerCase();
    return isChair || !!perms.volunteers || u === 'gmkanndawire' || u === 'gmkandawire';
  }
  function canAssignVolunteerRole() {
    return !!(unlocked && (isChair || currentUser));
  }
  const VOL_DUTY_ALL = 'Any other duties as assigned by the organisers';
  const VOL_ROLE_OPTIONS = ['Water kiosk','Marshal','Registration','Medical','Protocol','Security','Catering','Transport','Finish / timing','Call room','Media','Tug of war','Aerobics','Course sweeping','Race volunteer'];
  function volunteerRoles(v) {
    const raw = v && (Array.isArray(v.roles) ? v.roles : String((v && v.role) || '').split(/[;,|/]+/));
    const out = [];
    (raw || []).forEach((r) => {
      const s = String(r || '').trim();
      if (s && out.indexOf(s) < 0 && s !== VOL_DUTY_ALL) out.push(s);
    });
    out.push(VOL_DUTY_ALL);
    return out;
  }
  function volunteerRoleLabel(v) {
    return volunteerRoles(v).join('; ');
  }
  function volunteerCertRole(v) {
    const roles = volunteerRoles(v).filter((r) => r !== VOL_DUTY_ALL);
    const label = roles.length ? roles.join('; ') : 'Race volunteer';
    return String(label).replace(/\s*;?\s*Any other duties as assigned by the organisers/gi, '').replace(/^;\s*|;\s*$/g, '').trim() || 'Race volunteer';
  }
  function canDownloadStartList() {
    const u = String(currentUser || '').trim().toLowerCase();
    return isChair || u === 'nkanyenda' || u === 'chair';
  }
  function canRequisitions() { return isChair || !!perms.requisitions; }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  // ---------- Auth gate ----------
  function showGate() {
    const gate = $('#control-gate');
    const room = $('#control-room');
    if (gate) gate.classList.remove('hidden');
    if (room) room.classList.add('hidden');
  }

  function staffSeeMap() {
    if (!currentUser || currentUser === 'committee') return null;
    const list = loadStaffUsers();
    const u = list.find((x) => String(x.username || '').toLowerCase() === String(currentUser).toLowerCase());
    return u && u.see ? u.see : null;
  }
  function staffCanSee(panel) {
    if (isChair) return true;
    if (panel === 'staff' || panel === 'site' || panel === 'chair') return canManageStaff();
    if (panel === 'report') return isChair;
    if (panel === 'approvals') return isChair || canRequisitions();
    const see = staffSeeMap();
    if (see && Object.prototype.hasOwnProperty.call(see, panel)) return !!see[panel];
    const openToOc = [
      'dash', 'deadlines', 'survey', 'results', 'participants', 'volunteers',
      'checklist', 'meetings', 'budget', 'runsheet', 'roles', 'notes'
    ];
    if (openToOc.indexOf(panel) >= 0) return true;
    return false;
  }

  function applyRoleUI() {
    const dashEdit = $('#ctrl-dash-edit');
    if (dashEdit) {
      if (isChair) dashEdit.classList.remove('chair-only-hidden');
      else dashEdit.classList.add('chair-only-hidden');
    }
    const badge = $('#ctrl-role-badge');
    if (badge) {
      let label = 'Committee (view)';
      let cls = 'role-badge committee';
      if (isChair) { label = 'Chair'; cls = 'role-badge chair'; }
      else if (canPayment() || canBibs() || canFinish() || canVolunteers()) {
        const bits = [];
        if (canPayment()) bits.push('pay');
        if (canBibs()) bits.push('bibs');
        if (canFinish()) bits.push('finish');
        if (canVolunteers()) bits.push('volunteers');
        if (canRequisitions()) bits.push('requisitions');
        label = (currentUser || 'Ops') + ' · ' + bits.join('/');
        cls = 'role-badge chair';
      } else if (currentUser) {
        label = currentUser + ' · view';
      }
      badge.textContent = 'Signed in as ' + label;
      badge.className = cls;
    }
    $$('.ctrl-tab[data-panel], .ctrl-panel[id^="panel-"]').forEach((el) => {
      const panel = el.getAttribute('data-panel') || String(el.id || '').replace(/^panel-/, '');
      if (!panel) return;
      if (staffCanSee(panel)) el.classList.remove('chair-only-hidden');
      else el.classList.add('chair-only-hidden');
    });
    const activeTab = $('.ctrl-tab.active');
    const activePanel = activeTab && activeTab.getAttribute('data-panel');
    if (activePanel && !staffCanSee(activePanel)) {
      $$('.ctrl-tab').forEach((t) => t.classList.remove('active'));
      $$('.ctrl-panel').forEach((p) => p.classList.remove('active'));
      const first = ['dash', 'participants', 'volunteers', 'staff'].find(staffCanSee);
      const tab = first && $('.ctrl-tab[data-panel="' + first + '"]');
      const panel = first && $('#panel-' + first);
      if (tab) tab.classList.add('active');
      if (panel) panel.classList.add('active');
    }
    try { enableChairPageEditor(); } catch (e) {}
    try { if (typeof maybeAutoSendSurveyInvites === 'function') maybeAutoSendSurveyInvites(); } catch (e) {}
  }

  function unlock(role, user, userPerms) {
    unlocked = true;
    isChair = role === 'chair';
    currentUser = user || (isChair ? 'chair' : 'committee');
    if (isChair) {
      perms = { payment: true, bibs: true, finish: true, volunteers: true, manageStaff: true, requisitions: true };
    } else if (userPerms) {
      perms = {
        payment: !!userPerms.payment,
        bibs: !!userPerms.bibs,
        finish: !!userPerms.finish,
        volunteers: !!userPerms.volunteers,
        manageStaff: !!userPerms.manageStaff,
        requisitions: !!userPerms.requisitions
      };
    } else {
      perms = { payment: false, bibs: false, finish: false, volunteers: false, manageStaff: false, requisitions: false };
    }
    sessionStorage.setItem('bt42_control_unlocked', '1');
    sessionStorage.setItem('bt42_control_role', isChair ? 'chair' : 'committee');
    sessionStorage.setItem(SESSION_USER_KEY, currentUser);
    sessionStorage.setItem('bt42_perm_payment', perms.payment ? '1' : '0');
    sessionStorage.setItem('bt42_perm_bibs', perms.bibs ? '1' : '0');
    sessionStorage.setItem('bt42_perm_finish', perms.finish ? '1' : '0');
    sessionStorage.setItem('bt42_perm_volunteers', perms.volunteers ? '1' : '0');
    sessionStorage.setItem('bt42_perm_staff', perms.manageStaff ? '1' : '0');
    sessionStorage.setItem('bt42_perm_requisitions', perms.requisitions ? '1' : '0');
    const gate = $('#control-gate');
    const room = $('#control-room');
    if (gate) gate.classList.add('hidden');
    if (room) room.classList.remove('hidden');

    // Auto-connect shared list on every machine (OC_SYNC_TOKEN matches committee PIN)
    if (!getSyncToken()) {
      setSyncToken(COMMITTEE_PIN);
    }

    renderAll();
    applyRoleUI();

    // Show Participants so entries are visible immediately
    try {
      $$('.ctrl-tab').forEach((t) => t.classList.remove('active'));
      $$('.ctrl-panel').forEach((p) => p.classList.remove('active'));
      const pt = $('.ctrl-tab[data-panel="participants"]');
      const pp = $('#panel-participants');
      if (pt) pt.classList.add('active');
      if (pp) pp.classList.add('active');
    } catch (e) {}

    // Immediately load shared + Forms-merged registrations
    pullSharedState().then((r) => {
      if (r && r.ok) {
        renderParticipants();
        renderAttendance();
        renderDashboard();
        renderSyncBar();
      }
      startLiveSync();
    }).catch(() => startLiveSync());
  }

  async function tryUnlock(e) {
    e.preventDefault();
    const userEl = $('#control-user');
    const passEl = $('#control-pin');
    if (!passEl) return;
    const username = ((userEl && userEl.value) || '').trim().toLowerCase();
    const password = (passEl.value || '').trim();
    if (!password) {
      alert('Enter password');
      return;
    }

    // Chair password: built-in PIN, or replacement hash set in Staff logins
    let chairHash = '';
    try { chairHash = localStorage.getItem(CHAIR_HASH_KEY) || ''; } catch (e) {}
    const passHash = await sha256(password);
    if (
      password === CHAIR_PIN ||
      password.toLowerCase() === CHAIR_PIN ||
      (username === 'chair' && password === CHAIR_PIN) ||
      (chairHash && passHash === chairHash)
    ) {
      unlock('chair', 'chair');
      return;
    }
    if ((!username || username === 'committee') && password.toLowerCase() === COMMITTEE_PIN) {
      unlock('committee', 'committee');
      return;
    }

    if (!username) {
      alert('Enter your username (from the Chair) and password.');
      return;
    }

    // Pull shared staff list BEFORE checking password (other phones start empty)
    if (!getSyncToken()) setSyncToken(COMMITTEE_PIN);
    try {
      const pulled = await pullSharedState();
      if (pulled && pulled.state && Array.isArray(pulled.state.staffUsers) && pulled.state.staffUsers.length) {
        saveStaffUsers(pulled.state.staffUsers);
      }
      try { ensureSeedStaff(); } catch (e) {}
    } catch (e) {
      console.warn('Could not pull staff list before login', e);
    }

    const hash = await sha256(password);
    let staff = loadStaffUsers();
    let acc = staff.find((u) => String(u.username || '').toLowerCase() === username);
    if (!acc || acc.passwordHash !== hash) {
      // One more direct GET in case pullSharedState used a different shape
      try {
        const res = await fetch('/.netlify/functions/oc-sync', {
          headers: { 'x-oc-token': getSyncToken() || COMMITTEE_PIN, 'x-oc-role': 'committee' }
        });
        const data = await res.json().catch(() => ({}));
        const list = (data.state && data.state.staffUsers) || data.staffUsers || [];
        if (Array.isArray(list) && list.length) {
          saveStaffUsers(list);
          staff = list;
          acc = staff.find((u) => String(u.username || '').toLowerCase() === username);
        }
      } catch (e) {}
    }
    if (!acc) {
      alert('This username is not on the shared staff list yet. On the Chair phone: open Staff logins, confirm the user is there, then Push / wait for sync. Then try again here.');
      passEl.value = '';
      return;
    }
    if (acc.passwordHash !== hash) {
      alert('Incorrect password for "' + username + '". Use the exact password the Chair set (spaces and capitals count).');
      passEl.value = '';
      return;
    }
    if (acc.disabled) {
      alert('This account is disabled. Contact the Chair.');
      return;
    }
    if (acc.role === 'chair') {
      unlock('chair', acc.username);
    } else {
      unlock('committee', acc.username, {
        payment: !!acc.canPayment,
        bibs: !!acc.canBibs,
        finish: !!acc.canFinish,
        volunteers: !!acc.canVolunteers,
        requisitions: !!acc.canRequisitions,
        manageStaff: false
      });
    }
  }

  function logoutControl() {
    sessionStorage.removeItem('bt42_control_unlocked');
    sessionStorage.removeItem('bt42_control_role');
    sessionStorage.removeItem(SESSION_USER_KEY);
    sessionStorage.removeItem('bt42_perm_payment');
    sessionStorage.removeItem('bt42_perm_bibs');
    sessionStorage.removeItem('bt42_perm_finish');
    sessionStorage.removeItem('bt42_perm_volunteers');
    sessionStorage.removeItem('bt42_perm_staff');
    sessionStorage.removeItem('bt42_perm_requisitions');
    unlocked = false;
    isChair = false;
    currentUser = '';
    perms = { payment: false, bibs: false, finish: false, volunteers: false, manageStaff: false, requisitions: false };
    showGate();
    const input = $('#control-pin');
    if (input) input.value = '';
    const u = $('#control-user');
    if (u) u.value = '';
  }

  // ---------- Status persistence ----------
  function loadStatuses() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch { return {}; }
  }

  function saveStatuses(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  function loadSponsorStatuses() {
    try {
      return JSON.parse(localStorage.getItem(SPONSOR_KEY) || '{}');
    } catch { return {}; }
  }

  function saveSponsorStatuses(map) {
    localStorage.setItem(SPONSOR_KEY, JSON.stringify(map));
  }

  // ---------- Metrics ----------
  function loadDashboard() {
    const defaults = Object.assign({}, window.BT42_DATA.dashboardDefaults || {});
    try {
      const saved = JSON.parse(localStorage.getItem(DASH_KEY) || '{}');
      return Object.assign(defaults, saved);
    } catch { return defaults; }
  }

  function saveDashboard(obj) {
    localStorage.setItem(DASH_KEY, JSON.stringify(obj));
  }

  function loadDeadlineStatuses() {
    try { return JSON.parse(localStorage.getItem(DEADLINE_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveDeadlineStatuses(map) {
    localStorage.setItem(DEADLINE_KEY, JSON.stringify(map));
  }

  function computeMetrics() {
    const data = window.BT42_DATA;
    const statuses = loadStatuses();
    let done = 0, total = data.checklist.length;
    data.checklist.forEach(item => {
      const s = statuses[item.id] || item.status;
      if (s === 'done') done++;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;

    const sponsorMap = loadSponsorStatuses();
    let contacted = 0, signed = 0;
    data.sponsors.forEach((s, i) => {
      const st = sponsorMap[i] || s.status;
      if (st !== 'To Contact') contacted++;
      if (st === 'Signed' || st === 'Confirmed') signed++;
    });

    const now = new Date();
    const race = new Date(data.raceDate);
    const daysLeft = Math.max(0, Math.ceil((race - now) / (1000 * 60 * 60 * 24)));

    const dash = loadDashboard();
    try {
      let regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
      if (Array.isArray(regs) && regs.length) {
        dash.registrationsActual = regs.length;
        dash.marathonActual = regs.filter((r) => String(r.distance || '').indexOf('42') >= 0).length;
      }
    } catch (e) {}
    const dlMap = loadDeadlineStatuses();
    const deadlines = data.deadlines || [];
    let dlDone = 0;
    deadlines.forEach(d => { if ((dlMap[d.id] || 'todo') === 'done') dlDone++; });

    return {
      done, total, pct, contacted, signed,
      sponsorTotal: data.sponsors.length, daysLeft, dash, dlDone, dlTotal: deadlines.length
    };
  }

  function renderDashboard() {
    const m = computeMetrics();
    const d = m.dash;
    const el = $('#ctrl-metrics');
    if (!el) return;
    el.innerHTML = `
      <div class="metric-card">
        <div class="metric-value">${m.daysLeft}</div>
        <div class="metric-label">Days to Race</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">${(m.dash && m.dash.registrationsActual) || 0}</div>
        <div class="metric-label">Athletes on list</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">${m.pct}%</div>
        <div class="metric-label">Checklist Done</div>
        <div class="metric-sub">${m.done} / ${m.total} tasks</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">${m.contacted}</div>
        <div class="metric-label">Sponsors Contacted</div>
        <div class="metric-sub">${m.signed} signed · ${m.sponsorTotal} total</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">${m.dlDone}/${m.dlTotal}</div>
        <div class="metric-label">Deadlines Done</div>
      </div>
    `;

    const bar = $('#ctrl-progress-bar');
    if (bar) bar.style.width = m.pct + '%';

    const next = window.BT42_DATA.meetings.find(mt => new Date(mt.date) >= new Date(new Date().toDateString()));
    const nextEl = $('#ctrl-next-meeting');
    if (nextEl && next) {
      nextEl.innerHTML = `<strong>Next OC Meeting:</strong> ${formatDate(next.date)} · ${next.time}<br><em>${next.focus}</em>`;
    }

    // Editable Chair metrics form
    const edit = $('#ctrl-dash-edit');
    if (edit) {
      edit.innerHTML = `
        <h3 class="ctrl-section-title">Chair-editable metrics</h3>
        <p class="form-note" style="margin-bottom:0.75rem">Only you (Chair) should edit these. Values save on this device.</p>
        <div class="dash-edit-grid">
          <label>Registrations actual <input type="number" id="dash-reg-actual" value="${d.registrationsActual}" min="0" /></label>
          <label>Registrations target <input type="number" id="dash-reg-target" value="${d.registrationsTarget}" min="0" /></label>
          <label>Marathon actual <input type="number" id="dash-mar-actual" value="${d.marathonActual}" min="0" /></label>
          <label>Marathon target <input type="number" id="dash-mar-target" value="${d.marathonTarget}" min="0" /></label>
          <label>Sponsorship actual (MK) <input type="number" id="dash-spon-actual" value="${d.sponsorshipActualMk}" min="0" /></label>
          <label>Sponsorship target (MK) <input type="number" id="dash-spon-target" value="${d.sponsorshipTargetMk}" min="0" /></label>
          <label class="full">Safety status <input type="text" id="dash-safety" value="${escapeHtml(d.safetyStatus)}" /></label>
          <label class="full">Media notes <input type="text" id="dash-media" value="${escapeHtml(d.mediaNotes)}" /></label>
        </div>
        <button type="button" class="btn btn-primary" id="dash-save-btn" style="margin-top:0.75rem">Save metrics</button>
        <p id="dash-save-msg" style="font-size:0.8rem;color:var(--accent);margin-top:0.5rem;display:none">Saved.</p>
        <div class="metric-card" style="margin-top:1rem;text-align:left">
          <div><strong>Regs:</strong> ${d.registrationsActual} / ${d.registrationsTarget}
            (Marathon ${d.marathonActual} / ${d.marathonTarget})</div>
          <div><strong>Sponsorship:</strong> ${formatMoney(d.sponsorshipActualMk)} / ${formatMoney(d.sponsorshipTargetMk)}</div>
          <div><strong>Safety:</strong> ${escapeHtml(d.safetyStatus)}</div>
        </div>`;
      const saveBtn = $('#dash-save-btn');
      if (saveBtn) {
        saveBtn.onclick = () => {
          const next = {
            registrationsActual: Number($('#dash-reg-actual').value) || 0,
            registrationsTarget: Number($('#dash-reg-target').value) || 0,
            marathonActual: Number($('#dash-mar-actual').value) || 0,
            marathonTarget: Number($('#dash-mar-target').value) || 0,
            sponsorshipActualMk: Number($('#dash-spon-actual').value) || 0,
            sponsorshipTargetMk: Number($('#dash-spon-target').value) || 0,
            safetyStatus: $('#dash-safety').value || '',
            mediaNotes: $('#dash-media').value || '',
            satisfactionTarget: d.satisfactionTarget
          };
          saveDashboard(next);
          const msg = $('#dash-save-msg');
          if (msg) { msg.style.display = 'block'; setTimeout(() => { msg.style.display = 'none'; }, 1500); }
          renderDashboard();
        };
      }
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(iso) {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatMoney(n) {
    return 'MK ' + Number(n).toLocaleString('en-MW');
  }

  // ---------- Checklist ----------
  function renderChecklist() {
    const container = $('#ctrl-checklist');
    if (!container) return;
    const statuses = loadStatuses();
    const cats = [...new Set(window.BT42_DATA.checklist.map(c => c.cat))];

    let html = '';
    cats.forEach(cat => {
      const items = window.BT42_DATA.checklist.filter(c => c.cat === cat);
      html += `<div class="ctrl-cat"><h4>${cat}</h4>`;
      items.forEach(item => {
        const st = statuses[item.id] || item.status;
        html += `
          <div class="ctrl-task ${st}" data-id="${item.id}">
            <button class="status-btn" data-id="${item.id}" title="Click to cycle status">${statusIcon(st)}</button>
            <div class="task-body">
              <div class="task-title">${item.task}</div>
              <div class="task-meta">${item.owner} · Due ${item.due}</div>
            </div>
          </div>`;
      });
      html += '</div>';
    });
    container.innerHTML = html;

    container.querySelectorAll('.status-btn').forEach(btn => {
      btn.addEventListener('click', () => cycleStatus(btn.dataset.id));
    });
  }

  function statusIcon(st) {
    if (st === 'done') return '✅';
    if (st === 'doing') return '🔄';
    if (st === 'blocked') return '⛔';
    return '⬜';
  }

  function cycleStatus(id) {
    const map = loadStatuses();
    const order = ['todo', 'doing', 'done', 'blocked'];
    const current = map[id] || 'todo';
    const next = order[(order.indexOf(current) + 1) % order.length];
    map[id] = next;
    saveStatuses(map);
    renderChecklist();
    renderDashboard();
  }

  // ---------- Meetings ----------
  function renderMeetings() {
    const container = $('#ctrl-meetings');
    if (!container) return;
    const meetLink = window.BT42_DATA.meetLink || 'https://meet.google.com/ixu-kyfn-pvc';
    let html = `
      <div class="meet-link-banner">
        <strong>Google Meet (all OC meetings)</strong><br>
        <a href="${meetLink}" target="_blank" rel="noopener">${meetLink}</a>
      </div>`;
    window.BT42_DATA.meetings.forEach(m => {
      const past = m.status === 'done' || new Date(m.date) < new Date(new Date().toDateString());
      const badge = m.status === 'done' ? ' · done' : (m.status === 'today' ? ' · today' : (m.status === 'next' ? ' · next' : ''));
      html += `
        <details class="ctrl-meeting ${past ? 'past' : ''}" ${m.status === 'today' || m.status === 'next' ? 'open' : ''}>
          <summary>
            <span class="m-num">#${m.id}</span>
            <span class="m-date">${formatDate(m.date)}</span>
            <span class="m-focus">${m.focus}${badge}</span>
          </summary>
          <div class="m-body">
            <p><strong>Time:</strong> ${m.time} · <strong>Type:</strong> ${m.type}</p>
            <p><strong>Google Meet:</strong> <a href="${meetLink}" target="_blank" rel="noopener">${meetLink}</a></p>
            <p><strong>Attendees:</strong> ${m.attendees}</p>
            ${m.outcome ? '<p><strong>What was closed:</strong> ' + m.outcome + '</p>' : '<p><strong>Purpose:</strong> close remaining race-week items only.</p>'}
            <p><strong>${m.status === 'done' ? 'Record' : 'Agenda / loose ends'}</strong></p>
            <ol>${m.agenda.map(a => `<li>${a}</li>`).join('')}</ol>
          </div>
        </details>`;
    });
    container.innerHTML = html;
  }

  // ---------- Sponsors ----------
  function renderSponsors() {
    const container = $('#ctrl-sponsors');
    if (!container) return;
    const map = loadSponsorStatuses();
    const statuses = ['To Contact', 'Contacted', 'In Discussion', 'Signed', 'Declined'];

    let html = `<div class="sponsor-table-wrap"><table class="ctrl-table">
      <thead><tr><th>#</th><th>Organisation</th><th>Tier</th><th>Status</th><th>Notes</th></tr></thead><tbody>`;

    window.BT42_DATA.sponsors.forEach((s, i) => {
      const st = map[i] || s.status;
      html += `<tr>
        <td>${s.priority}</td>
        <td><strong>${s.org}</strong><br><small>${s.category}</small></td>
        <td>${s.tier}</td>
        <td>
          <select data-idx="${i}" class="sponsor-status">
            ${statuses.map(opt => `<option value="${opt}" ${opt === st ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </td>
        <td><small>${s.notes}</small></td>
      </tr>`;
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;

    container.querySelectorAll('.sponsor-status').forEach(sel => {
      sel.addEventListener('change', () => {
        const map = loadSponsorStatuses();
        map[sel.dataset.idx] = sel.value;
        saveSponsorStatuses(map);
        renderDashboard();
      });
    });
  }

  // ---------- Budget (tentative; Chair-editable) ----------
  function loadBudget() {
    const base = JSON.parse(JSON.stringify(window.BT42_DATA.budget));
    try {
      const saved = JSON.parse(localStorage.getItem(BUDGET_KEY) || 'null');
      if (saved && saved.expenditure && saved.income) return saved;
    } catch {}
    return base;
  }

  function saveBudget(obj) {
    localStorage.setItem(BUDGET_KEY, JSON.stringify(obj));
  }

  function renderBudget() {
    const container = $('#ctrl-budget');
    if (!container) return;
    const budget = loadBudget();
    const exp = budget.expenditure;
    const inc = budget.income;
    const totalExp = exp.reduce((s, r) => s + (Number(r.est) || 0), 0);
    const totalInc = inc.reduce((s, r) => s + (Number(r.target) || 0), 0);
    const editable = isChair;

    let html = `<div class="budget-badge-row"><span class="tentative-badge">Tentative</span>${editable ? '<span class="edit-hint">Chair can edit amounts below</span>' : '<span class="edit-hint">View only — ask Chair to update figures</span>'}</div>
    <div class="budget-grid">
      <div>
        <h4>Estimated Expenditure</h4>
        <table class="ctrl-table">
          <thead><tr><th>Category</th><th>Item</th><th class="num">Estimate (MK)</th></tr></thead>
          <tbody>`;
    exp.forEach((r, i) => {
      if (editable) {
        html += `<tr>
          <td>${escapeHtml(r.cat)}</td>
          <td>${escapeHtml(r.item)}</td>
          <td class="num"><input type="number" class="budget-input exp-input" data-i="${i}" value="${Number(r.est) || 0}" min="0" step="10000" /></td>
        </tr>`;
      } else {
        html += `<tr><td>${escapeHtml(r.cat)}</td><td>${escapeHtml(r.item)}</td><td class="num">${formatMoney(r.est)}</td></tr>`;
      }
    });
    html += `<tr class="total-row"><td colspan="2"><strong>Total (tentative)</strong></td><td class="num"><strong id="budget-exp-total">${formatMoney(totalExp)}</strong></td></tr>
        </tbody></table>
      </div>
      <div>
        <h4>Income Targets</h4>
        <table class="ctrl-table">
          <thead><tr><th>Source</th><th class="num">Target (MK)</th></tr></thead>
          <tbody>`;
    inc.forEach((r, i) => {
      if (editable) {
        html += `<tr>
          <td>${escapeHtml(r.item)}</td>
          <td class="num"><input type="number" class="budget-input inc-input" data-i="${i}" value="${Number(r.target) || 0}" min="0" step="10000" /></td>
        </tr>`;
      } else {
        html += `<tr><td>${escapeHtml(r.item)}</td><td class="num">${formatMoney(r.target)}</td></tr>`;
      }
    });
    html += `<tr class="total-row"><td><strong>Total target (tentative)</strong></td><td class="num"><strong id="budget-inc-total">${formatMoney(totalInc)}</strong></td></tr>
        </tbody></table>
        <p class="budget-note">Surplus target: <strong id="budget-surplus">${formatMoney(totalInc - totalExp)}</strong>. Figures remain tentative until confirmed.</p>
      </div>
    </div>`;
    if (editable) {
      html += `<button type="button" class="btn btn-primary" id="budget-save-btn" style="margin-top:0.75rem">Save budget edits</button>
        <button type="button" class="btn btn-ghost" id="budget-reset-btn" style="margin-top:0.75rem;margin-left:0.5rem">Reset to defaults</button>
        <p id="budget-save-msg" style="font-size:0.8rem;color:var(--accent);margin-top:0.5rem;display:none">Budget saved on this device.</p>`;
    }
    container.innerHTML = html;

    if (editable) {
      const recalc = () => {
        const b = loadBudget();
        container.querySelectorAll('.exp-input').forEach(inp => {
          b.expenditure[Number(inp.dataset.i)].est = Number(inp.value) || 0;
        });
        container.querySelectorAll('.inc-input').forEach(inp => {
          b.income[Number(inp.dataset.i)].target = Number(inp.value) || 0;
        });
        const te = b.expenditure.reduce((s, r) => s + (Number(r.est) || 0), 0);
        const ti = b.income.reduce((s, r) => s + (Number(r.target) || 0), 0);
        const elE = $('#budget-exp-total'); if (elE) elE.textContent = formatMoney(te);
        const elI = $('#budget-inc-total'); if (elI) elI.textContent = formatMoney(ti);
        const elS = $('#budget-surplus'); if (elS) elS.textContent = formatMoney(ti - te);
        return b;
      };
      container.querySelectorAll('.budget-input').forEach(inp => {
        inp.addEventListener('input', recalc);
      });
      const saveBtn = $('#budget-save-btn');
      if (saveBtn) saveBtn.onclick = () => {
        saveBudget(recalc());
        const msg = $('#budget-save-msg');
        if (msg) { msg.style.display = 'block'; setTimeout(() => { msg.style.display = 'none'; }, 1800); }
      };
      const resetBtn = $('#budget-reset-btn');
      if (resetBtn) resetBtn.onclick = () => {
        localStorage.removeItem(BUDGET_KEY);
        renderBudget();
      };
    }
  }

  // ---------- Run sheet ----------
  function renderRunsheet() {
    const container = $('#ctrl-runsheet');
    if (!container) return;
    let html = `<table class="ctrl-table">
      <thead><tr><th>Time</th><th>Activity</th><th>Location</th><th>Lead</th></tr></thead><tbody>`;
    window.BT42_DATA.runsheet.forEach(r => {
      const highlight = r.activity.toLowerCase().includes('start') || r.activity.toLowerCase().includes('prize');
      html += `<tr class="${highlight ? 'highlight' : ''}">
        <td>${r.time}</td><td>${r.activity}</td><td>${r.location}</td><td>${r.lead}</td>
      </tr>`;
    });
    html += '</tbody></table>';
    html += `<div class="notice" style="margin-top:1rem">
      <h4 style="margin:0 0 0.4rem">Official programme · speeches 09:00 · prizes 09:30</h4>
      <ol>
        <li>Chifundo Tenthani (OC Chair)</li>
        <li>Kondwani Chamwala (Athletics Malawi)</li>
        <li>Ekari Chauluka (Zamara MD)</li>
        <li>Councillor Jomo Osman (Mayor)</li>
        <li>Hon. Alfred Gangata, MP (Guest of Honour)</li>
      </ol>
      <p>Prize presentation 09:30: 42.195 W then M · 10 km W then M · 5 km recognition.</p>
      <button type="button" class="btn-mini" id="btn-print-pack">Print finish-tent pack</button>
    </div>`;
    container.innerHTML = html;
    const pb = $('#btn-print-pack');
    if (pb) pb.onclick = printFinishPack;
  }

  function printFinishPack() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    regs = expandCollapsedTeamRows(regs);
    const bibs = loadBibs();
    function rowsFor(code) {
      return regs.map((r, i) => ({
        name: r.fullName || '',
        bib: resolveBibNumber(r, i, bibs),
        race: distanceLabel(r.distance),
        dist: normalizeDistanceCode(r.distance)
      })).filter((r) => r.dist === code && r.bib).sort((a, b) => Number(a.bib) - Number(b.bib));
    }
    function table(title, list) {
      let t = '<h2>' + title + '</h2><table><thead><tr><th>Bib</th><th>Name</th><th>Time</th><th>DNF</th></tr></thead><tbody>';
      list.forEach((r) => {
        t += '<tr><td>' + r.bib + '</td><td>' + String(r.name).replace(/</g, '') + '</td><td style="width:90px"></td><td style="width:50px"></td></tr>';
      });
      if (!list.length) t += '<tr><td colspan="4">No bibs assigned yet</td></tr>';
      return t + '</tbody></table>';
    }
    const w = window.open('', '_blank');
    if (!w) { alert('Allow pop-ups'); return; }
    w.document.write('<!DOCTYPE html><html><head><title>BT42 finish tent pack</title><style>body{font-family:Georgia,serif;padding:16px}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin:12px 0 28px}th,td{border:1px solid #333;padding:6px 8px;font-size:13px}th{background:#eee}.lock{display:flex;justify-content:space-between;align-items:center}img{height:48px}@media print{.noprint{display:none}}</style></head><body>');
    w.document.write('<div class="lock"><img src="/assets/am-logo.png"><div><h1>BT42.195km Race · 27 September 2026</h1><p>Finish tent pack · times 06:00 / 06:10 / 06:20 · course close 12:00</p></div><img src="/assets/mncs-logo.png"></div>');
    w.document.write('<p><strong>Medical:</strong> Isaac Chapweteka · stadium desk from 05:00 · stop the field if an ambulance is on course.</p>');
    w.document.write('<p><strong>Speeches 09:00 · prizes 09:30:</strong> Tenthani · Chamwala · Chauluka · Mayor Osman · Hon. Gangata.</p>');
    w.document.write(table('42.195 km', rowsFor('42.195')));
    w.document.write(table('10 km', rowsFor('10')));
    w.document.write(table('5 km', rowsFor('5')));
    w.document.write('<p class="noprint"><button onclick="print()">Print</button></p></body></html>');
    w.document.close();
  }

  // ---------- Roles (Chair can assign names) ----------
  function loadRoles() {
    const base = window.BT42_DATA.roles.map(r => Object.assign({}, r));
    try {
      const saved = JSON.parse(localStorage.getItem(ROLES_KEY) || 'null');
      if (Array.isArray(saved) && saved.length) {
        return base.map((r, i) => Object.assign({}, r, saved[i] || {}));
      }
    } catch {}
    return base;
  }

  function saveRoles(arr) {
    localStorage.setItem(ROLES_KEY, JSON.stringify(arr));
  }

  function renderRoles() {
    const container = $('#ctrl-roles');
    if (!container) return;
    const roles = loadRoles();
    const editable = isChair;
    let html = `<p class="form-note" style="margin-bottom:0.75rem">${editable ? 'Chair can assign names to each role. Saved on this device.' : 'Role names are maintained by the Chair.'}</p>`;
    roles.forEach((r, i) => {
      html += `<div class="role-card">
        <div class="role-title">${escapeHtml(r.role)}</div>
        <div class="role-name">${editable
          ? `<input type="text" class="role-name-input" data-i="${i}" value="${escapeHtml(r.name || '')}" placeholder="Name TBD" />`
          : escapeHtml(r.name || 'TBD')}</div>
        <div class="role-resp">${escapeHtml(r.responsibilities)}</div>
      </div>`;
    });
    if (editable) {
      html += `<button type="button" class="btn btn-primary" id="roles-save-btn" style="margin-top:0.75rem">Save role assignments</button>
        <p id="roles-save-msg" style="font-size:0.8rem;color:var(--accent);margin-top:0.5rem;display:none">Saved.</p>`;
    }
    container.innerHTML = html;
    if (editable) {
      const btn = $('#roles-save-btn');
      if (btn) btn.onclick = () => {
        const next = loadRoles();
        container.querySelectorAll('.role-name-input').forEach(inp => {
          next[Number(inp.dataset.i)].name = inp.value.trim();
        });
        saveRoles(next);
        const msg = $('#roles-save-msg');
        if (msg) { msg.style.display = 'block'; setTimeout(() => { msg.style.display = 'none'; }, 1500); }
      };
    }
  }

  // ---------- Success metrics ----------
  function renderTargets() {
    const container = $('#ctrl-targets');
    if (!container) return;
    let html = '<ul class="target-list">';
    window.BT42_DATA.successMetrics.forEach(t => {
      html += `<li><strong>${t.metric}:</strong> ${t.target}</li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
  }

  // ---------- Notes ----------
  function renderNotes() {
    const ta = $('#ctrl-notes');
    if (!ta) return;
    ta.value = localStorage.getItem(NOTES_KEY) || '';
    ta.addEventListener('input', () => {
      localStorage.setItem(NOTES_KEY, ta.value);
    });
  }

  // ---------- Tab switching inside control ----------
  function initControlTabs() {
    $$('.ctrl-tab').forEach(tab => {
      tab.onclick = () => {
        $$('.ctrl-tab').forEach(t => t.classList.remove('active'));
        $$('.ctrl-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panel = $('#panel-' + tab.dataset.panel);
        if (panel) panel.classList.add('active');
        const id = tab.dataset.panel;
        try {
          if (id === 'staff') renderStaffAdmin();
          if (id === 'participants') renderParticipants();
          if (id === 'volunteers') renderVolunteersAdmin();
          if (id === 'dash') renderDashboard();
          if (id === 'results') renderLiveResults();
          if (id === 'approvals') renderApprovals();
          if (id === 'report') { try { renderChairReport(); } catch (err) { const b = document.getElementById('report-root'); if (b) b.innerHTML = '<p class="form-note">Report error: ' + err + '</p>'; } }
          if (id === 'staff') renderStaffAdmin();
        } catch (e) { console.warn('tab render', id, e); }
      };
    });
  }



  // ---------- Meeting attendance ----------
  function loadAttendance() {
    try { return JSON.parse(localStorage.getItem(ATTEND_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveAttendance(map) {
    localStorage.setItem(ATTEND_KEY, JSON.stringify(map));
  }

  function getRoleNames() {
    // Prefer saved role names; fall back to data defaults
    const roles = (typeof loadRoles === 'function') ? loadRoles() : (window.BT42_DATA.roles || []);
    return roles
      .map(r => ({ role: r.role, name: (r.name || '').trim() }))
      .filter(r => r.name);
  }

  function renderAttendance() {
    const container = $('#ctrl-attendance');
    if (!container) return;
    const attendance = loadAttendance();
    const people = getRoleNames();
    const meetings = window.BT42_DATA.meetings || [];

    if (!people.length) {
      container.innerHTML = `<p class="form-note">Assign names under <strong>Roles</strong> first, then return here to mark attendance.</p>`;
      return;
    }

    let html = `<div class="attendance-wrap">`;
    meetings.forEach(m => {
      const key = 'm' + m.id;
      const set = attendance[key] || {};
      const presentCount = people.filter(p => set[p.name]).length;
      html += `
        <details class="ctrl-meeting attendance-card" ${m.id <= 2 ? 'open' : ''}>
          <summary>
            <span class="m-num">#${m.id}</span>
            <span class="m-date">${formatDate(m.date)}</span>
            <span class="m-focus">${m.focus}</span>
            <span class="attend-count">${presentCount}/${people.length} present</span>
          </summary>
          <div class="m-body">
            <div class="attend-list">`;
      people.forEach(p => {
        const checked = set[p.name] ? 'checked' : '';
        const id = `att-${m.id}-${p.name.replace(/\\W+/g, '_')}`;
        html += `
              <label class="attend-item">
                <input type="checkbox" data-meeting="${key}" data-name="${escapeHtml(p.name)}" ${checked} />
                <span><strong>${escapeHtml(p.name)}</strong> <small>${escapeHtml(p.role)}</small></span>
              </label>`;
      });
      html += `
            </div>
            <label style="display:block;margin-top:0.75rem;font-size:0.85rem;font-weight:600">Notes for this meeting</label>
            <textarea class="attend-notes" data-meeting="${key}" rows="2" style="width:100%;margin-top:0.35rem;padding:0.6rem;border:1px solid var(--border);border-radius:8px;font-family:inherit">${escapeHtml((attendance[key + '_notes'] || ''))}</textarea>
          </div>
        </details>`;
    });
    html += `</div>
      <button type="button" class="btn btn-primary" id="attend-save-btn" style="margin-top:0.75rem">Save attendance</button>
      <p id="attend-save-msg" style="font-size:0.8rem;color:var(--accent);margin-top:0.5rem;display:none">Attendance saved on this device.</p>`;
    container.innerHTML = html;

    const saveBtn = $('#attend-save-btn');
    if (saveBtn) {
      saveBtn.onclick = () => {
        const map = loadAttendance();
        container.querySelectorAll('.attend-item input[type="checkbox"]').forEach(cb => {
          const mk = cb.dataset.meeting;
          if (!map[mk]) map[mk] = {};
          map[mk][cb.dataset.name] = cb.checked;
        });
        container.querySelectorAll('.attend-notes').forEach(ta => {
          map[ta.dataset.meeting + '_notes'] = ta.value;
        });
        saveAttendance(map);
        const msg = $('#attend-save-msg');
        if (msg) { msg.style.display = 'block'; setTimeout(() => { msg.style.display = 'none'; }, 1600); }
        renderAttendance();
      };
    }
  }

  function loadPayments() {
    try { return JSON.parse(localStorage.getItem(PAYMENT_KEY) || '{}'); }
    catch { return {}; }
  }

  function savePayments(map) {
    localStorage.setItem(PAYMENT_KEY, JSON.stringify(map));
  }

  function isSigDataUrl(v) {
    return typeof v === 'string' && v.indexOf('data:image') === 0 && v.length > 80;
  }

  function normalizeSigMap(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const out = {
      kalua: src.kalua || '',
      chamwala: src.chamwala || src.chinangwa || '',
      tenthani: src.tenthani || ''
    };
    ['kalua', 'chamwala', 'tenthani'].forEach((k) => {
      if (!isSigDataUrl(out[k])) out[k] = '';
    });
    return out;
  }

  function mergeSigMaps(local, incoming) {
    const a = normalizeSigMap(local);
    const b = normalizeSigMap(incoming);
    return {
      kalua: b.kalua || a.kalua,
      chamwala: b.chamwala || a.chamwala,
      tenthani: b.tenthani || a.tenthani
    };
  }

  function loadSigs() {
    let map = {};
    try { map = normalizeSigMap(JSON.parse(localStorage.getItem(SIGS_KEY) || '{}')); }
    catch { map = normalizeSigMap({}); }
    if (!map.kalua) map.kalua = 'assets/sig-chinula.jpg';
    return map;
  }

  function seedChinulaSignature() {
    try {
      if (sessionStorage.getItem('bt42_chinula_p') === '1') return;
    } catch (e) {}
    const img = new Image();
    img.onload = function () {
      try {
        const c = document.createElement('canvas');
        c.width = img.width || 640;
        c.height = img.height || 360;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0);
        const data = c.toDataURL('image/jpeg', 0.82);
        const map = loadSigs();
        map.kalua = data;
        localStorage.setItem(SIGS_KEY, JSON.stringify(map));
        try { sessionStorage.setItem('bt42_chinula_p', '1'); } catch (e2) {}
        if (getSyncToken() && isChair) livePush({ signatures: map }).catch(function () {});
        renderSigPreviews();
      } catch (e) {}
    };
    img.src = 'assets/sig-chinula.jpg';
  }

  function saveSigs(map) {
    try {
      const merged = mergeSigMaps(loadSigs(), map);
      localStorage.setItem(SIGS_KEY, JSON.stringify(merged));
      return true;
    } catch (e) {
      console.warn('localStorage signature save failed', e);
      alert('Could not save signature on this device (storage full?). Try a smaller PNG/JPG.');
      return false;
    }
  }

  function certSignaturesPayload() {
    return normalizeSigMap(loadSigs());
  }

  function logoDataUrl(src) {
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = img.width || 1;
          c.height = img.height || 1;
          c.getContext('2d').drawImage(img, 0, 0);
          resolve(c.toDataURL('image/png'));
        };
        img.onerror = () => resolve('');
        img.src = src;
      } catch (e) { resolve(''); }
    });
  }

  async function signaturesForEmail() {
    const src = certSignaturesPayload();
    if (!src.tenthani) src.tenthani = src.chair || src.chifundo || '';
    const out = { kalua: '', chamwala: '', tenthani: '' };
    for (const k of Object.keys(out)) {
      if (!src[k]) continue;
      try {
        out[k] = await compressSigImage(src[k], 220, 0.52);
      } catch (e) {
        out[k] = src[k];
      }
    }
    return out;
  }

  function buildClientCertificatePdf(opts) {
    const jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!jsPDF) return '';
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    doc.setDrawColor(27, 79, 114);
    doc.setLineWidth(14);
    doc.rect(10, 10, W - 20, H - 20);
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(2);
    doc.rect(22, 22, W - 44, H - 44);
    doc.setTextColor(27, 79, 114);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    try {
      if (opts.amLogo) doc.addImage(opts.amLogo, opts.amLogo.indexOf('jpeg') >= 0 ? 'JPEG' : 'PNG', 28, 18, 64, 64);
    } catch (e) { /* logo optional */ }
    try {
      if (opts.mncsLogo) doc.addImage(opts.mncsLogo, opts.mncsLogo.indexOf('jpeg') >= 0 ? 'JPEG' : 'PNG', W - 92, 18, 64, 64);
    } catch (e) { /* logo optional */ }
    doc.text('MALAWI NATIONAL COUNCIL OF SPORTS  ·  ATHLETICS MALAWI', W / 2, 58, { align: 'center' });
    doc.setFontSize(16);
    doc.text('BT42.195km Race 2026', W / 2, 78, { align: 'center' });
    doc.setFont('times', 'normal');
    doc.setFontSize(10);
    doc.text('Blantyre · Sunday, 27 September 2026', W / 2, 94, { align: 'center' });
    const title = opts.volunteer
      ? 'CERTIFICATE OF VOLUNTEER SERVICE'
      : (opts.isCompletion ? 'CERTIFICATE OF COMPLETION' : 'CERTIFICATE OF PARTICIPATION');
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(184, 148, 31);
    doc.text(title, W / 2, 140, { align: 'center' });
    doc.setTextColor(30, 30, 30);
    doc.setFont('times', 'normal');
    doc.setFontSize(12);
    doc.text(opts.volunteer ? 'This is to certify that' : 'This is to certify that', W / 2, 175, { align: 'center' });
    doc.setFont('times', 'bold');
    doc.setFontSize(26);
    doc.text(String(opts.fullName || 'Name'), W / 2, 210, { align: 'center' });
    doc.setFont('times', 'normal');
    doc.setFontSize(12);
    const body = opts.volunteer
      ? ('served as a volunteer (' + (opts.distance || opts.role || 'Race volunteer') + ') at the BT42.195km Race 2026, organised under the auspices of the Malawi National Council of Sports.')
      : (opts.isCompletion
        ? ('has successfully completed the ' + (opts.distance || '') + ' of the BT42.195km Race 2026'
          + (opts.finishTime ? (' in an official time of ' + opts.finishTime) : '')
          + ', organised under the auspices of the Malawi National Council of Sports.')
        : ('was a registered participant in the ' + (opts.distance || '') + ' of the BT42.195km Race 2026, organised under the auspices of the Malawi National Council of Sports.'));
    const lines = doc.splitTextToSize(body, 620);
    doc.text(lines, W / 2, 250, { align: 'center' });
    if (opts.isCompletion && opts.finishTime) {
      doc.setFont('times', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(27, 79, 114);
      doc.text('Official finish time: ' + String(opts.finishTime), W / 2, 292, { align: 'center' });
      doc.setTextColor(30, 30, 30);
      doc.setFont('times', 'normal');
    }
    const sigs = opts.signatures || {};
    const people = [
      { k: 'kalua', n: 'Escort Chinula', t: 'MNCS Board Member' },
      { k: 'chamwala', n: 'Kondwani Chamwala', t: 'President of Athletics Malawi' },
      { k: 'tenthani', n: 'Chifundo Tenthani', t: 'Chair, Organising Committee' }
    ];
    const col = [90, 310, 530];
    people.forEach((p, i) => {
      const x = col[i];
      const data = sigs[p.k];
      if (data && data.indexOf('data:image') === 0) {
        try {
          try { doc.addImage(data, 'JPEG', x + 10, 360, 150, 42); }
          catch (e1) { try { doc.addImage(data, 'PNG', x + 10, 360, 150, 42); } catch (e2) {} }
        } catch (e) { /* skip */ }
      }
      doc.setDrawColor(30, 30, 30);
      doc.setLineWidth(0.8);
      doc.line(x, 412, x + 170, 412);
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.text(p.n, x + 85, 428, { align: 'center' });
      doc.setFont('times', 'normal');
      doc.setFontSize(8);
      doc.text(p.t, x + 85, 440, { align: 'center' });
    });
    const raw = doc.output('datauristring');
    return raw.split(',')[1] || '';
  }

  function compressSigImage(dataUrl, maxW, quality) {
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => {
          const w = img.width || maxW;
          const h = img.height || maxW;
          const scale = w > maxW ? maxW / w : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext('2d');
          // White background so transparent PNG signatures are not saved as a black box
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Prefer PNG to keep crisp ink; fall back to JPEG only if huge
          let out = canvas.toDataURL('image/jpeg', quality || 0.82);
          if (out.length > 220000) {
            out = canvas.toDataURL('image/jpeg', 0.68);
          }
          resolve(out);
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      } catch (e) {
        resolve(dataUrl);
      }
    });
  }

  async function pushSignaturesToServer(map) {
    if (!getSyncToken() || !isChair) return { ok: false, skipped: true };
    try {
      return await livePush({ signatures: mergeSigMaps(loadSigs(), map || {}) });
    } catch (e) {
      return { ok: false, error: String(e) };
    }
  }

  function loadFinishes() {
    try { return JSON.parse(localStorage.getItem(FINISH_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveFinishes(map) {
    localStorage.setItem(FINISH_KEY, JSON.stringify(map));
  }

  function loadBibs() {
    try { return JSON.parse(localStorage.getItem(BIB_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveBibs(map) {
    localStorage.setItem(BIB_KEY, JSON.stringify(map));
  }

  function bibSeriesStart(distance) {
    const code = normalizeDistanceCode(distance);
    if (code === '10') return 2001;
    if (code === '5') return 3001;
    return 1001;
  }

  function nextBibForDistance(distance, bibs, extraUsed) {
    const used = Object.values(bibs || {}).map((b) => Number(b && b.number)).filter((n) => !isNaN(n));
    (extraUsed || []).forEach((n) => used.push(Number(n)));
    const start = bibSeriesStart(distance);
    let n = start;
    while (used.indexOf(n) >= 0) n += 1;
    return n;
  }

  function participantKey(r, i) {
    const phone = String(r.phone || r.teamContactPhone || '').replace(/\s+/g, '');
    const name = String(r.fullName || '').trim().toLowerCase();
    const tidx = r.teamMemberIndex != null && r.teamMemberIndex !== '' ? String(r.teamMemberIndex) : '';
    const dist = normalizeDistanceCode(r.distance);
    if (r.teamId) {
      return [r.teamId, tidx || name || ('i' + i), dist || ''].join('|');
    }
    if (phone && name) return phone + '|' + name;
    return phone || name || ('idx-' + i);
  }

  function paymentKeysFor(r, i) {
    const keys = [];
    const main = participantKey(r, i);
    keys.push(main);
    const phone = String(r.phone || r.teamContactPhone || '').replace(/\s+/g, '');
    const name = String(r.fullName || '').trim().toLowerCase();
    if (phone && name) keys.push(phone + '|' + name);
    if (phone) keys.push(phone);
    if (name) keys.push(name);
    return Array.from(new Set(keys.filter(Boolean)));
  }

  function paymentRecordFor(r, i, pays) {
    const map = pays || loadPayments();
    let best = null;
    paymentKeysFor(r, i).forEach((k) => {
      const rec = map[k];
      if (!rec || !rec.status) return;
      if (!best) best = rec;
      if (rec.status === 'verified') best = rec;
      if (rec.status === 'rejected' && (!best || best.status === 'pending')) best = rec;
    });
    return best || { status: 'pending' };
  }

  function normalizeDistanceCode(d) {
    const s = String(d || '').toLowerCase().replace(/\s+/g, '');
    if (s.indexOf('42') >= 0 || s.indexOf('marathon') >= 0) return '42.195';
    if (s === '10' || s.indexOf('10km') >= 0 || s.indexOf('10k') >= 0) return '10';
    if (s === '5' || s.indexOf('5km') >= 0 || s.indexOf('5k') >= 0 || s.indexOf('fun') >= 0) return '5';
    return String(d || '');
  }

  function genderNorm(g) {
    const s = String(g || '').trim().toLowerCase();
    if (!s) return 'u';
    if (s === 'm' || s.indexOf('male') === 0 || s === 'man' || s === 'boy' || s === 'males') return 'm';
    if (s === 'f' || s.indexOf('female') === 0 || s === 'woman' || s === 'girl' || s === 'w' || s === 'ladies') return 'f';
    return 'o';
  }
  function genderLabel(g) {
    const c = genderNorm(g);
    if (c === 'm') return 'Male';
    if (c === 'f') return 'Female';
    if (c === 'o') return 'Other';
    return 'Unspecified';
  }
  function distanceLabel(d) {
    if (d === '42.195' || d === '42.195 km') return '42.195 km Marathon';
    if (d === '10') return '10 km Race';
    if (d === '5') return '5 km Fun Run';
    return d || '—';
  }


  // ---------- Shared backend sync (Netlify function + Blobs) ----------
  function getSyncToken() {
    try { return localStorage.getItem(SYNC_TOKEN_KEY) || ''; } catch { return ''; }
  }

  function setSyncToken(t) {
    localStorage.setItem(SYNC_TOKEN_KEY, (t || '').trim());
  }

  function syncEndpoint() {
    return '/.netlify/functions/oc-sync';
  }

  async function pullSharedState() {
    const token = getSyncToken();
    if (!token) return { ok: false, error: 'No sync token' };
    const res = await fetch(syncEndpoint(), {
      method: 'GET',
      headers: {
        'x-oc-token': token,
        'x-oc-role': isChair ? 'chair' : 'committee'
      }
    });
    const data = await res.json().catch(() => ({}));
    if (res.status >= 500) {
      return { ok: false, error: 'HTTP ' + res.status + ' (sync store down — local list kept)' };
    }
    if (!res.ok || !data.ok) {
      return { ok: false, error: (data && (data.detail || data.error)) || ('HTTP ' + res.status) };
    }
    if (data.degraded || !data.state) {
      return { ok: true, degraded: true, error: data.error || 'degraded' };
    }
    const s = data.state || {};
    if (Array.isArray(s.registrations)) {
      let local = [];
      try { local = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch (e) { local = []; }
      const keyOf = (r) =>
        String(r.phone || r.teamContactPhone || '').replace(/\s+/g, '').toLowerCase() +
        '|' + String(r.fullName || '').trim().toLowerCase();
      const map = new Map();
      s.registrations.forEach((r) => map.set(keyOf(r), r));
      local.forEach((r) => {
        const k = keyOf(r);
        if (!map.has(k)) map.set(k, r);
        else {
          const cur = map.get(k) || {};
          map.set(k, Object.assign({}, r, cur, {
            email: cur.email || r.email || r.teamContactEmail || '',
            teamContactEmail: cur.teamContactEmail || r.teamContactEmail || r.email || '',
            phone: cur.phone || r.phone || r.teamContactPhone || ''
          }));
        }
      });
      const merged = Array.from(map.values());
      try {
        localStorage.setItem('bt42_registrations', JSON.stringify(merged));
      } catch (e) {}
      try { ensureRestoredAthletes(); } catch (e) {}
    }
    if (s.payments && typeof s.payments === 'object') {
      const localPay = loadPayments();
      const mergedPay = Object.assign({}, s.payments);
      Object.keys(localPay).forEach((k) => {
        const L = localPay[k] || {};
        const R = mergedPay[k] || {};
        if (L.status === 'verified' && R.status !== 'verified' && R.status !== 'rejected') {
          mergedPay[k] = L;
        } else if (L.status === 'rejected' && R.status !== 'verified' && R.status !== 'rejected') {
          mergedPay[k] = L;
        }
      });
      localStorage.setItem(PAYMENT_KEY, JSON.stringify(mergedPay));
    }
    if (s.bibs && typeof s.bibs === 'object') {
      const localB = loadBibs();
      const mergedB = Object.assign({}, s.bibs);
      Object.keys(localB).forEach((k) => {
        if (!mergedB[k] || !mergedB[k].number) mergedB[k] = localB[k];
      });
      localStorage.setItem(BIB_KEY, JSON.stringify(mergedB));
    }
    if (s.finishes && typeof s.finishes === 'object') {
      const localF = loadFinishes();
      const merged = Object.assign({}, s.finishes);
      Object.keys(localF).forEach((k) => {
        const L = localF[k] || {};
        const R = merged[k] || {};
        const lt = Date.parse(L.updatedAt || L.finishedAt || 0) || 0;
        const rt = Date.parse(R.updatedAt || R.finishedAt || 0) || 0;
        if (!R.status || lt >= rt || L.status === 'oncourse') merged[k] = L;
      });
      localStorage.setItem(FINISH_KEY, JSON.stringify(merged));
    }
    if (s.attendance && typeof s.attendance === 'object') {
      localStorage.setItem(ATTEND_KEY, JSON.stringify(s.attendance));
    }
    if (Array.isArray(s.staffUsers) && s.staffUsers.length) {
      try { localStorage.setItem(STAFF_KEY, JSON.stringify(s.staffUsers)); } catch (e) {}
    }
    if (Array.isArray(s.volunteers)) {
      try {
        let localV = [];
        try { localV = JSON.parse(localStorage.getItem(VOL_KEY) || '[]'); } catch (e) { localV = []; }
        if (!Array.isArray(localV)) localV = [];
        if (s.volunteers.length === 0 && localV.length > 0) {
          /* keep local — empty remote must not wipe the crew list */
        } else {
          const vKey = (v) => String(v.email || '').trim().toLowerCase() + '|' + String(v.name || v.fullName || '').trim().toLowerCase();
          const map = new Map();
          s.volunteers.forEach((v) => map.set(vKey(v), v));
          localV.forEach((v) => {
            const k = vKey(v);
            if (!map.has(k)) map.set(k, v);
          });
          localStorage.setItem(VOL_KEY, JSON.stringify(Array.from(map.values())));
        }
        try { ensureSeedVolunteers(); } catch (e2) {}
      } catch (e) {}
    }
    if ((isChair || canRequisitions()) && Array.isArray(s.approvals)) {
      try {
        const localA = loadApprovals();
        if (!s.approvals.length && localA.length) {
          /* keep local approvals */
        } else {
          const map = new Map();
          localA.forEach((r) => map.set(String(r.id || r.payee), r));
          s.approvals.forEach((r) => {
            const k = String(r.id || r.payee);
            const prev = map.get(k) || {};
            map.set(k, Object.assign({}, prev, r, {
              status: r.status === 'approved' || prev.status === 'approved' ? 'approved' : (r.status || prev.status),
              approvedOn: r.approvedOn || prev.approvedOn,
              fileData: r.fileData || prev.fileData,
              stampedData: r.stampedData || prev.stampedData
            }));
          });
          localStorage.setItem(APPROVALS_KEY, JSON.stringify(Array.from(map.values())));
        }
      } catch (e) {}
    }
    if (Array.isArray(s.surveyResponses)) {
      try { localStorage.setItem('bt42_survey_responses', JSON.stringify(s.surveyResponses)); } catch (e) {}
    }
    if (s.siteContent && typeof s.siteContent === 'object') {
      try {
        localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(s.siteContent));
        applySiteContentToPublic(s.siteContent);
      } catch (e) {}
    }
    if (s.signatures && typeof s.signatures === 'object' && !s.signatures._presentOnly) {
      const merged = mergeSigMaps(loadSigs(), s.signatures);
      try {
        localStorage.setItem(SIGS_KEY, JSON.stringify(merged));
      } catch (e) {
        console.warn('Could not store signatures from server', e);
      }
    }
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({
      lastPull: new Date().toISOString(),
      updatedAt: s.updatedAt || null,
      updatedBy: s.updatedBy || null
    }));
    return { ok: true, state: s };
  }

  async function pushSharedState(partial) {
    const token = getSyncToken();
    if (!token) return { ok: false, error: 'No sync token' };
    const res = await fetch(syncEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-oc-token': token,
        'x-oc-role': isChair ? 'chair' : 'committee'
      },
      body: JSON.stringify(partial || {})
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return { ok: false, error: (data && (data.detail || data.error)) || ('HTTP ' + res.status) };
    }
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({
      lastPush: new Date().toISOString(),
      updatedAt: data.state && data.state.updatedAt,
      updatedBy: data.state && data.state.updatedBy
    }));
    return { ok: true, state: data.state, signaturesStored: data.signaturesStored };
  }

  async function pushAllLocal() {
    const payload = {
      registrations: JSON.parse(localStorage.getItem('bt42_registrations') || '[]'),
      replaceRegistrations: true,
      bibs: loadBibs(),
      replaceBibs: true,
      finishes: loadFinishes(),
      replaceFinishes: true,
      attendance: loadAttendance()
    };
    if (canPayment()) {
      payload.payments = loadPayments();
    }
    if (canVolunteers()) {
      payload.volunteers = loadVolunteers();
      if ((payload.volunteers || []).length) payload.replaceVolunteers = true;
    }
    if (isChair) {
      payload.replacePayments = true;
      payload.signatures = loadSigs();
      payload.staffUsers = loadStaffUsers();
      payload.siteContent = loadSiteContent();
      payload.approvals = loadApprovals();
    }
    return pushSharedState(payload);
  }

  function renderSyncBar() {
    const el = $('#ctrl-sync-bar');
    if (!el) return;
    let meta = {};
    try { meta = JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{}'); } catch {}
    const tokenSet = !!getSyncToken();
    el.innerHTML = `
      <div class="sync-bar">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem">
          <strong>Live shared data</strong>
          <span class="pay-status ${tokenSet ? 'pay-ok' : 'pay-wait'}">${tokenSet ? 'Token set' : 'No token'}</span>
          <span id="live-sync-status" class="live-sync-status wait">…</span>
        </div>
        <p class="form-note" style="margin:0.35rem 0">Entries appear automatically from the shared list and Netlify Forms. This screen refreshes every few seconds — no manual Pull needed.</p>
        ${meta.updatedAt ? '<small>Server: ' + new Date(meta.updatedAt).toLocaleString() + (meta.updatedBy ? ' · ' + meta.updatedBy : '') + '</small>' : ''}
        <div class="sync-actions">
          <input type="password" id="sync-token-input" placeholder="OC_SYNC_TOKEN" value="" autocomplete="off" />
          <button type="button" class="btn-mini" id="sync-save-token">Save token</button>
          <button type="button" class="btn-mini" id="sync-pull">Refresh now</button>
          <button type="button" class="btn-mini" id="sync-push">Push local</button>
        </div>
        <p id="sync-msg" class="form-note" style="margin:0.35rem 0 0"></p>
      </div>`;
    const msg = (t, ok) => {
      const m = $('#sync-msg');
      if (m) { m.textContent = t; m.style.color = ok ? 'var(--accent, #1E8449)' : '#C0392B'; }
    };
    const saveBtn = $('#sync-save-token');
    if (saveBtn) saveBtn.onclick = () => {
      const v = ($('#sync-token-input') || {}).value || '';
      setSyncToken(v);
      renderSyncBar();
      msg(v.trim() ? 'Token saved — live sync on.' : 'Token cleared.', !!v.trim());
      if (v.trim()) startLiveSync();
      else stopLiveSync();
    };
    const pullBtn = $('#sync-pull');
    if (pullBtn) pullBtn.onclick = async () => {
      msg('Pulling…', true);
      const r = await pullSharedState();
      if (r.ok) {
        if (r.state && r.state.updatedAt) lastKnownUpdatedAt = r.state.updatedAt;
        renderAll();
        msg('Pulled shared data.', true);
        setLiveStatus('Live · in sync', true);
      } else msg('Pull failed: ' + r.error, false);
    };
    const pushBtn = $('#sync-push');
    if (pushBtn) pushBtn.onclick = async () => {
      msg('Pushing…', true);
      const r = await pushAllLocal();
      if (r.ok) {
        msg('Pushed to shared store.', true);
        if (r.state && r.state.updatedAt) lastKnownUpdatedAt = r.state.updatedAt;
        setLiveStatus('Live · saved', true);
      } else msg('Push failed: ' + r.error, false);
    };
    if (tokenSet) startLiveSync();
    else setLiveStatus('Set sync token for live mode', false);
  }



  // ---------- Live sync (dartsmw-style): auto pull + push so all machines stay aligned ----------
  let liveSyncTimer = null;
  let liveSyncBusy = false;
  let lastKnownUpdatedAt = null;
  let failStreak = 0;
  const LIVE_POLL_MS = 5000;
  const LIVE_POLL_SLOW_MS = 30000;

  function setLiveStatus(text, ok) {
    const el = $('#live-sync-status');
    if (!el) return;
    el.textContent = text;
    el.className = 'live-sync-status ' + (ok ? 'ok' : 'wait');
  }

  async function livePullSilent() {
    if (!getSyncToken() || liveSyncBusy) return;
    liveSyncBusy = true;
    try {
      const r = await pullSharedState();
      if (r.ok) {
        const at = r.state && r.state.updatedAt;
        failStreak = 0;
        if (at && at !== lastKnownUpdatedAt) {
          lastKnownUpdatedAt = at;
          renderParticipants();
          renderVolunteersAdmin();
          renderAttendance();
          renderDashboard();
          renderSyncBar();
          setLiveStatus('Live · updated ' + new Date(at).toLocaleTimeString(), true);
        } else {
          renderVolunteersAdmin();
          setLiveStatus('Live · in sync', true);
        }
        // Restore normal poll after recovery
        if (liveSyncTimer) {
          clearInterval(liveSyncTimer);
          liveSyncTimer = setInterval(livePullSilent, LIVE_POLL_MS);
        }
      } else {
        failStreak++;
        setLiveStatus('Offline · ' + (r.error || 'pull failed').toString().slice(0, 80), false);
        if (failStreak >= 2 && liveSyncTimer) {
          clearInterval(liveSyncTimer);
          liveSyncTimer = setInterval(livePullSilent, LIVE_POLL_SLOW_MS);
        }
      }
    } catch (e) {
      failStreak++;
      setLiveStatus('Offline · network', false);
    } finally {
      liveSyncBusy = false;
    }
  }

  function startLiveSync() {
    stopLiveSync();
    if (!getSyncToken()) {
      setLiveStatus('Set sync token for live mode', false);
      return;
    }
    setLiveStatus('Live · connecting…', true);
    livePullSilent();
    liveSyncTimer = setInterval(livePullSilent, LIVE_POLL_MS);
  }

  function stopLiveSync() {
    if (liveSyncTimer) {
      clearInterval(liveSyncTimer);
      liveSyncTimer = null;
    }
  }

  async function livePush(partial) {
    if (!getSyncToken()) return { ok: false, error: 'No token' };
    const r = await pushSharedState(partial);
    if (r.ok && r.state && r.state.updatedAt) {
      lastKnownUpdatedAt = r.state.updatedAt;
      setLiveStatus('Live · saved ' + new Date(r.state.updatedAt).toLocaleTimeString(), true);
    }
    return r;
  }


  const RESTORED_ATHLETES = (window.BT42_START_LIST && window.BT42_START_LIST.length)
    ? window.BT42_START_LIST
    : [];

  function namesMatchAthlete(r, spec) {
    const n = String(r.fullName || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (n === spec.fullName.toLowerCase()) return true;
    return (spec.aliases || []).some((a) => a === n);
  }

  function ensureRestoredAthletes() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
    const pays = loadPayments();
    const bibs = loadBibs();
    let changed = false;
    RESTORED_ATHLETES.forEach((spec) => {
      let idx = list.findIndex((r) => namesMatchAthlete(r, spec));
      if (idx < 0) {
        list.push({
          fullName: spec.fullName,
          phone: spec.phone || '',
          email: spec.email || '',
          distance: spec.distance,
          teamName: spec.team || '',
          submittedAt: new Date().toISOString(),
          source: spec.source,
          restored: true,
          paymentRef: 'Start list restore'
        });
        idx = list.length - 1;
        changed = true;
      } else if (String(list[idx].fullName || '').trim() !== spec.fullName) {
        list[idx].previousFullName = list[idx].fullName;
        list[idx].fullName = spec.fullName;
        list[idx].distance = list[idx].distance || spec.distance;
        list[idx].restored = true;
        changed = true;
      }
      const r = list[idx];
      const rec = { status: 'verified', note: 'Restored from Netlify Forms — verified by Chair', verifiedAt: new Date().toISOString(), verifiedBy: 'chair-restore' };
      paymentKeysFor(r, idx).concat([participantKey(r, idx)]).forEach((k) => {
        if (!k) return;
        if (!pays[k] || pays[k].status !== 'verified') {
          pays[k] = Object.assign({}, rec);
          changed = true;
        }
      });
      if (spec.bib) {
        const key = participantKey(r, idx);
        const cur = bibs[key];
        if (!cur || Number(cur.number) !== Number(spec.bib)) {
          bibs[key] = { number: Number(spec.bib), distance: spec.distance, assignedAt: new Date().toISOString(), assignedBy: 'chair-start-list' };
          changed = true;
        }
      }
    });
    if (changed) {
      localStorage.setItem('bt42_registrations', JSON.stringify(list));
      savePayments(pays);
      saveBibs(bibs);
      if (getSyncToken()) {
        livePush({
          registrations: list,
          replaceRegistrations: false,
          payments: pays,
          bibs: bibs
        }).catch(() => {});
      }
    }
    return list;
  }

  function entryStamp(r) {
    const raw = r && (r.submittedAt || r.createdAt || r.registeredAt || '');
    if (!raw) return '—';
    const d = new Date(raw);
    if (isNaN(d.getTime())) return String(raw).replace('T', ' ').slice(0, 16);
    return d.toLocaleString('en-GB', {
      timeZone: 'Africa/Blantyre',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function resolveBibNumber(r, i, bibs) {
    const key = participantKey(r, i);
    if (bibs[key] && bibs[key].number) return String(bibs[key].number);
    const nm = String(r.fullName || '').trim().toLowerCase();
    const dist = normalizeDistanceCode(r.distance);
    const tid = r.teamId || '';
    let found = '';
    Object.keys(bibs || {}).some((bk) => {
      const b = bibs[bk];
      if (!b || !b.number) return false;
      if (tid && b.teamId === tid && String(b.name || '').trim().toLowerCase() === nm) {
        found = String(b.number); return true;
      }
      if (String(b.name || '').trim().toLowerCase() === nm && normalizeDistanceCode(b.distance || '') === dist) {
        found = String(b.number); return true;
      }
      return false;
    });
    return found;
  }

  function xmlCell(val) {
    return '<Cell><Data ss:Type="String">' + String(val || '').replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</Data></Cell>';
  }

  function startListSheet(name, rows) {
    let xml = '<Worksheet ss:Name="' + name.replace(/"/g, '') + '"><Table>';
    xml += '<Row>' + xmlCell('Bib') + xmlCell('Name') + xmlCell('Race') + xmlCell('Team') + '</Row>';
    rows.forEach((r) => {
      xml += '<Row>' + xmlCell(r.bib) + xmlCell(r.name) + xmlCell(r.race) + xmlCell(r.team) + '</Row>';
    });
    if (!rows.length) xml += '<Row>' + xmlCell('—') + xmlCell('No athletes with bibs yet') + xmlCell('') + xmlCell('') + '</Row>';
    xml += '</Table></Worksheet>';
    return xml;
  }

  function downloadRaceBackup() {
    if (!canDownloadStartList()) return;
    const registrations = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
    const backup = {format:'bt42-race-backup-v1', exportedAt:new Date().toISOString(), registrations, bibs:loadBibs(), finishes:loadFinishes()};
    const blob = new Blob([JSON.stringify(backup, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'BT42-race-backup-' + new Date().toISOString().slice(0,10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function downloadStartList() {
    if (!canDownloadStartList()) {
      alert('Only the Chair and nkanyenda can download the start list.');
      return;
    }
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    regs = expandCollapsedTeamRows(regs);
    const bibs = loadBibs();
    const groups = { '42.195': [], '10': [], '5': [] };
    regs.forEach((r, i) => {
      const bib = resolveBibNumber(r, i, bibs);
      if (!bib) return;
      const dist = normalizeDistanceCode(r.distance);
      const rec = {
        bib: bib,
        name: r.fullName || '',
        race: distanceLabel(r.distance),
        team: r.teamName || ''
      };
      if (groups[dist]) groups[dist].push(rec);
    });
    Object.keys(groups).forEach((k) => {
      groups[k].sort((a, b) => (Number(a.bib) || 0) - (Number(b.bib) || 0) || String(a.name).localeCompare(String(b.name)));
    });
    const book =
      '<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
      startListSheet('42.195km', groups['42.195']) +
      startListSheet('10km', groups['10']) +
      startListSheet('5km', groups['5']) +
      '</Workbook>';
    const blob = new Blob([book], { type: 'application/vnd.ms-excel' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'BT42-start-list-27-Sep-2026.xls';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function wireStartListDownload() {
    const btn = $('#btn-start-list');
    if (!btn) return;
    btn.onclick = downloadStartList;
    const backupBtn = $('#btn-race-backup'); if (backupBtn) backupBtn.onclick = downloadRaceBackup;
    const pack = $('#btn-race-pack');
    if (pack) pack.onclick = downloadRaceDocumentPack;
  }

  function collectRaceAthletes() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    regs = expandCollapsedTeamRows(regs);
    const bibs = loadBibs();
    const fins = loadFinishes();
    return regs.map((r, i) => {
      const key = participantKey(r, i);
      const fin = fins[key] || {};
      return {
        key: key,
        name: r.fullName || '',
        phone: r.phone || '',
        email: athleteEmail(r) || '',
        distance: normalizeDistanceCode(r.distance),
        race: distanceLabel(r.distance),
        gender: genderLabel(r.gender),
        gcode: genderNorm(r.gender),
        team: r.teamName || r.club || '',
        bib: resolveBibNumber(r, i, bibs) || '',
        status: fin.status || 'oncourse',
        time: fin.time || ''
      };
    }).sort((a, b) => (Number(a.bib) || 99999) - (Number(b.bib) || 99999) || String(a.name).localeCompare(String(b.name)));
  }

  function pdfHeader(doc, title, sub) {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(27, 79, 114);
    doc.rect(0, 0, W, 36, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('BT42.195km Race  ·  27 September 2026', 16, 16);
    doc.setFontSize(11);
    doc.text(title, 16, 30);
    doc.setTextColor(80, 80, 80);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    if (sub) doc.text(String(sub), 16, 46);
    doc.setTextColor(0, 0, 0);
  }

  function pdfFooter(doc, page, pages) {
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    doc.setFontSize(8);
    doc.setTextColor(90, 90, 90);
    doc.text('Official race document  ·  page ' + page + ' / ' + pages, W - 16, H - 10, { align: 'right' });
  }

  function addTablePages(doc, title, headers, rows, colW) {
    const margin = 16;
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    const rowH = 16;
    let y = 56;
    function headerRow() {
      pdfHeader(doc, title, rows.length + ' rows  ·  printed ' + new Date().toLocaleString());
      y = 56;
      doc.setFillColor(232, 240, 247);
      doc.rect(margin, y - 10, W - margin * 2, 14, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      let x = margin + 2;
      headers.forEach((h, i) => { doc.text(String(h), x, y); x += colW[i]; });
      y += 8;
      doc.setFont('helvetica', 'normal');
    }
    headerRow();
    rows.forEach((row, idx) => {
      if (y > H - 24) {
        doc.addPage();
        headerRow();
      }
      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(margin, y - 10, W - margin * 2, rowH - 2, 'F');
      }
      let x = margin + 2;
      row.forEach((cell, i) => {
        const t = String(cell == null ? '' : cell).slice(0, 42);
        doc.text(t, x, y);
        x += colW[i];
      });
      y += rowH;
    });
  }

  function saveJsPdf(doc, filename) {
    try { doc.save(filename); } catch (e) { alert('Could not save ' + filename + ': ' + (e.message || e)); }
  }

  function downloadRaceDocumentPack() {
    const jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!jsPDF) { alert('PDF library still loading. Wait two seconds and try again.'); return; }
    const all = collectRaceAthletes();
    const bibbed = all.filter((r) => r.bib);
    const m42 = all.filter((r) => r.distance === '42.195');
    const m42b = bibbed.filter((r) => r.distance === '42.195');

    // 1. Full start list (registered)
    const d1 = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    addTablePages(d1, 'START LIST — all registered athletes',
      ['Bib', 'Name', 'Race', 'Gender', 'Team', 'Phone', 'Status'],
      all.map((r) => [r.bib || '—', r.name, r.race, r.gender, r.team, r.phone, r.status]),
      [50, 160, 110, 60, 110, 90, 60]);
    saveJsPdf(d1, 'BT42-Start-List-ALL-registered.pdf');

    // 2. Collected / assigned bibs
    const d2 = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    addTablePages(d2, 'START LIST — collected / assigned bibs only',
      ['Bib', 'Name', 'Race', 'Gender', 'Team', 'Phone'],
      bibbed.map((r) => [r.bib, r.name, r.race, r.gender, r.team, r.phone]),
      [50, 170, 120, 70, 120, 100]);
    saveJsPdf(d2, 'BT42-Start-List-BIBS-collected.pdf');

    // 3. Lap counter sheets for 42.195 (3 laps)
    const d3 = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    const laps = m42b.length ? m42b : m42;
    addTablePages(d3, 'LAP COUNTER — 42.195 km (3 loops)',
      ['Bib', 'Name', 'M/F', 'Lap 1', 'Lap 2', 'Lap 3 / Finish', 'Notes'],
      laps.map((r) => [r.bib || '—', r.name, r.gcode === 'f' ? 'F' : (r.gcode === 'm' ? 'M' : ''), '☐', '☐', '☐', '']),
      [46, 160, 28, 50, 50, 80, 80]);
    saveJsPdf(d3, 'BT42-Lap-Counter-42195.pdf');

    // 4. Finish sheets per race
    ['42.195', '10', '5'].forEach((code) => {
      const label = code === '42.195' ? '42.195 km' : (code === '10' ? '10 km' : '5 km');
      const subset = bibbed.filter((r) => r.distance === code);
      const d = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      addTablePages(d, 'FINISH SHEET — ' + label,
        ['Pos', 'Bib', 'Name', 'M/F', 'Time', 'DNF', 'Checker'],
        (subset.length ? subset : all.filter((r) => r.distance === code)).map((r) => ['', r.bib || '—', r.name, r.gcode === 'f' ? 'F' : (r.gcode === 'm' ? 'M' : ''), r.time || '', r.status === 'dnf' ? 'DNF' : '', '']),
        [30, 46, 170, 28, 70, 36, 70]);
      saveJsPdf(d, 'BT42-Finish-Sheet-' + code.replace('.', '') + '.pdf');
    });

    // 5. Combined DNF / medical / notes
    const d5 = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    addTablePages(d5, 'DNF / DNS / MEDICAL LOG',
      ['Bib', 'Name', 'Race', 'Status', 'Time / location', 'Notes'],
      all.filter((r) => r.status === 'dnf' || r.status === 'dns').concat(
        [{ bib: '', name: '', race: '', status: '', time: '', phone: '' }, { bib: '', name: '', race: '', status: '', time: '', phone: '' }, { bib: '', name: '', race: '', status: '', time: '', phone: '' }]
      ).map((r) => [r.bib || '', r.name, r.race || '', r.status || '', r.time || '', '']),
      [46, 150, 90, 50, 80, 80]);
    saveJsPdf(d5, 'BT42-DNF-Medical-Log.pdf');

    alert('Downloading 7 PDFs: full start list, bibbed start list, 42.195 lap counters, 3 finish sheets, DNF/medical log. Allow multiple downloads if the browser asks.');
  }

  function assignAllMissingBibs() {
    if (!canBibs()) {
      alert('Your login cannot assign bibs.');
      return;
    }
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    regs = expandCollapsedTeamRows(regs);
    const pays = loadPayments();
    const map = loadBibs();
    const used = new Set(Object.values(map).map((b) => Number(b && b.number)).filter((n) => !isNaN(n) && n > 0));
    const seenTeam = new Set();
    const plan = [];

    function hasBib(r, i) {
      return !!resolveBibNumber(r, i, map);
    }
    function writeBib(r, i, num) {
      const rec = {
        number: String(num),
        assignedAt: new Date().toISOString(),
        distance: r.distance,
        name: r.fullName,
        phone: r.phone || r.teamContactPhone || '',
        email: r.email || r.teamContactEmail || '',
        teamId: r.teamId || '',
        teamName: r.teamName || '',
        teamMemberIndex: r.teamMemberIndex || null
      };
      const k = participantKey(r, i);
      map[k] = rec;
      if (r.teamId) {
        const tk = [r.teamId, 'm' + String(r.teamMemberIndex || i + 1), String(r.fullName || '').trim().toLowerCase(), normalizeDistanceCode(r.distance)].join('|');
        map[tk] = rec;
      }
      used.add(Number(num));
    }

    regs.forEach((r, i) => {
      if (paymentRecordFor(r, i, pays).status !== 'verified') return;
      if (hasBib(r, i)) return;
      if (r.teamId) {
        if (seenTeam.has(r.teamId)) return;
        seenTeam.add(r.teamId);
        const mates = teamMates(r, regs);
        mates.forEach((m, mi) => {
          if (m.teamMemberIndex == null || m.teamMemberIndex === '') m.teamMemberIndex = mi + 1;
          const idx = regs.indexOf(m);
          if (hasBib(m, idx)) return;
          const n = nextBibForDistance(m.distance, map, Array.from(used));
          writeBib(m, idx >= 0 ? idx : i, n);
          plan.push((m.fullName || '') + ' · ' + distanceLabel(m.distance) + ' → #' + n);
        });
        return;
      }
      const n = nextBibForDistance(r.distance, map, Array.from(used));
      writeBib(r, i, n);
      plan.push((r.fullName || '') + ' · ' + distanceLabel(r.distance) + ' → #' + n);
    });

    if (!plan.length) {
      alert('No verified athletes are missing a bib.');
      return;
    }
    if (!confirm('Assign ' + plan.length + ' missing bib(s)?\n\n' + plan.slice(0, 25).join('\n') + (plan.length > 25 ? '\n…' : '') + '\n\nExisting bibs are not changed.')) return;
    saveBibs(map);
    if (getSyncToken()) livePush({ bibs: map, replaceBibs: true }).catch(() => {});
    renderParticipants();
    renderLiveResults();
    alert('Assigned ' + plan.length + ' bib(s).');
  }

  function wireAssignAllBibs() {
    const btn = $('#btn-assign-all');
    if (btn) btn.onclick = assignAllMissingBibs;
    const apply = $('#btn-apply-startlist');
    const recover = $('#btn-recover-emails');
    if (recover) recover.onclick = async () => {
      recover.disabled = true;
      recover.textContent = 'Recovering…';
      const n = await hydrateEmailsFromServer();
      renderParticipants();
      alert(n ? ('Recovered ' + n + ' email(s) from Forms / live store. Check the name cells.') : 'No extra emails found on Forms for names that are missing an address. Use Correct email for those rows.');
    };
    if (apply) apply.onclick = () => {
      try {
        ensureRestoredAthletes();
        renderParticipants();
        alert('Late start-list applied on this device (Evance Imran, Mcherenje, Benala, Anwobil, Salapa, Potifala, Abilu, Kwilonga, Stewart, Khupe, Chisomo Mcherenje, Yotamu Phiri 1090, Desire Kaduka 1091). If live sync is 502, Push local when the yellow chip turns green.');
      } catch (e) {
        alert('Could not apply start-list: ' + (e.message || e));
      }
    };
  }

  const RESEND_EMAILS = [
  'abubakarmkwanda@gmail.com',
  'alinafe.s.luka@hotmail.com',
  'allanchirwa3@gmail.com',
  'ammielmzungu@gmail.com',
  'andy.kumwenda@gmail.com',
  'anitatmajawa@gmail.com',
  'apliyaya@gmail.com',
  'arabaannobil4@gmail.com',
  'arijeta1994@hotmail.com',
  'atupelealick@gmail.com',
  'bandarodney087@gmail.com',
  'bchisawo@gmail.com',
  'bdjambo@gmail.com',
  'benedicto.munthali@gmail.com',
  'bkmndolo@gmail.com',
  'blessedchigwe@gmail.com',
  'blessingsluwanda4@gmail.com',
  'blessingsm697@gmail.com',
  'blessingsmwapasa@gmail.com',
  'callcentre@natbankmw.com',
  'charleskchalira@gmail.com',
  'chidambesarah@gmail.com',
  'chimwemwe.katola@gmail.com',
  'chisomokambirinya@gmail.com',
  'chisomomassah21@gmail.com',
  'chisomomassah@gmail.com',
  'chitsekomaggie@gmai.com',
  'chrismlauzi3@gmail.com',
  'chrispinepaul32@gmail.com',
  'cosnatsoko@gmail.com',
  'ctenthani@gmail.com',
  'ctenthani@mubas.ac.mw',
  'dapsonnkhoma@gmail.com',
  'enyhanja@gmail.com',
  'eranivela@gmail.com',
  'ethian2010@gmail.com',
  'evancemsukwa49@gmail.com',
  'fareedkawinga@gmail.com',
  'fmkonde@gmail.com',
  'francishkalonga@gmail.com',
  'funnymbabalo@gmail.com',
  'funnymwanza@yahoo.com',
  'g.kandulu2@gmail.com',
  'gilbertnkhoma44@gmail.com',
  'hamuzankomo@gmail.com',
  'happyngwata628@gmail.com',
  'hastingsmaponya@gmail.com',
  'healthconsultafrica5@gmail.com',
  'iannkhata123@gmail.com',
  'innokamanga@gmail.com',
  'jafaliejossam@gmail.com',
  'jameschimpeni@gmail.com',
  'jamesdafter8@gmail.com',
  'jim.kalua@centenarybank.co.mw',
  'jordannamwendo1992@gmail.com',
  'josephine_banda@yahoo.com',
  'jostewartscot@yahoo.co.uk',
  'kasawalad@gmail.com',
  'kcrtsamba@gmail.com',
  'keshowbiz@gmail.com',
  'lomandhlozi@gmail.com',
  'mandinatendai6@gmail.com',
  'maundalamussa@gmail.com',
  'mbalechindikani@gmail.com',
  'michaelgwaza@gmail.com',
  'mikokhuoge@gmail.com',
  'missjoanneliddle@yahoo.com',
  'mlonyenichisi@gmail.com',
  'mnyaliranellie@gmail.com',
  'moffatkalindo7@gmail.com',
  'mofolovictor02@gmail.com',
  'msowoyaardron@gmail.com',
  'mulekaprincess@gmail.com',
  'mustaphernicks00@gmail.com',
  'mwai02.khupe@gmail.com',
  'mzeemakawa@gmail.com',
  'na2yoon@gmail.com',
  'nafendaferankhande@gmail.com',
  'nigel.todd@chibukumw.com',
  'nyirendamisheck630@gmail.com',
  'obriensibande@gmail.com',
  'omaramin.7102@gmail.com',
  'onexkabala@gmail.com',
  'owaispasta0@gmail.com',
  'owenmsyali@gmail.com',
  'peterchiwaya92@gmail.com',
  'phirid@ka.ac.mw',
  'piwayo@gmail.com',
  'rebeccakwadakwatha@gmail.com',
  'richiemc007@gmail.com',
  'sarah.schaller1603@web.de',
  'sbhonyonyomw1@gmail.com',
  'shalomjere7@gmail.com',
  'shemmalongo@gmail.com',
  'shuckranmaundala@gmail.com',
  'sibrahim@mlw.mw',
  'silje_sb@hotmail.com',
  'sufiad@gmail.com',
  'suhaibrash03@gmail.com',
  'sungananinamakonje089@gmail.com',
  'theodora.khofi@gmail.com',
  'tithokozec@gmail.com',
  'tiyamikekampala8@gmail.com',
  'tiyankhoma30@gmail.com',
  'tsanzohiwa@gmail.com',
  'vestryrunners@gmail.com',
  'vincentkanyemba04@gmail.com',
  'yasminkazembe1@gmeil.com',
  'zikunkhatah@gmail.com',
  'zionedaudi@gmail.com'
];
  const RESEND_NAME_EMAIL = {
    'nigel todd': 'nigel.todd@chibukumw.com',
    'anita majawa': 'anitatmajawa@gmail.com',
    'ethian harneck': 'ethian2010@gmail.com',
    'joanne stewart': 'jostewartscot@yahoo.co.uk',
    'mwaiwathu khupe': 'mwai02.khupe@gmail.com',
    'akaba anwobil': 'arabaannobil4@gmail.com',
    'mussa maundala': 'maundalamussa@gmail.com',
    'maggie chitseko': 'chitsekomaggie@gmai.com',
    'yamikani khuoge': 'mikokhuoge@gmail.com',
    'princess muleka': 'mulekaprincess@gmail.com',
    'chisomo massah': 'chisomomassah21@gmail.com',
    'andy kumwenda': 'andy.kumwenda@gmail.com',
    'evance imran': 'evancemsukwa49@gmail.com',
    'evance msukwa': 'evancemsukwa49@gmail.com',
    'shuckran maundala': 'shuckranmaundala@gmail.com',
    'ardron msowoya': 'msowoyaardron@gmail.com',
    'msowoya ardron': 'msowoyaardron@gmail.com',
    'mzee makawa': 'mzeemakawa@gmail.com',
    'makawa mzee': 'mzeemakawa@gmail.com'
  };
  const TEAM_INBOXES = [
    { email: 'msowoyaardron@gmail.com', keys: ['msowoya', 'ardron'] },
    { email: 'mzeemakawa@gmail.com', keys: ['makawa', 'mzee', 'mulanje athletics', 'tauka'] },
    { email: 'chisomomassah21@gmail.com', keys: ['massah'] },
    { email: 'chimwemwe.katola@gmail.com', keys: ['nsaru'] },
    { email: 'vestryrunners@gmail.com', keys: ['vestry', 'magombo', 'makonyola', 'katungwe', 'mwaitabasa', 'flloybeth', 'lubani', 'mlenga', 'ndalama', 'chilongo', 'kasambwe', 'mngoli', 'sellina herbert', 'thwango', 'chisomo mbaimbai'] },
    { email: 'chidambesarah@gmail.com', keys: ['cbc'] },
    { email: 'dapsonnkhoma@gmail.com', keys: ['unify'] },
    { email: 'funnymbabalo@gmail.com', keys: ['malawi academy'] },
    { email: 'josephine_banda@yahoo.com', keys: ['jo and kp'] },
    { email: 'mikokhuoge@gmail.com', keys: ['zamara pensions'] },
    { email: 'phirid@ka.ac.mw', keys: ['wings of hope'] }
  ];
  const VESTRY_BIBS = {
    '1032': 'Ennie Magombo', '1033': 'Gari Makonyola', '1034': 'Chris Chirwa',
    '1035': 'Joseph Kaira', '1036': 'Aubrey Katungwe', '1037': 'Gideon Banda',
    '1038': 'Mwaitabasa Kaipa', '1039': 'Josephine Langton', '1040': 'Chisomo Mbaimbai',
    '1041': 'Bob Flloybeth', '1042': 'Chako Lubani',
    '2023': 'Thomson Mpinganjira', '2024': 'Chitsanzo Mlenga', '2025': 'Thwango Ndalama',
    '2026': 'Gibson Chilongo', '2027': 'Gloria Kasambwe', '2028': 'Mtisunge Mngoli',
    '2029': 'Sellina Herbert'
  };
  function applyVestryEmails() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    const bibs = loadBibs();
    let n = 0;
    const inbox = 'vestryrunners@gmail.com';
    regs.forEach((r, i) => {
      const k = participantKey(r, i);
      const bib = String((bibs[k] && bibs[k].number) || r.bib || '').trim();
      const nm = String(r.fullName || '').toLowerCase();
      const hit = VESTRY_BIBS[bib] || Object.keys(VESTRY_BIBS).some(() => false);
      const nameHit = Object.values(VESTRY_BIBS).some((v) => nm && nm.indexOf(String(v).toLowerCase().split(' ')[0]) >= 0 && nm.indexOf(String(v).toLowerCase().split(' ').slice(-1)[0]) >= 0);
      if (VESTRY_BIBS[bib] || nameHit) {
        if (r.email !== inbox || r.teamContactEmail !== inbox) {
          r.email = inbox;
          r.teamContactEmail = inbox;
          r.teamName = r.teamName || 'Vestry Runners';
          n += 1;
        }
      }
    });
    if (n) {
      localStorage.setItem('bt42_registrations', JSON.stringify(regs));
      if (getSyncToken()) livePush({ registrations: regs }).catch(() => {});
    }
    return n;
  }
  const OFFICIAL_MEN_BIBS = '1054,1053,1001,1008,1068,1087,1069,1029,1066,1003,1043,1090,1005,1060,1055,1079,1065,1081,1071,1025,1084,1002,1075,1044,1009,1083,1102,1027,1026,1070,1018,1031,1080,1017,1011,1085,1040,1082,1021,1076,1042,1086,1035,1015,1034,1030,1013,1091,1012,1010,1016,3064,3045,3077,3020,3034,3063,3022,3011,3057,3050,3016,3018,3053,3019,3102,3023,3046,3061,3056,3052,3006,3036,3015,3001,3069,3070,3047,3073,3058,3074,3027,3004,2059,2058,2051,2055,2064,2079,2061,2018,2075,2036,2031,2003,2035,2039,3072,2085,2101,2082,2017,2040,2014,2043,2060,2069,2100,2034,2057,2010,2022,2044,2033,2030,2006,2065,2001,2041,2084,2042,2073,2083,2037,2046,2021,2004,2016,2099,2098,2047,2026,2097,2062'.split(',');
  const OFFICIAL_WOMEN_BIBS = '1067,1057,1058,1049,1022,1023,1056,1046,1059,1061,1024,1032,3031,3049,3008,3055,3032,3007,3054,3068,3048,3026,3024,3025,3075,3028,3029,3017,3041,3013,3012,3071,3076,3005,2077,2078,2053,2054,2068,2052,2050,2067,2009,2024,2032,2011,2066,2015,2090,2080,2029,2028,2038,2094'.split(',');
  const OFFICIAL_GENDER_NAMES = {
    'mphatso nadolo': 'm', 'macdonad maganizo': 'm', 'macdonald maganizo': 'm', 'allan chirwa': 'm',
    'austin sukali': 'm', 'maston katema': 'm', 'ndacha mcherenje': 'm', 'kesten fefasi': 'm',
    'jame dafta': 'm', 'jafali jossan': 'm', 'lighten kamzati': 'm', 'cosmas kasambwe': 'm',
    'yotam phiri': 'm', 'francis khanje': 'm', 'fred jamali': 'm', 'lester kamphoni': 'm',
    'felist makawa': 'm', 'brown mkwate': 'm', 'protro sindo': 'm', 'vincent mkhwera': 'm',
    'chikumbutso nkhata': 'm', 'peter chiwaya': 'm', 'vincent kasunda': 'm', 'gidion chifukutwa': 'm',
    'audrey chione': 'm', 'mussa maundala': 'm', 'gilbert nkhoma': 'm', 'jossetti singano': 'm',
    'chitsanzo thiwa': 'm', 'levison banda': 'm', 'thokozani makondetsa': 'm', 'vincent andrea': 'm',
    'hamuza nkomo': 'm', 'kumbukani msiska': 'm', 'benito stephano': 'm', 'alle ngwazi': 'm',
    'chisomo mbayimbayi': 'm', 'chisomo mbaimbai': 'm', 'benesi matemba': 'm', 'yamikani khuoge': 'm',
    'thada chigwe': 'm', 'chako lubani': 'm', 'blesssings chisawo': 'm', 'joseph kayira': 'm',
    'joseph kaira': 'm', 'evance msukwa': 'm', 'chris chirwa': 'm', 'happy ngwata': 'm',
    'richard chipeza': 'm', 'desire kaduka': 'm', 'faleed kawinga': 'm', 'benedicto munthali': 'm',
    'benson jambo': 'm', 'benison jambo': 'm',
    'fostina mbemba': 'f', 'tereza master': 'f', 'dorice fisher': 'f', 'moneyi chingayipe': 'f',
    'mercy malembo': 'f', 'marita phiri': 'f', 'tifane msukwa': 'f', 'ruth phiri': 'f',
    'grace kamphoni': 'f', 'violet joza': 'f', 'eneless makumba': 'f', 'ennie magombo': 'f',
    'kondwanii siwedi': 'm', 'blessings mwalule': 'm', 'chisomo mchelenje': 'm', 'rabson phiri': 'm',
    'innocent foster': 'm', 'rafik siraji': 'm', 'ndakubera thomas': 'm', 'mathews kasiteni': 'm',
    'peter snadford': 'm', 'christin mavuto': 'm', 'owen mashale': 'm', 'godfrey kapanda': 'm',
    'imran mbaya': 'm', 'liffa chira': 'm', 'chimwemwe chipunde': 'm', 'bosco kwironga': 'm',
    'bosco kwilonga': 'm', 'ben machilinga': 'm', 'chikondi willy': 'm', 'isaac chawuwa': 'm',
    'gospel tsopadzanja': 'm', 'ausman saka': 'm', 'peter bornface': 'm', 'moffart kalindo': 'm',
    'chisomo kambilinya': 'm', 'hastings kanyamuka': 'm', 'gift bwanali': 'm', 'dapson nkhoma': 'm',
    'mlackford chitonde': 'm', 'tiyamike kampala': 'm', 'omar amin': 'm', 'frank nkhoma': 'm',
    'amel mzungu': 'm', 'sohaibu rashib': 'm', 'limbikani chiumia': 'm', 'onex kapala': 'm',
    'mirium mitumba': 'f', 'hamida chamoto': 'f', 'yasmini kazombe': 'f', 'theodora muloke': 'f',
    'esther henook': 'f', 'tadala kenneth': 'f', 'violet moyo': 'f', 'nangella banda': 'f',
    'grace yusufu': 'f', 'hawa frank': 'f', 'mervice makanjira': 'f', 'inicencia makumba': 'f',
    'natasha maison': 'f', 'edinah kachere': 'f', 'faith nkhoma': 'f', 'yasinta chiona': 'f',
    'joana stuat': 'f', 'joanne stewart': 'f', 'rollah chiumia': 'f', 'maria mbusi': 'f',
    'shallom jere': 'f', 'alinafe ndaferankhande': 'f', 'roma phoya': 'f', 'caren patriidge': 'f',
    'josophine banda': 'f', 'josephine banda': 'f', 'shukrani mandal': 'f', 'mwaiwathu nkhupe': 'f',
    'eranive lari': 'f',
    'brave mwamphati': 'm', 'prince mpepo': 'm', 'allan james': 'm', 'aaron james': 'm',
    'clement banda': 'm', 'steve matebule': 'm', 'frank kachenja': 'm', 'chinga muhamard': 'm',
    'george kandulu': 'm', 'lameck chirwa': 'm', 'mavuto vehiwa': 'm', 'evance nyazule': 'm',
    'peter banda': 'm', 'martin baziliyo': 'm', 'abubah mwanda': 'm', 'criff joraum': 'm',
    'innocent kamanga': 'm', 'tithokoze chamgwera': 'm', 'mussa abil': 'm', 'musaa abilu': 'm',
    'smart potipher': 'm', 'smart potifala': 'm', 'ian jamali': 'm', 'mike leonard': 'm',
    'chimwemwe beston': 'm', 'ian nkhana': 'm', 'victor mofilo': 'm', 'misheck nyirenda': 'm',
    'wonderful mwenelupembe': 'm', 'bright nadalama': 'm', 'loshan witness': 'm',
    'chifundo salapa': 'm', 'shem malombo': 'm', 'jordan namwendo': 'm', 'blessing luwamba': 'm',
    'charles chalira': 'm', 'ostarico pale': 'm', 'francis mphonde': 'm', 'wathu liyaya': 'm',
    'alinafe luka': 'm', 'gradwel raphael': 'm', 'harry napolo': 'm', 'inkhosinati soko': 'm',
    'blessing mbewe': 'm', 'aubrain sibande': 'm', 'kelvin chiwaya': 'm', 'cassim barton': 'm',
    'vincent kanyenda': 'm', 'vincent kanyemba': 'm', 'blessings malikebu': 'm',
    'christophre mulauzi': 'm', 'christopher mlauzi': 'm', 'ethian harnrck': 'm',
    'francis karonga': 'm', 'brian mdolo': 'm', 'somad ibrahim': 'm', 'samad ibrahim': 'm',
    'phillip kashom': 'm', 'gibson chirongo': 'm', 'gibson chilongo': 'm', 'zavia khonje': 'm',
    'bakster gondwe': 'm', 'baxter gondwe': 'm',
    'dyna naison': 'f', 'slella batson': 'f', 'faith labana': 'f', 'mary kamwendo': 'f',
    'silje bjoru': 'f', 'martha bandawe': 'f', 'elassy chisi': 'f', 'aridattor zkkiqi': 'f',
    'maggie chitseko': 'f', 'chitsnzo mlenga': 'f', 'chitsanzo mlenga': 'f', 'essimy phiri': 'f',
    'esmy phiri': 'f', 'saram schaller': 'f', 'sarah schaller': 'f', 'kettie luka': 'f',
    'kate luka': 'f', 'annita majawa': 'f', 'anita majawa': 'f', 'araba anabel': 'f',
    'akaba anwobil': 'f', 'nellie nyalira': 'f', 'selina helbert': 'f', 'sellina herbert': 'f',
    'enelesi ngunde': 'f', 'enles ngunde': 'f', 'gloria kasambwe': 'f', 'theodora khoffi': 'f',
    'theodora khofi': 'f', 'sophia dadabi': 'f',
    'josephine langton': 'f', 'gari makonyola': 'm', 'gideon banda': 'm', 'mwaitabasa kaipa': 'm',
    'bob flloybeth': 'm', 'thomson mpinganjira': 'm', 'thwango ndalama': 'm', 'mtisunge mngoli': 'f'
  };
  function applyOfficialGenders() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    const bibs = loadBibs();
    const men = {};
    const women = {};
    OFFICIAL_MEN_BIBS.forEach((b) => { men[b] = true; });
    OFFICIAL_WOMEN_BIBS.forEach((b) => { women[b] = true; });
    let n = 0;
    regs.forEach((r, i) => {
      const k = participantKey(r, i);
      const bib = String((bibs[k] && bibs[k].number) || r.bib || '').replace(/^0+/, '');
      const nk = String(r.fullName || '').trim().toLowerCase().replace(/\s+/g, ' ');
      let g = '';
      if (OFFICIAL_GENDER_NAMES[nk]) g = OFFICIAL_GENDER_NAMES[nk];
      if (!g) {
        const parts = nk.split(' ');
        const last = parts[parts.length - 1];
        Object.keys(OFFICIAL_GENDER_NAMES).forEach((key) => {
          if (g) return;
          if (nk && key.indexOf(last) >= 0 && key.indexOf(parts[0]) >= 0) g = OFFICIAL_GENDER_NAMES[key];
        });
      }
      if (!g && men[bib] && !women[bib]) g = 'm';
      if (!g && women[bib] && !men[bib]) g = 'f';
      if (!g) return;
      const label = g === 'f' ? 'Female' : 'Male';
      if (genderNorm(r.gender) !== g) {
        r.gender = label;
        n += 1;
      }
    });
    if (n) {
      localStorage.setItem('bt42_registrations', JSON.stringify(regs));
      if (getSyncToken()) livePush({ registrations: regs, replaceRegistrations: true }).catch(() => {});
    }
    return n;
  }
  function teamInboxForRow(r) {
    const blob = [r.fullName, r.previousFullName, r.teamName, r.club, r.teamContactEmail, r.email].join(' ').toLowerCase();
    for (let i = 0; i < TEAM_INBOXES.length; i++) {
      if (TEAM_INBOXES[i].keys.some((k) => blob.indexOf(k) >= 0)) return TEAM_INBOXES[i].email;
    }
    return '';
  }
  function normName(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }
  async function hydrateEmailsFromServer() {
    let remote = [];
    try {
      const res = await fetch('/.netlify/functions/results');
      const j = await res.json();
      remote = (j && j.rows) || [];
    } catch (e) {
      remote = [];
    }
    let list = [];
    try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
    const byName = {};
    remote.forEach((row) => {
      const n = normName(row.name || row.fullName);
      const e = String(row.email || '').trim();
      if (n && e.indexOf('@') > 0) byName[n] = e;
    });
    function matchResend(name) {
      const n = normName(name);
      if (RESEND_NAME_EMAIL[n]) return RESEND_NAME_EMAIL[n];
      const bits = n.split(' ').filter((w) => w.length > 2);
      if (!bits.length) return '';
      let hit = '';
      RESEND_EMAILS.forEach((em) => {
        const local = em.split('@')[0].replace(/[0-9._-]+/g, ' ');
        const ok = bits.filter((w) => local.indexOf(w) >= 0 || em.indexOf(w) >= 0);
        if (ok.length >= Math.min(2, bits.length)) hit = em;
        else if (!hit && bits.length === 1 && local.indexOf(bits[0]) >= 0) hit = em;
      });
      return hit;
    }
    let n = 0;
    list.forEach((r) => {
      const teamE = teamInboxForRow(r);
      if (teamE && !r.teamContactEmail) r.teamContactEmail = teamE;
      if (r.email && String(r.email).indexOf('@') > 0) return;
      const e = byName[normName(r.fullName)] || byName[normName(r.previousFullName)] || matchResend(r.fullName) || matchResend(r.previousFullName) || teamE;
      if (e) {
        r.email = e;
        r.teamContactEmail = r.teamContactEmail || teamE || e;
        r.emailRecoveredFrom = 'resend-export';
        n += 1;
      }
    });
    if (n) {
      try { localStorage.setItem('bt42_registrations', JSON.stringify(list)); } catch (e) {}
      if (getSyncToken()) livePush({ registrations: list, replaceRegistrations: false }).catch(() => {});
    }
    return n;
  }
  function renderParticipants() {
    const container = $('#ctrl-participants');
    if (!container) return;
    let rows = [];
    try { ensureRestoredAthletes(); } catch (e) {}
    try { backfillAthleteEmails(); } catch (e) {}
    try { applyVestryEmails(); } catch (e) {}
    try { applyOfficialGenders(); } catch (e) {}
    if (!window.__bt42EmailHydrate) {
      window.__bt42EmailHydrate = true;
      hydrateEmailsFromServer().then((n) => { if (n) renderParticipants(); }).catch(() => {});
    }
    try {
      rows = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
    } catch { rows = []; }
    rows = expandCollapsedTeamRows(rows);
    const pays = loadPayments();
    const finishes = loadFinishes();
    const bibs = loadBibs();
    const sigs = loadSigs();
    const sigReady = !!(sigs.kalua && sigs.chamwala && sigs.tenthani);

    let html = `<div class="notice" style="margin-bottom:1rem">
      <strong>Participant list</strong> — visible to all committee members.<br>
      <strong>Payment verification (Verify / Reject)</strong> — <em>Chair only</em>.
      ${canPayment() ? '' : '<br><span class="pay-status pay-wait">Payment verify requires an Ops or Chair login.</span>'}
      <br>Pay to National Bank of Malawi account <code>782637</code> (reference: name + mobile).
      ${canDownloadStartList() ? '<br><button type="button" class="btn-mini" id="btn-race-backup">Download race backup</button> <button type="button" class="btn-mini" id="btn-start-list">Download start list (Excel · one sheet per race)</button>' : ''}
      <button type="button" class="btn btn-primary" id="btn-race-pack" style="margin-left:8px">Print race PDFs (start lists, laps, finish sheets)</button>
      ${canBibs() ? ' <button type="button" class="btn-mini" id="btn-assign-all">Assign all missing bibs</button>' : ''}
      ${isChair ? ' <button type="button" class="btn-mini" id="btn-apply-startlist">Apply Chair late start-list</button> <button type="button" class="btn-mini" id="btn-recover-emails">Recover emails from Forms</button>' : ''}
      ${sigReady ? '<br><span class="pay-status pay-ok">E-signatures loaded</span>' : (isChair ? '<br><span class="pay-status pay-wait">Upload e-signatures below before issuing certificates</span>' : '')}
    </div>

    ${isChair ? `<div class="sig-upload-box">
      <h4 style="margin:0 0 0.5rem">Electronic signatures (Chair only)</h4>
      <p class="form-note" style="margin-bottom:0.5rem">Upload PNG/JPG for Chinula, Chamwala and Tenthani. These are embedded on athlete <strong>and volunteer</strong> certificates. After upload you should see “Signature saved and synced.” Use <strong>Push signatures</strong> if a certificate went out unsigned.</p>
      <button type="button" class="btn-mini" id="sig-push-now">Push signatures to shared store</button>
      <div class="sig-upload-grid">
        <label>Escort Chinula (MNCS Board Member)<input type="file" accept="image/*" data-sig="kalua" class="sig-file" /></label>
        <label>Kondwani Chamwala (President, Athletics Malawi)<input type="file" accept="image/*" data-sig="chamwala" class="sig-file" /></label>
        <label>Chifundo Tenthani (OC Chair)<input type="file" accept="image/*" data-sig="tenthani" class="sig-file" /></label>
      </div>
      <div class="sig-previews" id="sig-previews"></div>
    </div>` : ''}`;

    if (!rows.length) {
      html += `<p style="color:var(--text-muted);margin-top:1rem">No registrations in the shared list yet. After JSONBin is configured, entries from any phone appear here — click Pull. Local-only test entries also show until cleared.</p>`;
      container.innerHTML = html;
      wireSigUploads();
      renderSigPreviews();
      wireStartListDownload();
      wireAssignAllBibs();
      return;
    }

    const verified = rows.filter((r, i) => paymentRecordFor(r, i, pays).status === 'verified').length;
    const finished = rows.filter((r, i) => (finishes[participantKey(r, i)] || {}).status === 'finished').length;

    const raceFilter = sessionStorage.getItem('bt42_part_race') || 'all';
    const genderFilter = sessionStorage.getItem('bt42_part_gender') || 'all';
    const teamFilter = (sessionStorage.getItem('bt42_part_team') || 'all').toLowerCase();
    const contactOf = (r) => String(athleteEmail(r) || r.teamContactEmail || r.email || teamInboxForRow(r) || '').trim().toLowerCase();
    const raceMatch = (r) => {
      const c = normalizeDistanceCode(r.distance);
      if (raceFilter === 'all') return true;
      if (raceFilter === '42') return c === '42.195';
      if (raceFilter === '10') return c === '10';
      if (raceFilter === '5') return c === '5';
      return true;
    };
    const teamMatch = (r) => {
      if (teamFilter === 'all') return true;
      return contactOf(r) === teamFilter;
    };
    const genderMatch = (r) => {
      if (genderFilter === 'all') return true;
      return genderNorm(r.gender) === genderFilter;
    };
    const visible = [];
    rows.forEach((r, i) => { if (raceMatch(r) && teamMatch(r) && genderMatch(r)) visible.push({ r, i }); });
    const teamCounts = {};
    rows.forEach((r) => {
      const e = contactOf(r);
      if (e.indexOf('@') > 0) teamCounts[e] = (teamCounts[e] || 0) + 1;
    });
    const teamOpts = ['<option value="all"' + (teamFilter === 'all' ? ' selected' : '') + '>All contacts</option>']
      .concat(Object.keys(teamCounts).sort().map((e) =>
        '<option value="' + escapeHtml(e) + '"' + (teamFilter === e ? ' selected' : '') + '>' + escapeHtml(e) + ' (' + teamCounts[e] + ')</option>'));
    const n42 = rows.filter((r) => normalizeDistanceCode(r.distance) === '42.195').length;
    const n10 = rows.filter((r) => normalizeDistanceCode(r.distance) === '10').length;
    const n5 = rows.filter((r) => normalizeDistanceCode(r.distance) === '5').length;
    const nM = rows.filter((r) => genderNorm(r.gender) === 'm').length;
    const nF = rows.filter((r) => genderNorm(r.gender) === 'f').length;
    const nO = rows.filter((r) => genderNorm(r.gender) === 'o').length;
    const nU = rows.filter((r) => genderNorm(r.gender) === 'u').length;
    const chip = (id, label) =>
      '<button type="button" class="btn-mini race-filter' + (raceFilter === id ? ' active' : '') + '" data-race="' + id + '">' + label + '</button>';
    const gchip = (id, label) =>
      '<button type="button" class="btn-mini gender-filter' + (genderFilter === id ? ' active' : '') + '" data-gender="' + id + '">' + label + '</button>';

    html += `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;margin:0.75rem 0">
        <p style="font-size:0.85rem;margin:0"><strong>${rows.length}</strong> shared entries · <strong>${verified}</strong> paid · <strong>${finished}</strong> finished</p>
        <button type="button" class="btn-mini" id="sync-local-shared">Upload this phone's local entries to shared list</button>
        ${isChair ? '<button type="button" class="btn-mini" id="clear-all-entries" style="border-color:#C0392B;color:#C0392B">Clear all entries (Chair only)</button>' : ''}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin:0 0 0.75rem">
        ${chip('all', 'All (' + rows.length + ')')}
        ${chip('42', '42.195 km (' + n42 + ')')}
        ${chip('10', '10 km (' + n10 + ')')}
        ${chip('5', '5 km (' + n5 + ')')}
        ${gchip('all', 'All genders')}
        ${gchip('m', 'Male (' + nM + ')')}
        ${gchip('f', 'Female (' + nF + ')')}
        ${gchip('o', 'Other (' + nO + ')')}
        ${gchip('u', 'Unspecified (' + nU + ')')}
        <label class="form-note" style="margin-left:8px">Team / contact
          <select id="team-email-filter">${teamOpts.join('')}</select>
        </label>
        ${isChair ? '<button type="button" class="btn-mini" id="bulk-oncourse">Mark visible On course</button> <button type="button" class="btn-mini" id="bulk-finish">Mark visible Finished</button> <button type="button" class="btn-mini" id="bulk-dnf">Mark visible DNF</button> <button type="button" class="btn-mini" id="bulk-dns">Mark visible DNS</button>' : ''}
      </div>
      <div class="sponsor-table-wrap"><table class="ctrl-table">
      <thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Race</th><th>Gender</th><th>Entered</th><th>Payment</th><th>Bib</th><th>Finish</th><th>Certificates</th><th></th></tr></thead><tbody>`;

    visible.forEach(({ r, i }) => {
      const key = participantKey(r, i);
      const pay = paymentRecordFor(r, i, pays);
      const fin = finishes[key] || { status: 'not_started' };
      const st = String(pay.status || 'pending').toLowerCase();
      const fst = fin.status || 'not_started';
      const stLabel = st === 'verified' ? 'Verified' : (st === 'rejected' ? 'Rejected' : 'Pending');
      const stClass = st === 'verified' ? 'pay-ok' : (st === 'rejected' ? 'pay-no' : 'pay-wait');
      const fLabel = fst === 'finished' ? ('Finished' + (fin.time ? ' · ' + fin.time : '')) : (fst === 'dns' ? 'DNS' : (fst === 'dnf' ? 'DNF' : '—'));
      const fClass = fst === 'finished' ? 'pay-ok' : (fst === 'dnf' || fst === 'dns' ? 'pay-no' : 'pay-wait');
      const bibRec = (function () {
        if (bibs[key] && bibs[key].number) return bibs[key];
        const nm = String(r.fullName || '').trim().toLowerCase();
        const dist = normalizeDistanceCode(r.distance);
        const tid = r.teamId || '';
        let found = null;
        Object.keys(bibs).some((bk) => {
          const b = bibs[bk];
          if (!b || !b.number) return false;
          if (tid && b.teamId === tid && String(b.name || '').trim().toLowerCase() === nm && normalizeDistanceCode(b.distance) === dist) {
            found = b; return true;
          }
          if (!tid && String(b.name || '').trim().toLowerCase() === nm && normalizeDistanceCode(b.distance || '') === dist) {
            found = b; return true;
          }
          return false;
        });
        return found;
      })();
      const hasBib = !!(bibRec && bibRec.number);
      const finDisabled = !canFinish() || !hasBib;
      const finTitle = !canFinish() ? 'Need Ops/Chair login' : (!hasBib ? 'Assign bib first' : '');
      html += `<tr>
        <td>${i + 1}</td>
        <td><strong>${escapeHtml(r.fullName || '')}</strong>${athleteEmail(r) ? '<br><small>' + escapeHtml(athleteEmail(r)) + '</small>' : '<br><small class="form-note">No email</small>'}<br><button type="button" class="btn-mini entry-edit" data-i="${i}">Correct name</button> <button type="button" class="btn-mini entry-email" data-i="${i}">Correct email</button>${isChair ? ' <label class="form-note">Edit one field <select class="entry-field" data-i="'+i+'"><option value="">Choose…</option><option value="fullName">Name</option><option value="phone">Phone</option><option value="email">Email</option><option value="distance">Race</option><option value="dob">Date of birth</option><option value="gender">Gender</option><option value="club">Club / team</option><option value="emergencyName">Emergency name</option><option value="emergencyPhone">Emergency phone</option><option value="paymentRef">Payment reference</option></select></label> <button type="button" class="btn-mini entry-one" data-i="'+i+'">Save field</button>' : ''}</td>
        <td>${escapeHtml(r.phone || '')}</td>
        <td>${escapeHtml(distanceLabel(r.distance))}</td>
        <td>${escapeHtml(genderLabel(r.gender))}<br>${(isChair || canFinish()) ? '<select class="gender-set" data-i="'+i+'"><option value="">Set…</option><option value="m"'+(genderNorm(r.gender)==='m'?' selected':'')+'>Male</option><option value="f"'+(genderNorm(r.gender)==='f'?' selected':'')+'>Female</option></select>' : ''}</td>
        <td><small>${escapeHtml(entryStamp(r))}</small></td>
        <td>
          <span class="pay-status ${stClass}">${stLabel}</span>
          <div class="actions-cell">
            ${
              !canPayment()
                ? '<small class="form-note">Ops/Chair verifies</small>'
                : (st === 'verified' || st === 'rejected')
                  ? ''
                  : '<button type="button" class="btn-mini pay-verify" data-key="' + escapeHtml(key) + '">Verify</button><button type="button" class="btn-mini pay-reject" data-key="' + escapeHtml(key) + '">Reject</button>'
            }
          </div>
        </td>
        <td>
          ${hasBib ? '<strong>#' + bibRec.number + '</strong>' : '<span class="pay-status pay-wait">No bib</span>'}
          <div class="actions-cell">
            ${hasBib
              ? '<button type="button" class="btn-mini" disabled title="Bib already assigned">Bib assigned</button>'
              : '<button type="button" class="btn-mini bib-assign" data-key="' + escapeHtml(key) + '" data-i="' + i + '" ' + (!canBibs() ? 'disabled title="Need Ops/Chair login"' : (st !== 'verified' ? 'disabled title="Verify payment first"' : '')) + '>Assign bib</button>'}
          </div>
        </td>
        <td>
          <span class="pay-status ${fClass}">${fLabel}</span>
          <div class="actions-cell">
            ${isChair ? '<select class="fin-set" data-key="' + escapeHtml(key) + '" data-i="' + i + '"><option value="oncourse"' + (fst !== 'finished' && fst !== 'dnf' && fst !== 'dns' ? ' selected' : '') + '>On course</option><option value="finished"' + (fst === 'finished' ? ' selected' : '') + '>Finished</option><option value="dnf"' + (fst === 'dnf' ? ' selected' : '') + '>DNF</option><option value="dns"' + (fst === 'dns' ? ' selected' : '') + '>DNS</option></select>' : ''}
            <button type="button" class="btn-mini fin-ok" data-key="${escapeHtml(key)}" data-i="${i}" ${finDisabled ? 'disabled title="' + finTitle + '"' : ''}>Finish</button>
            <button type="button" class="btn-mini fin-dnf" data-key="${escapeHtml(key)}" data-i="${i}" ${finDisabled ? 'disabled title="' + finTitle + '"' : ''}>DNF</button>
            <button type="button" class="btn-mini fin-dns" data-key="${escapeHtml(key)}" data-i="${i}" ${!canFinish() ? 'disabled title="Need Ops/Chair login"' : ''}>DNS</button>
          </div>
        </td>
        <td class="actions-cell">
          <button type="button" class="btn-mini fin-cert" data-i="${i}" data-type="completion" ${fst !== 'finished' ? 'disabled title="Mark finished first"' : ''}>Completion cert</button>
          <button type="button" class="btn-mini part-cert" data-i="${i}" data-type="participation" ${fst !== 'dnf' ? 'disabled title="For DNF only — DNS gets no certificate"' : ''}>Participation cert</button>
          <button type="button" class="btn-mini send-cert-email" data-i="${i}" data-type="${fst === 'dnf' ? 'participation' : 'completion'}" ${(fst !== 'finished' && fst !== 'dnf') ? 'disabled title="Mark finished or DNF first"' : ''}>Email cert now</button>
        </td>
        <td class="actions-cell">${isChair ? '<button type="button" class="btn-mini entry-delete" data-i="' + i + '" style="border-color:#C0392B;color:#C0392B">Delete</button>' : ''}</td>
      </tr>`;
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;
    wireSigUploads();
    renderSigPreviews();
    wireStartListDownload();
    wireAssignAllBibs();
    container.querySelectorAll('.race-filter').forEach((btn) => {
      btn.onclick = () => {
        sessionStorage.setItem('bt42_part_race', btn.dataset.race || 'all');
        renderParticipants();
      };
    });
    container.querySelectorAll('.gender-filter').forEach((btn) => {
      btn.onclick = () => {
        sessionStorage.setItem('bt42_part_gender', btn.dataset.gender || 'all');
        renderParticipants();
      };
    });
    container.querySelectorAll('.gender-set').forEach((sel) => {
      sel.onchange = async () => {
        if (!(isChair || canFinish())) return;
        const i = Number(sel.dataset.i);
        const v = sel.value;
        if (v !== 'm' && v !== 'f') return;
        let list = [];
        try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
        if (!list[i]) return;
        list[i].gender = v === 'f' ? 'Female' : 'Male';
        list[i].editedAt = new Date().toISOString();
        list[i].editedBy = currentUser || 'chair';
        list[i].editedField = 'gender';
        localStorage.setItem('bt42_registrations', JSON.stringify(list));
        if (getSyncToken()) await livePush({ registrations: list, replaceRegistrations: true }).catch(() => {});
        renderParticipants();
        renderLiveResults();
      };
    });
    const teamSel = $('#team-email-filter');
    if (teamSel) {
      teamSel.onchange = () => {
        sessionStorage.setItem('bt42_part_team', teamSel.value || 'all');
        renderParticipants();
      };
    }
    function setFinishStatus(key, i, status) {
      const map = loadFinishes();
      const r = rows[Number(i)];
      if (status === 'oncourse' || status === 'entered' || status === 'not_started') {
        map[key] = { status: 'oncourse', time: '', updatedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map, replaceFinishes: false }).catch(() => {});
        return;
      }
      if (status === 'finished') {
        const prev = (map[key] && map[key].time) || '';
        const time = (prompt('Official finish time (e.g. 3:42:15):', prev) || prev || '').trim();
        map[key] = { status: 'finished', time: time, finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
        if (r) {
          r.finishTime = time;
          if (!r.email) r.email = athleteEmail(r);
          openCertificate(r, 'completion');
          queueCompletionEmail(r, time);
        }
        return;
      }
      if (status === 'dnf') {
        map[key] = { status: 'dnf', updatedAt: new Date().toISOString(), finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
        if (r) {
          if (!r.email) r.email = athleteEmail(r);
          openCertificate(r, 'participation');
          queueParticipationEmail(r, 'Did Not Finish (DNF)');
        }
      }
      if (status === 'dns') {
        map[key] = { status: 'dns', updatedAt: new Date().toISOString(), finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
      }
    }
    container.querySelectorAll('.fin-set').forEach((sel) => {
      sel.onchange = () => {
        if (!isChair && !canFinish()) { alert('Chair or finish login required'); return; }
        setFinishStatus(sel.dataset.key, sel.dataset.i, sel.value);
        renderParticipants();
        renderLiveResults();
      };
    });
    function bulkVisible(status) {
      if (!isChair) { alert('Only the Chair can change status for a group.'); return; }
      if (!confirm('Set ' + visible.length + ' visible athlete(s) to ' + status + '? Certificates send for Finished and DNF.')) return;
      visible.forEach(({ r, i }) => {
        const key = participantKey(r, i);
        const bibsMap = loadBibs();
        if (!(bibsMap[key] && bibsMap[key].number) && status !== 'oncourse' && status !== 'dns') return;
        setFinishStatus(key, i, status);
      });
      renderParticipants();
      renderLiveResults();
    }
    const b1 = $('#bulk-oncourse'); if (b1) b1.onclick = () => bulkVisible('oncourse');
    const b2 = $('#bulk-finish'); if (b2) b2.onclick = () => bulkVisible('finished');
    const b3 = $('#bulk-dnf'); if (b3) b3.onclick = () => bulkVisible('dnf');
    const b4 = $('#bulk-dns'); if (b4) b4.onclick = () => bulkVisible('dns');



    const syncLocalBtn = $('#sync-local-shared');
    if (syncLocalBtn) {
      syncLocalBtn.onclick = async () => {
        if (!getSyncToken()) {
          alert('Save OC_SYNC_TOKEN first, then try again.');
          return;
        }
        let local = [];
        try { local = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { local = []; }
        if (!local.length) {
          alert('No local entries on this device.');
          return;
        }
        if (!confirm('Upload ' + local.length + ' entr(y/ies) from this device into the shared list for all OC members?')) return;
        // Merge with shared via push replace of union
        const rPull = await pullSharedState();
        let shared = [];
        try { shared = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { shared = []; }
        const keyOf = (x) => String(x.phone || '').replace(/\s+/g, '').toLowerCase() + '|' + String(x.fullName || '').trim().toLowerCase();
        const map = new Map();
        shared.forEach((x) => map.set(keyOf(x), x));
        local.forEach((x) => map.set(keyOf(x), Object.assign({}, map.get(keyOf(x)) || {}, x)));
        const merged = Array.from(map.values());
        localStorage.setItem('bt42_registrations', JSON.stringify(merged));
        const r = await livePush({
          registrations: merged,
          replaceRegistrations: true
        });
        if (r.ok) {
          alert('Uploaded. Shared list now has ' + merged.length + ' entries. Other devices will refresh automatically.');
          renderParticipants();
        } else {
          alert('Upload failed: ' + (r.error || 'unknown'));
        }
      };
    }

    const clearAllBtn = $('#clear-all-entries');
    if (clearAllBtn) {
      clearAllBtn.onclick = async () => {
        if (!isChair) { alert('Only the Chair can clear entries.'); return; }
        if (!confirm('Delete ALL race entries on this device and push empty list to shared sync? This cannot be undone.')) return;
        localStorage.setItem('bt42_registrations', '[]');
        savePayments({});
        saveBibs({});
        saveFinishes({});
        if (getSyncToken()) {
          const keyOf = (x) => String(x.phone || '').replace(/\s+/g, '').toLowerCase() + '|' + String(x.fullName || '').trim().toLowerCase();
          let prev = [];
          try { prev = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { prev = []; }
          const suppressed = prev.map(keyOf).filter(Boolean);
          const r = await livePush({
            registrations: [],
            replaceRegistrations: true,
            payments: {},
            replacePayments: true,
            bibs: {},
            replaceBibs: true,
            finishes: {},
            replaceFinishes: true,
            suppressedKeys: suppressed,
            replaceSuppressed: true
          });
          if (!r.ok) alert('Local entries cleared, but sync push failed: ' + r.error);
          else alert('All entries cleared and synced.');
        } else {
          alert('All local entries cleared. Set sync token and Push if other devices should clear too.');
        }
        renderParticipants();
        renderDashboard();
      };
    }

    container.querySelectorAll('.entry-one').forEach((btn) => {
      btn.onclick = async () => {
        if (!isChair) return;
        const i = Number(btn.dataset.i);
        const sel = container.querySelector('.entry-field[data-i="' + i + '"]');
        const field = sel && sel.value;
        const labels = {
          fullName: 'Name', phone: 'Phone', email: 'Email', distance: 'Race (42.195 / 10 / 5)',
          dob: 'Date of birth (YYYY-MM-DD)', gender: 'Gender', club: 'Club / team',
          emergencyName: 'Emergency contact name', emergencyPhone: 'Emergency phone', paymentRef: 'Payment reference'
        };
        if (!field || !labels[field]) {
          alert('Choose one field to edit.');
          return;
        }
        let list = [];
        try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
        const r = list[i];
        if (!r) return;
        const current = field === 'club' ? (r.club || r.teamName || '') : (r[field] || '');
        const typed = prompt('New ' + labels[field] + ':', current);
        if (typed === null) return;
        const value = String(typed).trim();
        if (field === 'email' && value && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/i.test(value)) {
          alert('That email is not valid.');
          return;
        }
        if (field === 'distance') {
          const c = normalizeDistanceCode(value);
          r.distance = c === '42.195' || c === '10' || c === '5' ? c : value;
        } else if (field === 'club') {
          r.club = value;
        } else if (field === 'gender') {
          const g = genderNorm(value);
          r.gender = g === 'f' ? 'Female' : (g === 'm' ? 'Male' : value);
        } else {
          r[field] = value;
        }
        r.editedAt = new Date().toISOString();
        r.editedBy = currentUser || 'chair';
        r.editedField = field;
        list[i] = r;
        localStorage.setItem('bt42_registrations', JSON.stringify(list));
        if (getSyncToken()) await livePush({ registrations: list, replaceRegistrations: true }).catch(() => {});
        renderParticipants();
        alert(labels[field] + ' updated.');
      };
    });

    container.querySelectorAll('.entry-email').forEach((btn) => {
      btn.onclick = async () => {
        if (!(isChair || canPayment() || canBibs() || canFinish())) {
          alert('Sign in as staff to correct an email.');
          return;
        }
        const i = Number(btn.dataset.i);
        let list = [];
        try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
        const r = list[i];
        if (!r) return;
        const nextEmail = window.prompt('Correct email for ' + (r.fullName || 'athlete') + ' (race emails go here):', r.email || r.teamContactEmail || '');
        if (nextEmail === null) return;
        const cleaned = String(nextEmail).trim().toLowerCase();
        if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/.test(cleaned) || /gamil\.com|gmial\.com|gnail\.com|gmail\.con|gmail\.cm$/.test(cleaned)) {
          alert('That is not a valid email. Use a real inbox such as name@gmail.com.');
          return;
        }
        r.email = cleaned;
        if (r.teamContactEmail) r.teamContactEmail = cleaned;
        r.emailCorrectedAt = new Date().toISOString();
        r.emailCorrectedBy = currentUser || (isChair ? 'chair' : 'staff');
        list[i] = r;
        localStorage.setItem('bt42_registrations', JSON.stringify(list));
        if (getSyncToken()) {
          await livePush({ registrations: list, replaceRegistrations: true }).catch(() => {});
        }
        renderParticipants();
        alert('Email updated to ' + cleaned + '.');
      };
    });

    container.querySelectorAll('.entry-edit').forEach((btn) => {
      btn.onclick = async () => {
        if (!(isChair || canPayment() || canBibs() || canFinish())) {
          alert('Sign in as staff to correct a name.');
          return;
        }
        const i = Number(btn.dataset.i);
        let list = [];
        try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
        const r = list[i];
        if (!r) return;
        const nextName = window.prompt('Correct the name as it should appear on the bib and certificate:\n\nCurrent: ' + (r.fullName || ''), r.fullName || '');
        if (nextName === null) return;
        const cleaned = String(nextName).trim().replace(/\s+/g, ' ');
        if (cleaned.length < 3) {
          alert('Enter the full name (at least 3 characters).');
          return;
        }
        if (cleaned === String(r.fullName || '').trim()) return;
        const oldKeys = paymentKeysFor(r, i);
        const oldKey = participantKey(r, i);
        const previousFullName = String(r.fullName || '').trim();
        r.previousFullName = previousFullName;
        r.fullName = cleaned;
        r.nameCorrectedAt = new Date().toISOString();
        r.nameCorrectedBy = currentUser || (isChair ? 'chair' : 'staff');
        list[i] = r;
        localStorage.setItem('bt42_registrations', JSON.stringify(list));
        const newKeys = paymentKeysFor(r, i);
        const newKey = participantKey(r, i);
        function remap(map) {
          const out = Object.assign({}, map);
          oldKeys.concat([oldKey]).forEach((ok, idx) => {
            const nk = (newKeys[idx] != null ? newKeys[idx] : newKey);
            if (ok && nk && ok !== nk && out[ok] && !out[nk]) {
              out[nk] = Object.assign({}, out[ok], { name: cleaned });
            }
          });
          if (out[oldKey] && !out[newKey]) out[newKey] = Object.assign({}, out[oldKey], { name: cleaned });
          return out;
        }
        const pays = remap(loadPayments()); savePayments(pays);
        const bibsMap = remap(loadBibs()); saveBibs(bibsMap);
        const fins = remap(loadFinishes()); saveFinishes(fins);
        const oldIdentity = String(r.phone || '').replace(/\s+/g, '').toLowerCase() + '|' + String((oldKeys[0] || '').split('|').pop() || '');
        const suppressOld = String((r.phone || '')).replace(/\s+/g, '').toLowerCase() + '|' + String(oldKey.split('|').slice(1).join('|') || '');
        // oldKey is phone|oldname — rebuild from values before we overwrote name
        const oldNameKey = oldKey;
        if (getSyncToken()) {
          const pushed = await livePush({
            registrations: list,
            replaceRegistrations: true,
            payments: pays,
            bibs: bibsMap,
            finishes: fins
          }).catch((e) => ({ ok: false, error: String(e && e.message ? e.message : e) }));
          if (!pushed || pushed.ok === false) {
            alert('Name changed on this phone, but the shared list failed: ' + ((pushed && pushed.error) || 'sync') + '. Use Push/Upload this phone’s local entries.');
          }
        }
        renderParticipants();
        alert('Name updated to “' + cleaned + '”. The old spelling is removed.');
      };
    });

    container.querySelectorAll('.entry-delete').forEach(btn => {
      btn.onclick = async () => {
        if (!isChair) { alert('Only the Chair can delete an athlete.'); return; }
        const i = Number(btn.dataset.i);
        let list = [];
        try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
        const r = list[i];
        if (!r) return;
        if (!confirm('Delete entry for ' + (r.fullName || 'this athlete') + '?')) return;
        const key = participantKey(r, i);
        const delKey = String(r.phone || '').replace(/\s+/g, '').toLowerCase() + '|' + String(r.fullName || '').trim().toLowerCase();
        const next = list.filter((_, idx) => idx !== i);
        localStorage.setItem('bt42_registrations', JSON.stringify(next));
        const pays = loadPayments(); delete pays[key]; savePayments(pays);
        const bibsMap = loadBibs(); delete bibsMap[key]; saveBibs(bibsMap);
        const fins = loadFinishes(); delete fins[key]; saveFinishes(fins);
        if (getSyncToken()) {
          try {
            const pushed = await livePush({
              registrations: next,
              replaceRegistrations: true,
              payments: pays,
              replacePayments: true,
              bibs: bibsMap,
              replaceBibs: true,
              finishes: fins,
              replaceFinishes: true,
              suppressedKeys: delKey ? [delKey] : []
            });
            if (pushed && pushed.ok === false) alert('Deleted here but shared list failed: ' + (pushed.error || ''));
          } catch (e) {
            alert('Deleted here but shared list failed: ' + (e.message || e));
          }
        }
        renderParticipants();
        renderDashboard();
      };
    });

    container.querySelectorAll('.bib-assign').forEach(btn => {
      btn.onclick = () => {
        if (!canBibs()) { alert('Your login cannot assign bibs. Ask the Chair for an Ops account.'); return; }
        const i = Number(btn.dataset.i);
        const r = rows[i];
        if (!r) return;
        const map = loadBibs();
        const mates = teamMates(r, rows).slice();
        mates.sort((a, b) => (Number(a.teamMemberIndex) || 0) - (Number(b.teamMemberIndex) || 0));
        mates.forEach((m, idx) => {
          if (m.teamMemberIndex == null || m.teamMemberIndex === '') m.teamMemberIndex = idx + 1;
          if (!m.teamId && r.teamId) m.teamId = r.teamId;
        });
        try { localStorage.setItem('bt42_registrations', JSON.stringify(rows)); } catch (e) {}

        function keyFor(m) {
          const idx = rows.indexOf(m);
          const base = participantKey(m, idx >= 0 ? idx : 0);
          if (m.teamId || r.teamId) {
            return [
              m.teamId || r.teamId,
              'm' + String(m.teamMemberIndex || idx + 1),
              String(m.fullName || '').trim().toLowerCase(),
              normalizeDistanceCode(m.distance)
            ].join('|');
          }
          return base;
        }
        function existingBib(m) {
          const k = keyFor(m);
          if (map[k] && map[k].number) return String(map[k].number);
          return '';
        }

        if (r.teamId && mates.length > 1) {
          const used = new Set(
            Object.values(map).map((b) => Number(b && b.number)).filter((x) => !isNaN(x) && x > 0)
          );
          const previewUsed = [];
          const plan = mates.map((m) => {
            const already = existingBib(m);
            if (already) return (m.fullName || '') + ' — ' + distanceLabel(m.distance) + ' → #' + already + ' (kept)';
            const sug = nextBibForDistance(m.distance, map, previewUsed);
            previewUsed.push(sug);
            return (m.fullName || '') + ' — ' + distanceLabel(m.distance) + ' → #' + sug;
          }).join('\n');
          if (!confirm(
            'Assign bibs to team "' + (r.teamName || 'Team') + '" by RACE:\n\n' +
            plan + '\n\n' +
            'Marathon: 1001+ · 10 km: 2001+ · 5 km: 3001+\n' +
            'Numbers already used are skipped. Continue?'
          )) return;

          const assigned = [];
          const assignedNums = new Set();
          mates.forEach((m) => {
            const k = keyFor(m);
            const dist = normalizeDistanceCode(m.distance) || '10';
            let numStr = existingBib(m);
            if (numStr && assignedNums.has(Number(numStr))) numStr = '';
            if (!numStr) {
              let n = nextBibForDistance(dist, map, Array.from(assignedNums));
              while (used.has(n) || assignedNums.has(n)) n += 1;
              numStr = String(n);
            }
            const n = Number(numStr);
            used.add(n);
            assignedNums.add(n);
            const rec = {
              number: numStr,
              assignedAt: new Date().toISOString(),
              distance: m.distance,
              name: m.fullName,
              phone: m.phone || m.teamContactPhone || '',
              email: m.email || m.teamContactEmail || '',
              teamId: m.teamId || r.teamId,
              teamName: m.teamName || r.teamName || '',
              teamMemberIndex: m.teamMemberIndex || null
            };
            map[k] = rec;
            const legacy = participantKey(m, rows.indexOf(m));
            if (legacy && legacy !== k) map[legacy] = rec;
            assigned.push({ m: m, number: numStr, key: k, distance: dist });
          });
          // Safety: never allow duplicate numbers in this batch
          const nums = assigned.map((a) => a.number);
          if (new Set(nums).size !== nums.length) {
            alert('Bib assignment error: duplicate numbers detected. Try again.');
            return;
          }
          saveBibs(map);
          if (getSyncToken()) livePush({ bibs: map, replaceBibs: true }).catch(() => {});

          const to = teamContactEmail(r, mates);
          const items = assigned.map((a) =>
            '<li>' + escapeHtml(a.m.fullName || '') + ' — ' + escapeHtml(distanceLabel(a.m.distance)) +
            ' — bib <strong>' + escapeHtml(a.number) + '</strong></li>'
          ).join('');
          if (to) {
            sendAthleteEmail({
              type: 'bib',
              to: to,
              fullName: r.teamName || 'Team',
              distance: 'team',
              bib: assigned.map((a) => a.number).join(', '),
              subject: 'Bib numbers — ' + (r.teamName || 'Team') + ' — BT42.195km Race 2026',
              html: '<p>Dear ' + escapeHtml(r.teamName || 'Team') + ' contact,</p>' +
                '<p>Bib numbers for your team:</p><ul>' + items + '</ul>' +
                '<p>Race day: <strong>27 September 2026</strong>.</p>' +
                '<p>— Organising Committee, BT42.195km Race</p>'
            }).then((j) => console.log('Team bib email', j));
          }
          renderParticipants();
          alert('Assigned ' + assigned.length + ' bib(s) for team "' + (r.teamName || '') + '":\n' + assigned.map(function(a){ return a.m.fullName + ' (' + distanceLabel(a.m.distance) + ') → #' + a.number; }).join('\n') + (to ? '\n\nOne email sent to ' + to : ''));
          return;
        }

        // Individual
        const suggested = existingBib(r) || nextBibForDistance(r.distance, map);
        const num = prompt('Bib number for ' + (r.fullName || 'athlete') + ':', String(suggested));
        if (!num) return;
        map[btn.dataset.key] = {
          number: String(num).trim(),
          assignedAt: new Date().toISOString(),
          distance: r.distance,
          name: r.fullName,
          phone: r.phone,
          email: r.email || ''
        };
        saveBibs(map);
        if (getSyncToken()) livePush({ bibs: map, replaceBibs: true }).catch(() => {});
        const to = (r.email || '').trim();
        if (to) {
          sendAthleteEmail({
            type: 'bib',
            to: to,
            fullName: r.fullName,
            distance: distanceLabel(r.distance),
            bib: String(num).trim(),
            raceDate: '27 September 2026'
          }).then((j) => console.log('Bib email', j));
        }
        renderParticipants();
        alert('Bib #' + String(num).trim() + ' assigned.');
      };
    });

    container.querySelectorAll('.pay-verify').forEach(btn => {
      btn.onclick = () => {
        if (!canPayment()) { alert('Your login cannot verify payments. Ask the Chair for an Ops account.'); return; }
        const map = loadPayments();
        const payKey = btn.dataset.key;
        const list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
        let row = list.find((x, idx) => participantKey(x, idx) === payKey);
        if (!row) {
          row = list.find((x) => {
            const k = String(x.phone || '').replace(/\s+/g, '').toLowerCase() + '|' + String(x.fullName || '').trim().toLowerCase();
            return k === payKey;
          });
        }
        if (!row) {
          row = rows.find((x, idx) => participantKey(x, idx) === payKey);
        }
        const mates = teamMates(row, (list.length ? list : rows));
        const toVerify = (row && row.teamId && mates.length > 1) ? mates : (row ? [row] : []);
        const note = prompt(
          toVerify.length > 1
            ? ('Verify payment for ALL ' + toVerify.length + ' members of team "' + (row.teamName || 'Team') + '"?\nOptional note (Bank ref):')
            : 'Optional note (Bank ref):',
          (map[payKey] || {}).note || ''
        );
        if (note === null) return; // cancelled
        const verifiedAt = new Date().toISOString();
        const verifiedBy = currentUser || (isChair ? 'Chair' : 'Ops');
        const rec = { status: 'verified', note: note || '', verifiedAt: verifiedAt, verifiedBy: verifiedBy };
        toVerify.forEach((m, idx) => {
          const iM = rows.indexOf(m) >= 0 ? rows.indexOf(m) : idx;
          rec.teamId = m.teamId || (row && row.teamId) || '';
          paymentKeysFor(m, iM).forEach((k) => { map[k] = Object.assign({}, rec); });
        });
        map[payKey] = Object.assign({}, rec);
        savePayments(map);
        if (getSyncToken()) {
          livePush({ payments: map }).catch((e) => console.warn('payment sync', e));
        }
        renderParticipants();
        try {
          const to = teamContactEmail(row || {}, mates);
          if (to && row && row.teamId && toVerify.length > 1) {
            const roster = toVerify.map((m) =>
              '<li>' + escapeHtml(m.fullName || '') + ' — ' + escapeHtml(distanceLabel(m.distance)) + '</li>'
            ).join('');
            sendAthleteEmail({
              type: 'payment',
              to: to,
              email: to,
              fullName: row.teamName ? (row.teamName + ' team') : 'Team',
              distance: 'team entry',
              raceDate: '27 September 2026',
              html: '<p>Dear ' + escapeHtml(row.teamName || 'Team') + ' contact,</p>' +
                '<p>We have verified payment for your <strong>entire team</strong> entry to the <strong>BT42.195km Race</strong>.</p>' +
                '<p><strong>Team members verified:</strong></p><ul>' + roster + '</ul>' +
                '<p>Bib numbers will be assigned next; you will receive one email for the team when bibs are ready.</p>' +
                '<p>— Organising Committee, BT42.195km Race</p>',
              subject: 'Payment verified — ' + (row.teamName || 'Team') + ' — BT42.195km Race 2026'
            }).then((j) => {
              if (j && j.ok) alert('Payment verified for ' + toVerify.length + ' team members. One email sent to ' + to);
              else alert('Payment verified for ' + toVerify.length + ' members. Email may have failed: ' + ((j && j.error) || 'unknown'));
            });
          } else if (to) {
            sendAthleteEmail({
              type: 'payment',
              to: to,
              email: to,
              fullName: (row && row.fullName) || '',
              distance: distanceLabel((row && row.distance) || ''),
              raceDate: '27 September 2026'
            }).then((j) => {
              if (j && j.ok) alert('Payment verified. Confirmation email sent to ' + to);
              else alert('Payment verified. Email may have failed: ' + ((j && j.error) || 'unknown'));
            });
          } else {
            alert(toVerify.length > 1
              ? ('Payment verified for all ' + toVerify.length + ' team members. No email on file.')
              : 'Payment verified. No email on file — confirmation not sent.');
          }
        } catch (e) {
          console.warn('Payment email error', e);
          alert('Payment verified (email error: ' + (e.message || e) + ')');
        }
      };
    });
    container.querySelectorAll('.pay-reject').forEach(btn => {
      btn.onclick = () => {
        if (!canPayment()) { alert('Your login cannot reject payments.'); return; }
        const map = loadPayments();
        const payKey = btn.dataset.key;
        const list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
        let row = list.find((x, idx) => participantKey(x, idx) === payKey) ||
          rows.find((x, idx) => participantKey(x, idx) === payKey);
        const mates = teamMates(row, list.length ? list : rows);
        const toReject = (row && row.teamId && mates.length > 1) ? mates : (row ? [row] : []);
        const reason = prompt(
          toReject.length > 1
            ? ('Reject payment for ALL ' + toReject.length + ' team members? Reason (optional):')
            : 'Reason (optional):',
          ''
        );
        if (reason === null) return;
        const verifiedAt = new Date().toISOString();
        toReject.forEach((m, idx) => {
          const k = participantKey(m, rows.indexOf(m) >= 0 ? rows.indexOf(m) : idx);
          map[k] = { status: 'rejected', note: reason || '', verifiedAt: verifiedAt };
        });
        map[payKey] = { status: 'rejected', note: reason || '', verifiedAt: verifiedAt };
        savePayments(map);
        if (getSyncToken()) livePush({ payments: map }).catch(() => {});
        renderParticipants();
        if (toReject.length > 1) alert('Payment rejected for ' + toReject.length + ' team members.');
      };
    });
    container.querySelectorAll('.fin-ok').forEach(btn => {
      btn.onclick = () => {
        if (!canFinish()) { alert('Your login cannot enter finish times.'); return; }
        const bibMap = loadBibs();
        if (!(bibMap[btn.dataset.key] && bibMap[btn.dataset.key].number)) {
          alert('Assign a bib before marking Finish. Certificates are only for athletes who raced.');
          return;
        }
        const map = loadFinishes();
        const time = prompt('Official finish time (optional, e.g. 3:42:15):', (map[btn.dataset.key] || {}).time || '') || '';
        map[btn.dataset.key] = { status: 'finished', time, finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
        const r = rows[Number(btn.dataset.i)];
        // Auto-open completion certificate and queue outbound email hook
        if (r) {
          if (!r.email) r.email = athleteEmail(r);
          openCertificate(r, 'completion');
          queueCompletionEmail(r, time);
          if (!athleteEmail(r)) {
            alert('Marked finished. No email on file for this athlete — certificate was not emailed. Use Correct email, then tap Completion cert.');
          }
        }
        renderParticipants();
        renderLiveResults();
      };
    });
    container.querySelectorAll('.fin-dnf').forEach(btn => {
      btn.onclick = () => {
        if (!canFinish()) { alert('Your login cannot enter DNF.'); return; }
        const bibMapD = loadBibs();
        if (!(bibMapD[btn.dataset.key] && bibMapD[btn.dataset.key].number)) {
          alert('Assign a bib before marking DNF.');
          return;
        }
        const map = loadFinishes();
        map[btn.dataset.key] = { status: 'dnf', finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
        const r = rows[Number(btn.dataset.i)];
        if (r) {
          if (!r.email) r.email = athleteEmail(r);
          openCertificate(r, 'participation');
          queueParticipationEmail(r, 'Did Not Finish (DNF)');
          if (!athleteEmail(r)) {
            alert('Marked DNF. No email on file — use Correct email, then Participation cert.');
          }
        }
        renderParticipants();
      };
    });
    container.querySelectorAll('.fin-dns').forEach(btn => {
      btn.onclick = () => {
        if (!canFinish()) { alert('Your login cannot enter DNS.'); return; }
        const map = loadFinishes();
        map[btn.dataset.key] = { status: 'dns', updatedAt: new Date().toISOString(), finishedAt: new Date().toISOString() };
        saveFinishes(map);
        if (getSyncToken()) livePush({ finishes: map }).catch(() => {});
        renderParticipants();
        renderLiveResults();
      };
    });
    container.querySelectorAll('.fin-cert, .part-cert, .send-cert-email').forEach(btn => {
      btn.onclick = () => {
        const r = rows[Number(btn.dataset.i)];
        const key = r ? participantKey(r, Number(btn.dataset.i)) : '';
        const fin = loadFinishes()[key] || {};
        const st = fin.status || '';
        if (st === 'dns') { alert('DNS — no certificate is issued.'); return; }
        if (!r) return;
        if (!r.email) r.email = athleteEmail(r);
        const kind = btn.dataset.type || (st === 'dnf' ? 'participation' : 'completion');
        openCertificate(r, kind);
        if (btn.classList.contains('send-cert-email') || btn.classList.contains('fin-cert') || btn.classList.contains('part-cert')) {
          if (!athleteEmail(r)) {
            alert('No email on this row. Use Correct email (vestryrunners@gmail.com for that team), then Email cert now.');
            return;
          }
          if (kind === 'completion') queueCompletionEmail(r, fin.time || '');
          else queueParticipationEmail(r, 'Did Not Finish (DNF)');
        }
      };
    });
  }

  function wireSigUploads() {
    $$('.sig-file').forEach(input => {
      input.setAttribute('accept', 'image/*,.heic,.heif');
      input.onchange = async () => {
        if (!isChair) { alert('Only the Chair can upload e-signatures.'); return; }
        const file = input.files && input.files[0];
        if (!file) return;
        if (file.size > 12 * 1024 * 1024) {
          alert('Photo is too large. Choose a smaller PNG/JPG (crop to the ink only).');
          return;
        }
        try {
          const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Could not read that photo'));
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          });
          const compressed = await compressSigImage(dataUrl, 280, 0.55);
          if (!compressed || compressed.indexOf('data:image') !== 0) {
            alert('This phone could not convert that photo. Save it as JPG in Photos, then choose the JPG.');
            return;
          }
          const map = loadSigs();
          map[input.dataset.sig] = compressed;
          map[input.dataset.sig + '_updated'] = new Date().toISOString();
          const ok = saveSigs(map);
          renderSigPreviews();
          if (!ok) return;
          const push = await pushSignaturesToServer(map);
          if (push && push.ok) {
            alert('Signature saved from this phone and synced.');
          } else {
            alert('Saved on this phone only. Sync failed: ' + ((push && push.error) || 'network') + '. Try Wi‑Fi, then Push signatures.');
          }
        } catch (e) {
          alert('Signature upload failed on this phone: ' + (e.message || e));
        }
      };
    });
    const pushBtn = $('#sig-push-now');
    if (pushBtn) {
      pushBtn.onclick = async () => {
        if (!isChair) return;
        const map = loadSigs();
        if (!map.kalua && !map.chamwala && !map.tenthani) {
          alert('Upload the three signature images first.');
          return;
        }
        const push = await pushSignaturesToServer(map);
        alert((push && push.ok) ? 'Signatures synced. Volunteer and athlete certificates will include them.' : ('Sync failed: ' + ((push && push.error) || 'unknown')));
      };
    }
  }

  function renderSigPreviews() {
    const box = $('#sig-previews');
    if (!box) return;
    const s = loadSigs();
    const labels = { kalua: 'Escort Chinula', chamwala: 'Kondwani Chamwala', tenthani: 'Chifundo Tenthani' };
    box.innerHTML = Object.keys(labels).map(k => {
      if (!s[k]) return `<div class="sig-prev empty">${labels[k]}: not uploaded</div>`;
      return `<div class="sig-prev"><img src="${s[k]}" alt="${labels[k]}" /><span>${labels[k]}</span></div>`;
    }).join('');
  }


  function expandCollapsedTeamRows(list) {
    const out = [];
    let changed = false;
    (list || []).forEach((row) => {
      const detailed = row && Array.isArray(row.teamMembersDetailed) ? row.teamMembersDetailed : [];
      const alreadyMember = !!row.teamMemberIndex && !detailed.length;
      if (row && row.regType === 'team' && detailed.length >= 2 && !alreadyMember) {
        const teamId = row.teamId || ('team-' + Date.now().toString(36));
        detailed.forEach((m, i) => {
          out.push(Object.assign({}, row, {
            fullName: String(m.name || m.fullName || row.fullName || '').trim(),
            distance: String(m.distance || row.distance || '').trim(),
            dob: m.dob || row.dob || '',
            ageOnRaceDay: m.ageOnRaceDay != null ? m.ageOnRaceDay : row.ageOnRaceDay,
            feeMwk: m.feeMwk != null ? m.feeMwk : null,
            teamId: teamId,
            teamMemberIndex: i + 1,
            teamMemberCount: detailed.length,
            teamContactPhone: row.phone || row.teamContactPhone || '',
            teamContactEmail: row.email || row.teamContactEmail || '',
            teamMembersDetailed: [],
            teamMembers: []
          }));
        });
        changed = true;
      } else {
        out.push(row);
      }
    });
    if (changed) {
      try { localStorage.setItem('bt42_registrations', JSON.stringify(out)); } catch (e) {}
    }
    return out;
  }

  function teamMates(row, allRows) {
    if (!row) return [];
    const all = allRows || [];
    if (row.teamId) {
      const byId = all.filter((r) => r.teamId && r.teamId === row.teamId);
      if (byId.length) return byId;
    }
    const tn = String(row.teamName || '').trim().toLowerCase();
    const em = String(row.teamContactEmail || row.email || '').trim().toLowerCase();
    if (tn && em) {
      const byContact = all.filter((r) =>
        String(r.teamName || '').trim().toLowerCase() === tn &&
        String(r.teamContactEmail || r.email || '').trim().toLowerCase() === em
      );
      if (byContact.length > 1) return byContact;
    }
    return [row];
  }

  function athleteEmail(row) {
    if (!row) return '';
    const direct = String(row.email || row.teamContactEmail || '').trim();
    if (direct && direct.indexOf('@') > 0) return direct;
    try {
      const list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
      const team = String(row.teamName || row.club || '').trim().toLowerCase();
      if (team) {
        const hit = list.find((r) => String(r.teamName || r.club || '').trim().toLowerCase() === team && String(r.email || r.teamContactEmail || '').indexOf('@') > 0);
        if (hit) return String(hit.email || hit.teamContactEmail).trim();
      }
    } catch (e) {}
    return '';
  }
  function backfillAthleteEmails() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { list = []; }
    let n = 0;
    const byTeam = {};
    list.forEach((r) => {
      const t = String(r.teamName || '').trim().toLowerCase();
      const e = String(r.email || r.teamContactEmail || '').trim();
      if (t && e.indexOf('@') > 0) byTeam[t] = e;
    });
    list.forEach((r) => {
      if (r.email && String(r.email).indexOf('@') > 0) return;
      if (r.source === 'manual' && !r.teamName && !r.teamContactEmail) return;
      const t = String(r.teamName || '').trim().toLowerCase();
      const named = (typeof RESEND_NAME_EMAIL !== 'undefined' && RESEND_NAME_EMAIL[normName(r.fullName)]) || '';
      const teamE = (typeof teamInboxForRow === 'function' ? teamInboxForRow(r) : '') || byTeam[t] || '';
      const fallback = named || r.teamContactEmail || teamE || '';
      if (fallback && String(fallback).indexOf('@') > 0) {
        r.email = String(fallback).trim();
        if (teamE) r.teamContactEmail = teamE;
        n += 1;
      }
    });
    if (n) {
      try { localStorage.setItem('bt42_registrations', JSON.stringify(list)); } catch (e) {}
    }
    return n;
  }
  function teamContactEmail(row, mates) {
    const list = mates && mates.length ? mates : (row ? [row] : []);
    for (const m of list) {
      const e = (m.teamContactEmail || m.email || '').trim();
      if (e && e.indexOf('@') > 0) return e;
    }
    return (row && (row.teamContactEmail || row.email) || '').trim();
  }

  function formatTeamRosterHtml(mates, extra) {
    const lines = (mates || []).map((m) => {
      const bib = extra && extra.bibs && extra.bibs[participantKey(m, 0)];
      // bib map uses keys — pass precomputed labels instead
      return m;
    });
    return mates.map((m, i) => {
      const fee = m.feeMwk != null ? ' — ' + m.feeMwk + ' MWK' : '';
      const bib = (extra && extra.bibLabel && extra.bibLabel[i]) ? ' — bib <strong>' + extra.bibLabel[i] + '</strong>' : '';
      const pay = (extra && extra.payLabel && extra.payLabel[i]) ? ' — ' + extra.payLabel[i] : '';
      return '<li>' + escapeHtml(m.fullName || '') + ' (' + escapeHtml(distanceLabel(m.distance)) + ')' + fee + bib + pay + '</li>';
    }).join('');
  }

  const recentEmail = {};
  function sendAthleteEmail(payload) {
    if (!payload) return Promise.resolve({ ok: false, skipped: true });
    const to = (payload.to || payload.email || '').trim();
    if (!to) return Promise.resolve({ ok: false, skipped: true, error: 'No recipient' });
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/i.test(to) || /gamil\.com|gmial\.com|gnail\.com|gmail\.con|gmail\.cm$/i.test(to)) {
      return Promise.resolve({ ok: false, skipped: true, error: 'Invalid email — not sent' });
    }
    const skipDedupe = payload.type === 'volunteer_onboard' || payload.forceSend;
    const dedupeKey = [payload.type || '', to.toLowerCase(), payload.bib || '', payload.subject || '', payload.fullName || ''].join('|');
    const now = Date.now();
    if (!skipDedupe && recentEmail[dedupeKey] && now - recentEmail[dedupeKey] < 20000) {
      console.info('Skipped duplicate email', dedupeKey);
      return Promise.resolve({ ok: true, skipped: true, deduped: true });
    }
    recentEmail[dedupeKey] = now;
    const body = Object.assign({}, payload, { to: to, email: to });
    function once() {
      return fetch('/.netlify/functions/send-certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(async (res) => {
        const j = await res.json().catch(() => ({}));
        if (!j.ok) console.warn('Email send failed', j.error || j, body.type, to);
        return j;
      });
    }
    return once().catch(() => new Promise((r) => setTimeout(r, 900)).then(once))
      .catch((e) => ({ ok: false, error: String(e && e.message ? e.message : e) }));
  }


  function queueParticipationEmail(r, reason) {
    const to = (r.email || r.teamContactEmail || '').trim();
    if (!to) {
      console.info('No email on file — participation certificate not emailed for', r.fullName);
      return;
    }
    const dist = distanceLabel(r.distance);
    const name = r.fullName || 'Athlete';
    const reasonLine = reason
      ? '<p>Status: <strong>' + String(reason).replace(/</g, '') + '</strong></p>'
      : '';
    const html = [
      '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#1a1a1a">',
      '<h2 style="color:#1B4F72;border-bottom:3px solid #1B4F72;padding-bottom:8px">Certificate of Participation</h2>',
      '<p>This certifies that</p>',
      '<p style="font-size:1.35rem;font-weight:bold;margin:0.5rem 0">' + String(name).replace(/</g, '') + '</p>',
      '<p>was a registered participant in the <strong>' + String(dist).replace(/</g, '') + '</strong>',
      ' of the <strong>BT42.195km Race 2026</strong>, organised under the auspices of the',
      ' <strong>Malawi National Council of Sports</strong>.</p>',
      reasonLine,
      '<p>Race day: <strong>27 September 2026</strong> · Blantyre, Malawi</p>',
      '<p style="margin-top:1.5rem;font-size:0.9rem;color:#555">Signatories: Escort Chinula (MNCS Board Member); Kondwani Chamwala (President, Athletics Malawi);',
      ' Chifundo Tenthani (Chair, Organising Committee).</p>',
      '<p>— Organising Committee, BT42.195km Race</p>',
      '</div>'
    ].join('');
    const phoneP = r.phone || '';
    const certIdP = 'BT42-PART-' + String(phoneP).replace(/\D/g, '').slice(-8);
    Promise.all([
      signaturesForEmail(),
      logoDataUrl('/assets/am-logo.png'),
      logoDataUrl('/assets/mncs-logo.png')
    ]).then((pack) => {
      const sigsP = pack[0];
      const pdfBase64 = buildClientCertificatePdf({
        fullName: name,
        distance: dist,
        isCompletion: false,
        signatures: sigsP,
        amLogo: pack[1],
        mncsLogo: pack[2]
      });
    sendAthleteEmail({
      type: 'participation',
      to: to,
      fullName: name,
      distance: dist,
      reason: reason || '',
      phone: phoneP,
      email: to,
      certId: certIdP,
      issued: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      subject: 'Certificate of Participation — BT42.195km Race 2026',
      raceDate: '27 September 2026',
      isCompletion: false,
      signatures: sigsP,
      pdfBase64: pdfBase64
    }).then((j) => {
      if (j && j.ok) console.log('Participation certificate emailed to', to);
      else console.warn('Participation certificate email result', j);
    });
    }).catch((e) => console.warn('Participation cert signatures', e));
  }

  function queueCompletionEmail(r, finishTime) {
    const to = (athleteEmail(r) || r.email || r.teamContactEmail || teamInboxForRow(r) || '').trim();
    const teamCopy = (r.teamContactEmail || teamInboxForRow(r) || '').trim();
    if (!to) {
      console.info('No email on file — completion certificate not emailed for', r.fullName);
      return;
    }
    const dist = distanceLabel(r.distance);
    const name = r.fullName || 'Athlete';
    const timeLine = finishTime
      ? '<p>Official finish time: <strong>' + String(finishTime).replace(/</g, '') + '</strong></p>'
      : '';
    const html = [
      '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#1a1a1a">',
      '<h2 style="color:#1B4F72;border-bottom:3px solid #27AE60;padding-bottom:8px">Certificate of Completion</h2>',
      '<p>This certifies that</p>',
      '<p style="font-size:1.35rem;font-weight:bold;margin:0.5rem 0">' + String(name).replace(/</g, '') + '</p>',
      '<p>has successfully <strong>completed</strong> the <strong>' + String(dist).replace(/</g, '') + '</strong>',
      ' of the <strong>BT42.195km Race 2026</strong>, organised under the auspices of the',
      ' <strong>Malawi National Council of Sports</strong>.</p>',
      timeLine,
      '<p>Race day: <strong>27 September 2026</strong> · Blantyre, Malawi</p>',
      '<p style="margin-top:1.5rem;font-size:0.9rem;color:#555">Signatories: Escort Chinula (MNCS Board Member); Kondwani Chamwala (President, Athletics Malawi);',
      ' Chifundo Tenthani (Chair, Organising Committee).</p>',
      '<p style="font-size:0.85rem;color:#777">A printable certificate is also available from the Organising Committee on request.</p>',
      '<p>— Organising Committee, BT42.195km Race</p>',
      '</div>'
    ].join('');
    const phoneC = r.phone || '';
    const certIdC = 'BT42-FIN-' + String(phoneC).replace(/\D/g, '').slice(-8);
    Promise.all([
      signaturesForEmail(),
      logoDataUrl('/assets/am-logo.png'),
      logoDataUrl('/assets/mncs-logo.png')
    ]).then((pack) => {
      const sigsC = pack[0];
      const pdfBase64 = buildClientCertificatePdf({
        fullName: name,
        distance: dist,
        finishTime: finishTime || '',
        isCompletion: true,
        signatures: sigsC,
        amLogo: pack[1],
        mncsLogo: pack[2]
      });
      sendAthleteEmail({
        type: 'completion',
        to: to,
        fullName: name,
        distance: dist,
        finishTime: finishTime || '',
        phone: phoneC,
        email: to,
        certId: certIdC,
        issued: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
        subject: 'Certificate of Completion — BT42.195km Race 2026',
        raceDate: '27 September 2026',
        isCompletion: true,
        signatures: sigsC,
        pdfBase64: pdfBase64
      }).then((j) => {
        if (j && j.ok) console.log('Completion certificate emailed to', to);
        else console.warn('Completion certificate email result', j);
        if (teamCopy && teamCopy.toLowerCase() !== to.toLowerCase()) {
          sendAthleteEmail({
            type: 'completion',
            to: teamCopy,
            fullName: name,
            distance: dist,
            finishTime: finishTime || '',
            email: teamCopy,
            subject: 'Certificate of Completion — ' + name + ' — BT42.195km Race 2026',
            raceDate: '27 September 2026',
            isCompletion: true,
            signatures: sigsC,
            pdfBase64: pdfBase64
          }).then(() => console.log('Team copy of completion cert to', teamCopy));
        }
      });
    }).catch((e) => console.warn('Completion cert signatures', e));
  }

  function openCertificate(r, certType) {
    certType = certType || 'participation';
    const isCompletion = certType === 'completion';
    const distance = distanceLabel(r.distance);
    const name = r.fullName || 'Participant';
    const phone = r.phone || '';
    const email = r.email || '';
    const finishes = loadFinishes();
    const key = participantKey(r, 0);
    // Prefer match by phone/name across list
    let fin = {};
    try {
      const rows = JSON.parse(localStorage.getItem('bt42_registrations') || '[]');
      const idx = rows.findIndex(x => (x.fullName || '') === (r.fullName || '') && (x.phone || '') === (r.phone || ''));
      fin = loadFinishes()[participantKey(r, idx >= 0 ? idx : 0)] || {};
    } catch { fin = {}; }
    const finishTime = fin.time || r.finishTime || '';
    const certId = (isCompletion ? 'BT42-FIN-' : 'BT42-PART-') + (phone.replace(/\D/g, '').slice(-8) || Date.now().toString(36).toUpperCase());
    const issued = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const sigs = loadSigs();
    const title = isCompletion ? 'CERTIFICATE OF COMPLETION' : 'CERTIFICATE OF PARTICIPATION';
    const bodyText = isCompletion
      ? `has successfully <strong>completed</strong> the <strong>${distance.replace(/</g, '')}</strong> of the BT42.195km Race 2026${finishTime ? ' in a time of <strong>' + finishTime.replace(/</g, '') + '</strong>' : ''}, organised under the auspices of the <strong>Malawi National Council of Sports</strong>.`
      : `is a registered participant in the <strong>${distance.replace(/</g, '')}</strong> of the BT42.195km Race 2026, organised under the auspices of the <strong>Malawi National Council of Sports</strong>.`;

    function sigBlock(dataUrl, personName, personTitle) {
      if (dataUrl) {
        return `<div class="sig">
          <div class="sig-img-wrap"><img src="${dataUrl}" alt="Signature of ${personName}" /></div>
          <div class="sig-line"></div>
          <div class="sig-name">${personName}</div>
          <div class="sig-title">${personTitle}</div>
        </div>`;
      }
      return `<div class="sig">
        <div class="sig-line" style="margin-top:3rem"></div>
        <div class="sig-name">${personName}</div>
        <div class="sig-title">${personTitle}<br><em style="font-size:10px;color:#999">(e-signature pending)</em></div>
      </div>`;
    }

    const origin = (location.origin && location.origin !== 'null' ? location.origin : '');
    const mncsLogo = origin + '/assets/mncs-logo.png';
    const amLogo = origin + '/assets/am-logo.png';

    const w = window.open('', '_blank', 'width=960,height=720');
    if (!w) {
      alert('Please allow pop-ups to view the certificate.');
      return;
    }
    w.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${title} — ${name.replace(/</g, '')}</title>
<style>
  @page { size: A4 landscape; margin: 10mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, 'Times New Roman', serif; margin: 0; background: #e8e8e8; color: #1a1a1a; }
  .sheet {
    width: 297mm; min-height: 210mm; margin: 10px auto; background: #fff;
    border: 10px solid #1B4F72; padding: 12mm 14mm; position: relative;
  }
  .sheet::before { content: ''; position: absolute; inset: 5px; border: 2px solid #D4AC0D; pointer-events: none; }
  .hdr { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.6rem; }
  .hdr img { width: 72px; height: 72px; object-fit: contain; }
  .hdr-text { text-align: center; flex: 1; }
  .org { font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #1B4F72; font-weight: 700; }
  .event { font-size: 20px; margin: 0.2rem 0 0; color: #154360; font-weight: 700; }
  .sub { font-size: 12px; color: #555; }
  h1 { text-align: center; font-size: 26px; letter-spacing: 0.08em; margin: 0.8rem 0 0.3rem; color: #7D6608; }
  .intro { text-align: center; font-size: 14px; margin: 0.35rem 0; }
  .pname-wrap { text-align: center; }
  .pname { text-align: center; font-size: 30px; font-weight: 700; margin: 0.4rem 0; border-bottom: 1px solid #ccc; display: inline-block; padding: 0 1.5rem 0.2rem; }
  .detail { text-align: center; font-size: 14px; margin: 0.6rem auto 0.8rem; max-width: 85%; line-height: 1.45; }
  .sigs { display: flex; justify-content: space-around; gap: 1rem; margin-top: 1rem; text-align: center; }
  .sig { flex: 1; max-width: 230px; }
  .sig-img-wrap { height: 48px; display: flex; align-items: flex-end; justify-content: center; }
  .sig-img-wrap img { max-height: 48px; max-width: 160px; object-fit: contain; background: #fff; }
  .sig-line { border-top: 1px solid #333; margin: 0.25rem 0.5rem 0.3rem; }
  .sig-name { font-weight: 700; font-size: 12px; }
  .sig-title { font-size: 10px; color: #444; line-height: 1.3; }
  .foot { text-align: center; margin-top: 0.8rem; font-size: 10px; color: #666; }
  .actions { text-align: center; margin: 10px; }
  .actions button { padding: 0.55rem 1.1rem; font-size: 14px; cursor: pointer; margin: 0 0.25rem; }
  @media print { body { background: #fff; } .actions { display: none; } .sheet { margin: 0; box-shadow: none; } }
</style>
</head>
<body>
  <div class="actions">
    <button onclick="window.print()">Print / Save PDF</button>
    <button onclick="window.close()">Close</button>
  </div>
  <div class="sheet">
    <div class="hdr">
      <img src="${amLogo}" alt="Athletics Malawi" onerror="this.style.display='none'" />
      <div class="hdr-text">
        <div class="org">Malawi National Council of Sports · Athletics Malawi</div>
        <div class="event">BT42.195km Race 2026</div>
        <div class="sub">Blantyre · Sunday, 27 September 2026</div>
      </div>
      <img src="${mncsLogo}" alt="MNCS" onerror="this.style.display='none'" />
    </div>
    <h1>${title}</h1>
    <p class="intro">This is to certify that</p>
    <div class="pname-wrap"><div class="pname">${name.replace(/</g, '')}</div></div>
    <p class="detail">${bodyText}</p>
    <p class="detail" style="font-size:12px;color:#555">
      Certificate ID: ${certId} · Issued: ${issued}
      ${phone ? ' · Tel: ' + phone.replace(/</g, '') : ''}
      ${email ? ' · ' + email.replace(/</g, '') : ''}
    </p>
    <div class="sigs">
      ${sigBlock(sigs.kalua, 'Escort Chinula', 'MNCS Board Member<br>Malawi National Council of Sports')}
      ${sigBlock(sigs.chamwala, 'Kondwani Chamwala', 'President of Athletics Malawi<br>Athletics Malawi')}
      ${sigBlock(sigs.tenthani, 'Chifundo Tenthani', 'Chair, Organising Committee<br>BT42.195km Race 2026')}
    </div>
    <p class="foot">Official certificate · MNCS · Athletics Malawi · BT42.195km Race 2026
      ${isCompletion ? ' · Completion certificate issued after verified finish' : ' · Participation certificate (DNF)'}</p>
  </div>
</body>
</html>`);
    w.document.close();
  }

  window.BT42OpenCertificate = openCertificate;



  const SITE_FIELDS = [
    ['heroEyebrow', 'Home · organiser line'],
    ['heroSub', 'Home · date line'],
    ['heroTagline', 'Home · tagline'],
    ['announcement', 'Home · announcement (blank hides it)'],
    ['raceMorningKicker', 'Home · race-morning kicker'],
    ['raceMorningTitle', 'Home · race-morning title'],
    ['raceMorningFees', 'Home · fees line'],
    ['raceMorningCut', 'Home · cut-off line'],
    ['distancesTitle', 'Home · distances heading'],
    ['racesTitle', 'Races · title'],
    ['racesIntro', 'Races · intro'],
    ['registerTitle', 'Register · title'],
    ['registerIntro', 'Register · intro'],
    ['volKicker', 'Volunteers · kicker'],
    ['volLead', 'Volunteers · lead'],
    ['volLanesTitle', 'Volunteers · lanes heading'],
    ['sponsorsTitle', 'Sponsors · title'],
    ['sponsorsIntro', 'Sponsors · intro'],
    ['sponsorsHeadline', 'Sponsors · headline'],
    ['sponsorsPitch', 'Sponsors · pitch'],
    ['zamaraBlurb', 'Sponsors · Zamara about'],
    ['zamaraRole', 'Sponsors · Zamara role'],
    ['programmeTitle', 'Programme · title'],
    ['programmeIntro', 'Programme · intro'],
    ['infoTitle', 'Info · title'],
    ['infoIntro', 'Info · intro'],
    ['infoAbout', 'Info · about the event'],
    ['resultsTitle', 'Results · title'],
    ['resultsIntro', 'Results · intro'],
    ['footerNote', 'Footer']
  ];
  function defaultSiteContent() {
    return {
      heroSub: 'Blantyre · Sunday, 27 September 2026',
      heroDate: '',
      announcement: '',
      feesMarathon: 15000,
      fees10: 10000,
      fees5: 5000,
      bankAccount: '782637',
      registrationForced: '',
      footerNote: 'BT42.195km Race · 27 September 2026',
      aboutBlurb: '',
      updatedAt: null,
      updatedBy: null
    };
  }
  function loadSiteContent() {
    try {
      const raw = JSON.parse(localStorage.getItem(SITE_CONTENT_KEY) || 'null');
      return Object.assign(defaultSiteContent(), raw && typeof raw === 'object' ? raw : {});
    } catch (e) {
      return defaultSiteContent();
    }
  }
  function saveSiteContent(obj) {
    localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(obj));
  }
  function feesLineFrom(c) {
    return 'Marathon ' + Number(c.feesMarathon).toLocaleString('en-MW') +
      ' · 10 km ' + Number(c.fees10).toLocaleString('en-MW') +
      ' · 5 km ' + Number(c.fees5).toLocaleString('en-MW');
  }
  function applySiteContentToPublic(c) {
    c = c || loadSiteContent();
    try {
      document.querySelectorAll('[data-site]').forEach((el) => {
        const key = el.getAttribute('data-site');
        if (key === 'feesLine') el.textContent = feesLineFrom(c);
        else if (key === 'bankAccount') el.textContent = c.bankAccount || '782637';
        else if (key === 'announcement') {
          el.textContent = c.announcement || '';
          el.style.display = c.announcement ? '' : 'none';
        } else if (c[key] != null) {
          el.textContent = c[key];
        }
      });
      // Update in-memory fees for registration form
      if (window.BT42_ENTRY_FEES) {
        window.BT42_ENTRY_FEES['42.195'] = Number(c.feesMarathon) || 15000;
        window.BT42_ENTRY_FEES['10'] = Number(c.fees10) || 10000;
        window.BT42_ENTRY_FEES['5'] = Number(c.fees5) || 5000;
      }
      if (typeof window.applyRegistrationGate === 'function') window.applyRegistrationGate();
    } catch (e) {}
  }

  function renderSiteContentAdmin() {
    const box = $('#site-content-admin');
    if (!box) return;
    if (!isChair) {
      box.innerHTML = '<p class="form-note">Only the Chair can edit public site content.</p>';
      return;
    }
    const c = loadSiteContent();
    const fields = SITE_FIELDS.map(([key, label]) => {
      const val = (c[key] != null && c[key] !== '') ? c[key] : (((document.querySelector('[data-site="' + key + '"]') || {}).textContent) || '');
      const long = String(val).length > 80 || key.indexOf('About') >= 0 || key.indexOf('Pitch') >= 0 || key.indexOf('Blurb') >= 0 || key === 'announcement' || key === 'volLead' || key === 'infoAbout';
      return '<div class="form-group"><label>' + escapeHtml(label) + '</label>' +
        (long
          ? '<textarea data-sc="' + key + '" rows="3">' + escapeHtml(val) + '</textarea>'
          : '<input type="text" data-sc="' + key + '" value="' + escapeHtml(val) + '" />') +
        '</div>';
    }).join('');
    box.innerHTML = `
      <div class="card" style="padding:0.75rem">
        <p class="form-note">Edit any public line below, or open a public page and use <strong>Edit this page</strong> (yellow outline). Publish writes to every gadget.</p>
        <div class="form-row">
          <div class="form-group"><label>Marathon fee (MWK)</label>
            <input type="number" id="sc-feeM" value="${Number(c.feesMarathon) || 15000}" min="0" step="500" /></div>
          <div class="form-group"><label>10 km fee (MWK)</label>
            <input type="number" id="sc-fee10" value="${Number(c.fees10) || 10000}" min="0" step="500" /></div>
          <div class="form-group"><label>5 km fee (MWK)</label>
            <input type="number" id="sc-fee5" value="${Number(c.fees5) || 5000}" min="0" step="500" /></div>
        </div>
        <div class="form-group"><label>National Bank of Malawi account number</label>
          <input type="text" id="sc-bank" value="${escapeHtml(c.bankAccount || '782637')}" /></div>
        <div class="notice" style="margin:0.8rem 0">
          <p><strong>Registration window</strong> — closes automatically Friday 25 September 2026 at 23:59:59. Chair can reopen or close early.</p>
          <label style="display:block;margin:0.35rem 0"><input type="radio" name="sc-reg" value="" ${!c.registrationForced ? 'checked' : ''} /> Automatic (closes Friday 23:59)</label>
          <label style="display:block;margin:0.35rem 0"><input type="radio" name="sc-reg" value="open" ${c.registrationForced === 'open' ? 'checked' : ''} /> Keep registration OPEN</label>
          <label style="display:block;margin:0.35rem 0"><input type="radio" name="sc-reg" value="closed" ${c.registrationForced === 'closed' ? 'checked' : ''} /> Close registration NOW</label>
        </div>
        ${fields}
        <button type="button" class="btn btn-primary" id="sc-save">Save &amp; publish to site</button>
        <p class="form-note" id="sc-status" style="margin-top:0.5rem"></p>
      </div>`;
    const saveBtn = $('#sc-save');
    if (saveBtn) saveBtn.onclick = () => {
      const next = Object.assign(loadSiteContent(), {
        feesMarathon: Number((($('#sc-feeM') || {}).value) || 15000),
        fees10: Number((($('#sc-fee10') || {}).value) || 10000),
        fees5: Number((($('#sc-fee5') || {}).value) || 5000),
        bankAccount: (($('#sc-bank') || {}).value || '782637').trim(),
        registrationForced: (((box.querySelector('input[name="sc-reg"]:checked') || {}).value) || ''),
        updatedAt: new Date().toISOString(),
        updatedBy: currentUser || 'chair'
      });
      box.querySelectorAll('[data-sc]').forEach((el) => {
        next[el.getAttribute('data-sc')] = (el.value || '').trim();
      });
      publishSiteContent(next, $('#sc-status'));
    };
  }

  function publishSiteContent(next, statusEl) {
    saveSiteContent(next);
    applySiteContentToPublic(next);
    if (getSyncToken()) {
      livePush({ siteContent: next }).then(() => {
        if (statusEl) statusEl.textContent = 'Published. All pages and gadgets will show the new wording.';
      }).catch(() => {
        if (statusEl) statusEl.textContent = 'Saved on this device. Sync failed.';
      });
    } else if (statusEl) {
      statusEl.textContent = 'Saved on this device.';
    }
  }

  function enableChairPageEditor() {
    let bar = document.getElementById('chair-page-edit-bar');
    if (!isChair) {
      if (bar) bar.remove();
      document.querySelectorAll('[data-site]').forEach((el) => {
        el.removeAttribute('contenteditable');
        el.style.outline = '';
      });
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'chair-page-edit-bar';
      bar.style.cssText = 'position:sticky;top:0;z-index:70;background:#145a32;color:#fff;padding:8px 14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:0.88rem';
      bar.innerHTML = '<strong>Chair page editor</strong>' +
        '<button type="button" class="btn-mini" id="chair-edit-toggle" style="background:#fff;color:#145a32">Edit this page</button>' +
        '<button type="button" class="btn-mini" id="chair-edit-publish" style="background:#f4d03f;color:#1a1a1a">Publish edits</button>' +
        '<span id="chair-edit-status"></span>';
      const main = document.querySelector('main') || document.body;
      main.insertBefore(bar, main.firstChild);
    }
    const toggle = document.getElementById('chair-edit-toggle');
    const pub = document.getElementById('chair-edit-publish');
    const st = document.getElementById('chair-edit-status');
    let on = document.body.classList.contains('chair-editing');
    function setMode(v) {
      on = v;
      document.body.classList.toggle('chair-editing', on);
      document.querySelectorAll('[data-site]').forEach((el) => {
        const key = el.getAttribute('data-site');
        const lock = key === 'feesLine' || key === 'bankAccount';
        el.contentEditable = (on && !lock) ? 'true' : 'false';
        el.style.outline = (on && !lock) ? '2px dashed #f4d03f' : '';
        el.style.outlineOffset = (on && !lock) ? '2px' : '';
      });
      if (toggle) toggle.textContent = on ? 'Stop editing' : 'Edit this page';
      if (st) st.textContent = on ? 'Yellow outline = editable. Click the words, then Publish edits.' : '';
    }
    if (toggle) toggle.onclick = () => setMode(!on);
    if (pub) pub.onclick = () => {
      const next = loadSiteContent();
      document.querySelectorAll('[data-site]').forEach((el) => {
        const key = el.getAttribute('data-site');
        if (!key || key === 'feesLine' || key === 'bankAccount') return;
        next[key] = (el.innerText || el.textContent || '').replace(/\s+\n/g, '\n').trim();
      });
      next.updatedAt = new Date().toISOString();
      next.updatedBy = currentUser || 'chair';
      publishSiteContent(next, st);
    };
    setMode(on);
  }


  function renderStaffAdmin() {
    const box = $('#staff-admin');
    if (!box) return;
    try {
    try { ensureSeedStaff(); } catch (e) {}
    if (!isChair && !canManageStaff()) {
      box.innerHTML = '<p class="form-note">Only the Chair can manage staff logins.</p>';
      return;
    }
    let list = loadStaffUsers();
    if (!list.length) {
      try { ensureSeedStaff(); } catch (e2) {}
      list = loadStaffUsers();
    }
    let rows = list.map((u, i) => {
      const flags = [
        u.canPayment ? 'Payment' : '',
        u.canBibs ? 'Bibs' : '',
        u.canFinish ? 'Finish' : '',
        u.canVolunteers ? 'Volunteers + certificates' : '',
        u.canRequisitions ? 'GS requisitions' : ''
      ].filter(Boolean).join(', ') || 'View only';
      let toggles = [
        ['canPayment', 'Pay', !!u.canPayment],
        ['canBibs', 'Bibs', !!u.canBibs],
        ['canFinish', 'Finish', !!u.canFinish],
        ['canVolunteers', 'Volunteers actions', !!u.canVolunteers],
        ['canRequisitions', 'GS / requisitions', !!u.canRequisitions]
      ].map((x) => '<label style="margin-right:8px;white-space:nowrap"><input type="checkbox" class="staff-perm" data-i="' + i + '" data-perm="' + x[0] + '"' + (x[2] ? ' checked' : '') + ' /> ' + x[1] + '</label>').join('');
      const see = u.see || {};
      const seeBoxes = [
        ['dash', 'Dashboard'], ['participants', 'Participants'], ['volunteers', 'Volunteers list'],
        ['results', 'Live results'], ['survey', 'Survey'], ['meetings', 'Meetings'],
        ['budget', 'Budget'], ['runsheet', 'Race day'], ['roles', 'Roles'], ['notes', 'Notes']
      ].map((x) => {
        const on = see[x[0]] !== false;
        return '<label style="margin-right:8px;white-space:nowrap"><input type="checkbox" class="staff-see" data-i="' + i + '" data-panel="' + x[0] + '"' + (on ? ' checked' : '') + ' /> See ' + x[1] + '</label>';
      }).join('');
      toggles += '<div class="form-note" style="margin-top:6px"><strong>Tabs they can see</strong><br>' + seeBoxes + '</div>';
      return '<tr><td>' + escapeHtml(u.username) + '</td><td>' + escapeHtml(u.displayName || '') + '</td><td>' +
        toggles + '<div class="form-note">' + escapeHtml(flags) + '</div></td><td>' + (u.disabled ? 'Disabled' : 'Active') +
        '</td><td><button type="button" class="btn-mini staff-disable" data-i="' + i + '">' +
        (u.disabled ? 'Enable' : 'Disable') + '</button> ' +
        '<button type="button" class="btn-mini staff-reset" data-i="' + i + '">Reset password</button> ' +
        '<button type="button" class="btn-mini staff-delete" data-i="' + i + '" style="color:#C0392B">Delete</button></td></tr>';
    }).join('');
    if (!rows) rows = '<tr><td colspan="5">No staff accounts yet — create one below and share username/password.</td></tr>';
    box.innerHTML = `
      <div class="card" style="margin-bottom:1rem;padding:0.75rem">
        <h4 style="margin-top:0">Change passwords</h4>
        <p class="form-note">Chair can replace the Control Room chair password and any staff password. Built-in fallback remains <code>bt42chair</code> until you set a new one.</p>
        <div class="form-row">
          <div class="form-group"><label>New Chair password</label><input type="text" id="chair-new-pass" placeholder="min 4 characters" /></div>
        </div>
        <button type="button" class="btn btn-primary" id="chair-pass-btn">Save Chair password</button>
      </div>
      <div class="card" style="margin-bottom:1rem;padding:0.75rem">
        <h4 style="margin-top:0">Create staff login</h4>
        <p class="form-note">Tick every task this person may do. Volunteers Coordinator must have <strong>Volunteers</strong> ticked so they can select crew and issue e-certificates. Chair always has every permission.</p>
        <div class="form-row">
          <div class="form-group"><label>Username *</label><input type="text" id="staff-new-user" placeholder="e.g. grace.pay" /></div>
          <div class="form-group"><label>Display name</label><input type="text" id="staff-new-name" placeholder="e.g. Grace" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Password *</label><input type="text" id="staff-new-pass" placeholder="Share once, then they can ask for reset" /></div>
        </div>
        <label style="display:block;margin:0.35rem 0"><input type="checkbox" id="staff-can-pay" checked /> Can verify / reject payments</label>
        <label style="display:block;margin:0.35rem 0"><input type="checkbox" id="staff-can-bibs" checked /> Can assign bibs</label>
        <label style="display:block;margin:0.35rem 0"><input type="checkbox" id="staff-can-finish" checked /> Can enter Finish / DNF</label>
        <label style="display:block;margin:0.35rem 0"><input type="checkbox" id="staff-can-volunteers" checked /> Volunteers: select crew and issue / email certificates</label>
        <label style="display:block;margin:0.35rem 0"><input type="checkbox" id="staff-can-req" /> GS: upload requisitions for Chair approval</label>
        <button type="button" class="btn btn-primary" id="staff-create-btn">Create login</button>
      </div>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>Username</th><th>Name</th><th>Permissions</th><th>Status</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="form-note" style="margin-top:0.75rem">Built-in: username <code>chair</code> / password <code>bt42chair</code> (full access). View-only: <code>committee</code> / <code>bt42oc</code>.</p>`;
    const chairPassBtn = $('#chair-pass-btn');
    if (chairPassBtn) {
      chairPassBtn.onclick = async () => {
        const p = String((($('#chair-new-pass') || {}).value || '')).trim();
        if (p.length < 4) { alert('Chair password must be at least 4 characters'); return; }
        try { localStorage.setItem(CHAIR_HASH_KEY, await sha256(p)); } catch (e) {}
        if (getSyncToken()) livePush({ chairPasswordHash: await sha256(p) }).catch(() => {});
        alert('Chair password saved on this device. Use username chair and the new password. bt42chair still works as backup.');
      };
    }
    const createBtn = $('#staff-create-btn');
    if (createBtn) createBtn.onclick = async () => {
      const username = (($('#staff-new-user') || {}).value || '').trim().toLowerCase();
      const displayName = (($('#staff-new-name') || {}).value || '').trim();
      const password = (($('#staff-new-pass') || {}).value || '').trim();
      if (!username || username.length < 2) { alert('Username required'); return; }
      if (!password || password.length < 4) { alert('Password at least 4 characters'); return; }
      if (username === 'chair' || username === 'committee') {
        alert('That username is reserved');
        return;
      }
      const list = loadStaffUsers();
      if (list.some((u) => u.username === username)) {
        alert('Username already exists');
        return;
      }
      const passwordHash = await sha256(password);
      list.push({
        username,
        displayName,
        passwordHash,
        role: 'ops',
        canPayment: !!($('#staff-can-pay') || {}).checked,
        canBibs: !!($('#staff-can-bibs') || {}).checked,
        canFinish: !!($('#staff-can-finish') || {}).checked,
        canVolunteers: !!($('#staff-can-volunteers') || {}).checked,
        canRequisitions: !!($('#staff-can-req') || {}).checked,
        disabled: false,
        createdAt: new Date().toISOString()
      });
      saveStaffUsers(list);
      if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
      alert('Created login for "' + username + '". Share username and password with them securely.');
      renderStaffAdmin();
    };
    box.querySelectorAll('.staff-perm').forEach((cb) => {
      cb.onchange = () => {
        const list = loadStaffUsers();
        const i = Number(cb.dataset.i);
        const perm = cb.dataset.perm;
        if (!list[i] || !perm) return;
        list[i][perm] = !!cb.checked;
        saveStaffUsers(list);
        if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
        renderStaffAdmin();
      };
    });
    box.querySelectorAll('.staff-see').forEach((cb) => {
      cb.onchange = () => {
        const list = loadStaffUsers();
        const i = Number(cb.dataset.i);
        if (!list[i]) return;
        list[i].see = list[i].see || {};
        list[i].see[cb.dataset.panel] = !!cb.checked;
        saveStaffUsers(list);
        if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
        renderStaffAdmin();
      };
    });
    box.querySelectorAll('.staff-disable').forEach((btn) => {
      btn.onclick = () => {
        const list = loadStaffUsers();
        const i = Number(btn.dataset.i);
        if (!list[i]) return;
        list[i].disabled = !list[i].disabled;
        saveStaffUsers(list);
        if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
        renderStaffAdmin();
      };
    });
    box.querySelectorAll('.staff-delete').forEach((btn) => {
      btn.onclick = () => {
        if (!confirm('Delete this login?')) return;
        const list = loadStaffUsers();
        list.splice(Number(btn.dataset.i), 1);
        saveStaffUsers(list);
        if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
        renderStaffAdmin();
      };
    });
    box.querySelectorAll('.staff-reset').forEach((btn) => {
      btn.onclick = async () => {
        const list = loadStaffUsers();
        const i = Number(btn.dataset.i);
        if (!list[i]) return;
        const p = prompt('New password for ' + list[i].username + ':', '');
        if (!p || p.length < 4) return;
        list[i].passwordHash = await sha256(p);
        saveStaffUsers(list);
        if (getSyncToken()) livePush({ staffUsers: list }).catch(() => {});
        alert('Password updated. Share the new password with them.');
        renderStaffAdmin();
      };
    });
    } catch (err) {
      box.innerHTML = '<p class="form-note">Staff list error: ' + String(err && err.message ? err.message : err) + '</p>';
    }
  }

  function renderDeadlines() {
    const container = $('#ctrl-deadlines');
    if (!container) return;
    const map = loadDeadlineStatuses();
    const today = new Date(new Date().toDateString());
    let html = '';
    (window.BT42_DATA.deadlines || []).forEach(d => {
      const st = map[d.id] || 'todo';
      const when = new Date(d.when + 'T12:00:00');
      const overdue = st !== 'done' && when < today;
      html += `
        <div class="ctrl-task ${st}${overdue ? ' blocked' : ''}${d.critical ? ' critical-dl' : ''}" data-id="${d.id}">
          <button class="status-btn deadline-btn" data-id="${d.id}" title="Mark deadline status">${statusIcon(st)}</button>
          <div class="task-body">
            <div class="task-title">${d.critical ? '🔴 ' : ''}${d.title}</div>
            <div class="task-meta">${formatDate(d.when)}${overdue ? ' · OVERDUE' : ''} — ${d.detail}</div>
          </div>
        </div>`;
    });
    container.innerHTML = html;
    container.querySelectorAll('.deadline-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const map = loadDeadlineStatuses();
        const order = ['todo', 'doing', 'done', 'blocked'];
        const current = map[btn.dataset.id] || 'todo';
        map[btn.dataset.id] = order[(order.indexOf(current) + 1) % order.length];
        saveDeadlineStatuses(map);
        renderDeadlines();
        renderDashboard();
      });
    });
  }

  function renderChairNotes() {
    const container = $('#ctrl-chair-notes');
    if (!container) return;
    const edits = (() => { try { return JSON.parse(localStorage.getItem(CHAIR_NOTES_KEY) || '{}'); } catch { return {}; } })();
    let html = '<p class="form-note" style="margin-bottom:1rem">Prepared for you as Chair. Add your own notes per meeting — saved on this device only.</p>';
    (window.BT42_DATA.chairMeetingNotes || []).forEach(n => {
      const extra = edits[n.meetingId] || '';
      html += `
        <details class="ctrl-meeting">
          <summary>
            <span class="m-num">M${n.meetingId}</span>
            <span class="m-date">${formatDate(n.date)}</span>
            <span class="m-focus">${n.title}</span>
          </summary>
          <div class="m-body">
            <p><strong>Chair talking points</strong></p>
            <ul>${n.notes.map(x => `<li>${x}</li>`).join('')}</ul>
            <p><strong>Decisions needed</strong></p>
            <ul>${n.decisionsNeeded.map(x => `<li>${x}</li>`).join('')}</ul>
            <label style="display:block;margin-top:0.75rem;font-weight:600;font-size:0.85rem">Your notes for this meeting</label>
            <textarea class="chair-note-edit" data-mid="${n.meetingId}" rows="3" style="width:100%;margin-top:0.35rem;padding:0.6rem;border:1px solid var(--border);border-radius:8px;font-family:inherit">${escapeHtml(extra)}</textarea>
          </div>
        </details>`;
    });
    container.innerHTML = html;
    container.querySelectorAll('.chair-note-edit').forEach(ta => {
      ta.addEventListener('input', () => {
        const edits = (() => { try { return JSON.parse(localStorage.getItem(CHAIR_NOTES_KEY) || '{}'); } catch { return {}; } })();
        edits[ta.dataset.mid] = ta.value;
        localStorage.setItem(CHAIR_NOTES_KEY, JSON.stringify(edits));
      });
    });
  }

  function loadVolunteers() {
    try {
      const list = JSON.parse(localStorage.getItem(VOL_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  }
  function saveVolunteers(list) {
    localStorage.setItem(VOL_KEY, JSON.stringify(list || []));
  }
  async function syncVolunteers(list) {
    saveVolunteers(list);
    if (!getSyncToken()) {
      console.warn('No sync token — volunteer list is only on this device');
      return { ok: false, error: 'No sync token' };
    }
    try {
      const r = await livePush({ volunteers: list, replaceVolunteers: true });
      if (!r || !r.ok) {
        console.warn('Volunteer sync failed', r && r.error);
        return r || { ok: false };
      }
      if (r.state && Array.isArray(r.state.volunteers)) {
        try { localStorage.setItem(VOL_KEY, JSON.stringify(r.state.volunteers)); } catch (e) {}
      }
      return r;
    } catch (e) {
      console.warn('Volunteer sync error', e);
      return { ok: false, error: String(e) };
    }
  }
  function volunteerId() {
    return 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function parseVolunteerCsv(text) {
    const lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const split = (line) => {
      const out = [];
      let cur = '';
      let q = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (c === '"') { q = !q; continue; }
        if ((c === ',' || c === ';' || c === '\t') && !q) { out.push(cur.trim()); cur = ''; continue; }
        cur += c;
      }
      out.push(cur.trim());
      return out;
    };
    const header = split(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, ''));
    const idx = (names) => {
      for (const n of names) {
        const i = header.indexOf(n);
        if (i >= 0) return i;
      }
      return -1;
    };
    const iName = idx(['fullname', 'name', 'volunteer', 'volunteername', 'fullnameaspersubmission']);
    const iFirst = idx(['firstname', 'first', 'givenname']);
    const iLast = idx(['lastname', 'surname', 'last', 'familyname']);
    const iEmail = idx(['email', 'e-mail', 'mail', 'emailaddress']);
    const iPhone = idx(['phone', 'mobile', 'tel', 'cellphone', 'phonenumber']);
    const iRole = idx(['role', 'area', 'duty', 'station']);
    const iStatus = idx(['status', 'selected', 'state']);
    const start = (iName >= 0 || iEmail >= 0 || iFirst >= 0) ? 1 : 0;
    const rows = [];
    for (let r = start; r < lines.length; r++) {
      const cols = split(lines[r]);
      let fullName = (iName >= 0 ? cols[iName] : cols[0] || '').trim();
      if (!fullName && (iFirst >= 0 || iLast >= 0)) {
        fullName = ((iFirst >= 0 ? cols[iFirst] : '') + ' ' + (iLast >= 0 ? cols[iLast] : '')).trim();
      }
      const email = (iEmail >= 0 ? cols[iEmail] : cols[1] || '').trim();
      if (!fullName) continue;
      let status = (iStatus >= 0 ? cols[iStatus] : 'selected') || 'selected';
      status = String(status).toLowerCase();
      if (status === 'yes' || status === 'true' || status === '1') status = 'selected';
      if (!['applied', 'selected', 'served', 'declined'].includes(status)) status = 'selected';
      rows.push({
        id: volunteerId() + r,
        fullName,
        email,
        phone: (iPhone >= 0 ? cols[iPhone] : cols[2] || '').trim(),
        role: (iRole >= 0 ? cols[iRole] : cols[3] || '').trim() || 'Race volunteer',
        status,
        certIssued: false,
        createdAt: new Date().toISOString()
      });
    }
    rows.forEach((v) => { v.role = volunteerRoleLabel(v); });
    return rows;
  }
  function openVolunteerCertificate(v) {
    const name = String(v.fullName || '').trim() || 'Volunteer';
    const role = volunteerCertRole(v);
    const sigs = loadSigs();
    const sigCell = (src, label, sub) => {
      const img = (src && src.indexOf('data:image') === 0)
        ? '<img src="' + src + '" alt="" style="height:48px;max-width:180px;object-fit:contain;display:block;margin:0 auto 6px" />'
        : '<div style="height:48px"></div>';
      return '<div style="text-align:center;min-width:180px">' + img +
        '<div style="border-top:1px solid #1B4F72;padding-top:6px;font-size:12px"><strong>' + label + '</strong><br>' + sub + '</div></div>';
    };
    const w = window.open('', '_blank', 'width=900,height=650');
    if (!w) { alert('Allow pop-ups to view the certificate.'); return; }
    w.document.write(`<!DOCTYPE html><html><head><title>Volunteer certificate — ${name.replace(/[<>]/g,'')}</title>
<style>
@page { size: A4 landscape; margin: 12mm; }
body { font-family: Georgia, serif; margin:0; background:#f4f7fb; color:#1B4F72; }
.sheet { background:#fff; margin:12px auto; width:min(920px,96vw); min-height:540px; padding:32px 40px; box-sizing:border-box; border:8px solid #1B4F72; }
h1 { margin:0; font-size:26px; letter-spacing:.04em; }
h2 { margin:8px 0 0; font-size:15px; color:#2980b9; }
.who { font-size:30px; margin:22px 0 8px; }
.sig { display:flex; justify-content:space-between; gap:12px; margin-top:40px; }
</style></head><body>
<div class="sheet">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
    <img src="/assets/am-logo.png" alt="Athletics Malawi" style="height:72px;max-width:160px;object-fit:contain" />
    <img src="/assets/mncs-logo.png" alt="MNCS" style="height:72px;max-width:160px;object-fit:contain" />
  </div>
  <h1>CERTIFICATE OF VOLUNTEER SERVICE</h1>
  <h2>Athletics Malawi · Malawi National Council of Sports</h2>
  <h2>BT42.195km Race 2026 · Blantyre · 27 September 2026</h2>
  <p>This certifies that</p>
  <div class="who">${name.replace(/[<>]/g,'')}</div>
  <p>served as <strong>${role.replace(/[<>]/g,'')}</strong> at the BT42.195km Race 2026, organised under the auspices of the Malawi National Council of Sports.</p>
  <div class="sig">
    ${sigCell(sigs.kalua, 'Escort Chinula', 'MNCS Board Member')}
    ${sigCell(sigs.chamwala, 'Kondwani Chamwala', 'President, Athletics Malawi')}
    ${sigCell(sigs.tenthani, 'Chifundo Tenthani', 'Chair, OC')}
  </div>
</div>
<script>setTimeout(function(){ window.print(); }, 400);<\/script>
</body></html>`);
w.document.close();
  }
  function renderVolunteersAdmin() {
    const box = $('#ctrl-volunteers');
    if (!box) return;
    try { ensureSeedVolunteers(); } catch (e) {}
    const list = loadVolunteers();
    const canEdit = canVolunteers();
    const canRole = canAssignVolunteerRole();
    const rows = list.map((v, i) => {
      const st = String(v.status || 'applied');
      const cert = v.certIssued
        ? ('Issued ' + String(v.issuedAt || '').slice(0, 10) + (v.issuedBy ? ' by ' + v.issuedBy : ''))
        : '—';
      const actions = canEdit ? (
        '<button type="button" class="btn-mini vol-select" data-i="' + i + '">' + (st === 'selected' || st === 'served' ? 'Selected' : 'Select') + '</button> ' +
        '<button type="button" class="btn-mini vol-decline" data-i="' + i + '">Decline</button> ' +
        '<button type="button" class="btn-mini vol-cert" data-i="' + i + '"' + (st === 'selected' || st === 'served' ? '' : ' disabled title="Select first"') + '>Issue certificate</button> ' +
        '<button type="button" class="btn-mini vol-onboard-one" data-i="' + i + '">Onboard this one</button> ' +
        '<button type="button" class="btn-mini vol-del" data-i="' + i + '" style="color:#C0392B">Remove</button>'
      ) : (st + (v.certIssued ? ' · certificate issued' : ''));
      const selected = volunteerRoles(v).filter((r) => r !== VOL_DUTY_ALL);
      let roleCell = escapeHtml(volunteerRoleLabel(v));
      if (canRole) {
        const extras = selected.filter((r) => VOL_ROLE_OPTIONS.indexOf(r) < 0);
        const opts = VOL_ROLE_OPTIONS.concat(extras);
        roleCell = '<div class="vol-roles" data-i="' + i + '" style="display:flex;flex-wrap:wrap;gap:4px 10px;max-width:280px">' +
          opts.map((r) => '<label style="font-size:0.78rem;white-space:nowrap"><input type="checkbox" class="vol-role-box" data-i="' + i + '" value="' + escapeHtml(r) + '"' + (selected.indexOf(r) >= 0 ? ' checked' : '') + ' /> ' + escapeHtml(r) + '</label>').join('') +
          '<label style="font-size:0.78rem;color:#1B5E20">✓ ' + escapeHtml(VOL_DUTY_ALL) + '</label>' +
          '<button type="button" class="btn-mini vol-role-other" data-i="' + i + '">+ Other</button></div>';
      }
      return '<tr><td>' + (i + 1) + '</td><td>' + escapeHtml(v.fullName || '') + '</td><td>' + escapeHtml(v.email || '') +
        '</td><td>' + escapeHtml(v.phone || '') + '</td><td>' + roleCell +
        '</td><td>' + escapeHtml(st) + '</td><td>' + escapeHtml(cert) +
        '</td><td>' + escapeHtml(String(v.createdAt || '').slice(0, 10)) + '</td><td>' + actions + '</td></tr>';
    }).join('') || '<tr><td colspan="9">No volunteers on this list yet. Add names from the Google Form.</td></tr>';
    box.innerHTML = (canEdit ? `
      <div class="card" style="padding:0.75rem;margin-bottom:1rem">
        <h4 style="margin-top:0">Add volunteer from the form</h4>
        <div class="form-row">
          <div class="form-group"><label>Full name *</label><input id="vol-name" type="text" /></div>
          <div class="form-group"><label>Email *</label><input id="vol-email" type="email" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Phone</label><input id="vol-phone" type="tel" /></div>
          <div class="form-group"><label>Role / area</label><input id="vol-role" type="text" placeholder="Water kiosk, marshal…" /></div>
        </div>
        <button type="button" class="btn btn-primary" id="vol-add">Add to list</button>
        <div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid #e6eef4">
          <h4 style="margin:0 0 0.35rem">Upload selected list</h4>
          <p class="form-note">CSV with headers: <code>fullName,email,phone,role,status</code>. Status may be applied, selected or served. One volunteer per row.</p>
          <input type="file" id="vol-csv" accept=".csv,text/csv,text/plain" />
          <button type="button" class="btn-mini" id="vol-push">Push list to all gadgets</button>
          <button type="button" class="btn-mini" id="vol-mark-selected">Mark all listed as Selected</button>
          <button type="button" class="btn-mini" id="vol-select-all">Select all</button>
          <button type="button" class="btn-mini" id="vol-remove-all">Remove all</button>
          <button type="button" class="btn-mini" id="vol-cert-all">Email certificates to all</button>
          <button type="button" class="btn-mini" id="vol-compose">Compose email</button>
          <button type="button" class="btn-mini" id="vol-email-all">Email to all</button>
          <button type="button" class="btn-mini" id="vol-onboard">Send onboarding email to all</button>
        </div>
      </div>` : '<p class="form-note">View only. Chair or Volunteers Coordinator can select and issue certificates.</p>') +
      '<p class="form-note"><button type="button" class="btn-mini" id="vol-refresh">Refresh shared list</button> Chair, gmkanndawire and every signed-in account can assign roles. Coordinator rights are still needed to select or issue certificates.</p>' +
      '<p class="form-note">' + list.length + ' volunteer' + (list.length === 1 ? '' : 's') + ' on the list.</p>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Certificate</th><th>Added</th><th></th></tr></thead><tbody>' +
      rows + '</tbody></table></div>';
    function persistRoles(i, roles) {
      const next = loadVolunteers();
      if (!next[i]) return;
      const clean = [];
      (roles || []).forEach((r) => {
        const s = String(r || '').trim();
        if (s && s !== VOL_DUTY_ALL && clean.indexOf(s) < 0) clean.push(s);
      });
      next[i].roles = clean;
      next[i].role = volunteerRoleLabel(next[i]);
      next[i].roleAssignedBy = currentUser || (isChair ? 'chair' : 'oc');
      next[i].roleAssignedAt = new Date().toISOString();
      saveVolunteers(next);
      syncVolunteers(next);
    }
    box.querySelectorAll('.vol-role-box').forEach((boxEl) => {
      boxEl.onchange = () => {
        if (!canAssignVolunteerRole()) return;
        const i = Number(boxEl.dataset.i);
        const wrap = boxEl.closest('.vol-roles');
        const picked = wrap ? Array.from(wrap.querySelectorAll('.vol-role-box:checked')).map((el) => el.value) : [];
        persistRoles(i, picked);
      };
    });
    box.querySelectorAll('.vol-role-other').forEach((btn) => {
      btn.onclick = () => {
        if (!canAssignVolunteerRole()) return;
        const i = Number(btn.dataset.i);
        const extra = (prompt('Other duty / station:', '') || '').trim();
        if (!extra) return;
        const next = loadVolunteers();
        const current = volunteerRoles(next[i] || {}).filter((r) => r !== VOL_DUTY_ALL);
        if (current.indexOf(extra) < 0) current.push(extra);
        persistRoles(i, current);
        renderVolunteersAdmin();
      };
    });
    const refresh = $('#vol-refresh');
    if (refresh) refresh.onclick = async () => {
      refresh.disabled = true;
      await pullSharedState().catch(() => {});
      renderVolunteersAdmin();
    };
    const add = $('#vol-add');
    if (add) add.onclick = () => {
      if (!canVolunteers()) return;
      const fullName = (($('#vol-name') || {}).value || '').trim();
      const email = (($('#vol-email') || {}).value || '').trim();
      if (!fullName || !email) { alert('Name and email required (certificate + send).'); return; }
      const next = loadVolunteers();
      next.push({
        id: volunteerId(),
        fullName,
        email,
        phone: (($('#vol-phone') || {}).value || '').trim(),
        roles: ((($('#vol-role') || {}).value || '').trim() ? [(($('#vol-role') || {}).value || '').trim()] : []),
        role: volunteerRoleLabel({ role: (($('#vol-role') || {}).value || '').trim() }),
        status: 'applied',
        certIssued: false,
        createdAt: new Date().toISOString()
      });
      saveVolunteers(next);
      syncVolunteers(next);
      renderVolunteersAdmin();
    };
    const pushBtn = $('#vol-push');
    if (pushBtn) pushBtn.onclick = async () => {
      pushBtn.disabled = true;
      const r = await syncVolunteers(loadVolunteers());
      pushBtn.disabled = false;
      if (r && r.ok) alert('Volunteer list is on the shared store. Other gadgets: Volunteers tab → Refresh shared list.');
      else alert('Push failed: ' + ((r && r.error) || 'no sync token — sign in on this laptop first'));
    };
    const csvInput = $('#vol-csv');
    if (csvInput) csvInput.onchange = () => {
      const file = csvInput.files && csvInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const incoming = parseVolunteerCsv(reader.result);
        if (!incoming.length) {
          alert('No rows found. Use headers fullName,email,phone,role,status');
          return;
        }
        const next = loadVolunteers();
        const keyOf = (v) => [String(v.email || '').trim().toLowerCase(), String(v.fullName || '').trim().toLowerCase()].join('|');
        const map = new Map();
        next.forEach((v) => map.set(keyOf(v), v));
        incoming.forEach((v) => {
          const k = keyOf(v);
          const cur = map.get(k);
          map.set(k, Object.assign({}, cur || {}, v, { id: (cur && cur.id) || v.id }));
        });
        const merged = Array.from(map.values());
        saveVolunteers(merged);
        const r = await syncVolunteers(merged);
        if (r && r.ok) {
          alert('File rows kept: ' + incoming.length + '. Shared list now has ' + merged.length + ' names (same email can have more than one person). Other gadgets: Refresh shared list.');
        } else {
          alert('Saved on this laptop only. Shared push failed: ' + ((r && r.error) || 'sign in again, then Push list to all gadgets') + '.');
        }
        renderVolunteersAdmin();
      };
      reader.readAsText(file);
    };
    function volunteerOnboardInner(people) {
      const lis = (people || []).map((p) => '<li><strong>' + String(p.fullName || '').replace(/</g, '') + '</strong> — ' + String(volunteerRoleLabel(p)).replace(/</g, '') + '</li>').join('');
      return [
        '<h2 style="color:#1B5E20;margin:0 0 0.4rem">Welcome to the BT42.195km Race crew</h2>',
        '<p>Sunday 27 September 2026 · Kamuzu Stadium, Blantyre</p>',
        '<p>You are confirmed for:</p><ul>' + (lis || '<li>(names and roles for this inbox)</li>') + '</ul>',
        '<p><strong>Report:</strong> 05:00 at the start (NBS Bank, Ginnery Corner) or as your coordinator briefed for stadium posts.</p>',
        '<p><strong>Race starts:</strong> 42.195 km 06:00 · 5 km 06:10 · 10 km 06:20.</p>',
        '<p><strong>Aerobics</strong> (free): 06:30–07:30 at the Stadium · KuHES Complex Trainers.</p>',
        '<p>Wear comfortable kit. Bring water and your phone. Marshals brief at the stadium volunteer desk.</p>',
        '<p>Programme: <a href="https://btrace.netlify.app/#programme">btrace.netlify.app/#programme</a></p>',
        '<p>— Organising Committee, BT42.195km Race</p>'
      ].join('');
    }
    function wrapOnboardHtml(inner) {
      return '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#1a1a1a">' + inner + '</div>';
    }
    const selAll = $('#vol-select-all');
    if (selAll) selAll.onclick = () => {
      if (!canVolunteers()) return;
      const next = loadVolunteers().map((v) => Object.assign({}, v, { status: 'selected' }));
      saveVolunteers(next); syncVolunteers(next); renderVolunteersAdmin();
    };
    const remAll = $('#vol-remove-all');
    if (remAll) remAll.onclick = () => {
      if (!canVolunteers()) return;
      if (!confirm('Remove every volunteer from this list?')) return;
      saveVolunteers([]); syncVolunteers([]); renderVolunteersAdmin();
    };
    const compose = $('#vol-compose');
    if (compose) compose.onclick = () => {
      const emails = loadVolunteers().map((v) => String(v.email || '').trim()).filter((e) => e.indexOf('@') > 0);
      const uniq = Array.from(new Set(emails.map((e) => e.toLowerCase())));
      if (!uniq.length) { alert('No volunteer emails on the list.'); return; }
      window.location.href = 'mailto:?subject=' + encodeURIComponent('BT42.195km Race — volunteers') + '&bcc=' + encodeURIComponent(uniq.join(','));
    };
    const emailAll = $('#vol-email-all');
    if (emailAll) emailAll.onclick = () => {
      const emails = Array.from(new Set(loadVolunteers().map((v) => String(v.email || '').trim().toLowerCase()).filter((e) => e.indexOf('@') > 0)));
      if (!emails.length) { alert('No volunteer emails.'); return; }
      const sub = prompt('Subject', 'BT42.195km Race — message to volunteers') || '';
      const body = prompt('Message', 'Thank you for serving at BT42.195km Race on 27 September 2026.') || '';
      if (!sub) return;
      emails.forEach((to) => {
        fetch('/.netlify/functions/send-certificate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: 'note', to: to, subject: sub, text: body, name: 'Volunteer' })
        }).catch(() => {});
      });
      alert('Queued ' + emails.length + ' email(s).');
    };
    const certAll = $('#vol-cert-all');
    if (certAll) certAll.onclick = () => {
      if (!canVolunteers()) return;
      const btns = box.querySelectorAll('.vol-cert:not([disabled])');
      if (!btns.length) { alert('Select volunteers first, then issue certificates.'); return; }
      if (!confirm('Email volunteer certificates to ' + btns.length + ' selected row(s)? Shared inboxes get one mail with several PDFs.')) return;
      btns.forEach((b) => b.click());
    };
    const onboard = $('#vol-onboard');
    if (onboard) onboard.onclick = () => {
      if (!canVolunteers()) { alert('Coordinator or Chair sends onboarding.'); return; }
      const only = window._bt42OnboardOne || null;
      window._bt42OnboardOne = null;
      let list = loadVolunteers().filter((v) => v.status !== 'declined' && String(v.email || '').indexOf('@') > 0);
      if (only) {
        list = list.filter((v) => (only.id && v.id === only.id) || (String(v.fullName) === String(only.fullName) && String(v.email || '').toLowerCase() === String(only.email || '').toLowerCase()));
        if (!list.length && String(only.email || '').indexOf('@') > 0) list = [only];
      }
      if (!list.length) { alert('No volunteers with an email address.'); return; }
      const groups = {};
      list.forEach((v) => {
        const k = String(v.email || '').trim().toLowerCase();
        if (!groups[k]) groups[k] = [];
        groups[k].push(v);
      });
      const emails = Object.keys(groups);
      const samplePeople = groups[emails[0]] || [];
      let existing = document.getElementById('vol-onboard-modal');
      if (existing) existing.remove();
      const modal = document.createElement('div');
      modal.id = 'vol-onboard-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(15,30,20,0.55);z-index:80;display:flex;align-items:flex-start;justify-content:center;padding:24px 12px;overflow:auto';
      modal.innerHTML = '<div style="background:#fff;max-width:640px;width:100%;border-radius:12px;padding:1.1rem 1.2rem 1.3rem;box-shadow:0 16px 40px rgba(0,0,0,.2)">' +
        '<h3 style="margin:0 0 0.35rem;color:#1B5E20">Preview onboarding email</h3>' +
        '<p class="form-note">Will send a personal email to each of <strong>' + list.length + '</strong> volunteer(s) (' + emails.length + ' distinct address' + (emails.length === 1 ? '' : 'es') + '). Where several people share an inbox, they also get one combined roster email.</p>' +
        '<label style="font-size:0.8rem;font-weight:700">Send to</label>' +
        '<select id="vol-onboard-who" style="width:100%;margin:0.25rem 0 0.75rem;padding:0.45rem">' +
          (only ? '' : '<option value="all">All volunteers with email (' + list.length + ')</option>') +
          list.map((v, i) => '<option value="' + i + '"' + (only || list.length === 1 ? ' selected' : '') + '>' + escapeHtml((v.fullName || 'Volunteer') + ' — ' + (v.email || '') + (volunteerRoleLabel(v) ? ' · ' + volunteerRoleLabel(v) : '')) + '</option>').join('') +
        '</select>' +
        '<label style="font-size:0.8rem;font-weight:700">Subject</label>' +
        '<input id="vol-onboard-subject" type="text" style="width:100%;margin:0.25rem 0 0.75rem;padding:0.45rem" value="Volunteer onboarding — BT42.195km Race 2026" />' +
        '<label style="font-size:0.8rem;font-weight:700">Message (preview of first inbox: ' + emails[0].replace(/</g, '') + ')</label>' +
        '<div id="vol-onboard-view" style="border:1px solid #c8e6c9;background:#f4fbf5;padding:1rem;margin:0.35rem 0 0.75rem;min-height:180px">' + volunteerOnboardInner(samplePeople) + '</div>' +
        '<textarea id="vol-onboard-edit" style="width:100%;min-height:140px;font-family:Georgia,serif;font-size:0.92rem;padding:0.5rem">' + volunteerOnboardInner(samplePeople).replace(/<li>[\s\S]*<\/ul>/, '<p>You are confirmed for:</p><ul>{{ROSTER}}</ul>').replace(/<[^>]+>/g, function (tag) {
          return tag;
        }) + '</textarea>' +
        '<p class="form-note">Keep <code>{{ROSTER}}</code> in the text — it is replaced with that inbox’s names and roles.</p>' +
        '<label style="display:block;margin:0.5rem 0"><input type="checkbox" id="vol-onboard-each" checked /> Send a personal email to <strong>each volunteer</strong></label>' +
        '<label style="display:block;margin:0 0 0.6rem"><input type="checkbox" id="vol-onboard-group" checked /> Also send one combined email where people share an inbox</label>' +
        '<p id="vol-onboard-progress" class="form-note"></p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:0.6rem">' +
        '<button type="button" class="btn btn-primary" id="vol-onboard-send">Looks good — send</button>' +
        '<button type="button" class="btn-mini" id="vol-onboard-cancel">Cancel</button></div></div>';
      document.body.appendChild(modal);
      const edit = modal.querySelector('#vol-onboard-edit');
      const view = modal.querySelector('#vol-onboard-view');
      // Store a simple template using {{ROSTER}}
      edit.value = volunteerOnboardInner([{ fullName: '{{NAME}}', role: '{{ROLE}}' }])
        .replace('<li><strong>{{NAME}}</strong> — {{ROLE}}</li>', '{{ROSTER}}');
      if (edit.value.indexOf('{{ROSTER}}') < 0) {
        edit.value = volunteerOnboardInner(samplePeople).replace(/<ul>[\s\S]*?<\/ul>/, '<ul>{{ROSTER}}</ul>').replace(/<[^>]+>/g, function (m) {
          const map = { '<h2 style="color:#1B5E20;margin:0 0 0.4rem">': '', '</h2>': '\n\n', '<p>': '', '</p>': '\n\n', '<strong>': '', '</strong>': '', '<ul>': '', '</ul>': '', '<li>': '• ', '<a href="https://btrace.netlify.app/#programme">': '', '</a>': '' };
          return map[m] != null ? map[m] : '';
        });
        // fallback visual only; send uses structured template
      }
      function applyTemplate(people) {
        const raw = (edit.value || '').trim();
        const roster = people.map((p) => '<li><strong>' + String(p.fullName || '').replace(/</g, '') + '</strong> — ' + String(volunteerRoleLabel(p)).replace(/</g, '') + '</li>').join('');
        if (raw.indexOf('<') >= 0) {
          return wrapOnboardHtml(raw.replace(/\{\{ROSTER\}\}/g, roster));
        }
        const text = raw.replace(/\{\{ROSTER\}\}/g, people.map((p) => '• ' + p.fullName + ' — ' + volunteerRoleLabel(p)).join('\n'));
        return wrapOnboardHtml(text.split('\n').map((line) => '<p>' + line.replace(/</g, '') + '</p>').join(''));
      }
      view.innerHTML = applyTemplate(samplePeople);
      edit.oninput = () => { view.innerHTML = applyTemplate(samplePeople); };
      modal.querySelector('#vol-onboard-cancel').onclick = () => modal.remove();
      modal.querySelector('#vol-onboard-send').onclick = async () => {
        const sendBtn = modal.querySelector('#vol-onboard-send');
        const prog = modal.querySelector('#vol-onboard-progress');
        let working = list.slice();
        const whoSel = modal.querySelector('#vol-onboard-who');
        if (whoSel && whoSel.value !== 'all') {
          const one = list[Number(whoSel.value)];
          if (one) working = [one];
        }
        const groupsNow = {};
        working.forEach((v) => {
          const k = String(v.email || '').trim().toLowerCase();
          if (!groupsNow[k]) groupsNow[k] = [];
          groupsNow[k].push(v);
        });
        const emailKeys = Object.keys(groupsNow);
        list = working;
        const sendEach = !!(modal.querySelector('#vol-onboard-each') || {}).checked;
        const sendGroup = !!(modal.querySelector('#vol-onboard-group') || {}).checked;
        if (!sendEach && !sendGroup) { alert('Tick at least one send option.'); return; }
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending…';
        const subjectBase = (modal.querySelector('#vol-onboard-subject').value || '').trim() || 'Volunteer onboarding — BT42.195km Race 2026';
        let ok = 0;
        let fail = 0;
        const pause = () => new Promise((r) => setTimeout(r, 350));
        const mark = (msg) => { if (prog) prog.textContent = msg; };
        if (sendGroup) {
          for (let g = 0; g < emailKeys.length; g++) {
            const email = emailKeys[g];
            const people = groupsNow[email];
            if (people.length < 2) continue;
            mark('Shared inbox ' + (g + 1) + '/' + emails.length + ' → ' + email);
            const jg = await sendAthleteEmail({
              type: 'volunteer_onboard',
              forceSend: true,
              to: email,
              email: email,
              fullName: people.map((p) => p.fullName).join(', '),
              subject: subjectBase + ' (' + people.length + ' crew)',
              html: applyTemplate(people),
              raceDate: '27 September 2026'
            });
            if (jg && jg.ok && !jg.skipped) ok++; else fail++;
            await pause();
          }
        }
        if (sendEach) {
          for (let i = 0; i < list.length; i++) {
            const p = list[i];
            const email = String(p.email || '').trim().toLowerCase();
            mark('Volunteer ' + (i + 1) + '/' + list.length + ' → ' + (p.fullName || email));
            const jp = await sendAthleteEmail({
              type: 'volunteer_onboard',
              forceSend: true,
              to: email,
              email: email,
              fullName: p.fullName,
              subject: subjectBase + ' — ' + (p.fullName || 'Volunteer'),
              html: applyTemplate([p]),
              raceDate: '27 September 2026'
            });
            if (jp && jp.ok && !jp.skipped) ok++; else fail++;
            await pause();
          }
        }
        modal.remove();
        alert('Onboarding finished. Delivered: ' + ok + '. Not delivered: ' + fail + '. Personal emails ' + (sendEach ? 'ON' : 'off') + '.');
      };
    };
    const markAll = $('#vol-mark-selected');
    if (markAll) markAll.onclick = () => {
      const next = loadVolunteers().map((v) => {
        if (v.status === 'declined') return v;
        return Object.assign({}, v, { status: v.status === 'served' ? 'served' : 'selected' });
      });
      saveVolunteers(next);
      syncVolunteers(next);
      renderVolunteersAdmin();
    };
    box.querySelectorAll('.vol-select').forEach((btn) => {
      btn.onclick = () => {
        if (!canVolunteers()) return;
        const next = loadVolunteers();
        const i = Number(btn.dataset.i);
        if (!next[i]) return;
        next[i].status = 'selected';
        saveVolunteers(next);
        syncVolunteers(next);
        renderVolunteersAdmin();
      };
    });
    box.querySelectorAll('.vol-decline').forEach((btn) => {
      btn.onclick = () => {
        if (!canVolunteers()) return;
        const next = loadVolunteers();
        const i = Number(btn.dataset.i);
        if (!next[i]) return;
        next[i].status = 'declined';
        saveVolunteers(next);
        syncVolunteers(next);
        renderVolunteersAdmin();
      };
    });
    box.querySelectorAll('.vol-cert').forEach((btn) => {
      btn.onclick = async () => {
        if (!canVolunteers()) return;
        const next = loadVolunteers();
        const i = Number(btn.dataset.i);
        const v = next[i];
        if (!v) return;
        if (v.status !== 'selected' && v.status !== 'served') {
          alert('Mark as Selected before issuing a certificate.');
          return;
        }
        const to = String(v.email || '').trim().toLowerCase();
        if (!to || to.indexOf('@') < 0) {
          alert('Add a valid email before issuing. The certificate is emailed to the volunteer.');
          return;
        }
        const group = next.filter((x) => String(x.email || '').trim().toLowerCase() === to && (x.status === 'selected' || x.status === 'served'));
        const people = group.length ? group : [v];
        btn.disabled = true;
        btn.textContent = 'Sending…';
        let mailed = false;
        let mailErr = '';
        try {
          const pack = await Promise.all([
            signaturesForEmail(),
            logoDataUrl('/assets/am-logo.png'),
            logoDataUrl('/assets/mncs-logo.png')
          ]);
          const sigs = pack[0];
          const pdfs = people.map((p) => ({
            person: p,
            b64: buildClientCertificatePdf({
              volunteer: true,
              fullName: p.fullName,
              distance: volunteerCertRole(p),
              role: volunteerCertRole(p),
              signatures: sigs,
              amLogo: pack[1],
              mncsLogo: pack[2]
            })
          }));
          const names = people.map((p) => p.fullName + ' (' + volunteerRoleLabel(p) + ')').join(', ');
          const j = await sendAthleteEmail({
            type: 'volunteer',
            to: to,
            email: to,
            fullName: people[0].fullName,
            role: people.map((p) => volunteerRoleLabel(p)).join(' | '),
            distance: people[0].role || 'Race volunteer',
            phone: people[0].phone || '',
            subject: people.length > 1
              ? ('Volunteer certificates (' + people.length + ') — BT42.195km Race 2026')
              : 'Certificate of Volunteer Service — BT42.195km Race 2026',
            html: '<p>Dear crew,</p><p>Certificates of volunteer service for <strong>' + names.replace(/</g, '') + '</strong> are attached.</p><p>Race day: Sunday 27 September 2026 · Kamuzu Stadium.</p><p>— Organising Committee</p>',
            raceDate: '27 September 2026',
            certId: 'BT42-VOL-' + String(people[0].id || '').slice(-8),
            issued: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
            signatures: sigs,
            pdfBase64: pdfs[0] && pdfs[0].b64,
            extraPdfs: pdfs.slice(1).map((p) => ({
              filename: 'BT42-Volunteer-' + String(p.person.fullName || 'crew').replace(/\s+/g, '-') + '.pdf',
              content: p.b64
            }))
          });
          mailed = !!(j && j.ok);
          mailErr = (j && (j.error || j.detail && j.detail.message)) || '';
        } catch (e) {
          mailErr = String(e);
        }
        const nowIso = new Date().toISOString();
        people.forEach((p) => {
          p.status = 'served';
          p.certIssued = mailed;
          p.issuedAt = nowIso;
          p.issuedBy = currentUser || 'coordinator';
          p.emailResult = mailed ? 'sent-batch' : ('failed: ' + mailErr);
        });
        saveVolunteers(next);
        await syncVolunteers(next);
        openVolunteerCertificate(v);
        if (mailed) alert('Emailed ' + people.length + ' certificate(s) to ' + to);
        else alert('Print window opened, but email failed: ' + (mailErr || 'unknown') + '. Check EMAIL_API_KEY / RESEND_API_KEY on Netlify.');
        renderVolunteersAdmin();
      };
    });
    box.querySelectorAll('.vol-onboard-one').forEach((btn) => {
      btn.onclick = () => {
        if (!canVolunteers()) { alert('Coordinator or Chair sends onboarding.'); return; }
        const next = loadVolunteers();
        const v = next[Number(btn.dataset.i)];
        if (!v) return;
        if (String(v.email || '').indexOf('@') < 0) {
          alert('This volunteer needs a valid email first.');
          return;
        }
        window._bt42OnboardOne = v;
        const allBtn = document.getElementById('vol-onboard');
        if (allBtn) allBtn.click();
      };
    });
    box.querySelectorAll('.vol-del').forEach((btn) => {
      btn.onclick = async () => {
        if (!canVolunteers()) return;
        if (!confirm('Remove this volunteer from the shared list?')) return;
        const next = loadVolunteers();
        next.splice(Number(btn.dataset.i), 1);
        saveVolunteers(next);
        const r = await syncVolunteers(next);
        if (r && r.ok === false) alert('Removed on this phone, but shared list failed: ' + (r.error || 'sync'));
        renderVolunteersAdmin();
      };
    });
  }

  function mk(n) {
    const v = Number(n) || 0;
    return 'MK' + v.toLocaleString('en-MW');
  }
  function loadApprovals() {
    try {
      const raw = JSON.parse(localStorage.getItem(APPROVALS_KEY) || 'null');
      if (Array.isArray(raw) && raw.length) return raw;
    } catch (e) {}
    return APPROVALS_SEED.slice();
  }
  function slimApproval(r) {
    if (!r) return r;
    const copy = Object.assign({}, r);
    return copy;
  }
  function saveApprovals(list, opts) {
    try {
      localStorage.setItem(APPROVALS_KEY, JSON.stringify((list || []).map(slimApproval)));
    } catch (e) {
      try {
        const light = (list || []).map((r) => {
          const c = slimApproval(r);
          if (c.fileData && String(c.fileData).length > 400000) c.fileData = '';
          return c;
        });
        localStorage.setItem(APPROVALS_KEY, JSON.stringify(light));
      } catch (e2) {
        console.warn('Approvals local save failed', e2);
      }
    }
    if (!getSyncToken()) return;
    const updated = (opts && opts.updated) ? opts.updated.map(slimApproval) : null;
    if (updated && updated.length) {
      livePush({ updateApprovals: updated }).catch((err) => console.warn('approvals sync', err));
    } else if (opts && opts.added) {
      livePush({ newApprovals: opts.added.map(slimApproval) }).catch(() => {});
    } else if (isChair) {
      livePush({ updateApprovals: (list || []).map(slimApproval) }).catch(() => {
        livePush({ approvals: (list || []).map((r) => {
          const c = slimApproval(r);
          if (c.fileData && String(c.fileData).length > 200000) delete c.fileData;
          return c;
        }) }).catch(() => {});
      });
    }
  }
  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      if (file.size > 2.5 * 1024 * 1024) return reject(new Error('File must be under 2.5 MB'));
      const r = new FileReader();
      r.onerror = () => reject(new Error('Could not read file'));
      r.onload = () => resolve({ name: file.name, type: file.type || 'application/octet-stream', data: r.result });
      r.readAsDataURL(file);
    });
  }
  function approvalDateTime(d) {
    const dt = d instanceof Date ? d : new Date(d || Date.now());
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Blantyre',
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: false
      }).format(dt).replace(',', '') + ' CAT';
    } catch (e) {
      return dt.toLocaleString() + ' CAT';
    }
  }
  function stampText(d) {
    return 'Approved by Chair — Chifundo Tenthani — ' + approvalDateTime(d);
  }
  function dataUrlToBytes(dataUrl) {
    const b64 = String(dataUrl || '').split(',')[1] || '';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function drawHodBox(ctx, w, h, when) {
    const boxW = Math.max(240, Math.round(w * 0.44));
    const boxH = Math.max(78, Math.round(h * 0.12));
    const x = Math.round(w * 0.055);
    const y = h - boxH - Math.round(h * 0.055);
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.strokeStyle = '#145a32';
    ctx.lineWidth = Math.max(2, Math.round(w * 0.003));
    ctx.fillRect(x, y, boxW, boxH);
    ctx.strokeRect(x, y, boxW, boxH);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const fs = Math.max(12, Math.round(boxH * 0.16));
    ctx.fillStyle = '#145a32';
    ctx.font = 'bold ' + fs + 'px sans-serif';
    ctx.fillText('Head of Department', x + 10, y + 8);
    ctx.font = 'bold ' + Math.round(fs * 1.2) + 'px sans-serif';
    ctx.fillText('Approved by Chair', x + 10, y + 8 + fs + 3);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = fs + 'px sans-serif';
    ctx.fillText('Chifundo Tenthani', x + 10, y + 8 + fs * 2.4);
    ctx.fillText(approvalDateTime(when), x + 10, y + 8 + fs * 3.5);
  }
  function stampImageDataUrl(dataUrl, when) {
    return new Promise((resolve) => {
      if (!dataUrl || dataUrl.indexOf('data:image') !== 0) return resolve(dataUrl);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        drawHodBox(ctx, img.width, img.height, when);
        resolve(c.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }
  async function stampPdfHod(dataUrl, when) {
    const Lib = window.PDFLib;
    if (!Lib || !dataUrl) return dataUrl;
    try {
      const pdf = await Lib.PDFDocument.load(dataUrlToBytes(dataUrl));
      const page = pdf.getPages()[pdf.getPageCount() - 1];
      const { width, height } = page.getSize();
      const font = await pdf.embedFont(Lib.StandardFonts.HelveticaBold);
      const fontR = await pdf.embedFont(Lib.StandardFonts.Helvetica);
      const boxW = Math.min(270, width * 0.5);
      const boxH = 64;
      const x = 32;
      const y = 36;
      page.drawRectangle({
        x: x, y: y, width: boxW, height: boxH,
        color: Lib.rgb(1, 1, 1),
        borderColor: Lib.rgb(0.08, 0.35, 0.2),
        borderWidth: 1.3
      });
      page.drawText('Head of Department', { x: x + 8, y: y + boxH - 16, size: 9, font, color: Lib.rgb(0.08, 0.35, 0.2) });
      page.drawText('Approved by Chair', { x: x + 8, y: y + boxH - 31, size: 12, font, color: Lib.rgb(0.08, 0.35, 0.2) });
      page.drawText('Chifundo Tenthani', { x: x + 8, y: y + boxH - 45, size: 9, font: fontR, color: Lib.rgb(0.12, 0.12, 0.12) });
      page.drawText(approvalDateTime(when), { x: x + 8, y: y + 8, size: 9, font: fontR, color: Lib.rgb(0.12, 0.12, 0.12) });
      return await pdf.saveAsBase64({ dataUri: true });
    } catch (e) {
      console.warn('PDF HOD stamp failed', e);
      return dataUrl;
    }
  }
  function makeHodStampSheet(r, when) {
    const c = document.createElement('canvas');
    c.width = 1240;
    c.height = 1754;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#145a32';
    ctx.fillRect(0, 0, c.width, 90);
    ctx.fillStyle = '#F4D03F';
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BT42.195km Race — approved requisition', c.width / 2, 56);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1a1a1a';
    ctx.font = '22px sans-serif';
    const lines = [
      'Payee: ' + (r.payee || ''),
      'Items: ' + (r.items || ''),
      'Amount: MK ' + (r.amount || ''),
      'Original file: ' + (r.fileName || '—')
    ];
    lines.forEach((line, i) => ctx.fillText(line, 70, 160 + i * 40));
    drawHodBox(ctx, c.width, c.height, when);
    return c.toDataURL('image/jpeg', 0.88);
  }
  function previewApprovalDoc(r) {
    if (!r || !(r.stampedData || r.fileData)) { alert('No file on this requisition.'); return; }
    let modal = document.getElementById('ap-preview-modal');
    if (modal) modal.remove();
    modal = document.createElement('div');
    modal.id = 'ap-preview-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(10,20,16,0.72);z-index:90;display:flex;align-items:flex-start;justify-content:center;padding:18px 10px;overflow:auto';
    const stamped = r.status === 'approved';
    const src = (stamped && r.stampedData) ? r.stampedData : r.fileData;
    const look = src || '';
    const isImg = (r.fileType || look).indexOf('image') >= 0 || look.indexOf('data:image') === 0 || /\.(png|jpe?g|gif|webp)$/i.test(r.fileName || '');
    const isPdf = (r.fileType || look).indexOf('pdf') >= 0 || look.indexOf('application/pdf') >= 0 || /\.pdf$/i.test(r.fileName || '');
    let body = '';
    if (isImg) body = '<img src="' + src + '" alt="" style="max-width:100%;height:auto;display:block;margin:0 auto;background:#fff" />';
    else if (isPdf) body = '<iframe title="Preview" src="' + src + '" style="width:100%;min-height:70vh;border:0;background:#fff"></iframe>';
    else body = '<p class="form-note">Open the stamped copy below.</p><p><a class="btn" href="' + src + '" target="_blank" rel="noopener">Open file</a></p>';
    modal.innerHTML = '<div style="background:#fff;max-width:920px;width:100%;border-radius:12px;padding:1rem;position:relative">' +
      (stamped ? '<div style="background:#145a32;color:#F4D03F;font-weight:800;text-align:center;padding:0.55rem 0.7rem;margin-bottom:0.7rem">Head of Department — Approved by Chair · ' + escapeHtml(approvalDateTime(r.approvedAt || r.approvedOn)) + '</div>' : '') +
      '<p style="margin:0 0 0.5rem"><strong>' + escapeHtml(r.payee || '') + '</strong> · ' + escapeHtml(r.fileName || 'Document') + '</p>' +
      body +
      '<p style="margin-top:0.8rem"><button type="button" class="btn" id="ap-preview-close">Close</button></p></div>';
    document.body.appendChild(modal);
    modal.querySelector('#ap-preview-close').onclick = () => modal.remove();
    modal.addEventListener('click', (ev) => { if (ev.target === modal) modal.remove(); });
  }
  async function markApprovedWithStamp(r) {
    const when = new Date();
    r.status = 'approved';
    r.approvedOn = when.toISOString().slice(0, 10);
    r.approvedAt = when.toISOString();
    r.comment = 'Head of Department: Approved by Chair — ' + approvalDateTime(when);
    r.chairStamp = stampText(when);
    r.stampedData = '';
    try {
      const src = r.fileData || '';
      const type = String(r.fileType || r.fileName || src).toLowerCase();
      if (src.indexOf('data:image') === 0 || type.indexOf('image') >= 0) {
        r.stampedData = await stampImageDataUrl(src, when);
        r.fileType = 'image/jpeg';
      } else if (src.indexOf('application/pdf') >= 0 || type.indexOf('pdf') >= 0) {
        r.stampedData = await stampPdfHod(src, when);
        r.fileType = 'application/pdf';
      } else {
        r.stampedData = makeHodStampSheet(r, when);
        r.fileType = 'image/jpeg';
      }
    } catch (e) {
      r.stampedData = makeHodStampSheet(r, when);
      r.fileType = 'image/jpeg';
    }
    return r;
  }

  function renderApprovals() {
    const box = $('#ctrl-approvals');
    if (!box || !(isChair || canRequisitions())) return;
    const rows = loadApprovals();
    const approved = rows.filter((r) => r.status === 'approved');
    const pending = rows.filter((r) => r.status !== 'approved');
    const sum = (list) => list.reduce((a, r) => a + Number(r.amount || 0) + Number(r.vat || 0), 0);
    const line = (r, i) => {
      const total = Number(r.amount || 0) + Number(r.vat || 0);
      const st = r.status === 'approved' ? 'pay-ok' : (r.status === 'rejected' ? 'pay-no' : (r.status === 'returned' ? 'pay-no' : 'pay-wait'));
      const fileLink = (r.fileData && r.fileName)
        ? ('<button type="button" class="btn-mini ap-preview" data-i="' + i + '">Preview' + (r.status === 'approved' ? ' · stamped' : '') + '</button>')
        : '—';
      const stampNote = r.status === 'approved'
        ? '<div class="pay-status pay-ok" style="margin-top:0.25rem">APPROVED BY CHAIR</div>'
        : '';
      const actions = isChair
        ? ('<button type="button" class="btn-mini ap-toggle" data-i="' + i + '">' + (r.status === 'approved' ? 'Mark pending' : 'Approve') + '</button> ' +
           (r.status !== 'approved' ? '<button type="button" class="btn-mini ap-reject" data-i="' + i + '">Reject</button> ' : '') +
           '<button type="button" class="btn-mini ap-sendback" data-i="' + i + '">Send back to GS</button> ' +
           '<button type="button" class="btn-mini ap-del" data-i="' + i + '" style="color:#C0392B">Remove</button>')
        : (
          '<button type="button" class="btn-mini ap-recall" data-i="' + i + '">' + (r.status === 'returned' ? 'Edit & resubmit' : (r.status === 'pending' ? 'Recall / edit' : 'Reverse & edit')) + '</button>'
        );
      return '<tr>' +
        '<td>' + escapeHtml(r.approvedOn || r.requested || '') + '</td>' +
        '<td><strong>' + escapeHtml(r.payee || '') + '</strong><br><span class="form-note">' + escapeHtml(r.items || '') + '</span><br>' + fileLink + stampNote + '</td>' +
        '<td>' + escapeHtml([r.bank, r.account].filter(Boolean).join(' · ') || '—') + '</td>' +
        '<td>' + mk(r.amount) + (r.vat ? '<br><span class="form-note">VAT ' + mk(r.vat) + '</span>' : '') + '</td>' +
        '<td><strong>' + mk(total) + '</strong></td>' +
        '<td><span class="pay-status ' + st + '">' + escapeHtml(r.status || '') + '</span></td>' +
        '<td>' + escapeHtml(r.comment || r.requestedBy || '') + '</td>' +
        '<td>' + actions + '</td></tr>';
    };
    box.innerHTML =
      '<div class="notice"><strong>' + approved.length + '</strong> approved · <strong>' + pending.length + '</strong> pending · ' +
      'Approved total <strong>' + mk(sum(approved)) + '</strong> · All listed <strong>' + mk(sum(rows)) + '</strong></div>' +
      '<div class="table-wrap"><table class="ctrl-table"><thead><tr>' +
      '<th>Date</th><th>Payee / file</th><th>Bank</th><th>Amount</th><th>Total</th><th>Status</th><th>Note</th><th></th>' +
      '</tr></thead><tbody>' + rows.map(line).join('') + '</tbody></table></div>' +
      '<h4 style="margin:1.2rem 0 0.4rem">' + (isChair ? 'Add or capture an approval' : 'Submit a requisition for Chair approval') + '</h4>' +
      '<div class="form-row"><div class="form-group"><label>Payee</label><input id="ap-payee" /></div>' +
      '<div class="form-group"><label>Amount MK</label><input id="ap-amount" type="number" min="0" step="1" /></div></div>' +
      '<div class="form-row"><div class="form-group"><label>Items</label><input id="ap-items" /></div>' +
      '<div class="form-group"><label>Bank / account</label><input id="ap-bank" placeholder="Bank · account number" /></div></div>' +
      '<div class="form-row"><div class="form-group"><label>VAT MK</label><input id="ap-vat" type="number" min="0" value="0" /></div>' +
      '<div class="form-group"><label>Requisition file (pdf/doc/jpg, under 2.5 MB)</label><input id="ap-file" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xlsx" /></div></div>' +
      (isChair ? '<div class="form-group"><label>Note</label><input id="ap-note" value="Approved by Chair — Chifundo Tenthani" /></div>' : '') +
      '<input type="hidden" id="ap-edit-id" value="" />' +
      '<button type="button" class="btn btn-primary" id="ap-add">' + (isChair ? 'Save as approved' : 'Send to Chair') + '</button>' +
      '<p class="form-note">GS can recall a request, change payee, amount or file, and resubmit. Recalled items return to pending.</p>';
    const add = $('#ap-add');
    if (add) add.onclick = async () => {
      const payee = (($('#ap-payee') || {}).value || '').trim();
      const amount = Number((($('#ap-amount') || {}).value) || 0);
      if (!payee || !amount) { alert('Payee and amount required.'); return; }
      let fileMeta = null;
      try {
        const inp = $('#ap-file');
        fileMeta = await fileToDataUrl(inp && inp.files && inp.files[0]);
      } catch (e) {
        alert(e.message || e);
        return;
      }
      const bankLine = (($('#ap-bank') || {}).value || '').trim();
      const parts = bankLine.split('·').map((s) => s.trim());
      const editId = (($('#ap-edit-id') || {}).value || '').trim();
      const next = loadApprovals();
      if (editId) {
        const r = next.find((x) => x.id === editId);
        if (!r) { alert('That requisition is no longer on the list.'); return; }
        r.payee = payee;
        r.amount = amount;
        r.vat = Number((($('#ap-vat') || {}).value) || 0);
        r.items = (($('#ap-items') || {}).value || '').trim();
        r.bank = parts[0] || bankLine;
        r.account = parts[1] || '';
        r.status = isChair ? (r.status || 'approved') : 'pending';
        r.approvedOn = isChair && r.status === 'approved' ? (r.approvedOn || new Date().toISOString().slice(0, 10)) : '';
        r.comment = isChair
          ? ((($('#ap-note') || {}).value || '').trim() || r.comment)
          : ('Updated by GS (' + (currentUser || 'GS') + ') — resubmitted for Chair approval');
        r.requestedBy = r.requestedBy || currentUser || 'GS';
        if (fileMeta) {
          r.fileName = fileMeta.name || r.fileName;
          r.fileType = fileMeta.type || r.fileType;
          r.fileData = fileMeta.data || r.fileData;
        }
        saveApprovals(next, { updated: [r] });
        renderApprovals();
        alert(isChair ? 'Requisition updated.' : 'Request reversed and resubmitted as pending.');
        return;
      }
      const rec = {
        id: 'ap-' + Date.now().toString(36),
        requested: new Date().toISOString().slice(0, 10),
        approvedOn: isChair ? new Date().toISOString().slice(0, 10) : '',
        requestedBy: currentUser || (isChair ? 'Chair entry' : 'GS'),
        payee,
        bank: parts[0] || bankLine,
        account: parts[1] || '',
        items: (($('#ap-items') || {}).value || '').trim(),
        amount,
        vat: Number((($('#ap-vat') || {}).value) || 0),
        mode: 'Cash',
        status: isChair ? 'approved' : 'pending',
        comment: isChair ? ((($('#ap-note') || {}).value || '').trim()) : 'Submitted for Chair approval',
        ref: isChair ? 'Chair capture' : 'GS upload',
        fileName: fileMeta && fileMeta.name || '',
        fileType: fileMeta && fileMeta.type || '',
        fileData: fileMeta && fileMeta.data || ''
      };
      next.unshift(rec);
      saveApprovals(next, { added: [rec] });
      renderApprovals();
      alert(isChair ? 'Saved as approved.' : 'Sent to the Chair. Status: pending.');
    };
    box.querySelectorAll('.ap-preview').forEach((btn) => {
      btn.onclick = () => previewApprovalDoc(loadApprovals()[Number(btn.dataset.i)]);
    });
    box.querySelectorAll('.ap-toggle').forEach((btn) => {
      btn.onclick = async () => {
        if (!isChair) {
          alert('Sign in as Chair to approve.');
          return;
        }
        const next = loadApprovals();
        const r = next[Number(btn.dataset.i)];
        if (!r) return;
        try {
          if (r.status === 'approved') {
            r.status = 'pending';
            r.approvedOn = '';
            r.chairStamp = '';
            r.stampedData = '';
            r.comment = 'Returned to pending by Chair';
          } else {
            await markApprovedWithStamp(r);
          }
          const patch = {
            id: r.id,
            status: r.status,
            approvedOn: r.approvedOn || '',
            comment: r.comment || '',
            chairStamp: r.chairStamp || '',
            payee: r.payee,
            amount: r.amount,
            vat: r.vat,
            items: r.items,
            bank: r.bank,
            account: r.account
          };
          saveApprovals(next, { updated: [patch] });
          renderApprovals();
        } catch (err) {
          try {
            r.status = 'approved';
            r.approvedOn = new Date().toISOString().slice(0, 10);
            r.comment = 'Approved by Chair — Chifundo Tenthani';
            r.chairStamp = stampText();
            r.stampedData = '';
            saveApprovals(next, { updated: [r] });
            renderApprovals();
          } catch (err2) {
            alert('Could not save approval: ' + (err2.message || err.message || err));
          }
        }
      };
    });
    box.querySelectorAll('.ap-sendback').forEach((btn) => {
      btn.onclick = () => {
        if (!isChair) return;
        const next = loadApprovals();
        const r = next[Number(btn.dataset.i)];
        if (!r) return;
        const reason = (prompt('Reason to send back to GS for update:', r.comment || 'Please correct and resubmit') || '').trim();
        if (!reason) return;
        r.status = 'returned';
        r.approvedOn = '';
        r.comment = 'Sent back by Chair: ' + reason;
        r.returnedAt = new Date().toISOString();
        r.returnedBy = currentUser || 'chair';
        saveApprovals(next);
        renderApprovals();
      };
    });
    box.querySelectorAll('.ap-reject').forEach((btn) => {
      btn.onclick = () => {
        if (!isChair) return;
        const next = loadApprovals();
        const r = next[Number(btn.dataset.i)];
        if (!r) return;
        r.status = 'rejected';
        r.comment = 'Rejected by Chair';
        saveApprovals(next);
        renderApprovals();
      };
    });
    box.querySelectorAll('.ap-recall').forEach((btn) => {
      btn.onclick = () => {
        if (isChair || !canRequisitions()) return;
        const next = loadApprovals();
        const r = next[Number(btn.dataset.i)];
        if (!r) return;
        r.status = 'pending';
        r.approvedOn = '';
        r.comment = 'Recalled by GS (' + (currentUser || 'GS') + ') for update';
        saveApprovals(next, { updated: [r] });
        const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
        set('ap-edit-id', r.id);
        set('ap-payee', r.payee);
        set('ap-amount', r.amount);
        set('ap-vat', r.vat || 0);
        set('ap-items', r.items);
        set('ap-bank', [r.bank, r.account].filter(Boolean).join(' · '));
        const addBtn = document.getElementById('ap-add');
        if (addBtn) addBtn.textContent = 'Save update & resubmit';
        window.scrollTo({ top: addBtn ? addBtn.getBoundingClientRect().top + window.scrollY - 80 : 0, behavior: 'smooth' });
        renderApprovals();
        // re-fill after re-render
        setTimeout(() => {
          const set2 = (id, val) => { const el = document.getElementById(id); if (el) el.value = val == null ? '' : val; };
          set2('ap-edit-id', r.id);
          set2('ap-payee', r.payee);
          set2('ap-amount', r.amount);
          set2('ap-vat', r.vat || 0);
          set2('ap-items', r.items);
          set2('ap-bank', [r.bank, r.account].filter(Boolean).join(' · '));
          const b = document.getElementById('ap-add');
          if (b) b.textContent = 'Save update & resubmit';
        }, 30);
      };
    });
    box.querySelectorAll('.ap-del').forEach((btn) => {
      btn.onclick = () => {
        if (!isChair) return;
        if (!confirm('Remove this requisition from the Chair list?')) return;
        const next = loadApprovals();
        next.splice(Number(btn.dataset.i), 1);
        saveApprovals(next);
        renderApprovals();
      };
    });
  }

  const SURVEY_PREVIEW = {
    Participants: [
      'Which race did you take part in?',
      'How easy was online registration and payment?',
      'How clear was pre-race information?',
      'How was bib collection and the start area?',
      'How well was the course marked and marshalled?',
      'How adequate were water stations?',
      'Medical and safety support',
      'Finish, results and medals/certificates',
      'Would you enter again?',
      'What should we improve next year?'
    ],
    Volunteers: [
      'Main duty',
      'Briefing before race day',
      'Kit and supplies at post',
      'Morning coordination',
      'Safety at your post',
      'Length of shift',
      'Committee support',
      'Would you volunteer again?',
      'Overall volunteer experience',
      'What should change for volunteers?'
    ],
    Committee: [
      'Main OC role',
      'Planning meetings',
      'Website / Control Room',
      'Money and approvals',
      'Race-morning command',
      'Partners (MNCS / AM)',
      'Handling problems on the day',
      'Serve on the OC again?',
      'Overall committee experience',
      'Priority fix next edition'
    ],
    Media: [
      'Outlet type',
      'Accreditation / access',
      'Information pack',
      'Start / finish / course access',
      'OC spokespersons',
      'Facilities',
      'Results and name spellings',
      'Cover the race again?',
      'Overall media experience',
      'What would help coverage?'
    ],
    Public: [
      'How did you follow the race?',
      'How did you hear about it?',
      'Atmosphere on the route',
      'Road closures and diversions',
      'Welcome for spectators',
      'Where-to-watch information',
      'Impact on movement in Blantyre',
      'Recommend watching?',
      'Overall public impression',
      'One thing to do differently'
    ]
  };

  function tidyClock(raw, dist) {
    let s = String(raw || '').trim().replace(/,/g, '.').replace(/;/g, ':');
    if (!s) return '';
    const d = normalizeDistanceCode(dist);
    const compact = s.replace(/[^0-9.]/g, '');
    if (/^\d{3,4}(\.\d+)?$/.test(compact) && s.indexOf(':') < 0) {
      const whole = compact.split('.')[0];
      const frac = compact.indexOf('.') >= 0 ? compact.slice(compact.indexOf('.')) : '';
      const pad = whole.length === 3 ? ('0' + whole) : whole;
      s = pad.slice(0, 2) + ':' + pad.slice(2) + frac;
    }
    if (d === '42.195') {
      const m = s.match(/^(\d{1,2})[:.](\d{2})[:.](\d{2})$/);
      if (m) return m[1] + ':' + m[2] + ':' + m[3];
      const m2 = s.match(/^(\d{1,2})[:.](\d{2})$/);
      if (m2) return m2[1] + ':' + m2[2] + ':00';
    }
    return s;
  }
  function parseRaceTime(t, dist) {
    const d = normalizeDistanceCode(dist);
    const s = tidyClock(t, d);
    if (!s) return 9e15;
    const raw = String(s || '').replace(/,/g, '.');
    const m = raw.match(/(\d+)[:.](\d+)(?:[:.](\d+))?(?:[:.](\d+))?/);
    if (!m) return 9e15;
    const a = +m[1], b = +m[2], c = m[3] != null ? +m[3] : 0, d4 = m[4] != null ? +m[4] : 0;
    if (d !== '42.195' && a >= 6) {
      const frac = (c > 0 && c < 100 && m[4] == null) ? c / 100 : (d4 < 100 ? d4 / 100 : 0);
      return a * 60 + b + frac;
    }
    return a * 3600 + b * 60 + c + (d4 && d4 < 100 ? d4 / 100 : 0);
  }
  function formatClock(sec, dist) {
    if (sec == null || sec >= 1e12 || !isFinite(sec)) return '—';
    const d = normalizeDistanceCode(dist);
    if (d === '42.195' || sec >= 3600) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = Math.floor(sec % 60);
      return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    const m = Math.floor(sec / 60);
    const s = (sec % 60);
    const whole = Math.floor(s);
    const frac = Math.round((s - whole) * 100);
    return m + ':' + String(whole).padStart(2, '0') + (frac ? '.' + String(frac).padStart(2, '0') : '');
  }
  function correctStoredFinishTimes() {
    const fins = loadFinishes();
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    let n = 0;
    regs.forEach((r, i) => {
      const k = participantKey(r, i);
      const rec = fins[k];
      if (!rec || !rec.time) return;
      const next = tidyClock(rec.time, r.distance);
      if (next && next !== rec.time) {
        rec.time = next;
        rec.updatedAt = new Date().toISOString();
        n += 1;
      }
    });
    if (n) {
      saveFinishes(fins);
      if (getSyncToken()) livePush({ finishes: fins }).catch(() => {});
    }
    try { resolveEnles2002(); } catch (e) {}
    return n;
  }
  function resolveEnles2002() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    const bibs = loadBibs();
    const fins = loadFinishes();
    const hits = [];
    regs.forEach((r, i) => {
      const k = participantKey(r, i);
      const bib = String((bibs[k] && bibs[k].number) || r.bib || '');
      if (bib === '2002' || String(r.fullName || '').toLowerCase().indexOf('enles ngunde') >= 0) {
        hits.push({ k: k, i: i, time: (fins[k] && fins[k].time) || '' });
      }
    });
    if (hits.length < 2) return;
    const keep = hits.find((h) => String(h.time).indexOf('1:19:35') >= 0) || hits[0];
    let changed = false;
    hits.forEach((h) => {
      if (h.k === keep.k) {
        fins[h.k] = Object.assign({}, fins[h.k] || {}, { status: 'finished', time: '1:19:35.24', updatedAt: new Date().toISOString() });
      } else {
        fins[h.k] = Object.assign({}, fins[h.k] || {}, { status: 'dns', time: '', updatedAt: new Date().toISOString() });
      }
      changed = true;
    });
    if (changed) {
      saveFinishes(fins);
      if (getSyncToken()) livePush({ finishes: fins }).catch(() => {});
    }
  }

  function buildResultRows() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    const fins = loadFinishes();
    const bibs = loadBibs();
    return regs.map((r, i) => {
      const k = participantKey(r, i);
      const fin = fins[k] || {};
      return {
        name: r.fullName || '',
        distance: normalizeDistanceCode(r.distance),
        gender: genderNorm(r.gender),
        genderLabel: genderLabel(r.gender),
        bib: (bibs[k] && bibs[k].number) || '',
        status: fin.status || 'on_course',
        time: tidyClock(fin.time || '', r.distance) || (fin.time || ''),
        sort: (fin.status === 'finished' || fin.status === 'finish') ? parseRaceTime(fin.time, r.distance) : (fin.status === 'dnf' || fin.status === 'dns' ? 8e15 : 9e15)
      };
    });
  }

  function renderChairReport() {
    const box = $('#ctrl-live-report') || $('#report-root');
    if (!box) return;
    let rows = [];
    try { rows = JSON.parse(localStorage.getItem('bt42_survey_responses') || '[]'); } catch { rows = []; }
    const live = rows.filter((r) => !r.pretest);
    const pre = rows.filter((r) => r.pretest);
    const finalised = Date.now() >= Date.parse('2026-10-04T23:59:59+02:00');
    const labels = { participant: 'Athletes', volunteer: 'Volunteers', committee: 'Committee', media: 'Media', public: 'Public' };
    const groups = {};
    Object.keys(labels).forEach((k) => { groups[k] = live.filter((r) => String(r.audience) === k); });
    function avgScores(list) {
      const nums = [];
      list.forEach((r) => {
        Object.keys(r.answers || {}).forEach((qid) => {
          const v = Number((r.answers || {})[qid]);
          if (v >= 1 && v <= 5) nums.push(v);
        });
      });
      if (!nums.length) return null;
      return nums.reduce((a, b) => a + b, 0) / nums.length;
    }
    function comments(list) {
      return list.map((r) => String(r.comment || '').trim()).filter(Boolean);
    }
    const overall = avgScores(live);
    let html = '';
    html += '<p><button type="button" class="btn-mini" id="report-dl-csv">Download survey CSV</button> <button type="button" class="btn-mini" id="report-dl-json">Download survey JSON</button></p>';
    html += '<div class="notice"><strong>' + (finalised ? 'FINAL MANAGEMENT REPORT' : 'LIVE MANAGEMENT REPORT') + '</strong> — BT42.195km Race post-event survey.<br>';
    html += 'Window: 27 September 12:00 CAT → <strong>4 October 2026 23:59 CAT</strong>. ';
    html += 'Counted responses: <strong>' + live.length + '</strong>' + (pre.length ? ' · ' + pre.length + ' chair pretests excluded' : '') + '.</div>';
    html += '<h3>1. Executive summary</h3>';
    if (!live.length) {
      html += '<p>No public survey returns are in the shared store yet. Invite athletes and volunteers from the Survey tab. This page will fill as forms arrive and lock on 4 October.</p>';
    } else {
      html += '<p>Overall satisfaction across scored items is <strong>' + (overall ? overall.toFixed(2) + ' / 5' : 'not yet scored') + '</strong> from ' + live.length + ' respondents. ';
      html += 'Strongest return so far: ' + Object.keys(labels).map((k) => labels[k] + ' ' + groups[k].length).join(', ') + '.</p>';
    }
    html += '<h3>2. Response mix</h3>';
    html += '<div class="table-wrap"><table class="ctrl-table"><thead><tr><th>Audience</th><th>Returns</th><th>Share</th><th>Mean score / 5</th></tr></thead><tbody>';
    Object.keys(labels).forEach((k) => {
      const list = groups[k];
      const a = avgScores(list);
      const share = live.length ? Math.round(100 * list.length / live.length) + '%' : '—';
      html += '<tr><td>' + labels[k] + '</td><td>' + list.length + '</td><td>' + share + '</td><td>' + (a ? a.toFixed(2) : '—') + '</td></tr>';
    });
    html += '</tbody></table></div>';
    html += '<div style="display:flex;flex-direction:column;gap:8px;max-width:640px;margin:0.8rem 0">';
    const maxN = Math.max.apply(null, [1].concat(Object.keys(labels).map(function (k) { return groups[k].length; })));
    Object.keys(labels).forEach(function (k) {
      const n = groups[k].length;
      const pct = Math.round(100 * n / maxN);
      html += '<div><div class="form-note">' + labels[k] + ' — ' + n + ' returns</div><div style="background:#e8eef3;border-radius:6px;height:16px;overflow:hidden"><div style="width:' + pct + '%;height:100%;background:#1a5276"></div></div></div>';
    });
    html += '</div>';
    html += '<div style="display:flex;align-items:flex-end;gap:14px;height:150px;margin:1rem 0">';
    Object.keys(labels).forEach(function (k) {
      const a = avgScores(groups[k]);
      const hgt = a ? Math.round((a / 5) * 120) : 4;
      html += '<div style="text-align:center;width:70px"><div style="height:120px;display:flex;align-items:flex-end;justify-content:center"><div style="width:34px;height:' + hgt + 'px;background:#27ae60;border-radius:4px 4px 0 0"></div></div><div class="form-note">' + labels[k].slice(0, 8) + '<br>' + (a ? a.toFixed(1) : '—') + '</div></div>';
    });
    html += '</div>';
    html += '<p class="form-note">Bars = volume. Columns = mean score / 5. Comments in section 4 are the qualitative layer.</p>';
    html += '<h3>3. Scorecard by audience</h3>';
    Object.keys(labels).forEach((k) => {
      const list = groups[k];
      html += '<h4>' + labels[k] + ' (' + list.length + ')</h4>';
      if (!list.length) { html += '<p class="form-note">No returns yet.</p>'; return; }
      const bag = {};
      list.forEach((r) => {
        Object.keys(r.answers || {}).forEach((qid) => {
          const raw = String((r.answers || {})[qid] || '').trim();
          if (!raw) return;
          if (!bag[qid]) bag[qid] = { nums: [], text: {} };
          if (/^[1-5]$/.test(raw)) bag[qid].nums.push(Number(raw));
          else bag[qid].text[raw] = (bag[qid].text[raw] || 0) + 1;
        });
      });
      html += '<div class="table-wrap"><table class="ctrl-table"><thead><tr><th>Item</th><th>Finding</th></tr></thead><tbody>';
      Object.keys(bag).forEach((qid) => {
        const b = bag[qid];
        let finding = '';
        if (b.nums.length) {
          const m = b.nums.reduce((a, c) => a + c, 0) / b.nums.length;
          finding = 'Mean ' + m.toFixed(2) + ' / 5 (' + b.nums.length + ' scores)';
        }
        const texts = Object.keys(b.text);
        if (texts.length) finding += (finding ? ' · ' : '') + texts.slice(0, 6).map((t) => escapeHtml(t.slice(0, 90)) + ' (' + b.text[t] + ')').join('; ');
        html += '<tr><td>' + escapeHtml(qid) + '</td><td>' + finding + '</td></tr>';
      });
      html += '</tbody></table></div>';
    });
    html += '<h3>4. Free-text comments</h3>';
    const notes = comments(live);
    if (!notes.length) html += '<p class="form-note">No written comments yet.</p>';
    else {
      html += '<ul>';
      notes.slice(0, 40).forEach((c) => { html += '<li>' + escapeHtml(c.slice(0, 400)) + '</li>'; });
      html += '</ul>';
    }
    html += '<h3>5. Chair actions before 4 October</h3><ul>';
    html += '<li>Push remaining survey invites to athletes and volunteers who have email.</li>';
    html += '<li>Keep this tab as the working brief; scores update when new forms sync.</li>';
    html += '<li>On 4 October 23:59 CAT this heading switches to FINAL MANAGEMENT REPORT — export or print then.</li>';
    html += '<li>Race clocks and positions stay on <strong>Live results</strong>, not here.</li></ul>';
    html += '<p class="form-note">Drawn ' + new Date().toLocaleString() + ' from the Control Room survey store.</p>';
    box.innerHTML = html;
    const c = box.querySelector('#report-dl-csv');
    const j = box.querySelector('#report-dl-json');
    if (c) c.onclick = () => downloadSurveyExport('csv');
    if (j) j.onclick = () => downloadSurveyExport('json');
  }

  function renderLiveResults() {
    const box = $('#ctrl-live-results');
    if (!box) return;
    try { correctStoredFinishTimes(); } catch (e) {}
    const rows = buildResultRows();
    const groups = [
      { id: '42.195', title: '42.195 km Marathon' },
      { id: '10', title: '10 km' },
      { id: '5', title: '5 km Fun Run' }
    ];
    let html = '<p class="form-note">Men and women ranked separately in each race. Mark gender on Participants. Board updates when you mark Finish.</p>';
    groups.forEach((g) => {
      const list = rows.filter((r) => r.distance === g.id);
      const bands = [
        { id: 'm', title: 'Men' },
        { id: 'f', title: 'Women' },
        { id: 'u', title: 'Gender not set' }
      ];
      html += '<h4>' + g.title + '</h4>';
      bands.forEach((b) => {
        const sub = list.filter((r) => {
          const gcode = r.gender === 'm' || r.gender === 'f' ? r.gender : 'u';
          return gcode === b.id;
        }).sort((a, c) => a.sort - c.sort);
        if (!sub.length) return;
        const fin = sub.filter((r) => r.status === 'finished').length;
        html += '<h5 style="margin:0.6rem 0 0.25rem">' + b.title + ' — ' + fin + ' finished / ' + sub.length + '</h5>';
        html += '<div class="table-wrap"><table class="ctrl-table"><thead><tr><th>Pos</th><th>Bib</th><th>Name</th><th>Time</th><th>Status</th></tr></thead><tbody>';
        let pos = 0;
        sub.forEach((r) => {
          if (r.status === 'finished') pos += 1;
          html += '<tr><td>' + (r.status === 'finished' ? pos : '—') + '</td><td>' + escapeHtml(String(r.bib || '—')) + '</td><td>' + escapeHtml(r.name) + '</td><td>' + escapeHtml(r.status === 'finished' ? formatClock(r.sort, g.id) : (r.time || '—')) + '</td><td>' + escapeHtml(r.status) + '</td></tr>';
        });
        html += '</tbody></table></div>';
      });
    });
    box.innerHTML = html;
  }

  function collectSurveyInviteList() {
    let regs = [];
    try { regs = JSON.parse(localStorage.getItem('bt42_registrations') || '[]'); } catch { regs = []; }
    const vols = loadVolunteers();
    const seen = {};
    const out = [];
    function add(email, name, audience) {
      const e = String(email || '').trim().toLowerCase();
      if (!e || e.indexOf('@') < 0 || seen[e]) return;
      seen[e] = true;
      out.push({ email: e, fullName: name || 'Friend of BT42', audience: audience || 'public' });
    }
    regs.forEach((r) => add(r.email || r.teamContactEmail, r.fullName || r.teamName, 'participant'));
    vols.forEach((v) => add(v.email, v.fullName, 'volunteer'));
    return out;
  }
  async function sendSurveyInvites(opts) {
    let list = collectSurveyInviteList();
    if (opts && opts.onlyEmail) {
      list = [{ email: opts.onlyEmail, fullName: 'Chifundo Tenthani', audience: 'chair-sample' }];
    }
    if (!list.length) { alert('No athlete or volunteer emails on file.'); return { ok: 0, fail: 0 }; }
    const link = (location.origin || 'https://btrace.netlify.app') + '/#survey';
    let ok = 0, fail = 0;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const html = '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto">' +
        '<h2 style="color:#145a32">Please complete the BT42.195km Race survey</h2>' +
        '<p>Dear ' + String(p.fullName || '').replace(/</g, '') + ',</p>' +
        '<p>Thank you for being part of the BT42.195km Race on Sunday 27 September 2026. We need your honest view of the day.</p>' +
        '<p><a href="' + link + '" style="display:inline-block;background:#145a32;color:#fff;padding:10px 16px;text-decoration:none;border-radius:6px;font-weight:700">Complete the survey</a></p>' +
        '<p>It takes a few minutes. Link: ' + link + '</p>' +
        '<p>— Organising Committee</p></div>';
      const j = await sendAthleteEmail({
        type: 'survey_invite',
        forceSend: true,
        to: p.email,
        email: p.email,
        fullName: p.fullName,
        subject: 'BT42.195km Race — please complete the survey',
        html: html,
        raceDate: '27 September 2026'
      });
      if (j && j.ok && !j.skipped) ok++; else fail++;
    }
    const sc = loadSiteContent();
    sc.surveyInvitesSent = new Date().toISOString();
    sc.surveyInvitesCount = ok;
    saveSiteContent(sc);
    if (getSyncToken()) livePush({ siteContent: sc }).catch(() => {});
    if (!opts || !opts.silent) alert('Survey invites sent: ' + ok + '. Not sent: ' + fail + '.');
    return { ok, fail };
  }
  function maybeAutoSendSurveyInvites() {
    if (!isChair && !currentUser) return;
    if (Date.now() < Date.parse('2026-09-27T12:00:00+02:00')) return;
    const sc = loadSiteContent();
    if (sc.surveyInvitesSent) return;
    sendSurveyInvites({ silent: true }).then((r) => {
      if (r && r.ok) console.info('Survey invites auto-sent', r);
    }).catch(() => {});
  }

  function renderSurveyPreview() {
    const box = $('#ctrl-survey-preview');
    if (!box) return;
    maybeAutoSendSurveyInvites();
    if (!isChair) {
      box.innerHTML = '<p class="form-note">Survey questions and live totals. Pretest form is Chair only.</p>' +
        (currentUser ? '<p><button type="button" class="btn" id="survey-send-invites">Send survey to collected emails</button></p>' : '');
      const b = $('#survey-send-invites');
      if (b) b.onclick = () => sendSurveyInvites();
      return;
    }
    box.innerHTML = '<p><a class="btn btn-primary" href="#survey">Open public survey page (respondent view)</a> ' +
      '<button type="button" class="btn" id="survey-send-invites">Send survey to all athlete + volunteer emails</button> ' +
      '<button type="button" class="btn" id="survey-send-sample">Send sample to ctenthani@gmail.com</button></p>' +
      '<p class="form-note">Invites go automatically after 12:00 on race day the first time Control Room is opened, and can be sent again from this button.</p>' +
      '<div id="chair-survey-pretest"></div>';
    const sendBtn = $('#survey-send-invites');
    if (sendBtn) sendBtn.onclick = () => sendSurveyInvites();
    const sampleBtn = $('#survey-send-sample');
    if (sampleBtn) sampleBtn.onclick = () => sendSurveyInvites({ onlyEmail: 'ctenthani@gmail.com' });
    const mount = $('#chair-survey-pretest');
    if (window.BT42_renderSurvey && mount) {
      window.BT42_renderSurvey(mount, {
        pretest: true,
        formId: 'chairSurveyForm',
        thanksId: 'chairSurveyThanks',
        audId: 'chairSurveyAudience',
        fieldsId: 'chairSurveyFields'
      });
    }
  }

  function loadSurveyRows() {
    try { return JSON.parse(localStorage.getItem('bt42_survey_responses') || '[]'); } catch { return []; }
  }
  function csvEscape(v) {
    const s = String(v == null ? '' : v);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  function downloadSurveyExport(fmt) {
    const rows = loadSurveyRows();
    if (!rows.length) { alert('No survey responses stored on this machine yet. Open Survey after a pull from the shared store.'); return; }
    const qids = [];
    const seen = {};
    rows.forEach((r) => {
      Object.keys(r.answers || {}).forEach((qid) => {
        if (!seen[qid]) { seen[qid] = true; qids.push(qid); }
      });
    });
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    if (fmt === 'json') {
      const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'BT42-survey-' + stamp + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
      return;
    }
    const header = ['id', 'audience', 'pretest', 'submittedAt', 'comment'].concat(qids);
    const lines = [header.map(csvEscape).join(',')];
    rows.forEach((r) => {
      const ans = r.answers || {};
      const line = [r.id || '', r.audience || '', r.pretest ? 'yes' : 'no', r.submittedAt || '', r.comment || ''].concat(qids.map((q) => ans[q] || ''));
      lines.push(line.map(csvEscape).join(','));
    });
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'BT42-survey-' + stamp + '.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }
  function renderSurveyResults() {
    const box = $('#ctrl-survey-results');
    if (!box) return;
    let rows = loadSurveyRows();
    const labels = { participant: 'Participants', volunteer: 'Volunteers', committee: 'Committee', media: 'Media', public: 'Public' };
    const live = rows.filter((r) => !r.pretest);
    const pre = rows.filter((r) => r.pretest);
    const groups = {};
    Object.keys(labels).forEach((k) => { groups[k] = live.filter((r) => r.audience === k); });
    let html = '<p><button type="button" class="btn-mini" id="survey-dl-csv">Download CSV</button> <button type="button" class="btn-mini" id="survey-dl-json">Download JSON</button></p>';
    html += '<p><strong>' + live.length + '</strong> race-day responses · <strong>' + pre.length + '</strong> chair pretests (not counted in averages below).</p>';
    Object.keys(labels).forEach((k) => {
      const list = groups[k];
      html += '<h4 style="margin:1rem 0 0.35rem">' + labels[k] + ' — ' + list.length + '</h4>';
      if (!list.length) {
        html += '<p class="form-note">No responses yet.</p>';
        return;
      }
      const keys = {};
      list.forEach((r) => {
        Object.keys(r.answers || {}).forEach((qid) => {
          const val = String((r.answers || {})[qid] || '').trim();
          if (!val) return;
          if (!keys[qid]) keys[qid] = {};
          keys[qid][val] = (keys[qid][val] || 0) + 1;
        });
      });
      html += '<div class="table-wrap"><table class="ctrl-table"><thead><tr><th>Question</th><th>Summary</th></tr></thead><tbody>';
      Object.keys(keys).forEach((qid) => {
        const counts = keys[qid];
        const nums = Object.keys(counts).filter((v) => /^\d+$/.test(v)).map(Number);
        let summary;
        if (nums.length) {
          let tot = 0, n = 0;
          nums.forEach((v) => { tot += v * counts[String(v)]; n += counts[String(v)]; });
          summary = 'Average ' + (n ? (tot / n).toFixed(1) : '—') + ' / 5 · ' + Object.keys(counts).map((v) => v + ': ' + counts[v]).join(', ');
        } else {
          summary = Object.keys(counts).map((v) => escapeHtml(v.slice(0, 80)) + ' (' + counts[v] + ')').join('<br>');
        }
        html += '<tr><td>' + escapeHtml(qid) + '</td><td>' + summary + '</td></tr>';
      });
      html += '</tbody></table></div>';
    });
    box.innerHTML = html;
    const csvBtn = box.querySelector('#survey-dl-csv');
    const jsonBtn = box.querySelector('#survey-dl-json');
    if (csvBtn) csvBtn.onclick = () => downloadSurveyExport('csv');
    if (jsonBtn) jsonBtn.onclick = () => downloadSurveyExport('json');
  }

  function renderAll() {
    const steps = [
      renderDashboard, renderChecklist, renderMeetings, renderSponsors,
      renderBudget, renderRunsheet, renderRoles, renderTargets, renderSyncBar,
      renderParticipants, renderVolunteersAdmin, renderAttendance, renderDeadlines,
      renderSurveyPreview, renderSurveyResults, renderLiveResults, renderNotes
    ];
    steps.forEach((fn) => { try { fn(); } catch (e) { console.warn('render step', fn && fn.name, e); } });
    try { if (isChair) renderChairNotes(); } catch (e) {}
    try { renderApprovals(); } catch (e) {}
    try { renderStaffAdmin(); } catch (e) {}
    try { if (isChair) renderChairReport(); } catch (e) {}
    try { if (isChair) renderSiteContentAdmin(); } catch (e) {}
    try { applySiteContentToPublic(); } catch (e) {}
    try { seedChinulaSignature(); } catch (e) {}
    try { initControlTabs(); } catch (e) {}
    try { applyRoleUI(); } catch (e) {}
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && getSyncToken()) livePullSilent();
    });
    // Auto-pull if token present
    if (getSyncToken()) {
      pullSharedState().then(r => {
        if (r.ok) {
          renderParticipants();
          renderVolunteersAdmin();
          renderAttendance();
          renderDashboard();
        }
      }).catch(() => {});
    }
  }

  // ---------- Public API for main app ----------
  window.BT42Control = {
    init() {
      const form = $('#control-pin-form');
      if (form) {
        form.removeEventListener('submit', tryUnlock);
        form.addEventListener('submit', tryUnlock);
      }
      const logoutBtn = $('#ctrl-logout');
      if (logoutBtn) logoutBtn.onclick = logoutControl;

      if (unlocked) {
        unlock(isChair ? 'chair' : 'committee', currentUser || (isChair ? 'chair' : 'committee'), perms);
      } else {
        showGate();
      }
    },
    unlock,
    logout: logoutControl,
    renderAll
  };
})();
