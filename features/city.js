/**
 * City Master Feature
 * Handles city management: add, edit, delete, filter
 */

function renderCityPage() {
  const filtered = APP_STATE.cities.filter(c => 
    c.name.toLowerCase().includes(APP_STATE.filters.city.toLowerCase()) &&
    c.state.toLowerCase().includes(APP_STATE.filters.state.toLowerCase()) &&
    c.country.toLowerCase().includes(APP_STATE.filters.country.toLowerCase())
  );
  
  return `
    <div class="mb-4">
      <h2 class="fw-bold mb-0 text-dark">City Master</h2>
      <p class="text-muted small">Configure regional boundaries and timezone settings</p>
    </div>
    <div class="row mb-4 g-3">
      <div class="col-md-3"><input type="text" class="form-control" id="filterCity" placeholder="Filter by City" value="${APP_STATE.filters.city}" onkeyup="updateFilter('city', this.value)"></div>
      <div class="col-md-3">
        <input type="text" class="form-control" id="filterState" placeholder="Filter by State" value="${APP_STATE.filters.state}" onkeyup="updateFilter('state', this.value)">
      </div>
      <div class="col-md-3">
        <select class="form-control" id="filterCountry" onchange="updateFilter('country', this.value); updateStateSuggestions(this.value)">
          <option value="">All Countries</option>
          ${Object.keys(COUNTRY_STATE_MAP).map(c => `<option value="${c}" ${APP_STATE.filters.country === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
      <div class="col-md-3"><button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#cityModal"><i class="bi bi-plus-circle"></i> Add City</button></div>
    </div>
    <div class="card border-0">
      <div class="table-responsive">
        <table class="table table-hover mb-0">
          <thead class="table-light"><tr><th>City Name</th><th>State</th><th>Country</th><th>Timezone</th><th>Actions</th></tr></thead>
          <tbody>
            ${(filtered.length > 0 ? filtered : MOCK_CITIES).map(city => `
              <tr>
                <td class="fw-bold">${city.name}</td>
                <td>${city.state}</td>
                <td>${city.country}</td>
                <td class="small">${city.timezone}</td>
                <td><button class="btn btn-sm btn-warning" onclick="editCity(${city.id})">Edit</button> <button class="btn btn-sm btn-danger" onclick="deleteCity(${city.id})">Delete</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function saveCity() {
  const city = {
    name: document.getElementById('cityName').value,
    state: document.getElementById('cityState').value,
    country: document.getElementById('cityCountry').value,
    timezone: document.getElementById('cityTimezone').value
  };
  if (!city.name || !city.state || !city.country || !city.timezone) {
    showToast('Please fill all fields', 'error');
    return;
  }
  
  if (APP_STATE.editingId) {
    const index = APP_STATE.cities.findIndex(c => c.id === APP_STATE.editingId);
    if (index !== -1) {
      city.id = APP_STATE.editingId;
      APP_STATE.cities[index] = city;
      apiFetch(`/cities/${APP_STATE.editingId}`, { method: 'PUT', body: JSON.stringify(city) });
      showToast('City updated successfully', 'success');
      APP_STATE.editingId = null;
    }
  } else {
    apiFetch('/cities', { method: 'POST', body: JSON.stringify(city) });
    APP_STATE.cities.push({ ...city, id: Date.now() });
    showToast('City added successfully', 'success');
  }
  
  bootstrap.Modal.getInstance(document.getElementById('cityModal')).hide();
  // Clear form
  document.getElementById('cityName').value = '';
  document.getElementById('cityCountry').value = '';
  document.getElementById('cityState').value = '';
  document.getElementById('cityTimezone').value = '';
  render();
}

function editCity(id) {
  const city = APP_STATE.cities.find(c => c.id === id);
  if (!city) {
    showToast('City not found', 'error');
    return;
  }
  
  APP_STATE.editingId = id;
  document.getElementById('cityName').value = city.name;
  document.getElementById('cityCountry').value = city.country;
  document.getElementById('cityState').value = city.state;
  document.getElementById('cityTimezone').value = city.timezone;
  
  updateStateSuggestions(city.country);
  
  const modal = new bootstrap.Modal(document.getElementById('cityModal'));
  modal.show();
  showToast('Edit mode: Update the details and save', 'info');
}

function deleteCity(id) {
  if (confirm('Delete this city?')) {
    apiFetch(`/cities/${id}`, { method: 'DELETE' });
    APP_STATE.cities = APP_STATE.cities.filter(c => c.id !== id);
    render();
    showToast('City deleted successfully', 'success');
  }
}
