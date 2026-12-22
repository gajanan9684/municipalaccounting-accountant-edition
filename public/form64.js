// Prescribed Form No. 64 / नमुना क्रमांक ६४ — Payment Voucher for Works and Supplies
// Wording transcribed directly from the older Municipalaccounting edition (form64-text.cjs).
window.FORM64_LABELS = {
  en: {
    form: 'Form No. 64', rule: '(See Rule No. 147 to 156, 181, 208, 270, 467, 475)', title: 'Payment Voucher for Works and Supplies',
    partA: 'Part A', department: 'Name of the Department', date: 'Date', inward: 'Inward bill No.', payee: 'Name of the payee', workOrder: 'Work order No.', billDetails: 'Bill details', First: 'First', Running: 'Running', Final: 'Final',
    partB: 'Part B', items: ['Sr. No.', 'Particulars of work / description', 'Qty.', 'Rate', 'Unit', 'Account code', 'Amount Rs.'], gross: 'Gross Amount Payable Rs.', deductions: 'Deductions and recoveries', deductionHeads: ['Particulars', 'Account code', 'Amount Rs.'], basis: 'Legal / contract basis and calculation', total: 'Total', deductionTotal: 'Total Deductions and Recoveries', net: 'Net Amount Payable Rs.', words: 'Net amount payable (in words)', figures: 'Amount (in figures) Rs.', rounding: 'Net rounding adjustment Rs.', none: 'Nil',
    partC: 'Part C', budget: 'Budget provision', budgetCode: 'Budget Code', prior: 'Bills paid till now', current: 'Current bill amount Rs.', totalExpense: 'Total expenditure including this bill', balance: 'Balance', measurement: 'Ref. No. of Measurement book / Book No.', stock: 'Ref. No. of Stock book / Book No.', claim: 'I have examined the claim and found it correct.', quality: 'Certified that the rates and quantities shown in this bill are correct and materials, articles received are as per the specification and of good quality and in good working condition.', passed: 'Passed for payment for Rs.', hod: 'Head of the Department', hodDetail: '(Signature & Designation)',
    audit: 'Submitted to Internal Auditor', auditCert: 'I hereby certify that all the details entered in this voucher are correct.', verified: 'Verified and found correct.', auditor: 'Internal Auditor', auditorDetail: '(Signature & Designation)',
    accounts: 'Submitted to Accounts Department for verification', register: 'Ref. No. of register of bills received Sr. No.', paidMode: 'Paid by Cash / Cheque', accountSignature: 'Head of Accounts', accountDetail: '(Signature & Designation)',
    chief: 'Submitted to the Chief Officer for final sanction', sanction: 'The sum of Rs. (in words)', sanctionEnd: 'As shown in the bill is sanctioned.', pay: 'Pay Rs.', inWords: '(in words)', inFigures: '(in figures)', chiefSignature: 'Chief Officer',
    books: 'Resubmitted to Accounts department for making entry in Books of Accounts', bookCert: 'I hereby certify that the entry for the amount payable has been taken in the books of Accounts vide Journal voucher No.',
    cash: 'Submitted to the Head of Cash', voucherNo: 'Voucher No.', paidBy: 'Paid by Cash / Cheque No.', dated: 'Dated', entered: 'and entered in the Cash Book / Bank Book', cashier: 'Cashier', cashierDetail: '(Signature & Designation)', council: 'Name of the Municipal Council', received: 'Received payment of Rs.', amount: 'Amount Rs.', stamp: 'Stamp', receiver: 'Receiver',
    notes: 'Note', noteList: ['The payment voucher shall be numbered by Head of Cash.', 'At the time of making payment voucher for first bill, running bill and the final bill procedures prescribed in Rule 143 shall be complied with.', 'Details of quantity, rates, units in part B above shall be entered wherever applicable.'],
    netNote: 'Only the net amount is rounded to whole rupees. Gross amounts and individual deductions retain paise.',
    delegation: 'Delegated final-sanction authority',
    reference: 'Form 64 Ref'
  },
  mr: {
    form: 'नमुना क्रमांक ६४', rule: '(नियम क्रमांक १४७ ते १५६, १८१, २०८, २७०, ४६७, ४७५ पहा)', title: 'कामे आणि पुरवठा यांकरिता प्रदान प्रमाणक',
    partA: 'भाग क', department: 'विभागाचे नाव', date: 'दिनांक', inward: 'आवक देयक क्रमांक', payee: 'अदात्याचे नाव', workOrder: 'कार्यादेश क्रमांक', billDetails: 'देयक तपशील', First: 'प्रथम', Running: 'चालू', Final: 'अंतिम',
    partB: 'भाग ख', items: ['अ.क्र.', 'कामाचा तपशील / वर्णन', 'संख्या', 'दर', 'युनिट', 'लेखा संकेतांक', 'रक्कम रुपये'], gross: 'स्थूल देय रक्कम रुपये', deductions: 'वजाती आणि वसुली', deductionHeads: ['तपशील', 'लेखा संकेतांक', 'रक्कम रुपये'], basis: 'कायदेशीर / कराराचा आधार आणि गणना', total: 'एकूण', deductionTotal: 'एकूण वजाती व वसुली', net: 'निव्वळ देय रक्कम रुपये', words: 'निव्वळ देय रक्कम रु. (अक्षरात)', figures: 'रक्कम (अंकात) रु.', rounding: 'निव्वळ रकमेचा पूर्णांक समायोजन रु.', none: 'निरंक',
    partC: 'भाग ग', budget: 'अर्थसंकल्पीय तरतूद', budgetCode: 'अर्थसंकल्पीय संकेतांक', prior: 'आतापर्यंत देण्यात आलेली देयके', current: 'चालू देय रक्कम', totalExpense: 'या देयकासह एकूण खर्च', balance: 'शिल्लक', measurement: 'मोजमाप पुस्तकाचा संदर्भ क्रमांक / पुस्तक क्रमांक', stock: 'साठा पुस्तकाचा संदर्भ क्रमांक / पुस्तक क्रमांक', claim: 'मी मागणीची तपासणी केली ती अचूक असल्याचे आढळून आले आहे.', quality: 'प्रमाणित करतो की, या देयकामध्ये दर्शविलेले दर आणि संख्या अचूक आहेत आणि प्राप्त झालेले साहित्य, वस्तू विनिर्देशानुसार आहेत आणि चांगल्या दर्जाचे आहेत आणि चांगल्या स्थितीत आहेत.', passed: 'याकरिता प्रदान संमत केले. रु.', hod: 'विभाग प्रमुख', hodDetail: '(सही व पदनाम)',
    audit: 'अंतर्गत लेखापरीक्षकाकडे सादर करण्यात आले.', auditCert: 'मी याद्वारे प्रमाणित करतो की, या प्रमाणकामध्ये नोंद केलेले सर्व तपशील अचूक आहेत.', verified: 'पडताळणी केली आणि अचूक असल्याचे आढळून आले.', auditor: 'अंतर्गत लेखापरीक्षक', auditorDetail: '(सही व पदनाम)',
    accounts: 'लेखा विभागाकडे पडताळणीकरिता सादर करण्यात आले.', register: 'प्राप्त देयक नोंदवही संदर्भ क्रमांक अनुक्रमांक', paidMode: 'रोखीने / धनादेशाद्वारे', accountSignature: 'लेखाप्रमुख', accountDetail: '(सही व पदनाम)',
    chief: 'अंतिम मंजुरीकरिता मुख्याधिकाऱ्याकडे सादर करण्यात आले.', sanction: 'देयकामध्ये दर्शविल्याप्रमाणे रक्कम रुपये (अक्षरात)', sanctionEnd: 'मंजूर करण्यात येत आहे.', pay: 'प्रदान करावे. रु.', inWords: '(अक्षरात)', inFigures: '(अंकात)', chiefSignature: 'मुख्याधिकारी',
    books: 'लेखापुस्तकामध्ये नोंद घेण्याकरिता लेखा विभागाकडे पुन्हा सादर करण्यात आले.', bookCert: 'मी याद्वारे प्रमाणित करतो की, देय असणाऱ्या रकमेची नोंद जर्नल प्रमाणक क्रमांक',
    cash: 'रोख प्रमुखाकडे सादर करण्यात आले.', voucherNo: 'प्रमाणक क्रमांक', paidBy: 'रोखीने / धनादेश क्रमांक', dated: 'दिनांक', entered: 'रोजी दिले आणि रोकडवही / बँक पुस्तक यामध्ये नोंद केली.', cashier: 'रोखपाल', cashierDetail: '(सही व पदनाम)', council: 'नगरपरिषदेचे नाव', received: 'ये प्रदान प्राप्त झाले. रु.', amount: 'रक्कम रु.', stamp: 'मुद्रांक', receiver: 'प्राप्तकर्ता',
    notes: 'टीप', noteList: ['प्रदान प्रमाणकांना रोख प्रमुखांकडून क्रमांक देण्यात येईल.', 'प्रथम देयक, चालू देयक आणि अंतिम देयक यांकरिता प्रदान प्रमाणक तयार करतेवेळी, नियम १४३ मध्ये विहित केलेल्या कार्यपद्धतीचे अनुपालन करण्यात येईल.', 'वरील भाग ख मधील संख्या, दर, युनिट यांचे तपशील जेव्हा जेव्हा लागू होतील तेव्हा तेव्हा त्यांची नोंद करण्यात येईल.'],
    netNote: 'फक्त निव्वळ देय रक्कम पूर्ण रुपयांत केली आहे. स्थूल रक्कम आणि प्रत्येक वजातीची रक्कम पैशांत कायम आहे.',
    delegation: 'प्रत्यायोजित अंतिम मंजुरीचे प्राधिकार',
    reference: 'नमुना ६४ संदर्भ'
  }
};

