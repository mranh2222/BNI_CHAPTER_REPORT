<!-- Upload Section -->
<div class="content-card upload-section-clean">
    <h4 class="section-title">
        <i class="fas fa-upload me-2"></i>Upload & Gộp nhiều file Excel
    </h4>
    
    <form id="uploadForm" enctype="multipart/form-data" method="post" class="upload-form-clean">
        <div class="upload-area-clean" id="uploadArea">
            <div class="upload-icon-clean">
                <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <div class="upload-text-clean">
                <h5>Kéo thả file vào đây</h5>
                <p class="upload-or-clean">hoặc</p>
            </div>
            <input type="file" name="files" id="files" multiple class="file-input-clean" accept=".xls,.xlsx,.xml" />
        </div>
        
    </form>

    
    <div class="upload-support-clean">
        <small>Hỗ trợ: Summary PALMs Report, Sponsors Report, Chapter Traffic Lights, Chapter Visitor Report</small>
    </div>
</div>

<style>
/* Enhanced Upload Section - Safe inline CSS */
.upload-section-clean .section-title {
    text-align: center !important;
}

.upload-area-clean {
    border: 3px dashed #BDBDBD !important;
    border-radius: 24px !important;
    padding: 60px 40px !important;
    text-align: center !important;
    background: linear-gradient(135deg, #FAFAFA, #F5F5F5) !important;
    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1) !important;
    cursor: pointer !important;
    margin-bottom: 30px !important;
    position: relative !important;
    overflow: hidden !important;
    box-shadow: 0 4px 20px rgba(0,0,0,0.05) !important;
}

.upload-area-clean:hover {
    border-color: #2E7D32 !important;
    background: linear-gradient(135deg, #F1F8E9, #E8F5E9) !important;
    transform: translateY(-5px) scale(1.02) !important;
    box-shadow: 0 15px 40px rgba(46, 125, 50, 0.2) !important;
}

.upload-area-clean.dragover {
    border-color: #2E7D32 !important;
    background: linear-gradient(135deg, #E8F5E9, #C8E6C9) !important;
    transform: scale(1.05) !important;
    box-shadow: 0 20px 50px rgba(46, 125, 50, 0.3) !important;
    animation: pulse-border 1s ease-in-out infinite !important;
}

.upload-icon-clean {
    font-size: 4rem !important;
    color: #2E7D32 !important;
    margin-bottom: 25px !important;
    animation: gentle-float 4s ease-in-out infinite, glow-pulse 3s ease-in-out infinite !important;
    filter: drop-shadow(0 6px 12px rgba(46, 125, 50, 0.3)) !important;
    position: relative !important;
    z-index: 2 !important;
}

.upload-text-clean h5 {
    color: #2E7D32 !important;
    font-weight: 700 !important;
    margin-bottom: 15px !important;
    font-size: 1.4rem !important;
    letter-spacing: 1px !important;
    text-shadow: 0 2px 4px rgba(46, 125, 50, 0.2) !important;
    position: relative !important;
    z-index: 2 !important;
}

.upload-or-clean {
    color: #757575 !important;
    margin: 15px 0 25px 0 !important;
    font-size: 1.1rem !important;
    font-weight: 600 !important;
    position: relative !important;
    z-index: 2 !important;
    text-transform: uppercase !important;
    letter-spacing: 2px !important;
}

.file-input-clean {
    position: relative !important;
    display: inline-block !important;
    cursor: pointer !important;
    background: linear-gradient(135deg, #2E7D32, #4CAF50, #66BB6A, #81C784) !important;
    background-size: 300% 300% !important;
    color: transparent !important;
    border: none !important;
    padding: 18px 50px !important;
    border-radius: 20px !important;
    font-size: 0 !important;
    font-weight: 700 !important;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important;
    box-shadow: 0 8px 25px rgba(46, 125, 50, 0.4) !important;
    letter-spacing: 1px !important;
    overflow: visible !important;
    text-transform: uppercase !important;
    position: relative !important;
    z-index: 2 !important;
    animation: pulse-glow 3s ease-in-out infinite !important;
    min-width: 200px !important;
}

.file-input-clean::after {
    content: '📁 CHOOSE FILES' !important;
    display: inline-block !important;
    position: absolute !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) !important;
    z-index: 3 !important;
    color: white !important;
    font-size: 16px !important;
    font-weight: 700 !important;
    text-shadow: 0 2px 4px rgba(0,0,0,0.2) !important;
    white-space: nowrap !important;
}

.file-input-clean:hover {
    background-position: 100% 0 !important;
    transform: translateY(-6px) scale(1.08) !important;
    box-shadow: 0 15px 40px rgba(46, 125, 50, 0.6) !important;
    letter-spacing: 1.5px !important;
}

.file-input-clean::-webkit-file-upload-button {
    display: none !important;
}

.file-input-clean::-moz-file-upload-button {
    display: none !important;
}


.upload-support-clean {
    margin-top: 25px !important;
    text-align: center !important;
    color: #757575 !important;
    font-size: 14px !important;
    padding: 15px 20px !important;
    background: linear-gradient(135deg, #F5F5F5, #EEEEEE) !important;
    border-radius: 12px !important;
    border: 2px solid #E0E0E0 !important;
    font-weight: 600 !important;
    letter-spacing: 0.5px !important;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05) !important;
    position: relative !important;
}

.upload-support-clean::before {
    content: '💡' !important;
    position: absolute !important;
    left: 15px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    font-size: 16px !important;
}

@@keyframes gentle-float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-8px) rotate(2deg); }
}

