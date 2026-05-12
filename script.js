// ===== DATA =====
const services = [
    { id: 1, name: "Plumbing", description: "Fix leaks, install fixtures, unclog drains", icon: "🔧" },
    { id: 2, name: "Electrical", description: "Wiring, repairs, installations, safety checks", icon: "⚡" },
    { id: 3, name: "AC Service", description: "Installation, maintenance, repair, gas filling", icon: "❄️" },
    { id: 4, name: "Carpentry", description: "Furniture repair, door fixing, custom woodwork", icon: "🪵" },
    { id: 5, name: "Cleaning", description: "Deep cleaning, sofa cleaning, move-in/move-out", icon: "🧹" },
    { id: 6, name: "Painting", description: "Wall painting, texture work, exterior painting", icon: "🎨" }
];

const workerColors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e'];

function generateAvatar(name) {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const color = workerColors[name.length % workerColors.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="45" fill="${color}"/>
        <text x="45" y="45" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="28" font-weight="bold" fill="white">${initials}</text>
    </svg>`;
    return 'data:image/svg+xml;base64,' + btoa(svg);
}

// Workers storage
function getWorkers() {
    let stored = localStorage.getItem('workify-workers');
    if (stored) return JSON.parse(stored);
    const defaults = [
        { id: 1, name: "Ahmed Khan", service: "Plumbing", rating: 4.8, price: 1500, availability: "Available", experience: "8 years of plumbing experience", phone: "0300-1234567", approved: true, pending: false },
        { id: 2, name: "Fatima Ali", service: "Electrical", rating: 4.9, price: 2000, availability: "Available", experience: "6 years as certified electrician", phone: "0301-7654321", approved: true, pending: false },
        { id: 3, name: "Bilal Hassan", service: "AC Service", rating: 4.7, price: 1800, availability: "Busy", experience: "10 years AC repair specialist", phone: "0302-9876543", approved: true, pending: false },
        { id: 4, name: "Ayesha Farooq", service: "Cleaning", rating: 4.6, price: 1200, availability: "Available", experience: "5 years professional cleaning", phone: "0303-4567890", approved: true, pending: false },
        { id: 5, name: "Usman Raza", service: "Carpentry", rating: 4.5, price: 1600, availability: "Available", experience: "7 years in custom furniture and repair", phone: "0304-1122334", approved: true, pending: false },
        { id: 6, name: "Zainab Khan", service: "Painting", rating: 4.8, price: 1400, availability: "Available", experience: "4 years interior/exterior painting", phone: "0305-5566778", approved: true, pending: false },
        { id: 7, name: "Kamran Abbas", service: "Electrical", rating: 4.4, price: 2200, availability: "Available", experience: "12 years industrial electrician", phone: "0306-9988776", approved: true, pending: false },
        { id: 99, name: "New Worker", service: "Plumbing", rating: 4.0, price: 1300, availability: "Available", experience: "3 years experience", phone: "0300-0000000", approved: false, pending: true }
    ];
    localStorage.setItem('workify-workers', JSON.stringify(defaults));
    return defaults;
}

function saveWorkers(data) {
    localStorage.setItem('workify-workers', JSON.stringify(data));
}

let workers = getWorkers();

// Bookings storage
function getBookings() {
    let stored = localStorage.getItem('workify-bookings');
    if (stored) return JSON.parse(stored);
    return [];
}

function saveBookings(data) {
    localStorage.setItem('workify-bookings', JSON.stringify(data));
}

let bookings = getBookings();

// Messages storage
function getMessages() {
    let stored = localStorage.getItem('workify-messages');
    if (stored) return JSON.parse(stored);
    return [];
}

function saveMessages(data) {
    localStorage.setItem('workify-messages', JSON.stringify(data));
}

let messages = getMessages();
let nextMessageId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;

let nextWorkerId = workers.length > 0 ? Math.max(...workers.map(w => w.id)) + 1 : 1;
let nextBookingId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;

// ===== DOM REFS =====
const servicesGrid = document.getElementById('services-grid');
const workersGrid = document.getElementById('workers-grid');
const searchInput = document.getElementById('search-worker');
const filterSelect = document.getElementById('filter-service');
const contactForm = document.getElementById('contact-form');
const contactFeedback = document.getElementById('contact-feedback');

const applyBtn = document.getElementById('apply-worker-btn');
const applyHeroBtn = document.getElementById('apply-from-hero');
const applyModal = document.getElementById('apply-modal');
const applyForm = document.getElementById('apply-form');
const applyFeedback = document.getElementById('apply-feedback');
const applyServiceSelect = document.getElementById('apply-service');

const adminLink = document.getElementById('admin-link');
const adminModal = document.getElementById('admin-modal');
const adminLoginForm = document.getElementById('admin-login-form');
const adminMessage = document.getElementById('admin-message');
const adminDashboard = document.getElementById('admin-dashboard');
const pendingWorkersList = document.getElementById('pending-workers');
const approvedWorkersList = document.getElementById('approved-workers');
const bookingsList = document.getElementById('bookings');
const pendingCount = document.getElementById('pending-count');
const approvedCount = document.getElementById('approved-count');
const bookingsCount = document.getElementById('bookings-count');
const messagesCount = document.getElementById('messages-count');
const messagesList = document.getElementById('messages');

const bookingModal = document.getElementById('booking-modal');
const bookingForm = document.getElementById('booking-form');
const bookingFeedback = document.getElementById('booking-feedback');
const bookingWorkerSummary = document.getElementById('booking-worker-summary');
const bookingConfirmModal = document.getElementById('booking-confirm-modal');
const bookingReceipt = document.getElementById('booking-receipt');
const myBookingsLink = document.getElementById('my-bookings-link');
const myBookingsSection = document.getElementById('my-bookings-section');
const myBookingsList = document.getElementById('my-bookings-list');
const searchBooking = document.getElementById('search-booking');
const filterBookingStatus = document.getElementById('filter-booking-status');

let currentBookingWorker = null;

const exploreBtn = document.getElementById('explore-btn');
const closeButtons = document.querySelectorAll('.close');

// ===== HELPERS =====
function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4000);
}

function showFeedback(el, message, type) {
    el.textContent = message;
    el.className = 'feedback-message show ' + type;
}

function hideFeedback(el) {
    el.className = 'feedback-message';
    el.textContent = '';
}

function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

// ===== AVATAR CACHE =====
const avatarCache = {};
function getAvatar(name) {
    if (!avatarCache[name]) avatarCache[name] = generateAvatar(name);
    return avatarCache[name];
}

// ===== RENDER SERVICES =====
let activeServiceFilter = '';

function renderServices() {
    servicesGrid.innerHTML = '';
    services.forEach(svc => {
        const card = document.createElement('div');
        card.className = 'service-card' + (activeServiceFilter === svc.name ? ' active-filter' : '');
        card.innerHTML = `<div class="service-icon">${svc.icon}</div><h3>${svc.name}</h3><p>${svc.description}</p>`;
        card.addEventListener('click', () => {
            if (activeServiceFilter === svc.name) {
                activeServiceFilter = '';
                filterSelect.value = '';
            } else {
                activeServiceFilter = svc.name;
                filterSelect.value = svc.name;
            }
            renderServices();
            filterWorkers();
            document.getElementById('workers').scrollIntoView({ behavior: 'smooth' });
        });
        servicesGrid.appendChild(card);
    });
}

// ===== RENDER WORKERS =====
function renderWorkers(filteredWorkers) {
    if (!filteredWorkers) filteredWorkers = workers.filter(w => w.approved);
    workersGrid.innerHTML = '';
    if (filteredWorkers.length === 0) {
        workersGrid.innerHTML = '<div class="no-results">No workers found. Try a different search or service.</div>';
        return;
    }
    filteredWorkers.forEach(worker => {
        const card = document.createElement('div');
        card.className = 'worker-card';
        const busy = worker.availability.toLowerCase() !== 'available';
        card.innerHTML = `
            <div class="worker-avatar" style="background-image:url('${getAvatar(worker.name)}');background-size:cover;background-position:center;"></div>
            <h3>${worker.name}</h3>
            <p><strong>${worker.service}</strong></p>
            <div class="rating">${'★'.repeat(Math.floor(worker.rating))}${'☆'.repeat(5 - Math.floor(worker.rating))} ${worker.rating.toFixed(1)}</div>
            <p class="price">Rs. ${worker.price.toLocaleString()}</p>
            <span class="availability ${busy ? 'busy' : 'available'}">${worker.availability}</span>
            <button class="book-btn" data-id="${worker.id}" ${busy ? 'disabled' : ''}>${busy ? 'Currently Busy' : 'Book Now'}</button>
        `;
        workersGrid.appendChild(card);
    });
    document.querySelectorAll('.book-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => handleBooking(btn.dataset.id));
    });
}

function filterWorkers() {
    const term = searchInput.value.toLowerCase();
    const svc = filterSelect.value;
    const filtered = workers.filter(w => {
        if (!w.approved) return false;
        if (term && !w.name.toLowerCase().includes(term)) return false;
        if (svc && w.service !== svc) return false;
        return true;
    });
    renderWorkers(filtered);
}

// ===== BOOKING =====
function handleBooking(workerId) {
    currentBookingWorker = workers.find(w => w.id == workerId);
    if (!currentBookingWorker) return;
    const avatar = getAvatar(currentBookingWorker.name);
    bookingWorkerSummary.innerHTML = `
        <div class="summary-avatar" style="background-image:url('${avatar}');"></div>
        <div class="summary-info">
            <h3>${currentBookingWorker.name}</h3>
            <p>${currentBookingWorker.service} Specialist</p>
            <p class="summary-price">Rs. ${currentBookingWorker.price.toLocaleString()}</p>
        </div>
    `;
    document.getElementById('booking-customer-name').value = '';
    document.getElementById('booking-customer-phone').value = '';
    document.getElementById('booking-address').value = '';
    document.getElementById('booking-notes').value = '';
    const dateInput = document.getElementById('booking-date');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
    dateInput.min = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-time').value = '';
    hideFeedback(bookingFeedback);
    openModal(bookingModal);
}

function handleBookingSubmit(e) {
    e.preventDefault();
    hideFeedback(bookingFeedback);
    const name = document.getElementById('booking-customer-name').value.trim();
    const phone = document.getElementById('booking-customer-phone').value.trim();
    const address = document.getElementById('booking-address').value.trim();
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const notes = document.getElementById('booking-notes').value.trim();
    if (!name || !phone || !address || !date || !time) {
        showFeedback(bookingFeedback, 'Please fill in all required fields.', 'error');
        return;
    }
    if (!currentBookingWorker) {
        showFeedback(bookingFeedback, 'Session expired. Please select a worker again.', 'error');
        return;
    }
    const booking = {
        id: nextBookingId++,
        workerId: currentBookingWorker.id,
        workerName: currentBookingWorker.name,
        workerPhone: currentBookingWorker.phone,
        service: currentBookingWorker.service,
        price: currentBookingWorker.price,
        customerName: name,
        customerPhone: phone,
        address: address,
        date: date,
        timeSlot: time,
        notes: notes,
        status: 'Pending',
        createdAt: new Date().toISOString()
    };
    bookings.push(booking);
    saveBookings(bookings);
    closeModal(bookingModal);
    showBookingReceipt(booking);
    showToast(`Booking confirmed! #${booking.id} with ${booking.workerName}`);
    filterWorkers();
}

function showBookingReceipt(booking) {
    bookingReceipt.innerHTML = `
        <div class="receipt-icon">✅</div>
        <h2>Booking Confirmed!</h2>
        <p class="receipt-subtitle">Your service request has been submitted successfully</p>
        <div class="receipt-details">
            <div class="detail-row">
                <span class="detail-label">Booking ID</span>
                <span class="detail-value">#${booking.id}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Worker</span>
                <span class="detail-value">${booking.workerName}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Service</span>
                <span class="detail-value">${booking.service}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date</span>
                <span class="detail-value">${booking.date}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Time</span>
                <span class="detail-value">${booking.timeSlot}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Address</span>
                <span class="detail-value">${booking.address}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Total Amount</span>
                <span class="detail-value price-value">Rs. ${booking.price.toLocaleString()}</span>
            </div>
        </div>
        <div class="receipt-note">
            <strong>📌 Payment Method</strong>
            Pay via Cash on Delivery or JazzCash/Easypaisa when the worker arrives.
        </div>
        <button class="close-receipt-btn" onclick="closeModal(document.getElementById('booking-confirm-modal'))">Done</button>
    `;
    openModal(bookingConfirmModal);
}

// ===== MY BOOKINGS =====
function renderMyBookings() {
    const term = searchBooking.value.toLowerCase();
    const statusFilter = filterBookingStatus.value;
    let filtered = [...bookings];
    if (term) {
        filtered = filtered.filter(b => b.workerName.toLowerCase().includes(term));
    }
    if (statusFilter) {
        filtered = filtered.filter(b => b.status === statusFilter);
    }
    filtered.reverse();
    myBookingsList.innerHTML = '';
    if (filtered.length === 0) {
        myBookingsList.innerHTML = '<div class="empty-state"><span>📋</span><p>No bookings found.</p></div>';
        return;
    }
    filtered.forEach(b => {
        const card = document.createElement('div');
        card.className = 'booking-card';
        const badgeClass = b.status === 'Completed' ? 'completed' : b.status === 'Confirmed' ? 'confirmed' : b.status === 'In Progress' ? 'confirmed' : b.status === 'Cancelled' ? 'pending' : 'pending';
        card.innerHTML = `
            <div class="booking-header">
                <h3>${b.workerName} <span class="booking-badge ${badgeClass}">${b.status}</span></h3>
                <span style="color:#999;font-size:0.85rem;">#${b.id}</span>
            </div>
            <div class="booking-meta">
                <div class="meta-item"><strong>Service:</strong> ${b.service}</div>
                <div class="meta-item"><strong>Date:</strong> ${b.date}</div>
                <div class="meta-item"><strong>Time:</strong> ${b.timeSlot}</div>
                <div class="meta-item"><strong>Amount:</strong> Rs. ${b.price.toLocaleString()}</div>
                <div class="meta-item"><strong>Customer:</strong> ${b.customerName}</div>
                <div class="meta-item"><strong>Phone:</strong> ${b.customerPhone}</div>
                <div class="meta-item"><strong>Address:</strong> ${b.address}</div>
                ${b.notes ? `<div class="meta-item"><strong>Notes:</strong> ${b.notes}</div>` : ''}
            </div>
        `;
        myBookingsList.appendChild(card);
    });
}

function toggleMyBookings(e) {
    e.preventDefault();
    if (myBookingsSection.classList.contains('show')) {
        myBookingsSection.classList.remove('show');
        myBookingsSection.style.display = 'none';
    } else {
        myBookingsSection.style.display = 'block';
        myBookingsSection.classList.add('show');
        renderMyBookings();
        myBookingsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== WORKER APPLICATION =====
function populateApplyServiceSelect() {
    applyServiceSelect.innerHTML = '<option value="">Select Service</option>';
    services.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name;
        opt.textContent = s.name;
        applyServiceSelect.appendChild(opt);
    });
}

function handleApplySubmit(e) {
    e.preventDefault();
    hideFeedback(applyFeedback);
    const name = document.getElementById('apply-name').value.trim();
    const svc = applyServiceSelect.value;
    const rate = parseInt(document.getElementById('apply-rate').value);
    const phone = document.getElementById('apply-phone').value.trim();
    const exp = document.getElementById('apply-experience').value.trim();
    if (!name || !svc || !rate || !phone || !exp) {
        showFeedback(applyFeedback, 'Please fill in all fields.', 'error');
        return;
    }
    if (rate < 100) {
        showFeedback(applyFeedback, 'Minimum rate is Rs. 100.', 'error');
        return;
    }
    const worker = {
        id: nextWorkerId++,
        name,
        service: svc,
        rating: 0,
        price: rate,
        availability: 'Available',
        experience: exp,
        phone,
        approved: false,
        pending: true
    };
    workers.push(worker);
    saveWorkers(workers);
    showFeedback(applyFeedback, 'Application submitted! Awaiting admin approval.', 'success');
    applyForm.reset();
    setTimeout(() => { closeModal(applyModal); hideFeedback(applyFeedback); }, 2000);
}

// ===== ADMIN LOGIN =====
function handleAdminLogin(e) {
    e.preventDefault();
    hideFeedback(adminMessage);
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    if (username === 'admin' && password === 'workify123') {
        showFeedback(adminMessage, 'Login successful! Loading dashboard...', 'success');
        setTimeout(() => {
            closeModal(adminModal);
            openModal(adminDashboard);
            loadAdminDashboard();
        }, 800);
        document.getElementById('admin-username').value = '';
        document.getElementById('admin-password').value = '';
    } else {
        showFeedback(adminMessage, 'Invalid username or password.', 'error');
    }
}

// ===== ADMIN DASHBOARD =====
function loadAdminDashboard() {
    workers = getWorkers();
    bookings = getBookings();
    messages = getMessages();
    const pending = workers.filter(w => w.pending && !w.approved);
    const approved = workers.filter(w => w.approved);
    pendingCount.textContent = pending.length;
    approvedCount.textContent = approved.length;
    bookingsCount.textContent = bookings.length;
    messagesCount.textContent = messages.length;
    renderPendingWorkers(pending);
    renderApprovedWorkers(approved);
    renderAdminBookings();
    renderAdminMessages();
}

function renderPendingWorkers(pending) {
    pendingWorkersList.innerHTML = '';
    if (pending.length === 0) {
        pendingWorkersList.innerHTML = '<div class="empty-state"><span>✅</span><p>No pending worker approvals.</p></div>';
        return;
    }
    pending.forEach(w => {
        const div = document.createElement('div');
        div.className = 'admin-list-item';
        div.innerHTML = `
            <div class="worker-info">
                <div class="admin-avatar" style="background-image:url('${getAvatar(w.name)}');background-size:cover;background-position:center;"></div>
                <div class="details">
                    <h4>${w.name}</h4>
                    <p><strong>Service:</strong> ${w.service} &bull; <strong>Rate:</strong> Rs. ${w.price.toLocaleString()}</p>
                    <p><strong>Phone:</strong> ${w.phone} &bull; ${w.experience}</p>
                </div>
            </div>
            <div class="admin-actions">
                <button class="approve-btn" data-id="${w.id}">Approve</button>
                <button class="reject-btn" data-id="${w.id}">Reject</button>
            </div>
        `;
        pendingWorkersList.appendChild(div);
    });
    pendingWorkersList.querySelectorAll('.approve-btn').forEach(btn => {
        btn.addEventListener('click', () => approveWorker(btn.dataset.id));
    });
    pendingWorkersList.querySelectorAll('.reject-btn').forEach(btn => {
        btn.addEventListener('click', () => rejectWorker(btn.dataset.id));
    });
}

function renderApprovedWorkers(approved) {
    approvedWorkersList.innerHTML = '';
    if (approved.length === 0) {
        approvedWorkersList.innerHTML = '<div class="empty-state"><span>👥</span><p>No approved workers yet.</p></div>';
        return;
    }
    approved.forEach(w => {
        const div = document.createElement('div');
        div.className = 'admin-list-item';
        div.innerHTML = `
            <div class="worker-info">
                <div class="admin-avatar" style="background-image:url('${getAvatar(w.name)}');background-size:cover;background-position:center;"></div>
                <div class="details">
                    <h4>${w.name}</h4>
                    <p><strong>Service:</strong> ${w.service} &bull; <strong>Rate:</strong> Rs. ${w.price.toLocaleString()} &bull; <strong>Rating:</strong> ${w.rating.toFixed(1)}</p>
                    <p>${w.availability} &bull; ${w.experience}</p>
                </div>
            </div>
        `;
        approvedWorkersList.appendChild(div);
    });
}

function renderAdminBookings() {
    bookingsList.innerHTML = '';
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<div class="empty-state"><span>📋</span><p>No bookings yet.</p></div>';
        return;
    }
    bookings.forEach(b => {
        const div = document.createElement('div');
        div.className = 'admin-list-item';
        const badgeClass = b.status === 'Completed' ? 'completed' : b.status === 'Confirmed' ? 'confirmed' : 'pending';
        div.innerHTML = `
            <div class="worker-info">
                <div class="details">
                    <h4>${b.workerName}</h4>
                    <p><strong>Service:</strong> ${b.service} &bull; <strong>Date:</strong> ${b.date} &bull; <strong>Amount:</strong> Rs. ${(b.price || 0).toLocaleString()}</p>
                </div>
            </div>
            <div><span class="booking-badge ${badgeClass}">${b.status}</span></div>
        `;
        bookingsList.appendChild(div);
    });
}

