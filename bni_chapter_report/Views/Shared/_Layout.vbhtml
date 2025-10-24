<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@ViewData("Title") - BNI Chapter Report</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="~/Content/Styles/main.css" rel="stylesheet">
    <link href="~/Content/Styles/responsive.css" rel="stylesheet">
    <link href="~/Content/Styles/sidebar.css" rel="stylesheet">
    <link href="~/Content/Styles/upload.css" rel="stylesheet">
    <link href="~/Content/Styles/help.css" rel="stylesheet">
    <link href="~/Content/Styles/footer.css" rel="stylesheet">
    <link href="~/Content/Styles/export-notes.css" rel="stylesheet">
</head>
<body>
    @Html.Partial("_Header")
    @RenderBody()
    
    <!-- Image Modal -->
    <div id="imageModal" class="image-modal">
        <div class="image-modal-content">
            <span class="image-modal-close" onclick="closeImageModal()">&times;</span>
            <img id="modalImage" src="" alt="">
            <div class="image-modal-title" id="modalTitle"></div>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="~/Scripts/sidebar.js"></script>
    <script src="~/Scripts/upload.js"></script>
    <script src="~/Scripts/report.js"></script>
    <script src="~/Scripts/modal.js"></script>
    <script src="~/Scripts/grid.js"></script>
    @RenderSection("Scripts", required:=False)
</body>
</html>
