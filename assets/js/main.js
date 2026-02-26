  (function () {

    /* --- Preloader --- */
    window.addEventListener('load', function () {
      setTimeout(function () {
        var pl = document.getElementById('preloader');
        if (pl) { pl.style.opacity = '0'; setTimeout(function(){ pl.style.display='none'; }, 500); }
      }, 400);
    });

    /* --- Sticky header --- */
    var header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 50) header.classList.add('sticky');
      else header.classList.remove('sticky');

      // scroll top btn
      var st = document.getElementById('scrollTop');
      if (document.documentElement.scrollTop > 60) st.style.display = 'flex';
      else st.style.display = 'none';
    });

    /* --- Navbar toggler --- */
    var toggler = document.getElementById('navToggler');
    var collapse = document.getElementById('navbarMain');
    toggler.addEventListener('click', function () {
      toggler.classList.toggle('active');
      collapse.classList.toggle('show');
    });
    document.querySelectorAll('.page-scroll').forEach(function (link) {
      link.addEventListener('click', function () {
        toggler.classList.remove('active');
        collapse.classList.remove('show');
      });
    });

    /* --- Smooth scroll for page-scroll links --- */
    document.querySelectorAll('.page-scroll').forEach(function(el) {
      el.addEventListener('click', function(e) {
        var target = this.getAttribute('href');
        if (target && target.startsWith('#')) {
          var elem = document.querySelector(target);
          if (elem) {
            e.preventDefault();
            elem.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    /* --- Active nav on scroll --- */
    window.addEventListener('scroll', function() {
      var sections = document.querySelectorAll('section[id]');
      var scrollY = window.pageYOffset + 100;
      sections.forEach(function(s) {
        if (scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight) {
          document.querySelectorAll('.page-scroll').forEach(function(l){ l.classList.remove('active'); });
          var activeLink = document.querySelector('.page-scroll[href="#' + s.id + '"]');
          if (activeLink) activeLink.classList.add('active');
        }
      });
    });

    /* --- Demo Engine --- */
    function createDemo(config) {
      var isRaining = false, isRetracted = false, raindrops = [];
      var sun = document.getElementById(config.sun);
      var status = document.getElementById(config.status);
      var rainContainer = document.getElementById(config.rain);
      var clothesline = document.getElementById(config.clothesline);
      var rainBtn = document.getElementById(config.rainBtn);
      var stopBtn = document.getElementById(config.stopBtn);
      var toggleBtn = document.getElementById(config.toggleBtn);

      function createRaindrop() {
        var d = document.createElement('div');
        d.className = 'raindrop';
        d.style.left = Math.random() * 100 + '%';
        d.style.animationDuration = (Math.random() * .5 + .4) + 's';
        d.style.animationDelay = Math.random() * .5 + 's';
        return d;
      }

      function startRain() {
        if (isRaining) return;
        isRaining = true;
        status.textContent = '🌧️ Rain Detected — Retracting Clothes';
        status.className = 'demo-status raining';
        sun.classList.add('hidden');
        rainContainer.classList.add('active');
        for (var i = 0; i < 80; i++) { var d = createRaindrop(); raindrops.push(d); rainContainer.appendChild(d); }
        setTimeout(function () { clothesline.classList.add('retracted'); isRetracted = true; toggleBtn.classList.add('retracted'); toggleBtn.textContent = '➡️ Extend Clothes'; }, 500);
      }

      function stopRain() {
        if (!isRaining) return;
        isRaining = false;
        status.textContent = '☀️ Sunny – Clothes Drying';
        status.className = 'demo-status dry';
        sun.classList.remove('hidden');
        rainContainer.classList.remove('active');
        raindrops.forEach(function(d){ d.remove(); }); raindrops = [];
        clothesline.classList.remove('retracted'); isRetracted = false;
        toggleBtn.classList.remove('retracted'); toggleBtn.textContent = '⬅️ Retract Clothes';
      }

      function toggleClothes() {
        if (isRetracted) {
          clothesline.classList.remove('retracted'); isRetracted = false;
          status.textContent = '☀️ Sunny – Clothes Drying'; status.className = 'demo-status dry';
          toggleBtn.textContent = '⬅️ Retract Clothes'; toggleBtn.classList.remove('retracted');
        } else {
          clothesline.classList.add('retracted'); isRetracted = true;
          status.textContent = '⬅️ Clothes Retracted'; 
          toggleBtn.textContent = '➡️ Extend Clothes'; toggleBtn.classList.add('retracted');
        }
      }

      rainBtn.addEventListener('click', startRain);
      stopBtn.addEventListener('click', stopRain);
      toggleBtn.addEventListener('click', toggleClothes);
    }

    createDemo({ sun:'heroSun', status:'heroStatus', rain:'heroRain', clothesline:'heroClothesline', rainBtn:'heroRainBtn', stopBtn:'heroStopBtn', toggleBtn:'heroToggleBtn' });
    createDemo({ sun:'mainSun', status:'mainStatus', rain:'mainRain', clothesline:'mainClothesline', rainBtn:'mainRainBtn', stopBtn:'mainStopBtn', toggleBtn:'mainToggleBtn' });

  })();
  </script>
  (function(){

    /* --- CounterUp library --- */
    function counterUp(t){
      "use strict";
      this.defaults={duration:2000,prepend:"",append:"%",selector:".countup",start:0,end:100,intvalues:false,interval:100};
      var e=this;
      this.updating=false; this.intervalID=null; this.props={};
      for(var r in this.defaults){
        e.props[r]=e.defaults[r];
        if(t.hasOwnProperty(r)&&e.props.hasOwnProperty(r)) e.props[r]=t[r];
      }
      this.domelems=document.querySelectorAll(this.props.selector);
      this.elems=[];
      var n={};
      this.domelems.forEach(function(t){
        n.obj=t;
        var r=parseInt(t.getAttribute("cup-start")); n.start=isNaN(r)?e.props.start:r;
        var p=parseInt(t.getAttribute("cup-end"));   n.end=isNaN(p)?e.props.end:p;
        var a=parseInt(t.getAttribute("cup-duration")); n.duration=isNaN(a)?e.props.duration:a;
        var s=t.getAttribute("cup-prepend"); n.prepend=(s==null)?e.props.prepend:s;
        var i=t.getAttribute("cup-append");  n.append=(i==null)?e.props.append:i;
        var o=t.getAttribute("cup-intval");  n.intvalues=(o==null)?e.props.intvalues:o;
        n.step=(n.end-n.start)/(n.duration/e.props.interval);
        n.val=n.start;
        e.elems.push(n); n={};
      });
    }
    counterUp.prototype.start=function(){
      "use strict";
      var t=this;
      this.intervalID=setInterval(function(){ if(!t.updating) t.update(); }, t.props.interval);
    };
    counterUp.prototype.update=function(){
      "use strict";
      this.updating=true;
      var done=true;
      this.elems.forEach(function(e){
        e.val+=e.step;
        if(e.val<e.end){
          e.obj.innerHTML=e.prepend+(e.intvalues?Math.floor(e.val):Math.round(100*e.val)/100)+e.append;
          done=false;
        } else {
          e.obj.innerHTML=e.prepend+e.end+e.append;
        }
      });
      if(done) clearInterval(this.intervalID);
      this.updating=false;
    };

    /* --- Init WOW + CounterUp on load --- */
    window.addEventListener('load', function(){
      if(typeof WOW !== 'undefined'){
        new WOW({ offset: 80 }).init();
      }
      var cu = new counterUp({ start:0, duration:2000, intvalues:true, interval:50, append:" " });
      cu.start();
    });

  })();
