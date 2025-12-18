// System JavaScript for system.html

// Local storage keys
const STORAGE_KEYS = {
    FAMILIES: 'duhigure_families',
    MEMBERS: 'duhigure_members',
    CONTRACTS: 'duhigure_contracts'
};

// Data storage
let families = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAMILIES) || '[]');
let members = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
let contracts = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTRACTS) || '[]');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeForms();
    updateDashboard();
    populateFamilySelects();
    loadMembersList();
    loadContractsList();
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
}

// Form Initialization
function initializeForms() {
    // Family Registration Form
    const familyForm = document.getElementById('familyRegistrationForm');
    if (familyForm) {
        familyForm.addEventListener('submit', handleFamilyRegistration);
    }

    // Member Form
    const memberForm = document.getElementById('memberForm');
    if (memberForm) {
        memberForm.addEventListener('submit', handleMemberRegistration);
    }

    // Family Contract Form
    const familyContractForm = document.getElementById('familyContractForm');
    if (familyContractForm) {
        familyContractForm.addEventListener('submit', handleFamilyContract);
    }

    // Member Contract Form
    const memberContractForm = document.getElementById('memberContractForm');
    if (memberContractForm) {
        memberContractForm.addEventListener('submit', handleMemberContract);
    }

    // Report Form
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', handleReportGeneration);
    }

    // Update member dropdown when family is selected
    const memberContractFamily = document.getElementById('memberContractFamily');
    if (memberContractFamily) {
        memberContractFamily.addEventListener('change', updateMemberDropdown);
    }
}

// Form Validation
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        }
    });

    // Custom validation for email
    const emailInputs = form.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        if (input.value && !isValidEmail(input.value)) {
            input.classList.add('is-invalid');
            isValid = false;
        }
    });

    // Custom validation for phone
    const phoneInputs = form.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        if (input.value && !isValidPhone(input.value)) {
            input.classList.add('is-invalid');
            isValid = false;
        }
    });

    // Date validation
    const startDate = form.querySelector('#startDate, #memberStartDate');
    const endDate = form.querySelector('#endDate, #memberEndDate');
    if (startDate && endDate && startDate.value && endDate.value) {
        if (new Date(startDate.value) > new Date(endDate.value)) {
            endDate.classList.add('is-invalid');
            isValid = false;
            alert('End date must be after start date');
        }
    }

    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\s+/g, ''));
}

// Family Registration
function handleFamilyRegistration(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) {
        alert('Please fill in all required fields correctly.');
        return;
    }

    const familyData = {
        id: Date.now().toString(),
        familyName: document.getElementById('familyName').value,
        familyHead: document.getElementById('familyHead').value,
        sector: document.getElementById('sector').value,
        cell: document.getElementById('cell').value,
        village: document.getElementById('village').value,
        houseNumber: document.getElementById('houseNumber').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        registeredBy: document.getElementById('registeredBy').value,
        registrarName: document.getElementById('registrarName').value,
        registrationDate: new Date().toISOString()
    };

    families.push(familyData);
    saveData();
    form.reset();
    populateFamilySelects();
    updateDashboard();
    
    alert('Family registered successfully!');
    showSection('family-members');
}

// Member Registration
function handleMemberRegistration(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) {
        alert('Please fill in all required fields correctly.');
        return;
    }

    const memberData = {
        id: Date.now().toString(),
        familyId: document.getElementById('selectFamily').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        dateOfBirth: document.getElementById('dateOfBirth').value,
        gender: document.getElementById('gender').value,
        relationship: document.getElementById('relationship').value,
        education: document.getElementById('education').value,
        occupation: document.getElementById('occupation').value,
        idNumber: document.getElementById('idNumber').value,
        registrationDate: new Date().toISOString()
    };

    members.push(memberData);
    saveData();
    form.reset();
    loadMembersList();
    updateDashboard();
    updateMemberDropdown();
    
    alert('Family member added successfully!');
}

