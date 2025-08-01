
document.getElementById("uploadForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const fileInput = document.getElementById("fileInput");
    if (fileInput.files.length > 0) {
        document.getElementById("status").textContent = "File uploaded to the Mason Cloud (simulated).";
    } else {
        document.getElementById("status").textContent = "Please select a file first.";
    }
});
