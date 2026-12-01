let captcha;
function generate() {

    // Clears input
    document.getElementById("submit").value = "";

    // Access the element to store
    // the generated captcha
    captcha = document.getElementById("image");
    let uniquechar = "";
	// Random Characters including special characters, such as ^%$.
    const randomchar =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    // Generate captcha for length of
    // 7 with random character
    for (let i = 1; i < 7; i++) {
        uniquechar += randomchar.charAt(
            Math.random() * randomchar.length)
    }

    // Store generated input
    captcha.textContent = uniquechar;
}


function ErrorMsg() {
  // create a new div element
  const newDiv = document.createElement("div");

  // and give it some content
  const newContent = document.createTextNode("Error, wrong captcha code. Please enter a captcha code or try again.");

  // add the text node to the newly created div
  newDiv.appendChild(newContent);

  // add the newly created element and its content into the DOM
  const currentDiv = document.getElementById("div1");
  document.body.insertBefore(newDiv, currentDiv);
}


function printmsg() {
    const usr_input = document
        .getElementById("submit").value;

    // Check whether the input is equal
    // to generated captcha or not
    if (usr_input !== captcha.textContent) {
        let s = document.getElementById("key")
            ErrorMsg();
			event.preventDefault();
        generate();
    }
    else {
        let s = document.getElementById("key")
        generate();
    }
}