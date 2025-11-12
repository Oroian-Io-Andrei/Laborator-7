// Cache the DOM
var button = document.getElementById("button")

var nume = document.getElementById("nume")

var prenume = document.getElementById("prenume")

var img = document.getElementById("rounded-img")

var așteptări = document.getElementById("așteptări")

var body = document.querySelector("body")

// Add eventListeners
button.addEventListener("click", altăviață)

// Define functions
function altăviață() {
	nume.innerHTML = "Administrator Sistem Informatic"
	prenume.innerHTML = "SRI"
	așteptări.innerHTML = "<ul><li>Să fiu bine plătit</li><li>Să ies mai repede la pensie</li></ul>"
	img.src="images/cablu.jpg"
	img.style.opacity = "70%"
	img.style.width = "300px"
	img.style.height = "200px"
	body.style.background = 'url("images/server.jpg")'
	body.style.color = "white"
	body.style.textAlign = "center"
}