function renderAdminMessages() {
    messagesList.innerHTML = '';
    if (messages.length === 0) {
        messagesList.innerHTML = '<div class="empty-state"><span>📬</span><p>No messages yet.</p></div>';
        return;
    }
    [...messages].reverse().forEach(m => {
        const div = document.createElement('div');
        div.className = 'admin-list-item';
        div.innerHTML = `
            <div class="worker-info">
                <div class="details" style="flex:1;">
                    <h4>${m.name} <span style="color:#999;font-weight:400;font-size:0.85rem;">&lt;${m.email}&gt;</span></h4>
                    <p style="margin-top:6px;color:#555;font-size:0.95rem;">${m.message}</p>
                    <p style="margin-top:6px;color:#aaa;font-size:0.8rem;">${m.date} at ${m.time}</p>
                </div>
            </div>
        `;
        messagesList.appendChild(div);
    });
}

function approveWorker(id) {
    workers = workers.map(w => w.id == id ? { ...w, approved: true, pending: false } : w);
    saveWorkers(workers);
    showToast('Worker approved successfully!');
    loadAdminDashboard();
    filterWorkers();
}

function rejectWorker(id) {
    workers = workers.filter(w => w.id != id);
    saveWorkers(workers);
    showToast('Worker rejected.', 'error');
    loadAdminDashboard();
    filterWorkers();
}

