class AttendanceSystem {
    constructor() {
        this.html5QrCode = null;
        this.isScanning = false;
        this.attendanceData = this.loadAttendanceData();
        this.currentDate = new Date().toISOString().split('T')[0];
        
        this.initializeElements();
        this.bindEvents();
        this.updateCurrentDate();
        this.displayAttendanceList();
    }

    initializeElements() {
        this.startButton = document.getElementById('start-scanner');
        this.stopButton = document.getElementById('stop-scanner');
        this.scannerStatus = document.getElementById('scanner-status');
        this.scanResult = document.getElementById('scan-result');
        this.attendanceList = document.getElementById('attendance-list');
        this.currentDateElement = document.getElementById('current-date');
        this.exportButton = document.getElementById('export-data');
        
        // Modal elements
        this.successModal = document.getElementById('success-modal');
        this.errorModal = document.getElementById('error-modal');
        this.successMessage = document.getElementById('success-message');
        this.errorMessage = document.getElementById('error-message');
    }

    bindEvents() {
        this.startButton.addEventListener('click', () => this.startScanner());
        this.stopButton.addEventListener('click', () => this.stopScanner());
        this.exportButton.addEventListener('click', () => this.exportData());
        
        // Modal close events
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    updateCurrentDate() {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateString = new Date().toLocaleDateString('id-ID', options);
        this.currentDateElement.textContent = dateString;
    }

    async startScanner() {
        try {
            this.html5QrCode = new Html5Qrcode("qr-reader");
            
            const config = {
                fps: 10,
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1.0
            };

            await this.html5QrCode.start(
                { facingMode: "environment" },
                config,
                (decodedText, decodedResult) => {
                    this.handleScanSuccess(decodedText);
                },
                (errorMessage) => {
                    // Handle scan failure silently
                }
            );

            this.isScanning = true;
            this.startButton.style.display = 'none';
            this.stopButton.style.display = 'inline-flex';
            this.updateScannerStatus('Scanner aktif - Arahkan kamera ke QR code', 'scanning');

        } catch (err) {
            console.error('Error starting scanner:', err);
            this.showError('Gagal memulai scanner. Pastikan browser mendukung kamera.');
        }
    }

    async stopScanner() {
        if (this.html5QrCode && this.isScanning) {
            try {
                await this.html5QrCode.stop();
                this.html5QrCode.clear();
                this.html5QrCode = null;
                this.isScanning = false;
                
                this.startButton.style.display = 'inline-flex';
                this.stopButton.style.display = 'none';
                this.updateScannerStatus('Scanner dihentikan. Klik tombol untuk memulai lagi.', 'stopped');
            } catch (err) {
                console.error('Error stopping scanner:', err);
            }
        }
    }

    handleScanSuccess(decodedText) {
        console.log('QR Code detected:', decodedText);
        
        // Parse QR code content
        const studentData = this.parseQRCode(decodedText);
        
        if (!studentData) {
            this.showError('Format QR code tidak valid. Pastikan QR code berisi data siswa yang benar.');
            return;
        }

        // Check if already attended today
        if (this.hasAttendedToday(studentData.name)) {
            this.showError(`${studentData.name} sudah melakukan absensi hari ini.`);
            this.updateScanResult(studentData, false, 'Sudah absen hari ini');
            return;
        }

        // Record attendance
        this.recordAttendance(studentData);
        this.showSuccess(`Absensi berhasil dicatat untuk ${studentData.name}`);
        this.updateScanResult(studentData, true, 'Absensi berhasil');
        this.displayAttendanceList();
        
        // Auto stop scanner after successful scan
        setTimeout(() => {
            this.stopScanner();
        }, 2000);
    }

    parseQRCode(qrText) {
        try {
            // Handle different QR code formats
            // Format 1: "Nama: FATIH"
            if (qrText.includes('Nama:')) {
                const name = qrText.split('Nama:')[1].trim().toUpperCase();
                return { name: name };
            }
            
            // Format 2: JSON format
            if (qrText.startsWith('{')) {
                const data = JSON.parse(qrText);
                if (data.name || data.nama) {
                    return { name: (data.name || data.nama).toUpperCase() };
                }
            }
            
            // Format 3: Simple name
            if (qrText.length > 0 && qrText.length < 50) {
                return { name: qrText.toUpperCase() };
            }
            
            return null;
        } catch (error) {
            console.error('Error parsing QR code:', error);
            return null;
        }
    }

    hasAttendedToday(studentName) {
        const todayAttendance = this.attendanceData[this.currentDate] || [];
        return todayAttendance.some(record => record.name === studentName);
    }

    recordAttendance(studentData) {
        if (!this.attendanceData[this.currentDate]) {
            this.attendanceData[this.currentDate] = [];
        }

        const attendanceRecord = {
            name: studentData.name,
            time: new Date().toLocaleTimeString('id-ID'),
            timestamp: new Date().toISOString()
        };

        this.attendanceData[this.currentDate].push(attendanceRecord);
        this.saveAttendanceData();
    }

    updateScannerStatus(message, type = 'default') {
        this.scannerStatus.innerHTML = `<p class="${type}">${message}</p>`;
    }

    updateScanResult(studentData, success, message) {
        const resultClass = success ? 'success' : 'error';
        const icon = success ? '✅' : '❌';
        
        this.scanResult.className = `scan-result ${resultClass}`;
        this.scanResult.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 1.5rem;">${icon}</span>
                <div>
                    <strong>${studentData.name}</strong><br>
                    <small>${message} - ${new Date().toLocaleTimeString('id-ID')}</small>
                </div>
            </div>
        `;
    }

    displayAttendanceList() {
        const todayAttendance = this.attendanceData[this.currentDate] || [];
        
        if (todayAttendance.length === 0) {
            this.attendanceList.innerHTML = '<p class="no-data">Belum ada absensi hari ini</p>';
            return;
        }

        const attendanceHTML = todayAttendance
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map(record => `
                <div class="attendance-item">
                    <div class="student-info">
                        <div class="student-name">${record.name}</div>
                        <div class="scan-time">Waktu: ${record.time}</div>
                    </div>
                    <div class="status-badge">Hadir</div>
                </div>
            `).join('');

        this.attendanceList.innerHTML = attendanceHTML;
    }

    showSuccess(message) {
        this.successMessage.textContent = message;
        this.successModal.style.display = 'block';
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorModal.style.display = 'block';
    }

    loadAttendanceData() {
        try {
            const data = localStorage.getItem('attendanceData');
            return data ? JSON.parse(data) : {};
        } catch (error) {
            console.error('Error loading attendance data:', error);
            return {};
        }
    }

    saveAttendanceData() {
        try {
            localStorage.setItem('attendanceData', JSON.stringify(this.attendanceData));
        } catch (error) {
            console.error('Error saving attendance data:', error);
        }
    }

    exportData() {
        const todayAttendance = this.attendanceData[this.currentDate] || [];
        
        if (todayAttendance.length === 0) {
            this.showError('Tidak ada data absensi untuk diekspor hari ini.');
            return;
        }

        // Create CSV content
        const csvHeader = 'Nama,Waktu,Tanggal,Status\n';
        const csvContent = todayAttendance.map(record => 
            `"${record.name}","${record.time}","${this.currentDate}","Hadir"`
        ).join('\n');
        
        const csvData = csvHeader + csvContent;
        
        // Create and download file
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `absensi_${this.currentDate}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showSuccess('Data absensi berhasil diekspor!');
    }

    // Method to get all attendance data (for integration with external systems)
    getAllAttendanceData() {
        return this.attendanceData;
    }

    // Method to clear all data (for testing purposes)
    clearAllData() {
        this.attendanceData = {};
        this.saveAttendanceData();
        this.displayAttendanceList();
    }
}

// Initialize the attendance system when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.attendanceSystem = new AttendanceSystem();
});

// Add some utility functions for external integration
window.AttendanceUtils = {
    // Function to manually add attendance (for testing)
    addTestAttendance: (name) => {
        if (window.attendanceSystem) {
            const studentData = { name: name.toUpperCase() };
            if (!window.attendanceSystem.hasAttendedToday(studentData.name)) {
                window.attendanceSystem.recordAttendance(studentData);
                window.attendanceSystem.displayAttendanceList();
                window.attendanceSystem.showSuccess(`Test attendance added for ${studentData.name}`);
            } else {
                window.attendanceSystem.showError(`${studentData.name} already attended today`);
            }
        }
    },
    
    // Function to get today's attendance
    getTodayAttendance: () => {
        if (window.attendanceSystem) {
            const today = new Date().toISOString().split('T')[0];
            return window.attendanceSystem.attendanceData[today] || [];
        }
        return [];
    },
    
    // Function to clear today's data
    clearTodayData: () => {
        if (window.attendanceSystem) {
            const today = new Date().toISOString().split('T')[0];
            delete window.attendanceSystem.attendanceData[today];
            window.attendanceSystem.saveAttendanceData();
            window.attendanceSystem.displayAttendanceList();
            window.attendanceSystem.showSuccess('Today\'s attendance data cleared');
        }
    }
};

