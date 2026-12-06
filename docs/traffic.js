(() => {
  if (!['kitsyapp.com','www.kitsyapp.com','kitsolid.kitsyapp.com','kitsolid.vercel.app'].includes(location.hostname)) return;
  function count() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', count);
    if (window.self === window.top) {
      fetch('/api/view', {method:'POST', body:location.pathname, keepalive:true}).catch(() => {});
    }
  }
  document.addEventListener('visibilitychange', count);
  count();
})();
