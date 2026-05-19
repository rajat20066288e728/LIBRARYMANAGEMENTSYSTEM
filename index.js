function changeIt() {
    let el = document.getElementById("head1");
    let str = ""

    if (el.innerText === "Hello, World!") { str = "Check Done !"}
    else { str = "Hello, World!" }

    el.innerText = str;
}