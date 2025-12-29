// Soniferba Diagnostic - Main Application Logic

// State Management
const appState = {
    formData: {},
    checkboxes: {},
    lastSaved: null
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    attachEventListeners();
    loadSavedData();

    // Use Firebase-enabled photo loading if available
    if (typeof loadPhotosWithFirebase !== 'undefined') {
        loadPhotosWithFirebase();
    } else {
        loadPhotos();
    }
});

// Initialize Application
function initializeApp() {
    // Set current date
    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.valueAsDate = new Date();
    }

    // Setup checkbox exclusivity (only one per row)
    setupCheckboxExclusivity();

    console.log('✅ Soniferba Diagnostic App initialized');
}

// Setup Checkbox Exclusivity (only one checkbox per row)
function setupCheckboxExclusivity() {
    const rows = document.querySelectorAll('.table-row');

    rows.forEach(row => {
        const checkboxes = row.querySelectorAll('input[type="checkbox"]');

        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    // Uncheck all other checkboxes in the same row
                    checkboxes.forEach(cb => {
                        if (cb !== e.target) {
                            cb.checked = false;
                        }
                    });
                }

                // Save state
                saveFormData();

                // Visual feedback
                row.style.background = '#f0fdf4';
                setTimeout(() => {
                    row.style.background = '';
                }, 300);
            });
        });
    });
}

// Attach Event Listeners
function attachEventListeners() {
    // Reset Button
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetForm);
    }

    // Generate Quote Button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', generateQuote);
    }

    // Pay Button
    const payBtn = document.getElementById('payBtn');
    if (payBtn) {
        payBtn.addEventListener('click', initiateSumUpPayment);
    }

    // Google Maps Button
    const openMapBtn = document.getElementById('openMapBtn');
    if (openMapBtn) {
        openMapBtn.addEventListener('click', openInGoogleMaps);
    }

    // Photo Buttons
    const takePhotoBtn = document.getElementById('takePhotoBtn');
    const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
    const photoInput = document.getElementById('photoInput');

    if (takePhotoBtn) {
        takePhotoBtn.addEventListener('click', () => {
            photoInput.setAttribute('capture', 'environment');
            photoInput.click();
        });
    }

    if (uploadPhotoBtn) {
        uploadPhotoBtn.addEventListener('click', () => {
            photoInput.removeAttribute('capture');
            photoInput.click();
        });
    }

    if (photoInput) {
        photoInput.addEventListener('change', (e) => {
            if (typeof handlePhotoUploadWithFirebase !== 'undefined') {
                handlePhotoUploadWithFirebase(e);
            } else {
                handlePhotoUpload(e);
            }
        });
    }

    // Auto-save on input change
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('change', saveFormData);
    });
}

// Save Form Data to LocalStorage
function saveFormData() {
    const formData = {
        // Site Information
        client: document.getElementById('client')?.value || '',
        site: document.getElementById('site')?.value || '',
        date: document.getElementById('date')?.value || '',
        automatisme: document.querySelector('input[name="automatisme"]:checked')?.value || '',
        marque: document.getElementById('marque')?.value || '',
        commande: document.querySelector('input[name="commande"]:checked')?.value || '',
        adresse: document.getElementById('adresse')?.value || '',

        // Test
        test: document.querySelector('input[name="test"]:checked')?.value || '',
        travaux: document.getElementById('travaux')?.value || '',
        remarques: document.getElementById('remarques')?.value || '',

        // Checkboxes
        checkboxes: {}
    };

    // Save all checkboxes
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
        if (cb.checked) {
            formData.checkboxes[cb.name] = cb.value;
        }
    });

    // Save comments
    const comments = document.querySelectorAll('.col-comment input[type="text"]');
    formData.comments = {};
    comments.forEach((comment, index) => {
        if (comment.value) {
            formData.comments[`comment_${index}`] = comment.value;
        }
    });

    localStorage.setItem('soniferba_diagnostic', JSON.stringify(formData));
    appState.lastSaved = new Date();

    console.log('💾 Form data saved');
}

