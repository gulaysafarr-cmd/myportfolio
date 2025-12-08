
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}


const blogData = {
    1: {
        title: "Web Development 2024-də",
        category: "Texnologiya",
        date: "15 Noyabr 2024",
        content: `
            <p>2024-cü ildə veb proqramlaşdırma sahəsində bir çox yeni texnologiya və tendensiya meydana çıxdı. Bu məqalədə ən aktual inkişafları nəzərdən keçirəcəyik.</p>
            
            <h3>Əsas Tendensiyalar:</h3>
            <ul>
                <li><strong>AI inteqrasiyası:</strong> Süni intellekt alətləri veb inkişafın ayrılmaz hissəsinə çevrilir</li>
                <li><strong>Server Components:</strong> React Server Components kimi yeni arxitekturalar performansı artırır</li>
                <li><strong>Edge Computing:</strong> Məlumatların istifadəçiyə daha yaxın yerdə işlənməsi</li>
                <li><strong>WebAssembly:</strong> Yüksək performanslı veb proqramlar üçün artan istifadə</li>
            </ul>
            
            <h3>Framework-lər:</h3>
            <p>Next.js, Astro və Remix kimi framework-lər daha da populyarlaşır. Bunlar SSR (Server-Side Rendering) və SSG (Static Site Generation) imkanları ilə performans və SEO-nu yaxşılaşdırır.</p>
            
            <h3>Nəticə:</h3>
            <p>2024-cü il veb development sahəsində innovasiyalarla doludur. Yeni texnologiyaları öyrənmək və tətbiq etmək bu sahədə uğurlu olmaq üçün vacibdir.</p>
        `
    },
    2: {
        title: "React ilə Modern UI Yaratmaq",
        category: "Tutorial",
        date: "10 Noyabr 2024",
        content: `
            <p>React istifadə edərək müasir və istifadəçi dostu interfeyslər yaratmaq üçün praktiki təlimatlar və məsləhətlər.</p>
            
            <h3>1. Component Strukturu:</h3>
            <p>Yaxşı strukturlaşdırılmış komponentlər yaratmaq vacibdir. Hər komponent yalnız bir məsuliyyət daşımalıdır.</p>
            <pre><code>function Button({ children, onClick, variant = 'primary' }) {
  return (
    &lt;button 
      className={\btn btn-\${variant}\}
      onClick={onClick}
    &gt;
      {children}
    &lt;/button&gt;
  );
}</code></pre>
            
            <h3>2. Hooks İstifadəsi:</h3>
            <ul>
                <li><strong>useState:</strong> Komponent state-ini idarə etmək üçün</li>
                <li><strong>useEffect:</strong> Side effects üçün</li>
                <li><strong>useContext:</strong> Global state paylaşımı</li>
                <li><strong>Custom Hooks:</strong> Təkrar istifadə olunan məntiq</li>
            </ul>
            
            <h3>3. Performance Optimizasiyası:</h3>
            <p>React.memo, useMemo və useCallback istifadə edərək lazımsız render-lərdən qaçın.</p>
            
            <h3>Best Practices:</h3>
            <ul>
                <li>Kiçik və yenidən istifadə olunan komponentlər yaradın</li>
                <li>Props-ları düzgün strukturlaşdırın</li>
                <li>Error boundary-lər əlavə edin</li>
                <li>Accessibility-ni unutmayın</li>
            </ul>
        `
    },
    3: {
        title: "Responsive Design Prinsipləri",
        category: "Design",
        date: "5 Noyabr 2024",
        content: `
            <p>Responsive dizayn müasir veb inkişafın əsas tələblərindən biridir. Bu məqalədə responsive saytlar yaratmağın əsas prinsiplərini öyrənəcəyik.</p>
            
            <h3>1. Mobile-First Yanaşma:</h3>
            <p>Dizaynı əvvəlcə mobil cihazlar üçün hazırlayın, sonra daha böyük ekranlara uyğunlaşdırın.</p>
            
            <h3>2. Flexbox və Grid:</h3>
            <p>CSS Flexbox və Grid layout sistemlərindən istifadə edərək fleksibel və responsiv düzənlər yaradın.</p>
            <pre><code>.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}</code></pre>
            
            <h3>3. Media Queries:</h3>
            <p>Müxtəlif ekran ölçüləri üçün fərqli stillər tətbiq edin:</p>
            <pre><code>@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
}</code></pre>
            
            <h3>4. Responsive Şəkillər:</h3>
            <ul>
                <li>srcset atributundan istifadə edin</li>
                <li>picture elementi ilə fərqli formatlar</li>
                <li>CSS-də max-width: 100% təyin edin</li>
            </ul>
            
            <h3>5. Viewport Meta Tag:</h3>
            <p>HTML head-də viewport meta tag-i əlavə etməyi unutmayın:</p>
            <pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>
        `
    },
    4: {
        title: "Git və GitHub: Başlanğıc Bələdçisi",
        category: "Tutorial",
        date: "1 Noyabr 2024",
        content: `
            <p>Git və GitHub versiya nəzarət sistemləri hər proqramçının bilməli olduğu əsas alətlərdir.</p>
            
            <h3>Git Nədir?</h3>
            <p>Git paylanmış versiya nəzarət sistemidir. Kodunuzdakı dəyişiklikləri izləyir və komanda işini asanlaşdırır.</p>
            
            <h3>Əsas Git Əmrləri:</h3>
            <pre><code># Repository yaratmaq
git init

# Dəyişiklikləri əlavə etmək
git add .

# Commit etmək
git commit -m "Mesaj"

# Remote repository-yə göndərmək
git push origin main

# Yeniləmələri çəkmək
git pull</code></pre>
            
            <h3>Branch-larla İş:</h3>
            <ul>
                <li>Yeni branch yaratmaq: <code>git branch feature-name</code></li>
                <li>Branch-a keçmək: <code>git checkout feature-name</code></li>
                <li>Branch-ları birləşdirmək: <code>git merge feature-name</code></li>
            </ul>
            
            <h3>GitHub Xüsusiyyətləri:</h3>
            <ul>
                <li><strong>Pull Requests:</strong> Kod dəyişikliklərini rəy üçün göndərin</li>
                <li><strong>Issues:</strong> Bug-ları və feature-ları izləyin</li>
                <li><strong>Actions:</strong> CI/CD proseslərini avtomatlaşdırın</li>
                <li><strong>Pages:</strong> Static saytları pulsuz host edin</li>
            </ul>
            
            <h3>Best Practices:</h3>
            <ul>
                <li>Tez-tez commit edin</li>
                <li>Aydın commit mesajları yazın</li>
                <li>.gitignore faylından istifadə edin</li>
                <li>Main branch-ı qorumalı saxlayın</li>
            </ul>
        `
    },
    5: {
        title: "CSS Grid və Flexbox",
        category: "CSS",
        date: "28 Oktyabr 2024",
        content: `
            <p>CSS Grid və Flexbox müasir layout yaratmaq üçün ən güclü alətlərdir. Bu məqalədə hər ikisini müqayisə edib, nə zaman hansından istifadə etməyi öyrənəcəyik.</p>
            
            <h3>Flexbox - Bir Ölçülü Layout:</h3>
            <p>Flexbox elementləri bir sıra və ya sütunda düzmək üçün idealdır.</p>
            <pre><code>.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}</code></pre>
            
            <h3>Flexbox İstifadə Halları:</h3>
            <ul>
                <li>Navigation bar-lar</li>
                <li>Kartların sıralanması</li>
                <li>Mərkəzləşdirmə</li>
                <li>Footer elementləri</li>
            </ul>
            
            <h3>CSS Grid - İki Ölçülü Layout:</h3>
            <p>Grid həm sıralar, həm də sütunlarla kompleks layout-lar yaratmağa imkan verir.</p>
            <pre><code>.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 2rem;
}</code></pre>
            
            <h3>Grid İstifadə Halları:</h3>
            <ul>
                <li>Səhifə layout-ları</li>
                <li>Qalereya və portfolio</li>
                <li>Dashboard-lar</li>
                <li>Responsive card grid-lər</li>
            </ul>
            
            <h3>Nə Zaman Hansını İstifadə Etmək?</h3>
            <ul>
                <li><strong>Flexbox:</strong> Bir istiqamətdə (sıra və ya sütun) elementlər düzmək üçün</li>
                <li><strong>Grid:</strong> İki ölçülü, kompleks layout-lar üçün</li>
                <li>İkisini birlikdə də istifadə edə bilərsiniz!</li>
            </ul>
        `
    },
    6: {
        title: "Async JavaScript: Promise və Async/Await",
        category: "JavaScript",
        date: "20 Oktyabr 2024",
        content: `
            <p>JavaScript-də asinxron proqramlaşdırma API çağırışları və məlumat əldə etmək üçün çox vacibdir.</p>
            
            <h3>Promise Nədir?</h3>
            <p>Promise gələcəkdə tamamlanacaq əməliyyatı təmsil edir. Üç vəziyyəti var: pending, fulfilled, rejected.</p>
            <pre><code>const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Məlumat əldə edildi');
  }, 1000);
});

fetchData
  .then(data => console.log(data))
  .catch(error => console.error(error));</code></pre>
            
            <h3>Async/Await Sintaksisi:</h3>
            <p>Async/await Promise-lərlə işləməyi daha asan və oxunaqlı edir.</p>
            <pre><code>async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Xəta:', error);
  }
}

getData();</code></pre>
            
            <h3>Çoxsaylı Promise-lər:</h3>
            <ul>
                <li><strong>Promise.all:</strong> Bütün promise-lər tamamlanana qədər gözlə</li>
                <li><strong>Promise.race:</strong> İlk tamamlanan promise-i al</li>
                <li><strong>Promise.allSettled:</strong> Bütün nəticələri al (uğurlu və uğursuz)</li>
            </ul>
            <pre><code>const promises = [fetch(url1), fetch(url2), fetch(url3)];
const results = await Promise.all(promises);</code></pre>
            
            <h3>Best Practices:</h3>
            <ul>
                <li>Həmişə error handling əlavə edin (try-catch)</li>
                <li>Loading state-lərini idarə edin</li>
                <li>Timeout-lar təyin edin</li>
                <li>Lazımsız nested promise-lərdən qaçın</li>
            </ul>
        `
    }
};


