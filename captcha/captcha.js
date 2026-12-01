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

    // Store generated input. Now uses textContent instead of innerHTML. This fixes security issues.
    captcha.textContent = uniquechar;
}


function printmsg() {
    const usr_input = document
        .getElementById("submit").value;

    // Check whether the input is equal
    // to generated captcha or not
    if (usr_input !== captcha.textContent) {
        let s = document.getElementById("key")
            .textContent = 'Error, wrong captcha code. Please enter a captcha code or try again.';
			event.preventDefault();
        generate();
    }
    else {
        let s = document.getElementById("key")
        generate();
    }
}