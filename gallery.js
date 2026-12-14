function upDate(previewPic) {
  console.log("Event triggered on:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  const displayBox = document.getElementById("image");
  displayBox.innerHTML = previewPic.alt;
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Resetting display box");

  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.innerHTML = "Hover over or focus on a car below to display it here.";
}

function addTabFocus() {
  console.log("Page loaded: adding tabindex attributes for keyboard navigation");

  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Added tabindex to image " + (i + 1));
  }
}
