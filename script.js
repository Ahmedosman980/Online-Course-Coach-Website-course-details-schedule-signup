// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Signup Form Handler
const signupForm = document.querySelector('.signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const course = this.querySelector('select').value;
        
        // Reset previous errors
        clearErrors(this);
        
        let isValid = true;
        
        // Validate name
        if (name.length < 2) {
            showError(this.querySelector('input[type="text"]'), 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        if (!validateEmail(email)) {
            showError(this.querySelector('input[type="email"]'), 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone
        if (!validatePhone(phone)) {
            showError(this.querySelector('input[type="tel"]'), 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Validate course selection
        if (!course) {
            showError(this.querySelector('select'), 'Please select a course');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showSuccessMessage(this, 'Thank you for signing up! We will contact you soon.');
            this.reset();
        }
    });
}

// Helper functions for form validation
function showError(input, message) {
    const formGroup = input.parentElement;
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.color = '#ef4444';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '0.25rem';
    formGroup.appendChild(error);
    input.style.borderColor = '#ef4444';
}

function clearErrors(form) {
    form.querySelectorAll('.error-message').forEach(error => error.remove());
    form.querySelectorAll('input, select').forEach(input => {
        input.style.borderColor = '';
    });
}

function showSuccessMessage(form, message) {
    const success = document.createElement('div');
    success.className = 'success-message';
    success.textContent = message;
    success.style.backgroundColor = '#10b981';
    success.style.color = 'white';
    success.style.padding = '1rem';
    success.style.borderRadius = '8px';
    success.style.marginTop = '1rem';
    success.style.textAlign = 'center';
    
    form.appendChild(success);
    
    setTimeout(() => {
        success.remove();
    }, 5000);
}

// Schedule Page - View Toggle
const calendarViewBtn = document.getElementById('calendar-view');
const listViewBtn = document.getElementById('list-view');
const calendarSection = document.getElementById('calendar-section');
const listSection = document.getElementById('list-section');

if (calendarViewBtn && listViewBtn && calendarSection && listSection) {
    calendarViewBtn.addEventListener('click', function() {
        this.classList.add('active');
        listViewBtn.classList.remove('active');
        calendarSection.style.display = 'block';
        listSection.style.display = 'none';
    });
    
    listViewBtn.addEventListener('click', function() {
        this.classList.add('active');
        calendarViewBtn.classList.remove('active');
        listSection.style.display = 'block';
        calendarSection.style.display = 'none';
    });
}

// Schedule Page - Filters
const courseFilter = document.getElementById('course-filter');
const monthFilter = document.getElementById('month-filter');

function filterSchedule() {
    const selectedCourse = courseFilter ? courseFilter.value : 'all';
    const selectedMonth = monthFilter ? monthFilter.value : 'all';
    
    // Filter timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        const itemContent = item.querySelector('.timeline-content');
        let showItem = true;
        
        // Filter by course
        if (selectedCourse !== 'all') {
            const courseClass = selectedCourse.replace('-', '');
            if (!itemContent.classList.contains(courseClass)) {
                showItem = false;
            }
        }
        
        // Filter by month (you would need to add month data attributes to HTML)
        // This is a placeholder for month filtering logic
        
        item.style.display = showItem ? 'flex' : 'none';
    });
    
    // Filter calendar events
    document.querySelectorAll('.calendar-day.has-event').forEach(day => {
        const eventDot = day.querySelector('.event-dot');
        if (eventDot && selectedCourse !== 'all') {
            const courseClass = selectedCourse;
            if (eventDot.classList.contains(courseClass)) {
                day.style.opacity = '1';
            } else {
                day.style.opacity = '0.3';
            }
        } else {
            day.style.opacity = '1';
        }
    });
}

if (courseFilter) {
    courseFilter.addEventListener('change', filterSchedule);
}

if (monthFilter) {
    monthFilter.addEventListener('change', filterSchedule);
}

// Course Enrollment Button
const enrollButtons = document.querySelectorAll('.course-card .btn-primary, .course-price + .btn-primary');
enrollButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const courseName = this.closest('.course-card')?.querySelector('h3')?.textContent || 
                          document.querySelector('.course-header h1')?.textContent || 'Course';
        
        if (confirm(`Are you sure you want to enroll in ${courseName}?`)) {
            showEnrollmentSuccess(courseName);
        }
    });
});

function showEnrollmentSuccess(courseName) {
    const successDiv = document.createElement('div');
    successDiv.className = 'enrollment-success';
    successDiv.innerHTML = `
        <div class="enrollment-modal">
            <h3>Enrollment Successful!</h3>
            <p>You have successfully enrolled in ${courseName}.</p>
            <p>Check your email for next steps.</p>
            <button class="btn btn-primary" onclick="this.closest('.enrollment-success').remove()">Got it!</button>
        </div>
    `;
    
    successDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    const modal = successDiv.querySelector('.enrollment-modal');
    modal.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(successDiv);
}

// Join Class Buttons
const joinClassButtons = document.querySelectorAll('.timeline-content .btn-outline');
joinClassButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const classTitle = this.closest('.timeline-content').querySelector('h4').textContent;
        alert(`Joining class: ${classTitle}\n\nThis would redirect to the virtual classroom.`);
    });
});

// Event Registration Buttons
const eventRegisterButtons = document.querySelectorAll('.event-card .btn-outline');
eventRegisterButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const eventTitle = this.closest('.event-card').querySelector('h4').textContent;
        alert(`Registering for event: ${eventTitle}\n\nThis would open the registration form.`);
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Add fade-in animation to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Add custom styles for error messages and animations
const style = document.createElement('style');
style.textContent = `
    .error-message {
        animation: slideIn 0.3s ease-out;
    }
    
    .success-message {
        animation: slideIn 0.3s ease-out;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in.active {
        opacity: 1;
        transform: translateY(0);
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .btn-sm {
        padding: 8px 16px;
        font-size: 0.875rem;
    }
    
    .timeline-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 0.5rem;
    }
    
    .timeline-meta {
        display: flex;
        gap: 1rem;
        margin-top: 0.5rem;
        font-size: 0.875rem;
        color: #666;
    }
    
    .timeline-meta span {
        display: flex;
        align-items: center;
        gap: 0.25rem;
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add any initialization code here
    console.log('CourseCoach website loaded successfully!');
});