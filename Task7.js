function greetUser(name, title) {
    if (title) {
        console.log("Hello, ".concat(title, " ").concat(name, "!"));
    }
    else {
        console.log("Hello, ".concat(name, "!"));
    }
}
greetUser("Yallamma");
greetUser("Yallamma", "Ms.");
