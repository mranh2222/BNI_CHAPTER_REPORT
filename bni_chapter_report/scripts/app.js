// Global variables
let uploadedFiles = [];
let currentReport = 'chapter-traffic';

// Report names mapping
const reportNames = {
    'chapter-traffic': 'Chapter Traffic Lights',
    'member-traffic': 'Member Traffic Lights',
    'traffic-evolution': 'Member Traffic Light Evolution',
    'notable-networkers': 'Notable Networkers',
    'kpi-forecast': 'Dự báo KPI',
    'go-green': 'Go Green',
    'wca-warning': 'Cảnh báo tuần WCA'
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Get DOM Elements
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('fileList');
    const displayArea = document.getElementById('displayArea');
    const reportName = document.getElementById('reportName');
    const loading = document.getElementById('loading');
    const reportButtons = document.querySelectorAll('.report-btn');

    // Upload Area Events
    if (uploadArea) {
        uploadArea.addEventListener('click', () => fileInput.click());
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            handleFiles(e.dataTransfer.files);
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
    }

    // Report button click
    reportButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Prevent info button from triggering report selection
            if (e.target.closest('.info-btn')) {
                return;
            }
            
            reportButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentReport = this.dataset.report;
            if (reportName) {
                reportName.textContent = reportNames[currentReport];
            }
            if (displayArea) {
                displayArea.innerHTML = `
                    <div class="no-data">
                        <i class="fas fa-file-alt"></i>
                        <h5>Chưa có dữ liệu cho báo cáo: ${reportNames[currentReport]}</h5>
                        <p>Vui lòng tải file dữ liệu lên và nhấn "Tạo báo cáo"</p>
                    </div>
                `;
            }
        });
    });

    // Generate Report
    const btnGenerateReport = document.getElementById('btnGenerateReport');
    if (btnGenerateReport) {
        btnGenerateReport.addEventListener('click', function() {
            if (uploadedFiles.length === 0) {
                alert('Vui lòng tải file dữ liệu lên trước!');
                return;
            }

            // Show loading
            if (loading) {
                loading.classList.add('active');
            }
            if (displayArea) {
                displayArea.innerHTML = '';
            }

            // Simulate processing (in real app, this would call server)
            setTimeout(() => {
                if (loading) {
                    loading.classList.remove('active');
                }
                if (displayArea) {
                    displayArea.innerHTML = `
                        <div class="alert alert-success">
                            <i class="fas fa-check-circle me-2"></i>
                            <strong>Báo cáo đã được tạo thành công!</strong>
                        </div>
                        <div class="p-4">
                            <h5 class="text-center mb-4">${reportNames[currentReport]}</h5>
                            <table class="table table-bordered table-striped">
                                <thead style="background: var(--primary-green); color: white;">
                                    <tr>
                                        <th>STT</th>
                                        <th>Tên thành viên</th>
                                        <th>KPI Score</th>
                                        <th>Traffic Light</th>
                                        <th>Ghi chú</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Nguyễn Văn A</td>
                                        <td>8.5</td>
                                        <td><span class="badge bg-success">Xanh</span></td>
                                        <td>Hoạt động tốt</td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Trần Thị B</td>
                                        <td>7.2</td>
                                        <td><span class="badge bg-warning">Vàng</span></td>
                                        <td>Cần cải thiện</td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>Lê Văn C</td>
                                        <td>5.8</td>
                                        <td><span class="badge bg-danger">Đỏ</span></td>
                                        <td>Cần hỗ trợ</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p class="text-muted text-center mt-4">
                                <small>* Đây là dữ liệu mẫu. Dữ liệu thực sẽ được xử lý từ file Excel bạn tải lên.</small>
                            </p>
                        </div>
                    `;
                }
            }, 2000);
        });
    }

    // Export Excel
    const btnExportExcel = document.getElementById('btnExportExcel');
    if (btnExportExcel) {
        btnExportExcel.addEventListener('click', function() {
            if (uploadedFiles.length === 0) {
                alert('Vui lòng tải file dữ liệu và tạo báo cáo trước!');
                return;
            }
            alert('Chức năng xuất Excel sẽ được kích hoạt khi kết nối với backend VB.NET!\n\nFile sẽ được tải về: ' + reportNames[currentReport] + '.xlsx');
        });
    }

    // Export PDF
    const btnExportPDF = document.getElementById('btnExportPDF');
    if (btnExportPDF) {
        btnExportPDF.addEventListener('click', function() {
            if (uploadedFiles.length === 0) {
                alert('Vui lòng tải file dữ liệu và tạo báo cáo trước!');
                return;
            }
            alert('Chức năng xuất PDF sẽ được kích hoạt khi kết nối với backend VB.NET!\n\nFile sẽ được tải về: ' + reportNames[currentReport] + '.pdf');
        });
    }

    // Image Modal Events
    initializeImageModal();
}

// Handle file upload
function handleFiles(files) {
    for (let file of files) {
        if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
            uploadedFiles.push(file);
            addFileToList(file);
        } else {
            alert('Chỉ chấp nhận file Excel (.xlsx, .xls)');
        }
    }
}

// Add file to list
function addFileToList(file) {
    const fileList = document.getElementById('fileList');
    if (!fileList) return;

    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <div>
            <i class="fas fa-file-excel"></i>
            <strong>${file.name}</strong>
            <small class="text-muted ms-2">(${(file.size / 1024).toFixed(2)} KB)</small>
        </div>
        <span class="btn-remove" onclick="removeFile('${file.name}')">
            <i class="fas fa-times"></i>
        </span>
    `;
    fileList.appendChild(fileItem);
}

// Remove file
function removeFile(fileName) {
    uploadedFiles = uploadedFiles.filter(f => f.name !== fileName);
    renderFileList();
}

// Render file list
function renderFileList() {
    const fileList = document.getElementById('fileList');
    if (!fileList) return;

    fileList.innerHTML = '';
    uploadedFiles.forEach(file => addFileToList(file));
}

// Image Modal Functions
function initializeImageModal() {
    // Close modal when clicking outside
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeImageModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
}

function openImageModal(src, title) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    
    if (modal && modalImage && modalTitle) {
        modalImage.src = src;
        modalTitle.textContent = title;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Make functions globally available
window.removeFile = removeFile;
window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;

