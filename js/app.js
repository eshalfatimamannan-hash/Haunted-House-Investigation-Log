// Paranormal Investigation System - Simplified JavaScript

var events = [];

// Initialize app
function initApp() {
    var stored = localStorage.getItem('paranormalEvents');
    if (stored) events = JSON.parse(stored);
    
    // Set current date/time
    var now = new Date();
    document.getElementById('date').value = now.toISOString().split('T')[0];
    document.getElementById('time').value = now.toTimeString().slice(0, 5);
    
    // Setup form
    document.getElementById('event-form').onsubmit = function(e) {
        e.preventDefault();
        logEvent();
    };
    
    // Setup slider
    document.getElementById('intensity').oninput = function() {
        document.getElementById('intensity-value').textContent = this.value;
    };
    
    // Auto-set scariness based on category
    document.getElementById('category').onchange = function() {
        var category = this.value;
        var intensity = document.getElementById('intensity');
        var intensityValue = document.getElementById('intensity-value');
        
        // Set default scariness based on category
        var scarinesses = {
            'Apparition': 9,
            'Sound': 5,
            'Movement': 7,
            'Temperature': 6,
            'Electronic': 4,
            'Touch': 8,
            'Other': 5
        };
        
        if (scarinesses[category]) {
            intensity.value = scarinesses[category];
            intensityValue.textContent = scarinesses[category];
        }
    };
    
    // Setup filters
    document.getElementById('filter-location').onchange = displayEvents;
    document.getElementById('filter-category').onchange = displayEvents;
    document.getElementById('search-witness').oninput = displayEvents;
    
    populateFilters();
    displayEvents();
    updateAnalysis();
}

// Log new event
function logEvent() {
    var witnessName = document.getElementById('witness').value.trim();
    
    // Valid witnesses from database
    var validWitnesses = [
        'John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Brown', 
        'David Wilson', 'Lisa Garcia', 'Robert Miller', 'Jennifer Taylor', 
        'Michael Anderson', 'Amanda White'
    ];
    
    // Check if witness name is valid
    if (validWitnesses.indexOf(witnessName) === -1) {
        alert('⚠️ Invalid witness name! Please select from: ' + validWitnesses.join(', '));
        return;
    }
    
    var event = {
        id: Date.now(),
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        location: document.getElementById('location').value,
        witness: witnessName,
        category: document.getElementById('category').value,
        intensity: parseInt(document.getElementById('intensity').value),
        description: document.getElementById('description').value,
        explanation: document.getElementById('explanation').value
    };

    events.push(event);
    localStorage.setItem('paranormalEvents', JSON.stringify(events));
    
    alert('Event logged successfully! 👻');
    document.getElementById('event-form').reset();
    
    var now = new Date();
    document.getElementById('date').value = now.toISOString().split('T')[0];
    document.getElementById('time').value = now.toTimeString().slice(0, 5);
    document.getElementById('intensity').value = 5;
    document.getElementById('intensity-value').textContent = '5';
    
    populateFilters();
    displayEvents();
    updateAnalysis();
}

// Populate filter dropdowns
function populateFilters() {
    var locations = [];
    var categories = [];
    
    // Get unique locations and categories from events
    for (var i = 0; i < events.length; i++) {
        if (locations.indexOf(events[i].location) === -1) {
            locations.push(events[i].location);
        }
        if (categories.indexOf(events[i].category) === -1) {
            categories.push(events[i].category);
        }
    }

    var locationFilter = document.getElementById('filter-location');
    var categoryFilter = document.getElementById('filter-category');

    // Clear existing options (except first)
    locationFilter.innerHTML = '<option value="">All Locations</option>';
    categoryFilter.innerHTML = '<option value="">All Categories</option>';

    // Add location options
    for (var i = 0; i < locations.length; i++) {
        var option = document.createElement('option');
        option.value = locations[i];
        option.textContent = locations[i];
        locationFilter.appendChild(option);
    }

    // Add category options
    for (var i = 0; i < categories.length; i++) {
        var option = document.createElement('option');
        option.value = categories[i];
        option.textContent = categories[i];
        categoryFilter.appendChild(option);
    }
}

// Get filtered events
function getFilteredEvents() {
    var locationFilter = document.getElementById('filter-location').value;
    var categoryFilter = document.getElementById('filter-category').value;
    var witnessSearch = document.getElementById('search-witness').value.toLowerCase();

    var filtered = [];
    for (var i = 0; i < events.length; i++) {
        var event = events[i];
        if ((!locationFilter || event.location === locationFilter) &&
            (!categoryFilter || event.category === categoryFilter) &&
            (!witnessSearch || event.witness.toLowerCase().indexOf(witnessSearch) !== -1)) {
            filtered.push(event);
        }
    }
    return filtered;
}

