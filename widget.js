
(function(){
  function $(sel, root){ return (root||document).querySelector(sel); }
  function createOverlay(){
    let overlay = document.getElementById('payout-overlay');
    let frame = document.getElementById('payout-frame');
    if(!overlay){
      overlay = document.createElement('div');
      overlay.id='payout-overlay';
      overlay.setAttribute('role','dialog');
      overlay.setAttribute('aria-modal','true');
      overlay.innerHTML = '<iframe id="payout-frame" title="PAY‑OUT Checkout"></iframe>';
      document.body.appendChild(overlay);
    }
    frame = document.getElementById('payout-frame');
    overlay.classList.add('open');
    return {overlay,frame};
  }

  function encodeQuery(params){
    return Object.keys(params).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(params[k]??'')).join('&');
  }

  window.PayoutWidget = {
    open: function(opts){
      const {overlay,frame} = createOverlay();
      const params = Object.assign({
        open: '1',
        ref: location.href
      }, opts||{});
      frame.src = 'checkout.html?' + encodeQuery(params);
      window.addEventListener('message', function onMsg(e){
        if(e.data === 'payout:close'){ overlay.classList.remove('open'); frame.src='about:blank'; window.removeEventListener('message', onMsg); }
      });
      overlay.addEventListener('click', (ev)=>{ if(ev.target===overlay){ overlay.classList.remove('open'); frame.src='about:blank'; } });
    }
  };

  // Auto-bind any .payout-button on page
  document.addEventListener('click', function(e){
    const el = e.target.closest('.payout-button');
    if(!el) return;
    e.preventDefault();
    window.PayoutWidget.open({
      vin: el.getAttribute('data-vin')||'',
      title: el.getAttribute('data-title')||'Vehicle',
      price: el.getAttribute('data-price')||'0',
      listingUrl: el.getAttribute('data-url')||location.href,
      dealerId: el.getAttribute('data-dealer-id')||'DEMO-001'
    });
  });
})();
