// admin.js - Separate file for admin dashboard
function fetchRegistrations() {
    fetch('api/get_registrations.php')
    .then(response => response.json())
    .then(data => {
        let tableBody = '';
        data.forEach(user => {
            tableBody += `<tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.basti}</td>
                <td>${user.shakha}</td>
            </tr>`;
        });
        document.getElementById('adminTableBody').innerHTML = tableBody;
    });
}

// Page load hote hi pehli baar data lana
fetchRegistrations();

// Har 10 second me live data check karna aur table update karna bina reload ke
setInterval(fetchRegistrations, 10000);