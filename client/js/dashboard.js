document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const userNameDisplay = document.getElementById('userNameDisplay');
    const logoutBtn = document.getElementById('logoutBtn');
    const methodUpload = document.getElementById('methodUpload');
    const methodCamera = document.getElementById('methodCamera');
    const uploadSection = document.getElementById('uploadSection');
    const cameraSection = document.getElementById('cameraSection');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const cameraStream = document.getElementById('cameraStream');
    const captureBtn = document.getElementById('captureBtn');
    const previewArea = document.getElementById('previewArea');
    const imagePreview = document.getElementById('imagePreview');
    const resetBtn = document.getElementById('resetBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultBox = document.getElementById('resultBox');
    const resultBadge = document.getElementById('resultBadge');
    const resultMessage = document.getElementById('resultMessage');
    const historyList = document.getElementById('historyList');
    const loadingOverlay = document.getElementById('loadingOverlay');

    let stream = null;
    let selectedFile = null;
    let currentImagePath = null;

    // Set user info
    userNameDisplay.innerText = localStorage.getItem('username') || 'Assessment User';

    // Mission sentences
    const missions = [
        "The quick brown fox jumps over the lazy dog.",
        "A wizard's job is to vex chumps quickly in fog.",
        "Sphinx of black quartz, judge my vow.",
        "Pack my box with five dozen liquor jugs."
    ];
    document.getElementById('challengeText').innerText = missions[Math.floor(Math.random() * missions.length)];

    // Fetch History
    fetchHistory();

    // Event Listeners
    logoutBtn.addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'index.html';
    });

    // Toggle Methods
    methodUpload.addEventListener('click', () => {
        methodUpload.classList.add('active');
        methodCamera.classList.remove('active');
        uploadSection.style.display = 'block';
        cameraSection.style.display = 'none';
        stopCamera();
    });

    methodCamera.addEventListener('click', () => {
        methodCamera.classList.add('active');
        methodUpload.classList.remove('active');
        uploadSection.style.display = 'none';
        cameraSection.style.display = 'block';
        startCamera();
    });

    // File Upload Logic
    dropZone.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Camera Logic
    async function startCamera() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            cameraStream.srcObject = stream;
        } catch (err) {
            alert('Camera could not be started: ' + err.message);
            methodUpload.click();
        }
    }

    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
    }

    captureBtn.addEventListener('click', () => {
        const canvas = document.createElement('canvas');
        canvas.width = cameraStream.videoWidth;
        canvas.height = cameraStream.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(cameraStream, 0, 0);
        
        canvas.toBlob((blob) => {
            const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
            handleFile(file);
        }, 'image/jpeg');
    });

    function handleFile(file) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            previewArea.style.display = 'block';
            uploadSection.style.display = 'none';
            cameraSection.style.display = 'none';
            analyzeBtn.disabled = false;
            stopCamera();
        };
        reader.readAsDataURL(file);
    }

    resetBtn.addEventListener('click', () => {
        previewArea.style.display = 'none';
        selectedFile = null;
        analyzeBtn.disabled = true;
        resultBox.style.display = 'none';
        
        if (methodCamera.classList.contains('active')) {
            cameraSection.style.display = 'block';
            startCamera();
        } else {
            uploadSection.style.display = 'block';
        }
    });

    // Analyze Logic
    analyzeBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        try {
            loadingOverlay.style.display = 'flex';
            
            // 1. Upload the image
            const formData = new FormData();
            formData.append('image', selectedFile);
            
            const uploadRes = await api.post('/analysis/upload', formData, true);
            currentImagePath = uploadRes.imagePath;

            // 2. Analyze the image
            const analysisRes = await api.post('/analysis/analyze', { imagePath: currentImagePath });
            
            displayResult(analysisRes.result);
            fetchHistory();
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            loadingOverlay.style.display = 'none';
        }
    });

    function displayResult(result) {
        resultBox.style.display = 'block';
        resultBadge.innerText = result;
        
        const descriptions = {
            'Dyslexic Dysgraphia': "Patterns suggest spontaneous writing challenges. Copied text might be clearer, but spelling shows significant irregularities.",
            'Motor Dysgraphia': "Fine motor coordination patterns detected. Writing appears consistently illegible due to physical manipulation challenges.",
            'Spatial Dysgraphia': "Irregularities in spatial processing found. Letter spacing and page organization show significant deviations from typical patterns.",
            'Phonological Dysgraphia': "Difficulties with unfamiliar word structures detected. Relies heavily on familiar visual word shapes rather than phonetic rules.",
            'Lexical Dysgraphia': "Challenges with irregular word spelling found. Phonetic strategies are being used for words that require visual memory.",
            'Mixed Dysgraphia': "Multiple pattern indicators detected. A combination of motor and linguistic processing differences is present.",
            'No signs of Dysgraphia': "Analysis indicates handwriting patterns within typical ranges for this age group."
        };

        resultMessage.innerText = descriptions[result] || "Analysis complete. Please consult a specialist for a formal diagnosis.";
        
        analyzeBtn.disabled = true;
        resultBox.scrollIntoView({ behavior: 'smooth' });
    }

    async function fetchHistory() {
        try {
            const history = await api.get('/analysis/history');
            historyList.innerHTML = '';
            
            if (history.length === 0) {
                historyList.innerHTML = '<p class="text-center" style="padding: 20px; color: var(--muted); font-size: 0.9rem;">No reports available yet.</p>';
                return;
            }

            history.forEach(item => {
                const li = document.createElement('li');
                li.className = 'history-item';
                
                const date = new Date(item.createdAt).toLocaleDateString();
                
                li.innerHTML = `
                    <img src="${item.imagePath}" class="hist-thumb" alt="Handwriting">
                    <div class="hist-info">
                        <div class="hist-date">${date}</div>
                        <div class="hist-res">${item.result}</div>
                    </div>
                `;
                historyList.appendChild(li);
            });
        } catch (err) {
            console.error('History failed:', err);
        }
    }
});
