// Sidebar functionality
class SidebarManager {
    constructor() {
        this.currentReport = 'chapter-traffic';
        this.reportNames = {
            'chapter-traffic': 'Chapter Traffic Lights',
            'member-traffic': 'Member Traffic Lights',
            'traffic-evolution': 'Member Traffic Light Evolution',
            'notable-networkers': 'Notable Networkers',
            'kpi-forecast': 'Dự báo KPI',
            'go-green': 'Go Green',
            'wca-warning': 'Cảnh báo tuần WCA'
        };
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const reportButtons = document.querySelectorAll('.report-btn');
        
        reportButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Prevent info button from triggering report selection
                if (e.target.closest('.info-btn')) {
                    return;
                }
                
                this.selectReport(btn);
            });
        });
    }

    selectReport(selectedBtn) {
        // Remove active class from all buttons
        document.querySelectorAll('.report-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Add active class to selected button
        selectedBtn.classList.add('active');
        
        // Update current report
        this.currentReport = selectedBtn.dataset.report;
        
        // Update report name display
        const reportNameElement = document.getElementById('reportName');
        if (reportNameElement) {
            reportNameElement.textContent = this.reportNames[this.currentReport];
        }

        // Update display area
        this.updateDisplayArea();
    }

    updateDisplayArea() {
        const displayArea = document.getElementById('displayArea');
        if (displayArea) {
            displayArea.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-file-alt"></i>
                    <h5>Chưa có dữ liệu cho báo cáo: ${this.reportNames[this.currentReport]}</h5>
                    <p>Vui lòng tải file dữ liệu lên và nhấn "Tạo báo cáo"</p>
                </div>
            `;
        }
    }

    getCurrentReport() {
        return this.currentReport;
    }

    getReportName(reportKey) {
        return this.reportNames[reportKey] || reportKey;
    }
}

// Initialize sidebar when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.sidebarManager = new SidebarManager();
});

