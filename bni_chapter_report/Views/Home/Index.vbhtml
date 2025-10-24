@Code
    ViewData("Title") = "Trang chủ"
End Code
@Code
    Layout = "~/Views/Shared/_Layout.vbhtml"
End Code

<!-- Main Container -->
<div class="main-container">
    @Html.Partial("_Sidebar")
    
    <!-- Main Content -->
    <div class="main-content">
        @Html.Partial("_MeetingDateSection")
        
        <!-- Upload and Help Section Row -->
        <div class="row">
            <div class="col-md-6">
                @Html.Partial("_UploadSection")
            </div>
            <div class="col-md-6">
                @Html.Partial("_HelpSection")
            </div>
        </div>
        
        @Html.Partial("_ReportSection")
        @Html.Partial("_ExportNotesSection")
    </div>
</div>

@Html.Partial("_Footer")
