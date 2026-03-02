function upDate(previewPic) {

    console.log("Mouse over triggered");
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    let imageDiv = document.getElementById("image");

    // Change text
    imageDiv.innerHTML = previewPic.alt;

    // Change background image
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {

    let imageDiv = document.getElementById("image");

    // Reset background image
    imageDiv.style.backgroundImage = "url('')";

    // Reset text
    imageDiv.innerHTML = "Hover over an image below to display here.";
}