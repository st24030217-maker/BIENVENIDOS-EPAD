import { Renderer, Program, Mesh, Triangle } from "https://unpkg.com/ogl";

/**
 * ENGINE: GESTIÓN DE SHADERS
 */
const ShaderEngine = {
  instance: null,
  init() {
    const canvas = document.getElementById("grainient-canvas");
    if (!canvas) return;

    const renderer = new Renderer({ canvas, dpr: 1, alpha: true });
    const gl = renderer.gl;
    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex: `#version 300 es
                in vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`,
      fragment: `#version 300 es
                precision highp float;
                uniform vec2 iResolution; uniform float iTime;
                out vec4 fragColor;
                void main() {
                    vec2 uv = gl_FragCoord.xy / iResolution.xy;
                    float t = iTime * 0.1;
                    vec3 col1 = vec3(0.01, 0.02, 0.05); 
                    vec3 col2 = vec3(0.0, 0.4, 0.8);
                    float m = sin(uv.x * 3.0 + t) * cos(uv.y * 2.0 + t) * 0.5 + 0.5;
                    fragColor = vec4(mix(col1, col2, m), 1.0);
                }`,
      uniforms: { iTime: { value: 0 }, iResolution: { value: [0, 0] } },
    });

    this.instance = new Mesh(gl, { geometry, program });

    window.addEventListener(
      "resize",
      () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
        program.uniforms.iResolution.value = [
          gl.drawingBufferWidth,
          gl.drawingBufferHeight,
        ];
      },
      false,
    );

    window.dispatchEvent(new Event("resize"));

    const update = (t) => {
      if (document.getElementById("app-site").style.display !== "none") {
        program.uniforms.iTime.value = t * 0.001;
        renderer.render({ scene: this.instance });
      }
      this.animationFrame = requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  },
};

/**
 * DASHBOARD: VISTAS DINÁMICAS
 */
const Dashboard = {
  views: {
    dashboard: `
            <div class="stats-grid animate-in">
                <div class="neu-card"><h3><i class="fas fa-users"></i> 84k</h3><p>Usuarios Activos</p></div>
                <div class="neu-card"><h3><i class="fas fa-dollar-sign"></i> $12k</h3><p>Ingresos Mes</p></div>
                <div class="neu-card"><h3><i class="fas fa-rocket"></i> +15%</h3><p>Crecimiento</p></div>
            </div>
            <div class="neu-card animate-in" style="margin-top:2rem">
                <h3>Resumen de Performance</h3>
                <div class="chart-container-neu" style="height:200px; display:flex; align-items:flex-end; gap:10px">
                    <div class="bar active" style="height:80%; width:40px; background:var(--primary); border-radius:8px"></div>
                    <div class="bar" style="height:50%; width:40px; background:#c3cfdf; border-radius:8px"></div>
                    <div class="bar" style="height:90%; width:40px; background:#c3cfdf; border-radius:8px"></div>
                </div>
            </div>`,
    analytics: `<div class="neu-card animate-in"><h2>Analytics</h2><p>Procesando Big Data...</p></div>`,
    clientes: `<div class="neu-card animate-in"><h2>Directorio</h2><p>Cargando base de datos...</p></div>`,
  },

  mount() {
    const items = document.querySelectorAll(".menu-item");
    const container = document.getElementById("dynamic-content");

    container.innerHTML = this.views.dashboard;

    items.forEach((item) => {
      item.addEventListener("click", () => {
        items.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");

        const key = item.dataset.view;
        container.style.opacity = 0;
        setTimeout(() => {
          container.innerHTML = this.views[key];
          container.style.opacity = 1;
        }, 300);
      });
    });
  },
};

/**
 * APP CORE
 */
window.attemptLogin = () => {
  const email = document.getElementById("admin-email").value;
  if (email === "admin@epad.com") {
    document.getElementById("login-overlay").style.display = "none";
    document.getElementById("app-site").style.display = "none";
    document.getElementById("admin-dashboard").style.display = "grid";
    document.body.style.backgroundColor = "var(--neu-bg)";
    Dashboard.mount();
  } else {
    alert("Credenciales incorrectas. Pruebe admin@epad.com");
  }
};

window.openLogin = () =>
  (document.getElementById("login-overlay").style.display = "flex");
window.closeLogin = () =>
  (document.getElementById("login-overlay").style.display = "none");
window.scrollToId = (id) =>
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
window.scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
window.showLogin = () => {
  // Assuming there's a login page or modal
  document.getElementById('login-page').style.display = 'block';
  document.getElementById('public-site').style.display = 'none';
};
window.toggleMobileMenu = () => {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.querySelector('.hamburger');
  menu.classList.toggle('open');
  hamburger.classList.toggle('active');
};

document.addEventListener("DOMContentLoaded", () => {
  ShaderEngine.init();

  // Loader Logic
  let progress = 0;
  const bar = document.querySelector(".loader-bar");
  const perc = document.querySelector(".loader-percentage");

  const interval = setInterval(() => {
    progress += Math.random() * 20;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(
        () =>
          document.getElementById("loading-screen").classList.add("finished"),
        600,
      );
    }
    bar.style.width = `${progress}%`;
    perc.innerText = `${Math.floor(progress)}%`;
  }, 150);

  // Mobile menu toggle
  const hamburgerBtn = document.getElementById('hamburger-btn');
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  // Mobile menu links
  const mobileCursos = document.getElementById('mobile-cursos-link');
  if (mobileCursos) {
    mobileCursos.addEventListener('click', () => {
      toggleMobileMenu();
      document.getElementById('cursos').scrollIntoView({ behavior: 'smooth' });
    });
  }
  const mobileFeatures = document.getElementById('mobile-features-link');
  if (mobileFeatures) {
    mobileFeatures.addEventListener('click', () => {
      toggleMobileMenu();
      document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
    });
  }
  const mobileTestimonios = document.getElementById('mobile-testimonios-link');
  if (mobileTestimonios) {
    mobileTestimonios.addEventListener('click', () => {
      toggleMobileMenu();
      document.getElementById('testimonios').scrollIntoView({ behavior: 'smooth' });
    });
  }
  const mobileLoginBtn = document.getElementById('mobile-login-btn');
  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {
      toggleMobileMenu();
      showLogin();
    });
  }
  const mobileVerCursosBtn = document.getElementById('mobile-ver-cursos-btn');
  if (mobileVerCursosBtn) {
    mobileVerCursosBtn.addEventListener('click', () => {
      toggleMobileMenu();
      document.getElementById('cursos').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    const hamburger = document.querySelector('.hamburger');
    if (!e.target.closest('.hamburger') && !e.target.closest('.mobile-menu') && menu.classList.contains('open')) {
      toggleMobileMenu();
    }
  });
});
