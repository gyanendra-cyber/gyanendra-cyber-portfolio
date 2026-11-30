// ===== Gyanendra Sarswati Portfolio - script.js =====
(function () {
  'use strict';

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile navigation
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== Profile photo =====
  // 1) A photo chosen with the "Add / Change Photo" button (saved in this browser's localStorage)
  // 2) otherwise assets/images/profile.jpg  3) otherwise the "GS" placeholder
  var img = document.getElementById('profileImg');
  var frame = img.parentElement;
  var input = document.getElementById('photoInput');
  var resetBtn = document.getElementById('photoReset');
  var KEY = 'gs_profile_photo';
  function showPlaceholder() { frame.classList.add('empty'); }
  function showImage() { frame.classList.remove('empty'); }
  function store(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  img.addEventListener('error', showPlaceholder);
  img.addEventListener('load', showImage);
  var s0 = saved();
  if (s0) { img.src = s0; resetBtn.hidden = false; }
  else if (img.complete && img.naturalWidth === 0) showPlaceholder();

  document.getElementById('photoBtn').addEventListener('click', function () { input.click(); });
  input.addEventListener('change', function () {
    var f = input.files && input.files[0];
    if (!f || f.type.indexOf('image/') !== 0) return;
    var reader = new FileReader();
    reader.onload = function () {
      var tmp = new Image();
      tmp.onload = function () {
        // Resize to max 600px so it fits in browser storage
        var max = 600, r = Math.min(1, max / Math.max(tmp.width, tmp.height));
        var c = document.createElement('canvas');
        c.width = Math.round(tmp.width * r); c.height = Math.round(tmp.height * r);
        c.getContext('2d').drawImage(tmp, 0, 0, c.width, c.height);
        var data = c.toDataURL('image/jpeg', 0.88);
        img.src = data; store(data); resetBtn.hidden = false;
      };
      tmp.src = reader.result;
    };
    reader.readAsDataURL(f);
    input.value = '';
  });
  resetBtn.addEventListener('click', function () {
    store(null); resetBtn.hidden = true;
    img.src = 'assets/images/profile.jpg?' + Date.now();
  });

  // Running keywords ticker
  var words = ['SOC ANALYST','BLUE TEAM','CYBER SECURITY','NETWORK DEFENSE','THREAT DETECTION','INCIDENT RESPONSE','LOG ANALYSIS'];
  var line = words.join('  //  ') + '  //  ';
  document.getElementById('ticker').textContent = line.repeat(4);

  // Terminal typing effect
  var cmds = [
    'root@gyanendra:~$ ./monitor --alerts --logs',
    'root@gyanendra:~$ nmap -sV --learning-mode',
    'root@gyanendra:~$ echo "Aspiring SOC Analyst"',
    'root@gyanendra:~$ investigate --incident --report'
  ];
  var typed = document.getElementById('typed');
  var ci = 0, li = 0, del = false;
  function type() {
    var c = cmds[ci];
    typed.textContent = c.slice(0, li);
    if (!del && li < c.length) { li++; setTimeout(type, 55); }
    else if (!del) { del = true; setTimeout(type, 1500); }
    else if (li > 0) { li--; setTimeout(type, 25); }
    else { del = false; ci = (ci + 1) % cmds.length; setTimeout(type, 300); }
  }
  type();

  // Matrix rain background
  var cv = document.getElementById('matrix');
  var ctx = cv.getContext('2d');
  var chars = '01ABCDEF{}[]<>/\\$#@%&*+=';
  var cols, drops, fs = 16;
  function resize() {
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    cols = Math.floor(cv.width / fs);
    drops = new Array(cols).fill(0).map(function () { return Math.random() * cv.height / fs; });
  }
  resize();
  window.addEventListener('resize', resize);
  function draw() {
    ctx.fillStyle = 'rgba(5,10,7,0.12)';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#00ff88';
    ctx.font = fs + 'px monospace';
    for (var i = 0; i < cols; i++) {
      ctx.fillText(chars.charAt(Math.floor(Math.random() * chars.length)), i * fs, drops[i] * fs);
      if (drops[i] * fs > cv.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(draw, 55);

  // Scroll reveal
  var els = document.querySelectorAll('section:not(.hero) .glass, .title');
  els.forEach(function (e) { e.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('show'); io.unobserve(x.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (e) { io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add('show'); }); }

  // Certificate viewer modal
  var modal = document.getElementById('certModal');
  var cimg = document.getElementById('certImg');
  var cmiss = document.getElementById('certMissing');
  // Each "View Certificate" button carries its own image path in data-img
  cimg.addEventListener('error', function () { cimg.hidden = true; cmiss.hidden = false; });
  document.querySelectorAll('.view-cert').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cimg.hidden = false; cmiss.hidden = true;
      cimg.alt = btn.getAttribute('data-title') + ' certificate';
      cimg.src = btn.getAttribute('data-img');
      modal.classList.add('open');
    });
  });
  function closeModal() { modal.classList.remove('open'); }
  document.getElementById('certClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // Contact form (frontend-only: no backend, nothing is sent)
  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('name').value.trim();
    var m = document.getElementById('email').value.trim();
    var g = document.getElementById('msg').value.trim();
    var note = document.getElementById('formNote');
    if (!n || !m || !g || m.indexOf('@') < 1) { note.textContent = '// Please fill in all fields with a valid email.'; return; }
    // Opens the visitor's email app with the message pre-filled
    window.location.href = 'mailto:gyanendrasarswati@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + n) +
      '&body=' + encodeURIComponent(g + '\n\nFrom: ' + n + ' (' + m + ')');
    note.textContent = '// This form has no server: it opened your email app instead. Nothing was sent automatically.';
  });
})();
