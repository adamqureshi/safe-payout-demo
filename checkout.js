
(function(){
  // Utility
  const qs = (s, r) => (r||document).querySelector(s);
  const qsa = (s, r) => Array.from((r||document).querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const vehicle = {
    title: params.get('title') || '2023 Porsche Taycan',
    price: parseInt(params.get('price') || '64990', 10),
    vin: params.get('vin') || 'WP0ZZZ11ZKS123456',
    listingUrl: params.get('listingUrl') || ''
  };
  const deal = {
    vehicle,
    consumer: {},
    tradein: { has:false, estValue:0 },
    payment: { method: 'finance', depositMethod:'ach', depositPaid:false },
    delivery: { type:'pickup' },
    kyc: { dl:false }
  };
  const money = (n) => '$' + (Math.round(n).toLocaleString());

  // Populate header
  qs('#veh-title').textContent = vehicle.title;
  qs('#veh-price').textContent = money(vehicle.price);

  // Timer (20 min)
  let seconds = 20*60;
  const timerEl = qs('#timer');
  function tick(){
    const m = Math.floor(seconds/60).toString().padStart(2,'0');
    const s = (seconds%60).toString().padStart(2,'0');
    timerEl.textContent = 'Hold: ' + m + ':' + s;
    if(seconds>0) seconds--;
  }
  setInterval(tick, 1000); tick();

  // Progress interactions
  const stepItems = qsa('.step-item');
  const detailsEls = qsa('.accordion details');
  function setActive(step){
    stepItems.forEach(i=>{
      i.classList.toggle('active', i.getAttribute('data-step')==step);
    });
    detailsEls.forEach((d,idx)=>{
      d.open = (idx+1) == step;
    });
  }
  qsa('.next').forEach(btn=>btn.addEventListener('click', (e)=>{
    const next = parseInt(btn.getAttribute('data-next'),10);
    completeStep(next-1);
    setActive(next);
    window.scrollTo({top:0, behavior:'smooth'});
  }));
  stepItems.forEach(i=>i.addEventListener('click', ()=>{
    setActive(parseInt(i.getAttribute('data-step'),10));
  }));

  function completeStep(n){
    const item = qs('.step-item[data-step="'+n+'"]');
    if(item) item.classList.add('done');
  }

  // Step 2 Trade-in
  const tradeRadios = qsa('input[name="trade"]');
  const tradeForm = qs('#trade-form');
  tradeRadios.forEach(r=>r.addEventListener('change', ()=>{
    const has = qs('input[name="trade"]:checked').value === 'have';
    tradeForm.style.display = has ? 'block':'none';
    deal.tradein.has = has;
  }));
  qs('#trade-est').addEventListener('click', ()=>{
    const miles = parseInt(qs('#tmiles').value||'45000',10);
    const val = Math.max(500, vehicle.price * (0.15 + (Math.random()*0.1)) - (miles/50));
    deal.tradein.estValue = Math.round(val);
    const est = qs('#trade-estimate');
    est.style.display='block';
    est.innerHTML = '<strong>Estimated trade value:</strong> ' + money(deal.tradein.estValue) + ' (demo)';
  });

  // Step 3 Pay / finance
  const payRadios = qsa('input[name="pay"]');
  const financeBox = qs('#finance-box');
  const cashBox = qs('#cash-box');
  const preBox = qs('#pre-box');
  function syncPay(){
    const val = qs('input[name="pay"]:checked').value;
    deal.payment.method = val;
    financeBox.style.display = (val==='finance')?'block':'none';
    cashBox.style.display = (val==='cash')?'block':'none';
    preBox.style.display = (val==='preapproved')?'block':'none';
  }
  payRadios.forEach(r=>r.addEventListener('change', syncPay));
  syncPay();

  // finance calculator (very rough)
  function updateMonthly(){
    const price = vehicle.price - (deal.tradein.estValue||0);
    const dp = parseInt(qs('#down').value||'0',10);
    const princ = Math.max(0, price - dp);
    const apr = 0.129 - Math.random()*0.06; // demo range
    const months = 72;
    const r = apr/12;
    const pmt = (princ*r) / (1 - Math.pow(1+r, -months));
    qs('#monthly').textContent = money(pmt) + '/mo';
  }
  updateMonthly();
  qs('#down').addEventListener('input', updateMonthly);
  qs('#run-prequal').addEventListener('click', ()=>{
    qs('#prequal-status').textContent = 'Pre‑qualified! (simulated)';
  });

  // Step 4 delivery
  const delivRadios = qsa('input[name="deliv"]');
  const delivHome = qs('#deliv-home');
  delivRadios.forEach(r=>r.addEventListener('change', ()=>{
    const val = qs('input[name="deliv"]:checked').value;
    delivHome.style.display = (val==='home')?'block':'none';
    deal.delivery.type = val;
  }));

  // Step 6 summary
  function refreshSummary(){
    qs('#sum-veh').textContent = vehicle.title + ' ('+vehicle.vin+')';
    qs('#sum-price').textContent = money(vehicle.price);
    qs('#sum-trade').textContent = '-' + money(deal.tradein.estValue||0);
    const total = vehicle.price - (deal.tradein.estValue||0) + 1250;
    qs('#sum-total').textContent = money(total);
  }
  refreshSummary();

  // Deposit choice
  qsa('input[name="dep"]').forEach(r=>r.addEventListener('change', ()=>{
    deal.payment.depositMethod = qs('input[name="dep"]:checked').value;
  }));

  qs('#pay-deposit').addEventListener('click', ()=>{
    const dep = deal.payment.depositMethod;
    const payBox = qs('#pay-status');
    if(dep==='rtp'){
      payBox.style.display='block';
      payBox.textContent = 'RTP payment simulated: deposit confirmed instantly. You are all set!';
    }else if(dep==='ach'){
      payBox.style.display='block';
      payBox.textContent = 'ACH debit simulated: deposit initiated (may take 1‑2 days to settle).';
    }else{
      payBox.style.display='block';
      payBox.textContent = 'Card charge simulated: deposit authorized.';
    }
    completeStep(6);
  });

  // Export JSON
  qs('#export-json').addEventListener('click', ()=>{
    const data = Object.assign({}, deal);
    data.consumer.firstName = qs('#firstName').value;
    data.consumer.lastName = qs('#lastName').value;
    data.consumer.phone = qs('#phone').value;
    data.consumer.email = qs('#email').value;
    data.consumer.address = {
      line1: qs('#addr1').value, city: qs('#city').value, state: qs('#state').value, zip: qs('#zip').value
    };
    const blob = new Blob([JSON.stringify(data,null,2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'payout-application.json'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url), 2000);
  });

  // Close
  qs('#close-checkout').addEventListener('click', ()=>{
    parent && parent.postMessage('payout:close', '*');
  });

  // Step activation sync when opening details
  qsa('.accordion details').forEach((d,idx)=>{
    d.addEventListener('toggle', ()=>{
      if(d.open){
        const step = (idx+1).toString();
        qsa('.step-item').forEach(i=>{
          i.classList.toggle('active', i.getAttribute('data-step')===step);
        });
      }
    });
  });
})();