// Load Saved Data from LocalStorage
function loadSavedData() {
    const savedData = localStorage.getItem('soniferba_diagnostic');

    if (savedData) {
        try {
            const data = JSON.parse(savedData);

            // Restore text inputs
            if (data.client) document.getElementById('client').value = data.client;
            if (data.site) document.getElementById('site').value = data.site;
            if (data.date) document.getElementById('date').value = data.date;
            if (data.marque) document.getElementById('marque').value = data.marque;
            if (data.adresse) document.getElementById('adresse').value = data.adresse;
            if (data.travaux) document.getElementById('travaux').value = data.travaux;
            if (data.remarques) document.getElementById('remarques').value = data.remarques;

            // Restore radio buttons
            if (data.automatisme) {
                const radio = document.querySelector(`input[name="automatisme"][value="${data.automatisme}"]`);
                if (radio) radio.checked = true;
            }
            if (data.commande) {
                const radio = document.querySelector(`input[name="commande"][value="${data.commande}"]`);
                if (radio) radio.checked = true;
            }
            if (data.test) {
                const radio = document.querySelector(`input[name="test"][value="${data.test}"]`);
                if (radio) radio.checked = true;
            }

            // Restore checkboxes
            if (data.checkboxes) {
                Object.keys(data.checkboxes).forEach(name => {
                    const value = data.checkboxes[name];
                    const checkbox = document.querySelector(`input[name="${name}"][value="${value}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            }

            // Restore comments
            if (data.comments) {
                const commentInputs = document.querySelectorAll('.col-comment input[type="text"]');
                Object.keys(data.comments).forEach(key => {
                    const index = parseInt(key.split('_')[1]);
                    if (commentInputs[index]) {
                        commentInputs[index].value = data.comments[key];
                    }
                });
            }

            console.log('✅ Saved data loaded');
        } catch (error) {
            console.error('❌ Error loading saved data:', error);
        }
    }
}

// Reset Form
function resetForm() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tout le formulaire ?')) {
        // Clear all inputs
        const inputs = document.querySelectorAll('input[type="text"], input[type="date"], textarea');
        inputs.forEach(input => input.value = '');

        // Uncheck all checkboxes and radios
        const checkboxes = document.querySelectorAll('input[type="checkbox"], input[type="radio"]');
        checkboxes.forEach(cb => cb.checked = false);

        // Clear localStorage
        localStorage.removeItem('soniferba_diagnostic');
        localStorage.removeItem('soniferba_photos');

        // Clear photos
        diagnosticPhotos = [];
        const photoGrid = document.getElementById('photoGrid');
        if (photoGrid) photoGrid.innerHTML = '';

        // Reset date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            dateInput.valueAsDate = new Date();
        }

        // Visual feedback
        showNotification('✅ Formulaire réinitialisé', 'success');

        console.log('🔄 Form reset');
    }
}

// Generate Quote (Kwixeo Integration)
async function generateQuote() {
    const btn = document.getElementById('generateBtn');
    btn.classList.add('loading');
    btn.disabled = true;

    try {
        // Collect form data
        saveFormData();
        const formData = JSON.parse(localStorage.getItem('soniferba_diagnostic'));

        // Check if essential data is filled
        if (!formData.site || !formData.date) {
            showNotification('⚠️ Veuillez remplir au minimum le site et la date', 'warning');
            return;
        }

        // Generate PDF locally (for now)
        generatePDF(formData);

        // TODO: Integrate with Kwixeo API
        // await sendToKwixeo(formData);

        showNotification('✅ Devis généré avec succès', 'success');

    } catch (error) {
        console.error('❌ Error generating quote:', error);
        showNotification('❌ Erreur lors de la génération du devis', 'error');
    } finally {
        btn.classList.remove('loading');
        btn.disabled = false;
    }
}

// Generate PDF using jsPDF
function generatePDF(data) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(20);
    doc.setTextColor(30, 64, 175);
    doc.text('Diagnostic Soniferba', 105, 20, { align: 'center' });

    // Add site information
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    let yPos = 35;

    if (data.client) {
        doc.text(`Client: ${data.client}`, 20, yPos);
        yPos += 7;
    }
    doc.text(`Site: ${data.site || 'N/A'}`, 20, yPos);
    yPos += 7;
    doc.text(`Date: ${data.date || 'N/A'}`, 20, yPos);
    yPos += 7;

    // Format automatisme label nicely
    const automatismeLabel = data.automatisme ? data.automatisme.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'N/A';
    doc.text(`Type d'automatisme: ${automatismeLabel}`, 20, yPos);
    yPos += 7;
    doc.text(`Marque: ${data.marque || 'N/A'}`, 20, yPos);
    yPos += 7;

    // Format commande label nicely
    const commandeLabel = data.commande ? data.commande.charAt(0).toUpperCase() + data.commande.slice(1) : 'N/A';
    doc.text(`Type de commande: ${commandeLabel}`, 20, yPos);
    yPos += 7;
    doc.text(`Adresse: ${data.adresse || 'N/A'}`, 20, yPos);
    yPos += 12;

    // Portail - État
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text('Portail - État', 20, yPos);
    yPos += 7;

    const portalData = [
        ['Moteur', data.checkboxes?.moteur || '-'],
        ['Ressort, pignon, courroie...', data.checkboxes?.ressort || '-'],
        ['Fin de course', data.checkboxes?.fin_course || '-'],
        ['Contrepoids, équilibrage...', data.checkboxes?.contrepoids || '-'],
        ['Butées', data.checkboxes?.butees || '-'],
        ['Charnières, soubures', data.checkboxes?.charniere || '-'],
        ['Système de verrouillage', data.checkboxes?.verrouillage || '-']
    ];

    doc.autoTable({
        startY: yPos,
        head: [['Élément', 'État']],
        body: portalData,
        theme: 'grid',
        headStyles: { fillColor: [30, 64, 175] },
        margin: { left: 20, right: 20 }
    });

    yPos = doc.lastAutoTable.finalY + 10;

    // Sécurité
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text('Sécurité', 20, yPos);
    yPos += 7;

    const securityData = [
        ['Photocellules intérieures', data.checkboxes?.photo_int || '-'],
        ['Cellules extérieures', data.checkboxes?.photo_ext || '-'],
        ['Palpeur', data.checkboxes?.palpeur || '-'],
        ['Palpeur embarqué avant', data.checkboxes?.palpeur_avant || '-'],
        ['Palpeur embarqué arrière', data.checkboxes?.palpeur_arriere || '-'],
        ['Transmetteur infra rouge', data.checkboxes?.transmetteur || '-'],
        ['Déverrouillage', data.checkboxes?.deverrouillage || '-'],
        ['Peinture au sol', data.checkboxes?.peinture || '-']
    ];

    doc.autoTable({
        startY: yPos,
        head: [['Élément', 'État']],
        body: securityData,
        theme: 'grid',
        headStyles: { fillColor: [30, 64, 175] },
        margin: { left: 20, right: 20 }
    });

    yPos = doc.lastAutoTable.finalY + 10;

    // Check if we need a new page
    if (yPos > 250) {
        doc.addPage();
        yPos = 20;
    }

    // Contrôle Électrique
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text('Contrôle Électrique', 20, yPos);
    yPos += 7;

    const electricData = [
        ['Centrale', data.checkboxes?.centrale || '-'],
        ['Clignotant', data.checkboxes?.clignotant || '-'],
        ['Éclairage de zone', data.checkboxes?.eclairage || '-'],
        ['Câble', data.checkboxes?.cable || '-'],
        ['Commande d\'ouverture', data.checkboxes?.cmd_ouverture || '-']
    ];

    doc.autoTable({
        startY: yPos,
        head: [['Élément', 'État']],
        body: electricData,
        theme: 'grid',
        headStyles: { fillColor: [30, 64, 175] },
        margin: { left: 20, right: 20 }
    });

    yPos = doc.lastAutoTable.finalY + 10;

    // Test de fonctionnement
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text('Test de Fonctionnement', 20, yPos);
    yPos += 7;

    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(`Résultat: ${data.test === 'oui' ? '✓ Fonctionne correctement' : data.test === 'non' ? '✗ Ne fonctionne pas' : 'Non testé'}`, 20, yPos);
    yPos += 10;

    if (data.travaux) {
        doc.text('Travaux à prévoir:', 20, yPos);
        yPos += 7;
        const splitTravaux = doc.splitTextToSize(data.travaux, 170);
        doc.text(splitTravaux, 20, yPos);
        yPos += splitTravaux.length * 7;
    }

    // Remarques
    if (data.remarques) {
        yPos += 5;
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.setFontSize(14);
        doc.setTextColor(30, 64, 175);
        doc.text('Remarques', 20, yPos);
        yPos += 7;

        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        const splitRemarques = doc.splitTextToSize(data.remarques, 170);
        doc.text(splitRemarques, 20, yPos);
    }

    // Save the PDF
    const fileName = `Diagnostic_Soniferba_${data.site || 'Sans_nom'}_${data.date || new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
}

// Initiate SumUp Payment
async function initiateSumUpPayment() {
    const btn = document.getElementById('payBtn');
    btn.classList.add('loading');
    btn.disabled = true;

    try {
        // Check if form is saved
        saveFormData();

        // TODO: Integrate with SumUp SDK
        // For now, show instructions
        showNotification('💳 Intégration SumUp en cours de configuration', 'info');

        // Simulate payment flow
        const amount = prompt('Montant à payer (€):');
        if (amount && !isNaN(amount)) {
            // In production, this would call SumUp API
            console.log(`Initiating SumUp payment for €${amount}`);

            // Simulate success
            setTimeout(() => {
                showNotification(`✅ Paiement de €${amount} initié`, 'success');
            }, 1000);
        }

    } catch (error) {
        console.error('❌ Error initiating payment:', error);
        showNotification('❌ Erreur lors du paiement', 'error');
    } finally {
        btn.classList.remove('loading');
        btn.disabled = false;
    }
}

// Open Address in Google Maps
function openInGoogleMaps() {
    const adresse = document.getElementById('adresse')?.value;

    if (!adresse || adresse.trim() === '') {
        showNotification('⚠️ Veuillez entrer une adresse', 'warning');
        return;
    }

    // Encode the address for URL
    const encodedAddress = encodeURIComponent(adresse);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

    // Open in new tab
    window.open(googleMapsUrl, '_blank');

    showNotification('📍 Ouverture de Google Maps...', 'info');
}

// Photo Management
let diagnosticPhotos = [];

// Handle Photo Upload
function handlePhotoUpload(event) {
    const files = event.target.files;

    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification('⚠️ Veuillez sélectionner uniquement des images', 'warning');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const photoData = {
                id: Date.now() + Math.random(),
                data: e.target.result,
                timestamp: new Date().toISOString()
            };

            diagnosticPhotos.push(photoData);
            displayPhoto(photoData);
            savePhotos();
            showNotification('✅ Photo ajoutée', 'success');
        };
        reader.readAsDataURL(file);
    });

    // Reset input
    event.target.value = '';
}

// Display Photo
function displayPhoto(photoData) {
    const photoGrid = document.getElementById('photoGrid');

    const photoCard = document.createElement('div');
    photoCard.className = 'photo-card';
    photoCard.dataset.photoId = photoData.id;

    const img = document.createElement('img');
    img.src = photoData.data;
    img.alt = 'Photo diagnostic';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'photo-delete';
    deleteBtn.innerHTML = '×';
    deleteBtn.onclick = () => deletePhoto(photoData.id);

    photoCard.appendChild(img);
    photoCard.appendChild(deleteBtn);
    photoGrid.appendChild(photoCard);
}

// Delete Photo
function deletePhoto(photoId) {
    if (confirm('Supprimer cette photo ?')) {
        diagnosticPhotos = diagnosticPhotos.filter(p => p.id !== photoId);

        const photoCard = document.querySelector(`[data-photo-id="${photoId}"]`);
        if (photoCard) {
            photoCard.remove();
        }

        savePhotos();
        showNotification('🗑️ Photo supprimée', 'info');
    }
}

// Save Photos to LocalStorage
function savePhotos() {
    try {
        localStorage.setItem('soniferba_photos', JSON.stringify(diagnosticPhotos));
    } catch (error) {
        console.error('Error saving photos:', error);
        showNotification('⚠️ Erreur lors de la sauvegarde des photos', 'warning');
    }
}

// Load Photos from LocalStorage
function loadPhotos() {
    try {
        const savedPhotos = localStorage.getItem('soniferba_photos');
        if (savedPhotos) {
            diagnosticPhotos = JSON.parse(savedPhotos);
            diagnosticPhotos.forEach(photo => displayPhoto(photo));
        }
    } catch (error) {
        console.error('Error loading photos:', error);
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '16px 24px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '600',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease-out',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
    });

    // Color based on type
    const colors = {
        success: '#059669',
        error: '#dc2626',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    notification.style.background = colors[type] || colors.info;

    // Add to DOM
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export functions for external use
window.SoniferbaDiagnostic = {
    saveFormData,
    loadSavedData,
    resetForm,
    generateQuote,
    initiateSumUpPayment
};
