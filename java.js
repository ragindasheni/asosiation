
    // Close mobile panel automatically when resizing to desktop
window.addEventListener('resize', ()=>{
  if(window.innerWidth > 880){
    mobilePanel.classList.remove('is-open');
    mobilePanel.setAttribute('aria-hidden','true');
    burger.style.transform = 'rotate(0deg)';
  }
});

// Mobile burger toggle
    const burger = document.getElementById('burger');
    const mobilePanel = document.getElementById('mobilePanel');

    burger.addEventListener('click', ()=>{
      const open = mobilePanel.classList.toggle('is-open');
      mobilePanel.setAttribute('aria-hidden', !open);
      burger.setAttribute('aria-expanded', open);
      // animate burger (simple rotate)
      burger.style.transform = open ? 'rotate(90deg)' : 'rotate(0deg)';
    });

    // mobile sub toggles + buttons
    const toggles = document.querySelectorAll('.mobile-panel .toggle, .mobile-panel .mobile-item .toggle');
    // We selected in markup; but in case of different structure, fall back to querySelectorAll in panel
    const panelToggles = mobilePanel.querySelectorAll('.toggle');

    panelToggles.forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const li = btn.closest('.mobile-item');
        const sub = li.querySelector('.mobile-sub');
        const isOpen = sub.classList.toggle('is-open');
        sub.style.display = isOpen ? 'flex' : 'none';
        btn.textContent = isOpen ? '−' : '+';
        btn.setAttribute('aria-expanded', isOpen);
        sub.setAttribute('aria-hidden', !isOpen);
      });
    });

    // Accessibility: close mobile panel on ESC
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape'){
        if(mobilePanel.classList.contains('is-open')){
          mobilePanel.classList.remove('is-open');
          mobilePanel.setAttribute('aria-hidden', 'true');
          burger.style.transform = 'rotate(0deg)';
        }
      }
    });

    // Optional: close mobile panel when clicking outside
    document.addEventListener('click', (e)=>{
      if(!mobilePanel.contains(e.target) && !burger.contains(e.target) && mobilePanel.classList.contains('is-open')){
        mobilePanel.classList.remove('is-open');
        mobilePanel.setAttribute('aria-hidden', 'true');
        burger.style.transform = 'rotate(0deg)';
      }
    });

    // Progressive enhancement: hide desktop submenus from keyboard users until focused
    const navItems = document.querySelectorAll('.nav-item > .nav-link');
    navItems.forEach(link=>{
      link.addEventListener('focus', ()=>{
        const parent = link.parentElement;
        const submenu = parent.querySelector('.submenu');
        if(submenu) submenu.style.opacity = 1;
      });
      link.addEventListener('blur', ()=>{
        const parent = link.parentElement;
        const submenu = parent.querySelector('.submenu');
        if(submenu) submenu.style.opacity = '';
      });
    });
  