// Family Contract
function handleFamilyContract(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) {
        alert('Please fill in all required fields correctly.');
        return;
    }

    const contractData = {
        id: Date.now().toString(),
        type: 'family',
        familyId: document.getElementById('contractFamily').value,
        title: document.getElementById('contractTitle').value,
        description: document.getElementById('contractDescription').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        targetValue: document.getElementById('targetValue').value,
        status: 'active',
        progress: 0,
        createdAt: new Date().toISOString()
    };

    contracts.push(contractData);
    saveData();
    form.reset();
    loadContractsList();
    updateDashboard();
    
    alert('Family Performance Contract created successfully!');
}

// Member Contract
function handleMemberContract(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) {
        alert('Please fill in all required fields correctly.');
        return;
    }

    const contractData = {
        id: Date.now().toString(),
        type: 'member',
        familyId: document.getElementById('memberContractFamily').value,
        memberId: document.getElementById('memberContractMember').value,
        title: document.getElementById('memberContractTitle').value,
        description: document.getElementById('memberContractDescription').value,
        startDate: document.getElementById('memberStartDate').value,
        endDate: document.getElementById('memberEndDate').value,
        targetValue: document.getElementById('memberTargetValue').value,
        status: 'active',
        progress: 0,
        createdAt: new Date().toISOString()
    };

    contracts.push(contractData);
    saveData();
    form.reset();
    loadContractsList();
    updateDashboard();
    
    alert('Member Performance Contract created successfully!');
}

// Populate Family Selects
function populateFamilySelects() {
    const selects = document.querySelectorAll('#selectFamily, #contractFamily, #memberContractFamily, #reportFamily');
    selects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '<option value="">Select Family</option>';
        
        families.forEach(family => {
            const option = document.createElement('option');
            option.value = family.id;
            option.textContent = `${family.familyName} - ${family.familyHead}`;
            select.appendChild(option);
        });
        
        if (currentValue) {
            select.value = currentValue;
        }
    });
}

// Update Member Dropdown
function updateMemberDropdown() {
    const familySelect = document.getElementById('memberContractFamily');
    const memberSelect = document.getElementById('memberContractMember');
    
    if (!familySelect || !memberSelect) return;
    
    const familyId = familySelect.value;
    memberSelect.innerHTML = '<option value="">Select Member</option>';
    
    if (familyId) {
        const familyMembers = members.filter(m => m.familyId === familyId);
        familyMembers.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = `${member.firstName} ${member.lastName}`;
            memberSelect.appendChild(option);
        });
    }
}

// Load Members List
function loadMembersList() {
    const membersList = document.getElementById('membersList');
    if (!membersList) return;
    
    if (members.length === 0) {
        membersList.innerHTML = '<p class="text-muted">No members added yet. Please add family members above.</p>';
        return;
    }
    
    membersList.innerHTML = '';
    members.forEach(member => {
        const family = families.find(f => f.id === member.familyId);
        const memberCard = document.createElement('div');
        memberCard.className = 'member-card';
        memberCard.innerHTML = `
            <div class="member-header">
                <h6>${member.firstName} ${member.lastName}</h6>
                <span class="badge bg-primary">${member.relationship}</span>
            </div>
            <div class="member-info">
                <div class="member-info-item">
                    <i class="bi bi-house"></i>
                    <span>${family ? family.familyName : 'Unknown Family'}</span>
                </div>
                <div class="member-info-item">
                    <i class="bi bi-gender-ambiguous"></i>
                    <span>${member.gender}</span>
                </div>
                <div class="member-info-item">
                    <i class="bi bi-calendar"></i>
                    <span>DOB: ${member.dateOfBirth}</span>
                </div>
                ${member.education ? `<div class="member-info-item"><i class="bi bi-book"></i><span>${member.education}</span></div>` : ''}
                ${member.occupation ? `<div class="member-info-item"><i class="bi bi-briefcase"></i><span>${member.occupation}</span></div>` : ''}
            </div>
        `;
        membersList.appendChild(memberCard);
    });
}

