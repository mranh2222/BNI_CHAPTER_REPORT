// Report functionality
class ReportManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Generate Report
        const btnGenerateReport = document.getElementById('btnGenerateReport');
        if (btnGenerateReport) {
            btnGenerateReport.addEventListener('click', () => {
                this.generateReport();
            });
        }

        // Export Excel
        const btnExportExcel = document.getElementById('btnExportExcel');
        if (btnExportExcel) {
            btnExportExcel.addEventListener('click', () => {
                this.exportExcel();
            });
        }

        // Export PDF
        const btnExportPDF = document.getElementById('btnExportPDF');
        if (btnExportPDF) {
            btnExportPDF.addEventListener('click', () => {
                this.exportPDF();
            });
        }
    }

    generateReport() {
        if (!window.uploadManager || !window.uploadManager.hasFiles()) {
            alert('Vui lòng tải file dữ liệu lên trước!');
            return;
        }

        const loading = document.getElementById('loading');
        const displayArea = document.getElementById('displayArea');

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
                const currentReport = window.sidebarManager ? window.sidebarManager.getCurrentReport() : 'chapter-traffic';
                const reportName = window.sidebarManager ? window.sidebarManager.getReportName(currentReport) : 'Chapter Traffic Lights';
                
                displayArea.innerHTML = `
                    <div class="alert alert-success">
                        <i class="fas fa-check-circle me-2"></i>
                        <strong>Báo cáo đã được tạo thành công!</strong>
                    </div>
                    <div class="p-4">
                        <h5 class="text-center mb-4">${reportName}</h5>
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
    }

    exportExcel() {
        if (!window.uploadManager || !window.uploadManager.hasFiles()) {
            alert('Vui lòng tải file dữ liệu và tạo báo cáo trước!');
            return;
        }
        
        const currentReport = window.sidebarManager ? window.sidebarManager.getCurrentReport() : 'chapter-traffic';
        const reportName = window.sidebarManager ? window.sidebarManager.getReportName(currentReport) : 'Chapter Traffic Lights';
        
        alert('Chức năng xuất Excel sẽ được kích hoạt khi kết nối với backend VB.NET!\n\nFile sẽ được tải về: ' + reportName + '.xlsx');
    }

    exportPDF() {
        if (!window.uploadManager || !window.uploadManager.hasFiles()) {
            alert('Vui lòng tải file dữ liệu và tạo báo cáo trước!');
            return;
        }
        
        const currentReport = window.sidebarManager ? window.sidebarManager.getCurrentReport() : 'chapter-traffic';
        const reportName = window.sidebarManager ? window.sidebarManager.getReportName(currentReport) : 'Chapter Traffic Lights';
        
        alert('Chức năng xuất PDF sẽ được kích hoạt khi kết nối với backend VB.NET!\n\nFile sẽ được tải về: ' + reportName + '.pdf');
    }
}

// Initialize report manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.reportManager = new ReportManager();
});

