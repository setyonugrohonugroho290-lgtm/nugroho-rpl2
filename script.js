  window.addEventListener('load', function(){
    setTimeout(function(){
      var intro = document.getElementById('layar-intro');
      intro.classList.add('sembunyi');
      setTimeout(function(){
        intro.style.display = 'none';
        jalankanReveal();
      }, 650);
    }, 2400);
  });
  function jalankanReveal(){
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },{ threshold:0.1 });
    document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
  }
  function resetReveal(){
    setTimeout(function(){
      var aktif = document.querySelector('.halaman.aktif');
      if(!aktif) return;
      aktif.querySelectorAll('.reveal').forEach(function(el){ el.classList.remove('visible'); });
      setTimeout(jalankanReveal, 80);
    }, 80);
  }
  var termSkenario = {
    'home': [
      { type:'prompt', cmd:'cd ~' },
      { type:'out', kelas:'tl-hi',  teks:'[setyo@kali ~]$ '},
      { type:'space' },
      { type:'out', kelas:'tl-dir', teks:'~/home/setyo' }
    ],
    'about': [
      { type:'prompt', cmd:'cat about.txt' },
      { type:'out', kelas:'tl-hi',  teks:'>> Loading profile...' },
      { type:'out', kelas:'tl-fil', teks:'  Name    : Setyo Nugroho' },
      { type:'out', kelas:'tl-fil', teks:'  School  : SMKN 2 Mojokerto' },
      { type:'out', kelas:'tl-fil', teks:'  OS      : Kali Linux' }
    ],
    'dukungan': [
      { type:'prompt', cmd:'ls -la projects/' },
      { type:'out', kelas:'tl-hi',  teks:'total 3 projects found' },
      { type:'out', kelas:'tl-dir', teks:'drwxr  toko-online/' },
      { type:'out', kelas:'tl-dir', teks:'drwxr  portfolio-kali/' },
      { type:'out', kelas:'tl-fil', teks:'-rw--  next-project.sh' }
    ],
    'contact': [
      { type:'prompt', cmd:'nano contact.sh' },
      { type:'out', kelas:'tl-hi',  teks:'[ GNU nano 6.2 ]' },
      { type:'out', kelas:'tl-fil', teks:'  Email    : setyo@email.com' },
      { type:'out', kelas:'tl-fil', teks:'  GitHub   : github.com/setyo' },
      { type:'out', kelas:'tl-fil', teks:'  Location : Mojokerto, ID' }
    ]
  };
  function animTerminal(baris, selesai){
    var body = document.getElementById('term-body');
    body.innerHTML = ''; 
    var delay = 0; 
    baris.forEach(function(item, i){
      if(item.type === 'space'){
        delay += 80;
        (function(d){
          setTimeout(function(){
            var br = document.createElement('div');
            br.style.height = '6px';
            body.appendChild(br);
          }, d);
        })(delay);
        return;
      }
      if(item.type === 'prompt'){
        delay += 100;
        (function(d, cmd){
          setTimeout(function(){
            var bPrompt = document.createElement('div');
            bPrompt.className = 'term-line';
            bPrompt.innerHTML =
              '<span class="tl-user">setyo</span>' +
              '<span class="tl-at">@</span>' +
              '<span class="tl-host">kali</span>' +
              '<span class="tl-out">:~$</span> ' +
              '<span class="tl-cmd typewriter">' + cmd + '</span>';
            body.appendChild(bPrompt);
          }, d);
        })(delay, item.cmd);
        delay += 500; 
        return;
      }
      if(item.type === 'out'){
        delay += 120;
        (function(d, kls, teks){
          setTimeout(function(){
            var bOut = document.createElement('div');
            bOut.className = 'term-line term-out-line';
            bOut.innerHTML = '<span class="' + kls + '">' + teks + '</span>';
            body.appendChild(bOut);
          }, d);
        })(delay, item.kelas, item.teks);
      }
    });
    delay += 180;
    setTimeout(function(){
      var bCursor = document.createElement('div');
      bCursor.className = 'term-line';
      bCursor.innerHTML =
        '<span class="tl-user">setyo</span>' +
        '<span class="tl-at">@</span>' +
        '<span class="tl-host">kali</span>' +
        '<span class="tl-out">:~$</span> ' +
        '<span class="term-cursor"></span>';
      body.appendChild(bCursor);
    }, delay);
    setTimeout(selesai, delay + 300);
  }
  var animasiMap = {
    'home':     'anim-fade',
    'about':    'anim-kiri',
    'dukungan': 'anim-kanan',
    'contact':  'anim-zoom'
  };
  function gantiHalaman(nama){
    var overlay = document.getElementById('overlay');
    overlay.classList.add('tampil');
    animTerminal(termSkenario[nama] || termSkenario['home'], function(){
      document.querySelectorAll('.halaman').forEach(function(hal){
        hal.classList.remove('aktif','anim-fade','anim-kiri','anim-kanan','anim-zoom');
      });
      document.querySelectorAll('.nav-links button').forEach(function(t){
        t.classList.remove('aktif');
      });
      var hal = document.getElementById('halaman-' + nama);
      if(hal){
        void hal.offsetWidth;
        hal.classList.add('aktif');
        hal.classList.add(animasiMap[nama]);
      }
      var tombol = document.getElementById('btn-' + nama);
      if(tombol) tombol.classList.add('aktif');
      document.getElementById('dekorasi-kubus').style.display =
        nama === 'home' ? 'block' : 'none';
      window.scrollTo({ top:0, behavior:'smooth' });
      setTimeout(function(){
        overlay.classList.remove('tampil');
        resetReveal();
      }, 150);
    });
  }
  function kirimPesan(){
    var nama  = document.getElementById('input-nama').value.trim();
    var email = document.getElementById('input-email').value.trim();
    var pesan = document.getElementById('input-pesan').value.trim();
    if(!nama || !email || !pesan){ alert('[ERROR] Semua field harus diisi!'); return; }
    var notif = document.getElementById('notif-sukses');
    notif.style.display = 'block';
    document.getElementById('input-nama').value  = '';
    document.getElementById('input-email').value = '';
    document.getElementById('input-pesan').value = '';
    setTimeout(function(){ notif.style.display = 'none'; }, 4000);
  }