const _enSmall = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const _enTens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
const _mrSmall = 'शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एकावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एकाहत्तर बहात्तर त्र्याहत्तर चौऱ्याहत्तर पंच्याहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्याण्णव'.split(' ');

window.form64NumberWords = function(n, lang = 'en') {
  n = Math.floor(Math.abs(Number(n) || 0));
  const mr = lang === 'mr';
  if (mr && n < 100) return _mrSmall[n];
  if (mr && n < 1000) return n === 100 ? 'शंभर' : window.form64NumberWords(Math.floor(n / 100), 'mr') + 'शे' + (n % 100 ? ' ' + window.form64NumberWords(n % 100, 'mr') : '');
  if (n < 20) return _enSmall[n];
  if (n < 100) return _enTens[Math.floor(n / 10)] + (n % 10 ? ' ' + _enSmall[n % 10] : '');
  for (const [div, en, mrLabel] of [[10000000, 'Crore', 'कोटी'], [100000, 'Lakh', 'लाख'], [1000, 'Thousand', 'हजार'], [100, 'Hundred', 'शे']]) {
    if (n >= div) return window.form64NumberWords(Math.floor(n / div), lang) + ' ' + (mr ? mrLabel : en) + (n % div ? ' ' + window.form64NumberWords(n % div, lang) : '');
  }
  return '';
};

