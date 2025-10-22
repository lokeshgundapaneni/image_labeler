const imageInput = document.getElementById("imageInput");
const labelInput = document.getElementById("labelInput");
const saveBtn = document.getElementById("saveBtn");
const gallery = document.getElementById("gallery");

let labeledData = [];

saveBtn.addEventListener("click", () => {
  const file = imageInput.files[0];
  const label = labelInput.value.trim();

  if (!file || !label) {
    alert("Please select an image and enter a label.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = document.createElement("img");
    img.src = e.target.result;
    img.alt = label;

    const caption = document.createElement("p");
    caption.innerText = `Label: ${label}`;

    const div = document.createElement("div");
    div.appendChild(img);
    div.appendChild(caption);

    gallery.appendChild(div);

    labeledData.push({ imageName: file.name, label: label });
    console.log(labeledData);
  };
  reader.readAsDataURL(file);

  imageInput.value = "";
  labelInput.value = "";
});
