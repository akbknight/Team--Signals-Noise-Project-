import Chart from 'chart.js/auto';
import { createIcons, ArrowRight, CheckCircle2, Circle, Shield, BarChart3, Database, Lock, Calendar, Target, Activity, Check, BookOpen, Layers, Users, ExternalLink, Menu, X, ArrowUpRight } from 'lucide';

// Initialize Lucide Icons locally
createIcons({
  icons: { ArrowRight, CheckCircle2, Circle, Shield, BarChart3, Database, Lock, Calendar, Target, Activity, Check, BookOpen, Layers, Users, ExternalLink, Menu, X, ArrowUpRight }
});

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. SCROLL REVEAL ANIMATIONS (Linear/Vercel)
  // ==========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


  // ==========================================
  // 2. SCROLL SPY FOR STICKY NAVIGATION
  // ==========================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links li');
  const navBar = document.querySelector('nav.sticky-nav');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    // Active Section Logic
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(li => {
      li.classList.remove('active');
      if (li.querySelector('a').getAttribute('href') === `#${current}`) {
        li.classList.add('active');
      }
    });
  });

  // ==========================================
  // 3. MOBILE MENU TOGGLE
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  let isMenuOpen = false;

  mobileToggle.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    navLinksContainer.classList.toggle('mobile-active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if(isMenuOpen) {
        navLinksContainer.classList.remove('mobile-active');
        isMenuOpen = false;
      }
    });
  });

  // ==========================================
  // 4. CHART.JS INITIALIZATION (Premium Dark)
  // ==========================================
  Chart.defaults.color = '#8A8F98';
  Chart.defaults.font.family = "'Inter', sans-serif";

  // Chart 1: Dual-Frame ROI (Bar)
  const ctxRoi = document.getElementById('chart-roi');
  if (ctxRoi) {
    new Chart(ctxRoi, {
      type: 'bar',
      data: {
        labels: ['Year 1 (Pilot)', 'Year 2 (Scale)', 'Year 3 (Launch)'],
        datasets: [
          {
            label: 'Cumulative Costs',
            data: [3.4, 11.4, 23.4],
            backgroundColor: '#1c1c20',
            borderColor: '#222226',
            borderWidth: 1,
            borderRadius: 4
          },
          {
            label: 'Projected Benefits',
            data: [8.5, 79, 190],
            backgroundColor: '#009FDB', // AT&T Blue
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: { label: (ctx) => `$${ctx.raw}M` }
          }
        },
        scales: {
          y: {
            grid: { color: '#222226' },
            ticks: { callback: (val) => `$${val}M` }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // Chart 2: Pilot Cost Breakdown (Doughnut)
  const ctxCost = document.getElementById('chart-cost');
  if (ctxCost) {
    new Chart(ctxCost, {
      type: 'doughnut',
      data: {
        labels: ['Implementation', 'Technology', 'Ongoing Ops', 'Training', 'Legal & Compliance'],
        datasets: [{
          data: [1.50, 1.00, 0.30, 0.25, 0.35],
          backgroundColor: [
            '#009FDB', // Tech
            '#0077A3', 
            '#1c1c20', 
            '#5e636e', 
            '#F5A623'  // Warning Orange for compliance
          ],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        cutout: '75%',
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12 } }
        }
      }
    });
  }

  // Chart 3: Sensitivity Tornado Chart (Horizontal Bar)
  const ctxTornado = document.getElementById('chart-tornado');
  if (ctxTornado) {
    new Chart(ctxTornado, {
      type: 'bar',
      data: {
        labels: ['Optimistic', 'Base Case', 'Conservative', 'Pessimistic'],
        datasets: [
          {
            label: 'Pilot Range ($M)',
            data: [11.5, 7.0, 3.25, 1.5],
            backgroundColor: (ctx) => {
              const val = ctx.raw;
              // Gold for high, blue for base, dark for low
              if (val > 10) return '#F5A623';
              if (val >= 6) return '#009FDB';
              return '#1c1c20'; 
            },
            borderRadius: 4
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { color: '#222226' },
            ticks: { callback: (val) => `$${val}M` }
          },
          y: { grid: { display: false } }
        }
      }
    });
  }

});
