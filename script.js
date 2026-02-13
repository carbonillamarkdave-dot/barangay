document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('complaintForm');
    const modal = document.getElementById('successModal');
    const refNumberDisplay = document.getElementById('refNumber');
    const fileInput = document.getElementById('file');
    const uploadText = document.querySelector('.file-upload p');

    // Handle File Input Change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            uploadText.innerHTML = `<i class="fas fa-file-check"></i> ${e.target.files[0].name}`;
        }
    });

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Basic Validation (Browser mostly handles this with 'required')
        const category = document.getElementById('category').value;
        const details = document.getElementById('details').value;

        if (!category || !details) {
            alert("Please fill in all required fields.");
            return;
        }

        // 2. Prepare for Submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Submitting...';
        submitBtn.disabled = true;

        // 3. Simulate Submission (For Demo Purposes)
        // Since Vercel/GitHub Pages don't have built-in form backends like Netlify,
        // we will simulate a successful submission after 1.5 seconds.
        setTimeout(() => {
            // 4. Success: Generate Mock Ref & Show Modal
            const refNum = '#' + Math.floor(1000 + Math.random() * 9000);
            refNumberDisplay.innerText = refNum;
            modal.classList.add('active');

            // Reset Form
            form.reset();
            uploadText.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Drag & drop or click to upload';
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    // Make modal close function global or attach event listener
    window.closeModal = function () {
        modal.classList.remove('active');
    };

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Dynamic Category Updates based on Type (Optional Enhancement)
    const typeInputs = document.querySelectorAll('input[name="type"]');
    const categorySelect = document.getElementById('category');

    const categories = {
        complaint: [
            { v: 'noise', t: 'Noise Disturbance' },
            { v: 'garbage', t: 'Garbage Collection' },
            { v: 'roads', t: 'Road/Infrastructure' },
            { v: 'security', t: 'Security/Safety' },
            { v: 'other', t: 'Other' }
        ],
        suggestion: [
            { v: 'program', t: 'New Program Idea' },
            { v: 'facility', t: 'Facility Improvement' },
            { v: 'event', t: 'Community Event' },
            { v: 'other', t: 'Other' }
        ],

    };

    typeInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            updateCategories(e.target.value);
        });
    });

    function updateCategories(type) {
        // Clear current options
        categorySelect.innerHTML = '<option value="" disabled selected>Select a category</option>';

        // Add new options
        if (categories[type]) {
            categories[type].forEach(cat => {
                const option = document.createElement('option');
                option.value = cat.v;
                option.innerText = cat.t;
                categorySelect.appendChild(option);
            });
        }
    }
});
