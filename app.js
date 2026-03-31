// app.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Fetch active Varg details, allowed DOB range, Vasti, and Shakha lists on page load
    fetchInitialData();

    // 2. Handle Role Selection
    const roleButtons = document.querySelectorAll('.role-btn');
    roleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            document.getElementById('selectedRole').value = role;
            
            // Hide selection, show form
            document.getElementById('roleSelection').style.display = 'none';
            document.getElementById('registrationForm').style.display = 'block';
            
            // Optional: Adjust form fields based on role (e.g., Prabandhak might not need 'Vadhya')
            adjustFormForRole(role);
        });
    });

    // 3. Back Button logic
    document.getElementById('backBtn').addEventListener('click', () => {
        document.getElementById('registrationForm').style.display = 'none';
        document.getElementById('roleSelection').style.display = 'block';
        document.getElementById('registrationForm').reset();
        document.getElementById('message').innerHTML = '';
    });

    // 4. DOB Validation Logic
    const dobInput = document.getElementById('dob');
    dobInput.addEventListener('change', function() {
        // Assume minDate and maxDate are fetched from Admin Panel during fetchInitialData()
        const selectedDate = new Date(this.value);
        const minAllowed = new Date(window.vargMinDob); 
        const maxAllowed = new Date(window.vargMaxDob);

        if(selectedDate < minAllowed || selectedDate > maxAllowed) {
            document.getElementById('dobError').style.display = 'block';
            this.value = ''; // Clear invalid date
        } else {
            document.getElementById('dobError').style.display = 'none';
        }
    });

    // 5. Submit Form (With Duplicate Check API)
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);

        fetch('api/register.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if(data.status === 'success') {
                document.getElementById('message').innerHTML = `<p style="color: green;">Registration Successful! ID: ${data.id}</p>`;
                this.reset();
                setTimeout(() => document.getElementById('backBtn').click(), 3000); // Go back after 3 secs
            } else if (data.status === 'duplicate') {
                document.getElementById('message').innerHTML = `<p style="color: red;">Error: Registration already exists with this Mobile/Name.</p>`;
            } else {
                document.getElementById('message').innerHTML = `<p style="color: red;">Error: ${data.message}</p>`;
            }
        })
        .catch(error => console.error('Error:', error));
    });
});

// Function to fetch dynamic data from Admin Panel API
function fetchInitialData() {
    // This will fetch Vasti list, Shakha list, active Varg Name, and DOB limits
    // fetch('api/get_varg_setup.php').then(... populate dropdowns and set variables ...)
}

function adjustFormForRole(role) {
    // Logic to hide/show specific fields based on Shiksharthi, Shikshak, etc.
}