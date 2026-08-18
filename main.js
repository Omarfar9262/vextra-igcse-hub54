/* ---------- page transition motion ---------- *
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Top loading bar
  const bar = document.createElement('div');
  bar.className = 'route-progress';
  document.body.appendChild(bar);

  function go(href) {
    if (reduceMotion) {
      location.href = href;
      return;
    }

    bar.classList.add('active');
    document.body.classList.add('vx-leaving');

    setTimeout(() => {
      location.href = href;
    }, 260);
  }

  document.addEventListener('DOMContentLoaded', () => {




    
    // Finish the bar on the page we just landed on
    bar.classList.add('active');

    requestAnimationFrame(() => {
      bar.classList.add('done');

      setTimeout(() => {
        bar.classList.remove('active', 'done');
      }, 400);
    });

    // Intercept same-site .html link clicks for smooth transition
    document.querySelectorAll('a[href]').forEach(link => {

      const href = link.getAttribute('href');

      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }

      if (
        link.target === '_blank' ||
        link.hasAttribute('download')
      ) {
        return;
      }

      let url;

      try {
        url = new URL(href, location.href);
      } catch (e) {
        return;
      }

      if (url.origin !== location.origin) {
        return;
      }

      if (
        url.pathname === location.pathname &&
        url.search === location.search
      ) {
        return;
      }

      link.addEventListener('click', e => {

        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }

        e.preventDefault();

        go(link.href);

      });

    });


    // Subtle scroll reveal
    const revealTargets = document.querySelectorAll(
      '.card, .subject, .paper-card, .panel, .pro-banner'
    );

    revealTargets.forEach(el => {
      el.setAttribute('data-reveal', '');
    });


    if (
      'IntersectionObserver' in window &&
      !reduceMotion
    ) {

      const io = new IntersectionObserver(
        entries => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                'vx-visible'
              );

              io.unobserve(entry.target);

            }

          });

        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );


      revealTargets.forEach(el => {
        io.observe(el);
      });

    } else {

      revealTargets.forEach(el => {
        el.classList.add('vx-visible');
      });

    }

  });


  // Restore visual state when navigating back via bfcache
  window.addEventListener('pageshow', e => {

    if (e.persisted) {

      document.body.classList.remove(
        'vx-leaving'
      );

      bar.classList.remove(
        'active',
        'done'
      );

    }

  });

})();



/* =========================================================
   VEXTRA WEBSITE FUNCTIONS
========================================================= */