const projectData = {
    1: {
        title: "E-Commerce Platforması",
        description: "React və Node.js ilə hazırlanmış tam funksional onlayn mağaza.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu tam funksional e-commerce platforması müasir veb texnologiyaları istifadə edərək yaradılmışdır. İstifadəçilər məhsullara baxa, səbətə əlavə edə və təhlükəsiz ödəniş edə bilərlər.</p>
            
            <h3>Xüsusiyyətlər:</h3>
            <ul>
                <li>İstifadəçi authentication və authorization</li>
                <li>Məhsul axtarışı və filtrasiyası</li>
                <li>Səbət funksionallığı</li>
                <li>Ödəniş inteqrasiyası (Stripe)</li>
                <li>Admin panel</li>
                <li>Responsive dizayn</li>
                <li>Real-time məlumat yeniləmələri</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>Frontend:</strong> React, Redux, React Router, Axios</li>
                <li><strong>Backend:</strong> Node.js, Express, JWT</li>
                <li><strong>Database:</strong> MongoDB, Mongoose</li>
                <li><strong>Hosting:</strong> Vercel (Frontend), Heroku (Backend)</li>
            </ul>
            
            <h3>Texniki Detallar:</h3>
            <p>Layihə microservices arxitekturasından istifadə edir. RESTful API ilə frontend və backend ayrılmışdır. Redux state management üçün istifadə olunur və responsive dizayn CSS Grid və Flexbox ilə həyata keçirilir.</p>
        `,
        tech: ["React", "Node.js", "MongoDB", "Redux", "Express"],
        github: "https://github.com/example/ecommerce",
        demo: "https://example-ecommerce.vercel.app"
    },
    2: {
        title: "Portfolio Şablon",
        description: "Responsiv və modern portfolio vebsayt şablonu.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu portfolio şablon proqramçılar və dizaynerlər üçün hazırlanmış müasir və responsiv şablondur. Asanlıqla fərdiləşdirilə bilər.</p>
            
            <h3>Xüsusiyyətlər:</h3>
            <ul>
                <li>Tam responsiv dizayn</li>
                <li>Smooth scroll animasiyaları</li>
                <li>Dark/Light mode dəstəyi</li>
                <li>Dinamik layihə kartları</li>
                <li>Kontakt formu</li>
                <li>SEO optimallaşdırılmış</li>
                <li>Sürətli yüklənmə</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>HTML5:</strong> Semantic markup</li>
                <li><strong>CSS3:</strong> Flexbox, Grid, Custom properties</li>
                <li><strong>JavaScript:</strong> Vanilla JS, ES6+</li>
                <li><strong>Animasiyalar:</strong> CSS transitions və keyframes</li>
            </ul>
            
            <h3>Fərdiləşdirmə:</h3>
            <p>Şablon asanlıqla fərdiləşdirilə bilər. Rənglər, şriftlər və layout CSS variables vasitəsilə dəyişdirilir. Content-i JSON faylından oxuyur, ona görə də yeniləmələr asandır.</p>
        `,
        tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        github: "https://github.com/example/portfolio",
        demo: "https://example-portfolio.netlify.app"
    },
    3: {
        title: "Task Manager App",
        description: "İstifadəçi dostu tapşırıq idarəetmə proqramı.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu task manager proqramı istifadəçilərə tapşırıqlarını effektiv şəkildə idarə etməyə kömək edir. Real-time sync və çox platformalı dəstək təklif edir.</p>
            
            <h3>Əsas Funksiyalar:</h3>
            <ul>
                <li>Tapşırıq yaratma, redaktə və silmə</li>
                <li>Prioritet və son tarix təyini</li>
                <li>Kateqoriyalar və etiketlər</li>
                <li>Axtarış və filtrasiya</li>
                <li>Drag-and-drop interface</li>
                <li>Progress tracking</li>
                <li>Bildirişlər sistemi</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>Frontend:</strong> React, React DnD, Tailwind CSS</li>
                <li><strong>Backend:</strong> Firebase (Auth, Firestore, Cloud Functions)</li>
                <li><strong>State Management:</strong> React Context API</li>
                <li><strong>Notifications:</strong> Firebase Cloud Messaging</li>
            </ul>
            
            <h3>Performance:</h3>
            <p>Layihə performans üçün optimallaşdırılmışdır. Lazy loading, code splitting və memoization texnikalarından istifadə olunur. Firebase real-time database sayəsində məlumatlar dərhal sinxronlaşır.</p>
        `,
        tech: ["React", "Firebase", "Tailwind", "Context API"],
        github: "https://github.com/example/taskmanager",
        demo: "https://example-tasks.web.app"
    },
    4: {
        title: "Weather Dashboard",
        description: "Hava proqnozu və statistika göstərən interaktiv dashboard.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu weather dashboard real-time hava məlumatları və proqnozlar göstərir. Vizual qrafiklər və interaktiv xəritələrlə zəngindir.</p>
            
            <h3>Xüsusiyyətlər:</h3>
            <ul>
                <li>Real-time hava məlumatları</li>
                <li>7 günlük proqnoz</li>
                <li>Saatlıq hava dəyişiklikləri</li>
                <li>İnteraktiv hava xəritəsi</li>
                <li>Şəhər axtarışı və geolocation</li>
                <li>Sevimli şəhərlər</li>
                <li>Hava xəbərdarlıqları</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>API:</strong> OpenWeatherMap API</li>
                <li><strong>Charts:</strong> Chart.js, Recharts</li>
                <li><strong>Maps:</strong> Leaflet.js</li>
                <li><strong>JavaScript:</strong> Vanilla JS, ES6+ features</li>
                <li><strong>Styling:</strong> CSS3, CSS Grid</li>
            </ul>
            
            <h3>Vizual Elementlər:</h3>
            <p>Dashboard müxtəlif qrafiklər təqdim edir: temperatur trendi, yağış ehtimalı, külək sürəti və s. Hər bir məlumat vizual olaraq cəlbedici şəkildə təqdim olunur.</p>
        `,
        tech: ["JavaScript", "API", "Chart.js", "Leaflet"],
        github: "https://github.com/example/weather",
        demo: "https://example-weather.netlify.app"
    },
    5: {
        title: "Blog Platforması",
        description: "CMS funksiyalı blog saytı.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu blog platforması müəlliflərə öz məqalələrini yazmaq və paylaşmaq üçün güclü alət təqdim edir. CMS funksiyaları ilə tam nəzarət mümkündür.</p>
            
            <h3>Əsas Funksiyalar:</h3>
            <ul>
                <li>Rich text editor (məqalə yazma)</li>
                <li>Şəkil və media upload</li>
                <li>Kateqoriya və tag sistemi</li>
                <li>Şərh və reytinq sistemi</li>
                <li>İstifadəçi profil səhifələri</li>
                <li>Axtarış və filtrasiya</li>
                <li>SEO optimallaşdırma</li>
                <li>Social media paylaşım</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>Frontend:</strong> React, Next.js</li>
                <li><strong>Backend:</strong> Node.js, Express</li>
                <li><strong>Database:</strong> PostgreSQL, Prisma ORM</li>
                <li><strong>Auth:</strong> NextAuth.js</li>
                <li><strong>Editor:</strong> Draft.js</li>
                <li><strong>Styling:</strong> Styled Components</li>
            </ul>
            
            <h3>SEO və Performance:</h3>
            <p>Next.js SSR və SSG funksiyaları sayəsində SEO və performans yüksək səviyyədədir. Metadata dinamik olaraq yaradılır və Open Graph protokolu dəstəklənir.</p>
        `,
        tech: ["React", "Express", "PostgreSQL", "Next.js"],
        github: "https://github.com/example/blog",
        demo: "https://example-blog.vercel.app"
    },
    6: {
        title: "Chat Application",
        description: "Real-time mesajlaşma proqramı.",
        fullDescription: `
            <h3>Layihə Haqqında:</h3>
            <p>Bu chat proqramı real-time mesajlaşma imkanı təqdim edir. Şəxsi və qrup söhbətləri, fayl paylaşımı və daha çox xüsusiyyətləri var.</p>
            
            <h3>Xüsusiyyətlər:</h3>
            <ul>
                <li>Real-time mesajlaşma</li>
                <li>Şəxsi və qrup söhbətləri</li>
                <li>Fayl və şəkil paylaşımı</li>
                <li>Online/Offline status</li>
                <li>Typing indicator</li>
                <li>Mesaj oxunma statusu</li>
                <li>Emojilər və reaksiyalar</li>
                <li>Sesli və video zəng</li>
            </ul>
            
            <h3>Texnologiyalar:</h3>
            <ul>
                <li><strong>Real-time:</strong> Socket.io</li>
                <li><strong>Frontend:</strong> React, Redux</li>
                <li><strong>Backend:</strong> Node.js, Express</li>
                <li><strong>Database:</strong> MongoDB</li>
                <li><strong>Video:</strong> WebRTC, Simple-peer</li>
                <li><strong>Storage:</strong> AWS S3 (fayllar üçün)</li>
            </ul>
            
            <h3>Real-time Arxitektura:</h3>
            <p>Socket.io WebSocket protokolu istifadə edərək real-time əlaqə təmin edir. Mesajlar dərhal çatdırılır və status yeniləmələri avtomatik baş verir. Video zəng üçün WebRTC peer-to-peer əlaqə yaradır.</p>
        `,
        tech: ["Socket.io", "React", "Node.js", "WebRTC"],
        github: "https://github.com/example/chat",
        demo: "https://example-chat.herokuapp.com"
    }
};


function createModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}


function showModal(title, content) {
    let modal = document.querySelector('.modal');
    if (!modal) {
        modal = createModal();
    }
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.innerHTML = `
        <h2>${title}</h2>
        <div class="modal-text">${content}</div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    

    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    closeBtn.onclick = closeModal;
    overlay.onclick = closeModal;
    
  
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}


document.addEventListener('DOMContentLoaded', () => {
    const blogLinks = document.querySelectorAll('.blog-link');
    blogLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const blogId = index + 1;
            if (blogData[blogId]) {
                showModal(blogData[blogId].title, blogData[blogId].content);
            }
        });
    });
    

    const projectDemos = document.querySelectorAll('.project-card .btn-primary');
    projectDemos.forEach((btn, index) => {
        if (btn.textContent.trim() === 'Demo') {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = index + 1;
                if (projectData[projectId]) {
                    showModal(
                        projectData[projectId].title,
                        projectData[projectId].fullDescription
                    );
                }
            });
        }
    });
});