// Load Contracts List
function loadContractsList() {
    const contractsList = document.getElementById('contractsList');
    if (!contractsList) return;
    
    if (contracts.length === 0) {
        contractsList.innerHTML = '<p class="text-muted">No contracts created yet.</p>';
        return;
    }
    
    contractsList.innerHTML = '';
    contracts.forEach(contract => {
        const family = families.find(f => f.id === contract.familyId);
        const member = contract.memberId ? members.find(m => m.id === contract.memberId) : null;
        
        const contractCard = document.createElement('div');
        contractCard.className = `contract-card ${contract.type}-contract`;
        contractCard.innerHTML = `
            <div class="contract-header">
                <div>
                    <h6>${contract.title}</h6>
                    <small class="text-muted">${contract.type === 'family' ? 'Family Contract' : `Member Contract - ${member ? member.firstName + ' ' + member.lastName : ''}`}</small>
                </div>
                <span class="contract-status ${contract.status}">${contract.status}</span>
            </div>
            <p>${contract.description}</p>
            <div class="row">
                <div class="col-md-6">
                    <small class="text-muted">Family: ${family ? family.familyName : 'Unknown'}</small><br>
                    <small class="text-muted">Start: ${contract.startDate}</small><br>
                    <small class="text-muted">End: ${contract.endDate}</small>
                </div>
                <div class="col-md-6">
                    ${contract.targetValue ? `<small class="text-muted">Target: ${contract.targetValue}</small><br>` : ''}
                    <div class="contract-progress">
                        <div class="progress">
                            <div class="progress-bar bg-success" role="progressbar" style="width: ${contract.progress}%">
                                ${contract.progress}%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        contractsList.appendChild(contractCard);
    });
}

// Update Dashboard
function updateDashboard() {
    document.getElementById('totalFamilies').textContent = families.length;
    document.getElementById('totalMembers').textContent = members.length;
    document.getElementById('activeContracts').textContent = contracts.filter(c => c.status === 'active').length;
    
    // Update recent activity
    const recentActivity = document.getElementById('recentActivity');
    if (recentActivity) {
        const activities = [];
        
        if (families.length > 0) {
            const recentFamily = families[families.length - 1];
            activities.push({
                text: `Family "${recentFamily.familyName}" registered`,
                date: new Date(recentFamily.registrationDate).toLocaleDateString()
            });
        }
        
        if (contracts.length > 0) {
            const recentContract = contracts[contracts.length - 1];
            activities.push({
                text: `Contract "${recentContract.title}" created`,
                date: new Date(recentContract.createdAt).toLocaleDateString()
            });
        }
        
        if (activities.length === 0) {
            recentActivity.innerHTML = '<p class="text-muted">No recent activity</p>';
        } else {
            recentActivity.innerHTML = activities.map(activity => 
                `<div class="mb-2"><strong>${activity.text}</strong><br><small class="text-muted">${activity.date}</small></div>`
            ).join('');
        }
    }
}

// Report Generation
function handleReportGeneration(e) {
    e.preventDefault();
    const reportType = document.getElementById('reportType').value;
    const reportFamily = document.getElementById('reportFamily').value;
    const reportOutput = document.getElementById('reportOutput');
    
    let reportHTML = '<h5>Report Generated</h5><hr>';
    
    switch(reportType) {
        case 'family':
            const family = families.find(f => f.id === reportFamily);
            if (family) {
                const familyMembers = members.filter(m => m.familyId === family.id);
                const familyContracts = contracts.filter(c => c.familyId === family.id);
                
                reportHTML += `
                    <h6>Family: ${family.familyName}</h6>
                    <p><strong>Head:</strong> ${family.familyHead}</p>
                    <p><strong>Location:</strong> ${family.sector}, ${family.cell}, ${family.village}</p>
                    <p><strong>Members:</strong> ${familyMembers.length}</p>
                    <p><strong>Contracts:</strong> ${familyContracts.length}</p>
                `;
            }
            break;
        case 'summary':
            reportHTML += `
                <p><strong>Total Families:</strong> ${families.length}</p>
                <p><strong>Total Members:</strong> ${members.length}</p>
                <p><strong>Total Contracts:</strong> ${contracts.length}</p>
                <p><strong>Active Contracts:</strong> ${contracts.filter(c => c.status === 'active').length}</p>
            `;
            break;
    }
    
    reportOutput.innerHTML = reportHTML;
}

// Save Data
function saveData() {
    localStorage.setItem(STORAGE_KEYS.FAMILIES, JSON.stringify(families));
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
    localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(contracts));
}