// Display events
function displayEvents() {
    var filtered = getFilteredEvents();
    var container = document.getElementById('events-list');

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #ccc;">No events found!</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < filtered.length; i++) {
        var e = filtered[i];
        html += '<div class="event-card">';
        html += '<div class="event-header">';
        html += '<span class="event-date">' + e.date + ' at ' + e.time + '</span>';
        html += '<span class="scariness-badge">Scariness: ' + e.intensity + '/10</span>';
        html += '</div>';
        html += '<div class="event-location">📍 ' + e.location + '</div>';
        html += '<div class="event-category">🔍 ' + e.category + '</div>';
        html += '<div class="event-description">' + e.description + '</div>';
        html += '<div class="event-witness">👤 ' + e.witness + '</div>';
        html += '<div style="color: #ffd93d;">Explanation: ' + e.explanation + '</div>';
        html += '</div>';
    }
    container.innerHTML = html;
}

// Update analysis
function updateAnalysis() {
    if (events.length === 0) {
        document.getElementById('most-haunted-location').textContent = 'No data';
        document.getElementById('most-common-event').textContent = 'No data';
        document.getElementById('average-scariness').textContent = 'No data';
        document.getElementById('total-events').textContent = '0';
        document.getElementById('location-chart').innerHTML = '<p style="text-align: center; color: #ccc;">No data to display</p>';
        document.getElementById('timeline').innerHTML = '<p style="text-align: center; color: #ccc;">No recent activity</p>';
        return;
    }

    var locations = {}, categories = {}, totalScariness = 0;
    
    for (var i = 0; i < events.length; i++) {
        var e = events[i];
        locations[e.location] = (locations[e.location] || 0) + 1;
        categories[e.category] = (categories[e.category] || 0) + 1;
        totalScariness += e.intensity;
    }

    var topLocation = '', topCategory = '', maxLoc = 0, maxCat = 0;
    
    for (var loc in locations) {
        if (locations[loc] > maxLoc) {
            maxLoc = locations[loc];
            topLocation = loc;
        }
    }
    
    for (var cat in categories) {
        if (categories[cat] > maxCat) {
            maxCat = categories[cat];
            topCategory = cat;
        }
    }

    document.getElementById('most-haunted-location').textContent = topLocation + ' (' + maxLoc + ')';
    document.getElementById('most-common-event').textContent = topCategory + ' (' + maxCat + ')';
    document.getElementById('average-scariness').textContent = (totalScariness / events.length).toFixed(1) + '/10';
    document.getElementById('total-events').textContent = events.length;
    
    // Update charts
    updateLocationChart(locations);
    updateTimeline();
}

// Update location chart
function updateLocationChart(locations) {
    var chartContainer = document.getElementById('location-chart');
    var maxCount = 0;
    
    // Find max count
    for (var location in locations) {
        if (locations[location] > maxCount) {
            maxCount = locations[location];
        }
    }

    var html = '';
    for (var location in locations) {
        var count = locations[location];
        var percentage = (count / maxCount) * 100;
        
        html += '<div style="margin-bottom: 15px;">';
        html += '<div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #e0e0e0;">';
        html += '<span>' + location + '</span>';
        html += '<span>' + count + ' events</span>';
        html += '</div>';
        html += '<div style="background: rgba(255, 107, 107, 0.2); height: 20px; border-radius: 10px;">';
        html += '<div style="background: #ff6b6b; height: 100%; width: ' + percentage + '%; border-radius: 10px; transition: width 0.5s ease;"></div>';
        html += '</div>';
        html += '</div>';
    }
    chartContainer.innerHTML = html;
}

// Update timeline
function updateTimeline() {
    var timelineContainer = document.getElementById('timeline');
    
    // Sort events by date and time (newest first)
    var sortedEvents = events.slice();
    sortedEvents.sort(function(a, b) {
        var dateA = new Date(a.date + ' ' + a.time);
        var dateB = new Date(b.date + ' ' + b.time);
        return dateB - dateA;
    });

    // Get recent 5 events
    var recentEvents = sortedEvents.slice(0, 5);

    var html = '';
    for (var i = 0; i < recentEvents.length; i++) {
        var event = recentEvents[i];
        var shortDescription = event.description.length > 80 ? 
                              event.description.substring(0, 80) + '...' : 
                              event.description;
        
        html += '<div style="border-left: 3px solid #ff6b6b; padding-left: 15px; margin-bottom: 15px;">';
        html += '<div style="color: #ff6b6b; font-weight: bold;">' + event.date + ' ' + event.time + '</div>';
        html += '<div style="color: #ffd93d; margin: 5px 0;">' + event.location + ' - ' + event.category + '</div>';
        html += '<div style="color: #ccc; font-size: 0.9em;">' + shortDescription + '</div>';
        html += '</div>';
    }
    timelineContainer.innerHTML = html;
}

// Tab switching
function showTab(tabName, button) {
    var tabs = document.querySelectorAll('.tab-content');
    var buttons = document.querySelectorAll('.tab-btn');
    
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    
    document.getElementById(tabName).classList.add('active');
    if (button) button.classList.add('active');
    
    if (tabName === 'analysis') updateAnalysis();
}

// Start app when page loads
window.onload = initApp;

