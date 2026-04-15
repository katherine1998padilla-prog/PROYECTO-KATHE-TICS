// JavaScript for the intelligent booking frontend
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('booking-form');
    const status = document.getElementById('status');
    const recommendationsList = document.getElementById('recommendations-list');
    const profileInfo = document.getElementById('profile-info');

    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        status.textContent = 'Processing your bespoke itinerary...';

        const travelTypeValue = document.getElementById('travelType').value;
        const travelType = travelTypeValue === 'other' 
            ? document.getElementById('otherType').value 
            : travelTypeValue;

        const payload = {
            destination: document.getElementById('destination').value,
            travelDates: document.getElementById('travelDates').value,
            travelers: parseInt(document.getElementById('travelers').value),
            travelType: travelType,
            accommodation: document.getElementById('accommodation').value,
        };

        try {
            // Assuming backend is running on localhost:4000
            const response = await fetch('http://localhost:4000/api/bookings/intake', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            profileInfo.textContent = `Profile: ${data.profile.profileTag}`;
            displayRecommendations(data.recommendations);
            status.textContent = 'Your curated profile is ready. Explore tailored recommendations below.';
        } catch (error) {
            status.textContent = 'Unable to generate recommendations at this moment. Please ensure the backend is running.';
            console.error('Error:', error);
        }
    });
});

function showBookingForm() {
    document.querySelector('.hero').style.display = 'none';
    document.getElementById('booking-section').style.display = 'block';
    document.getElementById('recommendations-section').style.display = 'block';
}

function displayRecommendations(recommendations) {
    const recommendationsList = document.getElementById('recommendations-list');
    recommendationsList.innerHTML = '';

    if (!recommendations || recommendations.length === 0) {
        recommendationsList.innerHTML = '<div class="empty-state">No recommendations yet.</div>';
        return;
    }

    recommendations.forEach(item => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <h4>${item.title}</h4>
            <p>${item.category}</p>
            <p>${item.reason}</p>
        `;
        recommendationsList.appendChild(card);
    });
}

function toggleOtherInput() {
    const travelType = document.getElementById('travelType').value;
    const otherLabel = document.getElementById('otherTypeLabel');
    
    if (travelType === 'other') {
        otherLabel.style.display = 'grid';
    } else {
        otherLabel.style.display = 'none';
    }
}