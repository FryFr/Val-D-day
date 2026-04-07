document.addEventListener("DOMContentLoaded", () => {
    // 1. GENERATE SPARKLES
    const sparklesContainer = document.getElementById("sparkles-container");
    const numSparkles = 50;

    for (let i = 0; i < numSparkles; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        // Random positioning
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.top = `${Math.random() * 100}vh`;
        // Random sizes and animation durations
        const size = Math.random() * 3 + 1;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.animationDuration = `${Math.random() * 3 + 2}s`;
        sparkle.style.animationDelay = `${Math.random() * 5}s`;
        
        sparklesContainer.appendChild(sparkle);
    }

    // 2. ENVELOPE / ENTRANCE LOGIC
    const envelope = document.getElementById("envelope");
    const entranceView = document.getElementById("entrance-view");
    const envelopeWrapper = document.querySelector(".envelope-wrapper");
    const mainView = document.getElementById("main-view");

    let isOpened = false;

    envelope.addEventListener("click", () => {
        if (isOpened) return;
        isOpened = true;

        // Open the envelope
        envelope.classList.add("open");

        // Esperamos a que la animación de la carta termine (aprox 1.2s total)
        setTimeout(() => {
            // Bajamos un poco el contenedor y lo empezamos a desvanecer
            envelopeWrapper.classList.add("fade-out");
            
            // Un instante después, iniciamos el cruce (cross-fade)
            setTimeout(() => {
                entranceView.classList.add("hidden"); // Esto dispara opacity: 0 en 1.5s
                
                mainView.style.display = "block"; // Aseguramos que el main esté visible en DOM
                void mainView.offsetWidth; // Forzamos un reflow para que corra la transición
                
                mainView.classList.add("visible"); // Opacity 1
                window.scrollTo(0, 0);

                // Finalmente escondemos completamente la pantalla inicial del DOM
                setTimeout(() => {
                    entranceView.style.display = "none";
                }, 1500); // 1.5s para terminar el fade out

            }, 400); // 400ms después de que el contenedor empieza a bajar y perder foco
        }, 1200); // 1.2s tiempo de la carta saliendo
    });

    // 3. COUNTDOWNS
    // Parse Dates
    // We assume April 18, 2026, 14:00:00 is the main celebration
    const partyDate = new Date("2026-04-18T14:00:00").getTime();
    
    // Birthday is on the 16th
    const birthdayDate = new Date("2026-04-16T00:00:00").getTime();

    // DOM Elements
    const pDays = document.getElementById("p-days");
    const pHours = document.getElementById("p-hours");
    const pMins = document.getElementById("p-mins");
    const pSecs = document.getElementById("p-secs");
    const bDays = document.getElementById("b-days");
    const bHours = document.getElementById("b-hours");
    const bMins = document.getElementById("b-mins");
    const bSecs = document.getElementById("b-secs");

    function updateCountdowns() {
        const now = new Date().getTime();
        
        // Party Countdown
        const distanceToParty = partyDate - now;

        if (distanceToParty > 0) {
            const d = Math.floor(distanceToParty / (1000 * 60 * 60 * 24));
            const h = Math.floor((distanceToParty % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distanceToParty % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distanceToParty % (1000 * 60)) / 1000);

            pDays.innerText = d.toString().padStart(2, "0");
            pHours.innerText = h.toString().padStart(2, "0");
            pMins.innerText = m.toString().padStart(2, "0");
            pSecs.innerText = s.toString().padStart(2, "0");
        } else {
            pDays.innerText = "00";
            pHours.innerText = "00";
            pMins.innerText = "00";
            pSecs.innerText = "00";
        }

        // Bday Full Countdown
        const distanceToBday = birthdayDate - now;
        if (distanceToBday > 0) {
            const bd = Math.floor(distanceToBday / (1000 * 60 * 60 * 24));
            const bh = Math.floor((distanceToBday % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const bm = Math.floor((distanceToBday % (1000 * 60 * 60)) / (1000 * 60));
            const bs = Math.floor((distanceToBday % (1000 * 60)) / 1000);
            
            bDays.innerText = bd.toString().padStart(2, "0");
            bHours.innerText = bh.toString().padStart(2, "0");
            bMins.innerText = bm.toString().padStart(2, "0");
            bSecs.innerText = bs.toString().padStart(2, "0");
        } else {
            bDays.innerText = "00";
            bHours.innerText = "00";
            bMins.innerText = "00";
            bSecs.innerText = "00";
        }
    }

    // Run every second
    setInterval(updateCountdowns, 1000);
    updateCountdowns(); // Initial call

    // 4. MAP TOGGLE
    const mapBtn = document.getElementById("show-map-btn");
    const mapWrapper = document.getElementById("map-wrapper");

    let mapVisible = false;
    mapBtn.addEventListener("click", () => {
        mapVisible = !mapVisible;
        if (mapVisible) {
            mapWrapper.classList.add("visible");
            mapBtn.innerText = "Ocultar Mapa";
            // Scroll to map
            setTimeout(() => {
                mapWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 500);
        } else {
            mapWrapper.classList.remove("visible");
            mapBtn.innerText = "Rastrear Coordenadas";
        }
    });

    // 5. MEMORY GALAXY (Variantes flotantes a lo largo del sitio)
    function populateScatteredMemories() {
        const memoryGalaxy = document.createElement('div');
        memoryGalaxy.id = 'memory-galaxy';
        document.getElementById('main-view').appendChild(memoryGalaxy);

        const shapes = ['shape-square', 'shape-cat'];
        const anims = ['anim-float1', 'anim-float2', 'anim-swing', 'anim-pulse-slow'];

        Object.assign(document.getElementById('main-view').style, { position: 'relative' });

        for (let i = 6; i <= 24; i++) {
            const mem = document.createElement('div');
            mem.classList.add('scatter-mem');
            
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const anim = anims[Math.floor(Math.random() * anims.length)];
            mem.classList.add(shape, anim);
            
            const slice = (90 / 19);
            const topBase = 5 + (i - 6) * slice;
            const topOffset = (Math.random() * slice) - (slice / 2);
            mem.style.top = `${topBase + topOffset}%`;
            
            const isLeft = Math.random() > 0.5;
            mem.style.left = isLeft ? `${Math.random() * 20}%` : '';
            mem.style.right = !isLeft ? `${Math.random() * 20}%` : '';

            let sizeMult = 0.5 + Math.random() * 0.8; 
            let sizePx = Math.floor(110 * sizeMult);
            
            // Si es gato, hacerlo bastante más grande para que se aprecie!
            if (shape === 'shape-cat') {
                sizePx += 80;
            }
            
            mem.style.width = `${sizePx}px`;
            mem.style.height = `${sizePx}px`;

            const baseRotate = Math.floor(Math.random() * 60) - 30;
            mem.style.transform = `rotate(${baseRotate}deg)`;

            const img = document.createElement('img');
            img.src = `Images/${i}.jpeg`;
            mem.appendChild(img);
            
            memoryGalaxy.appendChild(mem);
        }
    }

    populateScatteredMemories();
});
