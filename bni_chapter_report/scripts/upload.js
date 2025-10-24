// Upload functionality
class UploadManager {
    constructor() {
        this.uploadedFiles = [];
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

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
                this.handleFiles(e.dataTransfer.files);
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                this.handleFiles(e.target.files);
            });
        }
    }

    handleFiles(files) {
        for (let file of files) {
            if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
                this.uploadedFiles.push(file);
                this.addFileToList(file);
            } else {
                alert('Chỉ chấp nhận file Excel (.xlsx, .xls)');
            }
        }
    }

    addFileToList(file) {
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
            <span class="btn-remove" onclick="uploadManager.removeFile('${file.name}')">
                <i class="fas fa-times"></i>
            </span>
        `;
        fileList.appendChild(fileItem);
    }

    removeFile(fileName) {
        this.uploadedFiles = this.uploadedFiles.filter(f => f.name !== fileName);
        this.renderFileList();
    }

    renderFileList() {
        const fileList = document.getElementById('fileList');
        if (!fileList) return;

        fileList.innerHTML = '';
        this.uploadedFiles.forEach(file => this.addFileToList(file));
    }

    getUploadedFiles() {
        return this.uploadedFiles;
    }

    hasFiles() {
        return this.uploadedFiles.length > 0;
    }

    clearFiles() {
        this.uploadedFiles = [];
        this.renderFileList();
    }
}

// Initialize upload manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.uploadManager = new UploadManager();
});