const VEXTRA = (() => {


  /* =======================================================
     PAST PAPERS DATABASE
  ======================================================= */

  const papers = [

    /* -------------------------------------------------------
       PHYSICS
    ------------------------------------------------------- */

    {
      subject: 'Physics',
      code: '0625',
      year: '2025',
      session: 'May/June',
      paper: '21',
      type: 'Core',
      title: 'Physics 2025 Paper 21',

      // UPDATED PDF FILENAME
      file: 'papers/Physics/0625_s25_qp_21 (1).pdf'
    },


    /* -------------------------------------------------------
       CHEMISTRY
    ------------------------------------------------------- */

    {
      subject: 'Chemistry',
      code: '0620',
      year: '2025',
      session: 'May/June',
      paper: '21',
      type: 'Core',
      title: 'Chemistry 2025 Paper 21',

      // Add Chemistry PDF path later
      file: ''
    },


    /* -------------------------------------------------------
       BIOLOGY
    ------------------------------------------------------- */

    {
      subject: 'Biology',
      code: '0610',
      year: '2024',
      session: 'Oct/Nov',
      paper: '21',
      type: 'Core',
      title: 'Biology 2024 Paper 21',

      // Add Biology PDF path later
      file: ''
    },


    /* -------------------------------------------------------
       MATHEMATICS
    ------------------------------------------------------- */

    {
      subject: 'Mathematics',
      code: '0580',
      year: '2024',
      session: 'May/June',
      paper: '21',
      type: 'Core',
      title: 'Mathematics 2024 Paper 21',

      // Add Mathematics PDF path later
      file: ''
    },


    /* -------------------------------------------------------
       COMPUTER SCIENCE
    ------------------------------------------------------- */

    {
      subject: 'Computer Science',
      code: '0478',
      year: '2023',
      session: 'May/June',
      paper: '12',
      type: 'Core',
      title: 'Computer Science 2023 Paper 12',

      // Add Computer Science PDF path later
      file: ''
    },


    /* -------------------------------------------------------
       ENGLISH
    ------------------------------------------------------- */

    {
      subject: 'English',
      code: '0511',
      year: '2025',
      session: 'May/June',
      paper: '11',
      type: 'Core',
      title: 'English 2025 Paper 11',

      // Add English PDF path later
      file: ''
    }

  ];



  /* =======================================================
     PAPER ICON
  ======================================================= */

  function icon(subject) {

    return {

      Physics: '⚡',

      Chemistry: '🧪',

      Biology: '🧬',

      Mathematics: '📐',

      'Computer Science': '💻',

      English: '📖'

    }[subject] || '📄';

  }



  /* =======================================================
     CREATE PAPER CARD
  ======================================================= */



  /* =======================================================
     FILTER PAPERS
  ======================================================= */

  function filter() {

    const subject =
      document.getElementById('subject').value;

    const year =
      document.getElementById('year').value;

    const session =
      document.getElementById('session').value;

    const search =
      document
        .getElementById('search')
        .value
        .toLowerCase()
        .trim();


    const out = papers

      .filter(p =>

        (
          subject === 'all' ||
          p.subject === subject
        )

        &&

        (
          year === 'all' ||
          p.year === year
        )

        &&

        (
          session === 'all' ||
          p.session === session
        )

      )

      .filter(p => {

        if (!search) {
          return true;
        }

        return `

          ${p.subject}
          ${p.code}
          ${p.year}
          ${p.session}
          paper
          ${p.paper}

        `
        .toLowerCase()
        .includes(search);

      });


    document.getElementById(
      'papersGrid'
    ).innerHTML =
      out.map(card).join('');


    document.getElementById(
      'resultText'
    ).textContent =

      `${out.length} ${
        out.length === 1
          ? 'paper'
          : 'papers'
      } found`;


    document.getElementById(
      'empty'
    ).classList.toggle(
      'hidden',
      out.length !== 0
    );

  }



  /* =======================================================
     INITIALIZE PAST PAPERS PAGE
  ======================================================= */

  function initPapersPage() {

    const params =
      new URLSearchParams(
        location.search
      );


    const subject =
      params.get('subject');


    if (
      subject &&
      [
        ...document.querySelectorAll(
          '#subject option'
        )
      ].some(
        option =>
          option.value === subject
      )
    ) {

      document.getElementById(
        'subject'
      ).value = subject;

    }


    [
      'subject',
      'year',
      'session'
    ].forEach(id => {

      const element =
        document.getElementById(id);

      if (element) {

        element.addEventListener(
          'change',
          filter
        );

      }

    });


    const searchButton =
      document.getElementById(
        'searchBtn'
      );


    if (searchButton) {

      searchButton.addEventListener(
        'click',
        filter
      );

    }


    const searchInput =
      document.getElementById(
        'search'
      );


    if (searchInput) {

      searchInput.addEventListener(
        'keydown',
        e => {

          if (e.key === 'Enter') {

            filter();

          }

        }
      );

    }


    filter();

  }



  /* =======================================================
     VIEW PAPER
  ======================================================= */

function viewPaper(file) {
    if (!file) {
        alert('ERROR: PDF path is empty.');
        return;
    }

    console.log('PDF PATH:', file);

    const pdfUrl = new URL(file, window.location.href).href;

    console.log('FULL PDF URL:', pdfUrl);

    window.location.href = pdfUrl;
}


function downloadPaper(file) {
    if (!file) {
        alert('ERROR: PDF path is empty.');
        return;
    }

    const pdfUrl = new URL(file, window.location.href).href;

    console.log('DOWNLOAD URL:', pdfUrl);

    const link = document.createElement('a');

    link.href = pdfUrl;
    link.download = '0625_s25_qp_21 (1).pdf';

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}

  /* =======================================================
     DOWNLOAD PAPER
  ======================================================= */

  function downloadPaper(file) {

    if (!file) {

      alert(
        'This paper has not been connected yet. Add its PDF path to js/main.js.'
      );

      return;

    }


    const a =
      document.createElement('a');


    a.href = file;

    a.download = '';


    document.body.appendChild(a);

    a.click();

    a.remove();

  }



  /* =======================================================
     PERCENTAGE CALCULATOR
  ======================================================= */

  function calculatePercentage() {

    const obtained =
      Number(
        document.getElementById(
          'obtained'
        ).value
      );


    const total =
      Number(
        document.getElementById(
          'total'
        ).value
      );


    const result =
      document.getElementById(
        'calcResult'
      );


    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {

      result.textContent =
        'Enter valid marks.';

      return;

    }


    result.textContent =
      `${(
        (obtained / total) * 100
      ).toFixed(2)}%`;

  }



  /* =======================================================
     ADMIN LOGIN
  ======================================================= */

  function adminLogin() {

    const username =
      document.getElementById(
        'adminUser'
      ).value.trim();


    const password =
      document.getElementById(
        'adminPass'
      ).value;


    const message =
      document.getElementById(
        'adminMsg'
      );


    if (
      username === 'admin' &&
      password === 'vextra-demo'
    ) {

      message.textContent =
        'Demo login successful.';

      message.className =
        'success';

    }

    else {

      message.textContent =
        'Invalid demo credentials.';

      message.className =
        'error';

    }

  }



  /* =======================================================
     PUBLIC FUNCTIONS
  ======================================================= */

  return {

    initPapersPage,

    viewPaper,

    downloadPaper,

    calculatePercentage,

    adminLogin

  };

})();