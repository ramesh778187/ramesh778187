function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}
function openProject(projectId) {
  // यहां पर प्रोजेक्ट की सारी इमेजेज़ लोड करने का कोड आएगा
  // For simplicity, इसे एक alert से दिखा सकते हैं, या फिर modal को show कर सकते हैं
  alert("Opening images for " + projectId);
}

function openProject(projectId) {
  // Modal को show करें
  let modal = document.getElementById("videoModal");
  let iframe = document.getElementById("videoFrame");
  modal.style.display = "flex";
  iframe.src = "https://drive.google.com/file/d/1rLp0TLX7IajEBsOxrVYDVJEOroRDi7vm/preview";
  
  // इमेज साइज को fixed रखें
  iframe.style.width = "80%";
  iframe.style.height = "auto";
}