window.form64AmountInWords = function(paiseVal, lang = 'en') {
  const n = Math.max(0, Math.round(Number(paiseVal) || 0));
  const rupees = Math.floor(n / 100), p = n % 100;
  return lang === 'mr'
    ? 'रुपये ' + window.form64NumberWords(rupees, 'mr') + (p ? ' आणि पैसे ' + window.form64NumberWords(p, 'mr') : '') + ' फक्त'
    : 'Rupees ' + window.form64NumberWords(rupees, 'en') + (p ? ' and ' + window.form64NumberWords(p, 'en') + ' Paise' : '') + ' Only';
};

window.renderForm64Doc = function(v, council, lang = 'en', blank = false) {
  const t = window.FORM64_LABELS[lang] || window.FORM64_LABELS.en;
  const mr = lang === 'mr';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => blank ? '—' : (Number(n || 0) / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const wds = n => blank ? '________________________________________' : window.form64AmountInWords(n, lang);
  const lineRows = blank
    ? Array.from({ length: 4 }, () => `<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')
    : (v.lines || []).map((l, i) => `<tr><td class="f64-c">${i + 1}</td><td>${esc(l.description)}</td><td class="f64-num">${esc(l.qty)}</td><td class="f64-num">${fmt(l.rate)}</td><td class="f64-c">${esc(l.unit)}</td><td class="f64-code">${esc(l.code)}</td><td class="f64-num">${fmt(l.amount)}</td></tr>`).join('');
  const dedRows = blank
    ? Array.from({ length: 4 }, () => `<tr><td>&nbsp;</td><td></td><td></td></tr>`).join('')
    : ((v.deductions || []).length
      ? v.deductions.map(d => `<tr><td>${esc(d.name)}<div class="f64-sub">${esc(t.basis)}: ${esc(d.basis || '—')}</div></td><td class="f64-code">${esc(d.code)}</td><td class="f64-num">${fmt(d.amount)}</td></tr>`).join('')
      : `<tr><td>${esc(t.none)}</td><td class="f64-c">—</td><td class="f64-num">0.00</td></tr>`);
  const budgetAmt = blank ? 0 : Number(v.budgetProvision || 0);
  const prior = blank ? 0 : Number(v.priorBills || 0);
  const gross = blank ? 0 : Number(v.gross || 0);
  const ded = blank ? 0 : Number(v.totalDeductions || 0);
  const rounding = blank ? 0 : Number(v.rounding || 0);
  const net = blank ? 0 : Number(v.net || 0);
  const paidRef = blank ? '________________' : (v.entryMode === 'Payment' ? (v.payMode + (v.cheque ? ' No. ' + v.cheque : '')) : 'Payable booked (Bill)');
  const sigLine = (label, detail) => `<div class="f64-sig"><div class="f64-sig-name">&nbsp;</div><div class="f64-sig-line">${esc(label)}</div>${detail ? `<small>${esc(detail)}</small>` : ''}</div>`;

  return `<article class="f64-doc">
    <div class="f64-head">
      <div class="f64-council">${esc(council || '________________')}</div>
      <div class="f64-no">${esc(t.form)}</div>
      <div class="f64-rule">${esc(t.rule)}</div>
      <div class="f64-title">${esc(t.title)}</div>
      ${blank ? '' : `<div class="f64-ref">${esc(t.reference)}: <strong>${esc(v.formNo)}</strong> · ${esc(t.voucherNo)}: <strong>${esc(v.voucherNumber || '—')}</strong> · ${esc(t.date)}: <strong>${esc(v.date)}</strong></div>`}
    </div>

    <div class="f64-sec">${esc(t.partA)}</div>
    <div class="f64-grid">
      <div><span>${esc(t.department)}:</span> <strong>${esc(blank ? '' : v.department)}</strong></div>
      <div><span>${esc(t.date)}:</span> <strong>${esc(blank ? '' : v.date)}</strong></div>
      <div><span>${esc(t.inward)}:</span> <strong>${esc(blank ? '' : v.inwardNo || '—')}</strong></div>
      <div><span>${esc(t.billDetails)}:</span> <strong>${esc(blank ? '' : (t[v.billKind] || v.billKind))}</strong></div>
      <div><span>${esc(t.payee)}:</span> <strong>${esc(blank ? '' : v.payee)}</strong></div>
      <div><span>${esc(t.workOrder)}:</span> <strong>${esc(blank ? '' : v.workOrder || '—')}</strong></div>
    </div>

    <div class="f64-sec">${esc(t.partB)}</div>
    <div class="f64-tblwrap"><table class="f64-tbl f64-items">
      <colgroup><col class="c-sr"><col class="c-desc"><col class="c-qty"><col class="c-rate"><col class="c-unit"><col class="c-code"><col class="c-amt"></colgroup>
      <thead><tr>${t.items.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${lineRows}</tbody>
      <tfoot><tr><td colspan="6" class="f64-num"><strong>${esc(t.gross)}</strong></td><td class="f64-num"><strong>${fmt(gross)}</strong></td></tr></tfoot>
    </table></div>

    <div class="f64-sec">${esc(t.deductions)}</div>
    <div class="f64-tblwrap"><table class="f64-tbl f64-deds">
      <colgroup><col class="c-ddesc"><col class="c-dcode"><col class="c-damt"></colgroup>
      <thead><tr>${t.deductionHeads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${dedRows}</tbody>
      <tfoot>
        <tr><td colspan="2" class="f64-num">${esc(t.deductionTotal)}</td><td class="f64-num">${fmt(ded)}</td></tr>
        ${rounding || blank ? `<tr><td colspan="2" class="f64-num">${esc(t.rounding)}</td><td class="f64-num">${blank ? '—' : ((rounding > 0 ? '+' : '') + fmt(rounding))}</td></tr>` : ''}
        <tr class="f64-net"><td colspan="2" class="f64-num"><strong>${esc(t.net)}</strong></td><td class="f64-num"><strong>${fmt(net)}</strong></td></tr>
      </tfoot>
    </table></div>
    <p class="f64-line"><strong>${esc(t.words)}:</strong> ${esc(wds(net))}</p>
    <p class="f64-line"><strong>${esc(t.figures)}:</strong> ₹${fmt(net)} <span class="f64-sub">(${esc(t.netNote)})</span></p>

    <div class="f64-sec">${esc(t.partC)}</div>
    <div class="f64-grid">
      <div><span>${esc(t.budget)}:</span> <strong>${budgetAmt ? '₹' + fmt(budgetAmt) : '—'}</strong></div>
      <div><span>${esc(t.totalExpense)}:</span> <strong>₹${fmt(prior + gross)}</strong></div>
      <div><span>${esc(t.budgetCode)}:</span> <strong class="f64-code">${esc(blank ? '' : v.mainCode)}</strong></div>
      <div><span>${esc(t.balance)}:</span> <strong>${budgetAmt ? '₹' + fmt(budgetAmt - prior - gross) : '—'}</strong></div>
      <div><span>${esc(t.prior)}:</span> <strong>₹${fmt(prior)}</strong></div>
      <div><span>${esc(t.measurement)}:</span> <strong>${esc(blank ? '' : v.measurement || '—')}</strong></div>
      <div><span>${esc(t.current)}:</span> <strong>₹${fmt(gross)}</strong></div>
      <div><span>${esc(t.stock)}:</span> <strong>${esc(blank ? '' : v.stock || '—')}</strong></div>
    </div>
    <p class="f64-cert">${esc(t.claim)}</p>
    <p class="f64-cert">${esc(t.quality)}</p>
    <p class="f64-line">${mr ? `रु. ${fmt(net)} ${t.inWords} ${wds(net)} याकरिता प्रदान संमत केले.` : `${esc(t.passed)} ${fmt(net)} ${esc(t.inWords)} ${esc(wds(net))}`}</p>
    ${sigLine(t.hod, t.hodDetail)}

    <div class="f64-sec">${esc(t.audit)}</div>
    <p class="f64-cert">${esc(t.auditCert)} ${esc(t.verified)}</p>
    ${sigLine(t.auditor, t.auditorDetail)}

    <div class="f64-sec">${esc(t.accounts)}</div>
    <div class="f64-grid">
      <div><span>${esc(t.register)}:</span> <strong>${esc(blank ? '________' : (v.inwardNo || v.formNo))}</strong></div>
      <div><span>${esc(t.paidMode)}:</span> <strong>${esc(paidRef)}</strong></div>
    </div>
    ${sigLine(t.accountSignature, t.accountDetail)}

    <div class="f64-sec">${esc(t.chief)}</div>
    <p class="f64-cert">${esc(t.sanction)}: <strong>${esc(wds(gross))}</strong> ${esc(t.sanctionEnd)}</p>
    <p class="f64-line">${esc(t.pay)} <strong>₹${fmt(net)}</strong> ${esc(t.inWords)}: <strong>${esc(wds(net))}</strong></p>
    ${!blank && v.delegation ? `<p class="f64-sub">${esc(t.delegation)}: ${esc(v.delegation)}</p>` : ''}
    ${sigLine(t.chiefSignature, '')}

    ${blank ? '' : `<div class="f64-sec">${esc(t.books)}</div>
    <p class="f64-cert">${esc(t.bookCert)} <strong>${esc(v.voucherNumber || '________')}</strong> ${esc(t.dated)} <strong>${esc(v.date)}</strong>${mr ? ' द्वारे लेखापुस्तकामध्ये घेण्यात आली.' : '.'}</p>
    ${sigLine(t.accountSignature, t.accountDetail)}`}

    <div class="f64-sec">${esc(t.cash)}</div>
    <div class="f64-grid">
      <div><span>${esc(t.voucherNo)}:</span> <strong>${esc(blank ? '________' : v.voucherNumber)}</strong></div>
      <div><span>${esc(t.date)}:</span> <strong>${esc(blank ? '________' : v.date)}</strong></div>
    </div>
    <p class="f64-cert">${esc(t.paidBy)} <strong>${esc(paidRef)}</strong> ${esc(t.dated)} <strong>${esc(blank ? '________' : v.date)}</strong> ${esc(t.entered)}</p>
    ${sigLine(t.cashier, t.cashierDetail)}

    <div class="f64-sec">${esc(t.council)} — ${esc(council || '')}</div>
    <p class="f64-cert">${mr ? `रु. ${wds(net)} चे प्रदान प्राप्त झाले.` : `${esc(t.received)} ${esc(wds(net))}`}</p>
    <p class="f64-line"><strong>${esc(t.amount)} ₹${fmt(net)}</strong></p>
    <div class="f64-stamp-row">
      <div class="f64-stamp">${esc(t.stamp)}</div>
      ${sigLine(t.receiver, '')}
    </div>

    <div class="f64-notes"><strong>${esc(t.notes)}:</strong><ol>${t.noteList.map(n => `<li>${esc(n)}</li>`).join('')}</ol></div>
  </article>`;
};