@@keyframes glow-pulse {
    0%, 100% { filter: drop-shadow(0 6px 12px rgba(46, 125, 50, 0.3)); }
    50% { filter: drop-shadow(0 6px 20px rgba(46, 125, 50, 0.6)); }
}

@@keyframes pulse-border {
    0%, 100% { border-width: 3px; }
    50% { border-width: 6px; }
}

@@keyframes pulse-glow {
    0%, 100% { box-shadow: 0 8px 25px rgba(46, 125, 50, 0.4); }
    50% { box-shadow: 0 8px 25px rgba(46, 125, 50, 0.6), 0 0 20px rgba(46, 125, 50, 0.3); }
}

@@keyframes text-glow {
    0%, 100% { text-shadow: 0 1px 2px rgba(46, 125, 50, 0.2); }
    50% { text-shadow: 0 1px 2px rgba(46, 125, 50, 0.2), 0 0 10px rgba(46, 125, 50, 0.3); }
}
</style>

<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script type="text/javascript">
    // Wait for jQuery to load
    function initUpload() {
        if (typeof $ === 'undefined') {
            console.log("jQuery not loaded yet, retrying...");
            setTimeout(initUpload, 100);
            return;
        }
        
        console.log("jQuery loaded, initializing upload");
        
                $(document).ready(function() {
                    console.log("Upload script loaded");
                    
                    // Drag & Drop functionality
                    var uploadArea = document.getElementById('uploadArea');
                    var fileInput = document.getElementById('files');
                    
                    // Prevent default drag behaviors
                    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                        uploadArea.addEventListener(eventName, preventDefaults, false);
                        document.body.addEventListener(eventName, preventDefaults, false);
                    });
                    
                    // Highlight drop area when item is dragged over it
                    ['dragenter', 'dragover'].forEach(eventName => {
                        uploadArea.addEventListener(eventName, highlight, false);
                    });
                    
                    ['dragleave', 'drop'].forEach(eventName => {
                        uploadArea.addEventListener(eventName, unhighlight, false);
                    });
                    
                    // Handle dropped files
                    uploadArea.addEventListener('drop', handleDrop, false);
                    
                    function preventDefaults(e) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                    
                    function highlight(e) {
                        uploadArea.classList.add('dragover');
                    }
                    
                    function unhighlight(e) {
                        uploadArea.classList.remove('dragover');
                    }
                    
                    function handleDrop(e) {
                        var dt = e.dataTransfer;
                        var files = dt.files;
                        fileInput.files = files;
                        console.log("Files dropped:", files.length);
                        
                        // Auto upload dropped files
                        if (files.length > 0) {
                            autoUploadFiles(files);
                        }
                    }
                    
                    // Auto upload function
                    function autoUploadFiles(files) {
                        console.log("Auto uploading files:", files.length);
                        
                        var formData = new FormData();
                        for (var i = 0; i < files.length; i++) {
                            formData.append("files", files[i]);
                            console.log("Added file:", files[i].name);
                        }

                        $("#displayArea").html('<div class="loading"><div class="spinner"></div><p class="text-muted">Đang xử lý dữ liệu...</p></div>');

                        $.ajax({
                            url: "@Url.Action("UploadFiles", "Home")",
                            type: "POST",
                            data: formData,
                            contentType: false,
                            processData: false,
                            success: function (res) {
                                console.log("Response received:", res);
                                
                                if (res.success) {
                                    console.log("Success - Rows:", res.rows, "Data length:", res.data ? res.data.length : 0);

                                    if (res.data && res.data.length > 0) {
                                        var keys = Object.keys(res.data[0]);
                                        console.log("Table keys:", keys);
                                        
                                        // Update report name
                                        $("#reportName").text("Dữ liệu đã gộp (" + res.rows + " dòng)");
                                        
                                        // Create fixed-width table container
                                        var tableHtml = "<div class='table-responsive-compact' style='max-height: 400px; overflow: auto; border: 1px solid #ddd; border-radius: 8px; background: white; width: 100%; max-width: 100%;'>";
                                        tableHtml += "<table class='table-compact' style='width:100%; border-collapse:collapse; font-size: 11px; margin: 0; table-layout: fixed;'>";

                                        tableHtml += "<thead style='background: #2E7D32; color: white; position: sticky; top: 0; z-index: 10;'>";
                                        tableHtml += "<tr>";
                                        for (var k = 0; k < keys.length; k++) {
                                            // Truncate long column names
                                            var colName = keys[k];
                                            if (colName.length > 10) {
                                                colName = colName.substring(0, 8) + "...";
                                            }
                                            // Fixed width cho mỗi cột
                                            var colWidth = Math.max(60, Math.min(120, 1000 / keys.length));
                                            tableHtml += "<th style='padding: 6px 4px; white-space: nowrap; width: " + colWidth + "px; text-align: center; border-right: 1px solid #1B5E20; font-size: 10px;'>" + colName + "</th>";
                                        }
                                        tableHtml += "</tr></thead><tbody>";

                                        for (var i = 0; i < res.data.length; i++) {
                                            tableHtml += "<tr>";
                                            for (var k = 0; k < keys.length; k++) {
                                                var val = res.data[i][keys[k]];
                                                if (val == null || val === "") val = "&nbsp;";
                                                
                                                // Truncate long cell content
                                                if (val.length > 12) {
                                                    val = val.substring(0, 10) + "...";
                                                }
                                                
                                                var colWidth = Math.max(60, Math.min(120, 1000 / keys.length));
                                                tableHtml += "<td style='padding: 4px; text-align: center; border-right: 1px solid #e0e0e0; width: " + colWidth + "px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px;' title='" + res.data[i][keys[k]] + "'>" + val + "</td>";
                                            }
                                            tableHtml += "</tr>";
                                        }

                                        tableHtml += "</tbody></table></div>";
                                        
                                        // Add compact info
                                        tableHtml += "<div style='margin-top: 8px; padding: 6px 10px; background: #f8f9fa; border-radius: 4px; font-size: 11px; color: #666; text-align: center;'>";
                                        tableHtml += "<i class='fas fa-info-circle'></i> Hiển thị " + res.data.length + " dòng, " + keys.length + " cột. Cuộn ngang để xem thêm.";
                                        tableHtml += "</div>";
                                        
                                        // Display in report section
                                        $("#displayArea").html(tableHtml);
                                        console.log("Table rendered in report section");
                                        
                                        // Store data for PDF export
                                        window.currentReportData = res.data;
                                        window.currentReportName = "Dữ liệu đã gộp (" + res.rows + " dòng)";
                                    } else {
                                        $("#displayArea").html('<div class="no-data"><i class="fas fa-exclamation-triangle"></i><h5>Không có dữ liệu</h5><p>File Excel không chứa dữ liệu hợp lệ</p></div>');
                                        console.log("No data to display");
                                    }
                                } else {
                                    $("#displayArea").html('<div class="no-data"><i class="fas fa-exclamation-triangle"></i><h5>Lỗi xử lý</h5><p>' + res.error + '</p></div>');
                                    console.log("Error:", res.error);
                                }
                            },
                            error: function (xhr, status, error) {
                                console.log("AJAX Error:", status, error);
                                console.log("Response:", xhr.responseText);
                                $("#displayArea").html('<div class="no-data"><i class="fas fa-exclamation-triangle"></i><h5>Lỗi kết nối</h5><p>Có lỗi xảy ra khi tải lên file</p></div>');
                            }
                        });
                    }
                    
                    // File input change - Auto upload
                    fileInput.addEventListener('change', function() {
                        console.log("Files selected:", this.files.length);
                        
                        if (this.files.length === 0) {
                            return;
                        }
                        
                        // Show selected file names
                        var fileNames = Array.from(this.files).map(f => f.name).join(', ');
                        console.log("Selected files:", fileNames);
                        
                        // Auto upload files
                        autoUploadFiles(this.files);
                    });
                    
                });
    }
    
                    // Start initialization
                    initUpload();
                    
                    // PDF Export functionality
                    $(document).ready(function() {
                        $('#btnExportPDF').click(function() {
                            if (!window.currentReportData || window.currentReportData.length === 0) {
                                alert('Vui lòng tải file dữ liệu trước!');
                                return;
                            }
                            
                            var data = JSON.stringify(window.currentReportData);
                            var reportName = window.currentReportName || 'BaoCao';
                            
                            // Create form and submit for PDF download
                            var form = $('<form method="post" action="@Url.Action("ExportPDF", "Home")" target="_blank">');
                            form.append('<input type="hidden" name="data" value="' + data.replace(/"/g, '&quot;') + '">');
                            form.append('<input type="hidden" name="reportName" value="' + reportName + '">');
                            $('body').append(form);
                            form.submit();
                            form.remove();
                        });
                    });
                </script>


