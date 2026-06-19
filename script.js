document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Navigation Scrolled State & Mobile Menu Toggle
    // ----------------------------------------------------
    const header = document.getElementById('main-header');
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Close menu when clicking nav link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        });
    });


    // ----------------------------------------------------
    // 2. Destinations Hub Data & Tab Switch
    // ----------------------------------------------------
    const destinationsData = {
        mars: {
            title: 'Mars',
            tagline: 'The Rust-Colored Planet',
            desc: 'Mars offers a breathtaking rust-red landscape of towering volcanoes, deep canyon networks, and frozen polar caps. It\'s the pioneer colony of humanity\'s multiplanetary future.',
            distance: '225M km',
            duration: '150 Days',
            gravity: '0.38g',
            ring: false,
            img: 'mars.png'
        },
        europa: {
            title: 'Europa',
            tagline: 'Liquid Oceans Under Ice',
            desc: 'Europa is Jupiter\'s frozen moon, hiding a massive subterranean saltwater ocean containing twice the water of Earth. Explore ice caves and check for signs of extra-terrestrial life.',
            distance: '628M km',
            duration: '2.5 Years',
            gravity: '0.13g',
            ring: false,
            img: 'europa.png'
        },
        titan: {
            title: 'Titan',
            tagline: 'Methane Lakes & Golden Haze',
            desc: 'Saturn\'s largest moon, Titan, boasts a thick orange atmosphere, freezing temperatures, and vast, calm lakes of liquid methane. Ideal for low-gravity human flight with simple strap-on wings.',
            distance: '1.2B km',
            duration: '4.8 Years',
            gravity: '0.14g',
            ring: true,
            img: 'titan.png'
        },
        kepler: {
            title: 'Kepler-186f',
            tagline: 'Deep Space Exoplanet Voyage',
            desc: 'The first Earth-sized exoplanet discovered in the habitable zone of another star. Experience deep stasis flight to a lush, red-dwarf-warmed ecosystem light-years from Earth.',
            distance: '5.5 Quadrillion km',
            duration: '75 Years (Stasis)',
            gravity: '1.1g',
            ring: false,
            img: 'kepler.png'
        }
    };

    const tabs = document.querySelectorAll('.dest-tab');
    const destTitle = document.getElementById('dest-title');
    const destTagline = document.getElementById('dest-tagline');
    const destDesc = document.getElementById('dest-desc');
    const destDistance = document.getElementById('dest-distance');
    const destDuration = document.getElementById('dest-duration');
    const destGravity = document.getElementById('dest-gravity');
    const destImg = document.getElementById('dest-img');
    const ringElement = document.getElementById('planet-ring-element');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const key = tab.getAttribute('data-dest');
            const data = destinationsData[key];

            // Animate transition smoothly
            document.getElementById('destination-details-view').style.opacity = '0.3';
            setTimeout(() => {
                destTitle.textContent = data.title;
                destTagline.textContent = data.tagline;
                destDesc.textContent = data.desc;
                destDistance.textContent = data.distance;
                destDuration.textContent = data.duration;
                destGravity.textContent = data.gravity;
                destImg.src = data.img;
                destImg.alt = data.title + " Destination";

                if (data.ring) {
                    ringElement.style.display = 'block';
                } else {
                    ringElement.style.display = 'none';
                }

                document.getElementById('destination-details-view').style.opacity = '1';
            }, 250);
        });
    });


    // ----------------------------------------------------
    // 3. Spacecraft Configurator & Real-Time Price
    // ----------------------------------------------------
    const destSelect = document.getElementById('select-destination');
    const capsuleCards = document.querySelectorAll('.capsule-card');
    const addonItems = document.querySelectorAll('.addon-item');
    
    // Price display targets
    const calcBase = document.getElementById('calc-base');
    const calcCabin = document.getElementById('calc-cabin');
    const calcAddons = document.getElementById('calc-addons');
    const calcTotal = document.getElementById('calc-total');

    let basePrice = 250000;
    let cabinPrice = 0;
    let addonsTotal = 0;

    function formatCurrency(amount) {
        return '$' + amount.toLocaleString();
    }

    function updatePrice() {
        // Get base price from selection option
        const selectedOption = destSelect.options[destSelect.selectedIndex];
        basePrice = parseInt(selectedOption.getAttribute('data-price')) || 0;

        // Addons price
        addonsTotal = 0;
        addonItems.forEach(item => {
            const checkbox = item.querySelector('input[type="checkbox"]');
            if (checkbox.checked) {
                addonsTotal += parseInt(item.getAttribute('data-price')) || 0;
                item.classList.add('checked');
            } else {
                item.classList.remove('checked');
            }
        });

        // Set visual text
        calcBase.textContent = formatCurrency(basePrice);
        calcCabin.textContent = formatCurrency(cabinPrice);
        calcAddons.textContent = formatCurrency(addonsTotal);
        
        const total = basePrice + cabinPrice + addonsTotal;
        calcTotal.textContent = formatCurrency(total);
    }

    // Event listeners
    destSelect.addEventListener('change', updatePrice);

    capsuleCards.forEach(card => {
        card.addEventListener('click', () => {
            capsuleCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            cabinPrice = parseInt(card.getAttribute('data-price')) || 0;
            updatePrice();
        });
    });

    addonItems.forEach(item => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        
        // Clicking the label or outer box checks the input
        item.addEventListener('click', (e) => {
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
            }
            updatePrice();
        });
    });


    // ----------------------------------------------------
    // 4. Mission Control Countdown
    // ----------------------------------------------------
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 42); // 42 days out
    targetDate.setHours(targetDate.getHours() + 15);
    targetDate.setMinutes(targetDate.getMinutes() + 8);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('timer-days').textContent = String(days).padStart(2, '0');
        document.getElementById('timer-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('timer-mins').textContent = String(minutes).padStart(2, '0');
        document.getElementById('timer-secs').textContent = String(seconds).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();


    // ----------------------------------------------------
    // 5. Telemetry & Simulation Updates
    // ----------------------------------------------------
    const speedEl = document.getElementById('voyager-speed');
    const radEl = document.getElementById('telemetry-rad');
    const pressEl = document.getElementById('telemetry-press');
    const coordEl = document.getElementById('sector-coord');
    const hullEl = document.getElementById('telemetry-hull');

    let currentSpeed = 48220;
    let hullIntegrity = 99.8;

    setInterval(() => {
        // Random slight speed fluctuations
        currentSpeed += Math.floor(Math.random() * 21) - 10;
        speedEl.textContent = currentSpeed.toLocaleString() + ' km/h';

        // Minor hull fluctuations
        if (Math.random() > 0.85) {
            hullIntegrity = Math.max(98.5, Math.min(100, hullIntegrity + (Math.random() * 0.2 - 0.1)));
            hullEl.textContent = hullIntegrity.toFixed(1) + '%';
        }

        // Random solar radiation spikes
        const rad = (1.3 + Math.random() * 0.3).toFixed(2);
        radEl.textContent = `Normal (${rad} Sv)`;

        // Random coordinates shift
        const dec = (349.52 + Math.random() * 0.05 - 0.025).toFixed(3);
        coordEl.textContent = `${dec}-DEC-A`;
    }, 4000);


    // ----------------------------------------------------
    // 6. Fleet Showcase Active Tab Switcher
    // ----------------------------------------------------
    const fleetData = {
        clipper: {
            name: 'Starlight Clipper',
            tagline: 'Hyper-efficient cruiser designed for fast orbits and near-solar navigation.',
            speed: 'Mach 28',
            speedWidth: '75%',
            propulsion: 'Fusion Drive',
            propWidth: '80%',
            capacity: '12 Crew Members',
            capWidth: '30%',
            range: '500M km',
            rangeWidth: '60%',
            icon: 'fa-plane-up'
        },
        voyager: {
            name: 'Nebula Voyager',
            tagline: 'High-luxury exploration liner carrying hundreds across the outer solar system.',
            speed: 'Mach 16',
            speedWidth: '55%',
            propulsion: 'Plasma Thruster',
            propWidth: '70%',
            capacity: '150 Passengers',
            capWidth: '75%',
            range: '1.5B km',
            rangeWidth: '85%',
            icon: 'fa-rocket'
        },
        titan: {
            name: 'Orion Titan',
            tagline: 'Heavy freighter designed for massive cargo and long haul deep-space planetary colonies.',
            speed: 'Mach 9',
            speedWidth: '40%',
            propulsion: 'Nuclear Thermal',
            propWidth: '95%',
            capacity: '500 Colonists',
            capWidth: '95%',
            range: '3.2B km',
            rangeWidth: '98%',
            icon: 'fa-ship'
        }
    };

    const fleetCards = document.querySelectorAll('.fleet-card');
    const shipName = document.getElementById('ship-name');
    const shipTagline = document.getElementById('ship-tagline');
    const shipIcon = document.getElementById('ship-icon');

    const specSpeedVal = document.getElementById('spec-speed-val');
    const specSpeedFill = document.getElementById('spec-speed-fill');
    const specPropVal = document.getElementById('spec-prop-val');
    const specPropFill = document.getElementById('spec-prop-fill');
    const specCapVal = document.getElementById('spec-cap-val');
    const specCapFill = document.getElementById('spec-cap-fill');
    const specRangeVal = document.getElementById('spec-range-val');
    const specRangeFill = document.getElementById('spec-range-fill');

    fleetCards.forEach(card => {
        card.addEventListener('click', () => {
            fleetCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const key = card.getAttribute('data-ship');
            const data = fleetData[key];

            // Animate details transition
            document.querySelector('.fleet-specs-view').style.opacity = '0.3';
            
            setTimeout(() => {
                shipName.textContent = data.name;
                shipTagline.textContent = data.tagline;
                
                // Switch icon classes
                shipIcon.className = `fa-solid ${data.icon} ship-icon-glow`;

                // Update spec values
                specSpeedVal.textContent = data.speed;
                specSpeedFill.style.width = data.speedWidth;

                specPropVal.textContent = data.propulsion;
                specPropFill.style.width = data.propWidth;

                specCapVal.textContent = data.capacity;
                specCapFill.style.width = data.capWidth;

                specRangeVal.textContent = data.range;
                specRangeFill.style.width = data.rangeWidth;

                document.querySelector('.fleet-specs-view').style.opacity = '1';
            }, 250);
        });
    });


    // ----------------------------------------------------
    // 7. Space Academy Prep Simulator Logic
    // ----------------------------------------------------
    const driftingAstro = document.getElementById('drifting-astronaut');
    const stabilizeBtn = document.getElementById('stabilize-thruster-btn');
    const resetThrusterBtn = document.getElementById('reset-thruster-btn');
    const simStatusAlert = document.getElementById('sim-status-alert');
    const checkZeroG = document.getElementById('check-zerog');
    const currZeroG = document.getElementById('curr-zerog');

    const reentrySlider = document.getElementById('reentry-angle-slider');
    const reentryAngleVal = document.getElementById('reentry-angle-val');
    const reentryTemp = document.getElementById('reentry-temp');
    const reentryStatus = document.getElementById('reentry-vector-status');
    const checkReentry = document.getElementById('check-reentry');
    const currReentry = document.getElementById('curr-reentry');

    const academyPercent = document.getElementById('academy-percent-val');
    const academyProgressFill = document.getElementById('academy-progress-fill');

    let zeroGCompleted = false;
    let reentryCompleted = false;

    function updateAcademyProgress() {
        let completedCount = 1; // Medical is always completed
        if (zeroGCompleted) completedCount++;
        if (reentryCompleted) completedCount++;

        const percentage = Math.round((completedCount / 3) * 100);
        academyPercent.textContent = percentage + '%';
        academyProgressFill.style.width = percentage + '%';
    }

    // Zero-G Simulator
    driftingAstro.classList.add('drift');

    stabilizeBtn.addEventListener('click', () => {
        driftingAstro.classList.remove('drift');
        driftingAstro.style.left = '50%';
        driftingAstro.style.top = '40%';
        driftingAstro.style.transform = 'translate(-50%, -50%) rotate(0deg)';
        
        simStatusAlert.textContent = 'STABILIZED - SIMULATION CLEAR';
        simStatusAlert.style.color = '#10b981';
        simStatusAlert.style.background = 'rgba(16, 185, 129, 0.1)';
        simStatusAlert.style.borderColor = 'rgba(16, 185, 129, 0.2)';
        
        checkZeroG.className = 'fa-solid fa-circle-check';
        currZeroG.classList.add('completed');
        
        zeroGCompleted = true;
        updateAcademyProgress();
    });

    resetThrusterBtn.addEventListener('click', () => {
        driftingAstro.style.left = '15%';
        driftingAstro.style.top = '40%';
        driftingAstro.style.transform = '';
        setTimeout(() => {
            driftingAstro.classList.add('drift');
        }, 10);

        simStatusAlert.textContent = 'DRIFTING OUT OF RANGE';
        simStatusAlert.style.color = '#ef4444';
        simStatusAlert.style.background = 'rgba(239, 68, 68, 0.1)';
        simStatusAlert.style.borderColor = 'rgba(239, 68, 68, 0.2)';

        checkZeroG.className = 'fa-solid fa-circle';
        currZeroG.classList.remove('completed');
        
        zeroGCompleted = false;
        updateAcademyProgress();
    });

    // Re-entry Simulator Slider
    reentrySlider.addEventListener('input', () => {
        const val = parseFloat(reentrySlider.value);
        reentryAngleVal.textContent = val.toFixed(1) + '°';

        if (val < 3.0) {
            reentryTemp.textContent = '280°C';
            reentryStatus.textContent = 'SHALLOW ANGLE (BOUNCING)';
            reentryStatus.style.color = '#ef4444';
            checkReentry.className = 'fa-solid fa-circle';
            currReentry.classList.remove('completed');
            reentryCompleted = false;
        } else if (val > 6.0) {
            const temp = Math.round(1500 + (val - 6.0) * 450);
            reentryTemp.textContent = temp + '°C';
            reentryStatus.textContent = 'STEEP ANGLE (BURNING HULL)';
            reentryStatus.style.color = '#ef4444';
            checkReentry.className = 'fa-solid fa-circle';
            currReentry.classList.remove('completed');
            reentryCompleted = false;
        } else {
            const temp = Math.round(900 + (val - 3.0) * 100);
            reentryTemp.textContent = temp + '°C';
            reentryStatus.textContent = 'OPTIMAL ANGLE (SAFE DESCENT)';
            reentryStatus.style.color = '#10b981';
            checkReentry.className = 'fa-solid fa-circle-check';
            currReentry.classList.add('completed');
            reentryCompleted = true;
        }
        updateAcademyProgress();
    });


    // ----------------------------------------------------
    // 8. Booking Confirmation & Modal Control
    // ----------------------------------------------------
    const bookingForm = document.getElementById('booking-form');
    const modal = document.getElementById('confirmation-modal');
    const modalMsg = document.getElementById('modal-msg');
    const closeModalBtn = document.getElementById('close-modal-btn');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('passenger-name').value;
        const selectedDestinationName = destSelect.options[destSelect.selectedIndex].text.split('—')[0].trim();
        const totalAmountText = calcTotal.textContent;

        modalMsg.innerHTML = `Congratulations, <strong>Commander ${name}</strong>! Your space travel reservation for <strong>${selectedDestinationName}</strong> has been successfully broadcast to our orbital reservation network.<br><br>Estimated billing of <strong>${totalAmountText}</strong> has been allocated to your galactic profile. Standby for terminal instructions.`;
        
        modal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        bookingForm.reset();
        capsuleCards.forEach(c => c.classList.remove('selected'));
        capsuleCards[0].classList.add('selected'); // Reset to explorer class
        cabinPrice = 0;
        updatePrice();
    });

    // Close modal if clicked outside card
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
