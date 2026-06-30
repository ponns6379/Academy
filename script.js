/* =========================================================
   Ponshanmugakumar Academy — Core Script
   ========================================================= */
(function(){
  // Loader
  window.addEventListener('load', function(){
    var l = document.querySelector('.loader');
    if(l){ setTimeout(function(){ l.classList.add('hide'); }, 350); }
  });

  // Theme toggle
  var root = document.documentElement;
  var saved = localStorage.getItem('psa-theme');
  if(saved){ root.setAttribute('data-theme', saved); }
  document.querySelectorAll('.theme-toggle').forEach(function(btn){
    btn.addEventListener('click', function(){
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      if(next === 'dark'){ root.setAttribute('data-theme','dark'); } else { root.removeAttribute('data-theme'); }
      localStorage.setItem('psa-theme', next);
      btn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
    btn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
  });

  // Mobile nav
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', function(){
      navLinks.classList.toggle('open');
      navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ navLinks.classList.remove('open'); navToggle.textContent='☰'; });
    });
  }

  // Scroll reveal (lightweight AOS replacement)
  var revealEls = document.querySelectorAll('[data-aos]');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('aos-in'); io.unobserve(e.target); }
      });
    }, {threshold:.15});
    revealEls.forEach(function(el, i){ el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('aos-in'); });
  }

  // Animated counters
  var counters = document.querySelectorAll('[data-count]');
  if(counters.length && 'IntersectionObserver' in window){
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var startTime = null;
        var duration = 1400;
        function step(ts){
          if(!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if(progress < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, {threshold:.4});
    counters.forEach(function(c){ cio.observe(c); });
  }

  // Accordion (chapters)
  document.querySelectorAll('.accordion-trig').forEach(function(trig){
    trig.addEventListener('click', function(){
      var item = trig.closest('.accordion-item');
      var panel = item.querySelector('.accordion-panel');
      var isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item.open').forEach(function(other){
        if(other !== item){
          other.classList.remove('open');
          other.querySelector('.accordion-panel').style.maxHeight = null;
        }
      });
      if(isOpen){
        item.classList.remove('open');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // FAQ accordion (same pattern, separate container)
  document.querySelectorAll('.faq-trig').forEach(function(trig){
    trig.addEventListener('click', function(){
      var item = trig.closest('.accordion-item');
      var panel = item.querySelector('.accordion-panel');
      var isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item.open').forEach(function(other){
        other.classList.remove('open');
        other.querySelector('.accordion-panel').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // Course tab filter
  var tabBtns = document.querySelectorAll('.tab-btn');
  var courseCards = document.querySelectorAll('.course-card');
  tabBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      tabBtns.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      courseCards.forEach(function(card){
        var show = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // Back to top
  var backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', function(){
    if(backTop){ backTop.classList.toggle('show', window.scrollY > 480); }
  });
  if(backTop){ backTop.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); }); }

  // Search (chapters/videos quick filter)
  var searchInput = document.querySelector('#siteSearch');
  if(searchInput){
    searchInput.addEventListener('input', function(){
      var q = searchInput.value.trim().toLowerCase();
      document.querySelectorAll('.chip-link').forEach(function(chip){
        chip.style.display = chip.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // Contact form (placeholder submit handling)
  var form = document.querySelector('#contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var original = btn.textContent;
      btn.textContent = 'Sending...';
      setTimeout(function(){
        btn.textContent = 'Message sent ✓';
        form.reset();
        setTimeout(function(){ btn.textContent = original; }, 2200);
      }, 900);
    });
  }

  // Newsletter
  var newsForm = document.querySelector('#newsletterForm');
  if(newsForm){
    newsForm.addEventListener('submit', function(e){
      e.preventDefault();
      var input = newsForm.querySelector('input');
      if(input.value){ input.placeholder = 'Subscribed ✓'; input.value=''; }
    });
  }
})();
