// Firebase Photo Upload Helper Functions

// Upload to Firebase Storage
function uploadToFirebase(file) {
    const timestamp = Date.now();
    const fileName = `diagnostic_${timestamp}_${file.name}`;
    const storageRef = window.firebaseStorage.ref(`diagnostics/${fileName}`);

    showNotification('📤 Upload en cours...', 'info');

    const uploadTask = storageRef.put(file);

    uploadTask.on('state_changed',
        (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            console.log('Upload progress:', progress + '%');
        },
        (error) => {
            console.error('Upload error:', error);
            showNotification('❌ Erreur - fallback vers stockage local', 'error');
            uploadToLocalStorage(file);
        },
        () => {
            uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
                const photoData = {
                    id: timestamp,
                    url: downloadURL,
                    fileName: fileName,
                    timestamp: new Date().toISOString(),
                    storage: 'firebase'
                };

                diagnosticPhotos.push(photoData);
                displayPhotoFromFirebase(photoData);
                savePhotos();
                showNotification('✅ Photo uploadée vers le cloud', 'success');
            });
        }
    );
}

// Upload to LocalStorage (fallback)
function uploadToLocalStorage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const photoData = {
            id: Date.now() + Math.random(),
            data: e.target.result,
            timestamp: new Date().toISOString(),
            storage: 'local'
        };

        diagnosticPhotos.push(photoData);
        displayPhotoFromLocal(photoData);
        savePhotos();
        showNotification('✅ Photo ajoutée (stockage local)', 'success');
    };
    reader.readAsDataURL(file);
}

// Display Photo from Firebase
function displayPhotoFromFirebase(photoData) {
    const photoGrid = document.getElementById('photoGrid');

    const photoCard = document.createElement('div');
    photoCard.className = 'photo-card';
    photoCard.dataset.photoId = photoData.id;

    const img = document.createElement('img');
    img.src = photoData.url;
    img.alt = 'Photo diagnostic';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'photo-delete';
    deleteBtn.innerHTML = '×';
    deleteBtn.onclick = () => deletePhotoFromFirebase(photoData.id, photoData.fileName);

    photoCard.appendChild(img);
    photoCard.appendChild(deleteBtn);
    photoGrid.appendChild(photoCard);
}

// Display Photo from Local Storage
function displayPhotoFromLocal(photoData) {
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
    deleteBtn.onclick = () => deletePhotoFromLocal(photoData.id);

    photoCard.appendChild(img);
    photoCard.appendChild(deleteBtn);
    photoGrid.appendChild(photoCard);
}

// Delete Photo from Firebase
function deletePhotoFromFirebase(photoId, fileName) {
    if (confirm('Supprimer cette photo ?')) {
        // Delete from Firebase Storage
        const storageRef = window.firebaseStorage.ref(`diagnostics/${fileName}`);
        storageRef.delete().then(() => {
            console.log('Photo deleted from Firebase');
        }).catch((error) => {
            console.error('Error deleting from Firebase:', error);
        });

        // Remove from array and DOM
        diagnosticPhotos = diagnosticPhotos.filter(p => p.id !== photoId);
        const photoCard = document.querySelector(`[data-photo-id="${photoId}"]`);
        if (photoCard) photoCard.remove();

        savePhotos();
        showNotification('🗑️ Photo supprimée', 'info');
    }
}

// Delete Photo from Local Storage
function deletePhotoFromLocal(photoId) {
    if (confirm('Supprimer cette photo ?')) {
        diagnosticPhotos = diagnosticPhotos.filter(p => p.id !== photoId);
        const photoCard = document.querySelector(`[data-photo-id="${photoId}"]`);
        if (photoCard) photoCard.remove();

        savePhotos();
        showNotification('🗑️ Photo supprimée', 'info');
    }
}

// Enhanced handlePhotoUpload with Firebase support
function handlePhotoUploadWithFirebase(event) {
    const files = event.target.files;

    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification('⚠️ Veuillez sélectionner uniquement des images', 'warning');
            return;
        }

        // Check if Firebase is configured
        if (window.isFirebaseConfigured && window.firebaseStorage) {
            uploadToFirebase(file);
        } else {
            uploadToLocalStorage(file);
        }
    });

    // Reset input
    event.target.value = '';
}

// Enhanced loadPhotos with Firebase support
function loadPhotosWithFirebase() {
    try {
        const savedPhotos = localStorage.getItem('soniferba_photos');
        if (savedPhotos) {
            diagnosticPhotos = JSON.parse(savedPhotos);
            diagnosticPhotos.forEach(photo => {
                if (photo.storage === 'firebase') {
                    displayPhotoFromFirebase(photo);
                } else {
                    displayPhotoFromLocal(photo);
                }
            });
        }
    } catch (error) {
        console.error('Error loading photos:', error);
    }
}
