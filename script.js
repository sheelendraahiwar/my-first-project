// Store complaints in memory
const complaints = [];

/**
 * Checks if a similar complaint already exists in the system.
 * @param {string} description - The new complaint text.
 * @param {Array} existingList - List of registered complaints.
 * @returns {boolean} True if duplicate is found.
 */
function isDuplicateComplaint(description, existingList) {
  const normalizedInput = description.trim().toLowerCase();
  return existingList.some(
    (item) => item.description.trim().toLowerCase() === normalizedInput
  );
}

/**
 * Renders the list of complaints safely using textContent to prevent XSS.
 */
function renderComplaints() {
  const listElement = document.getElementById('complaintList');
  if (!listElement) return;

  listElement.innerHTML = '';

  complaints.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'complaint-item';

    const infoDiv = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = ${item.category} - ${item.name};

    const desc = document.createElement('p');
    desc.textContent = item.description;

    const statusBadge = document.createElement('span');
    statusBadge.className = item.resolved ? 'badge resolved' : 'badge';
    statusBadge.textContent = item.resolved
      ? 'Resolved'
      : Pending (Reports: ${item.count});

    infoDiv.appendChild(title);
    infoDiv.appendChild(desc);
    infoDiv.appendChild(statusBadge);

    const resolveBtn = document.createElement('button');
    resolveBtn.textContent = item.resolved ? 'Solved' : 'Mark Resolved';
    resolveBtn.disabled = item.resolved;
    resolveBtn.onclick = () => {
      complaints[index].resolved = true;
      renderComplaints();
    };

    li.appendChild(infoDiv);
    li.appendChild(resolveBtn);
    listElement.appendChild(li);
  });
}

// Handle form submission
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('complaintForm');
  const alertBox = document.getElementById('alertBox');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const category = document.getElementById('category').value;
    const description = document.getElementById('complaintText').value.trim();

    if (!name || !description) return;

    if (isDuplicateComplaint(description, complaints)) {
      const existing = complaints.find(
        (c) => c.description.trim().toLowerCase() === description.toLowerCase()
      );
      existing.count += 1;
      alertBox.className = 'alert-duplicate';
      alertBox.textContent = Repeated Complaint Detected! Priority increased (Total reports: ${existing.count}).;
    } else {
      complaints.push({
        name,
        category,
        description,
        count: 1,
        resolved: false
      });
      alertBox.className = 'alert-success';
      alertBox.textContent = 'New complaint registered successfully.';
    }

    form.reset();
    renderComplaints();
  });
});

// Export for unit testing
if (typeof module !== 'undefined') {
  module.exports = { isDuplicateComplaint };
}