// ===== CONTACT FORM =====
function handleContactSubmit(e) {
    e.preventDefault();
    hideFeedback(contactFeedback);
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    if (!name || !email || !message) {
        showFeedback(contactFeedback, 'Please fill in all fields.', 'error');
        return;
    }
    const newMessage = {
        id: nextMessageId++,
        name: name,
        email: email,
        message: message,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString()
    };
    messages.push(newMessage);
    saveMessages(messages);
    showFeedback(contactFeedback, 'Thank you! Your message has been received. We will get back to you soon.', 'success');
    contactForm.reset();
}

// ===== TABS =====
function initTabs() {
    document.querySelectorAll('.tablink').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tablink').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tabcontent').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });
}

// ===== NAV SMOOTH SCROLL =====
function initNavScroll() {
    document.querySelectorAll('.nav-link').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== CLOSE MODALS =====
function initCloseButtons() {
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.modal;
            if (modalId) closeModal(document.getElementById(modalId));
        });
    });
    window.addEventListener('click', e => {
        [adminModal, adminDashboard, applyModal, bookingModal, bookingConfirmModal].forEach(m => {
            if (e.target === m) closeModal(m);
        });
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderWorkers(workers.filter(w => w.approved));
    populateApplyServiceSelect();

    // Filters
    services.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name;
        opt.textContent = s.name;
        filterSelect.appendChild(opt);
    });
    searchInput.addEventListener('input', filterWorkers);
    filterSelect.addEventListener('change', () => {
        activeServiceFilter = filterSelect.value;
        renderServices();
        filterWorkers();
    });

    // Explore button
    exploreBtn.addEventListener('click', () => {
        document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    });

    // Apply worker buttons
    applyBtn.addEventListener('click', e => {
        e.preventDefault();
        openModal(applyModal);
    });
    applyHeroBtn.addEventListener('click', () => {
        openModal(applyModal);
    });
    applyForm.addEventListener('submit', handleApplySubmit);

    // Admin
    adminLink.addEventListener('click', e => {
        e.preventDefault();
        openModal(adminModal);
    });
    adminLoginForm.addEventListener('submit', handleAdminLogin);

    // Booking
    bookingForm.addEventListener('submit', handleBookingSubmit);
    myBookingsLink.addEventListener('click', toggleMyBookings);
    searchBooking.addEventListener('input', renderMyBookings);
    filterBookingStatus.addEventListener('change', renderMyBookings);

    // Contact
    contactForm.addEventListener('submit', handleContactSubmit);

    // Tabs
    initTabs();

    // Nav scroll
    initNavScroll();

    // Close buttons
    initCloseButtons();
});