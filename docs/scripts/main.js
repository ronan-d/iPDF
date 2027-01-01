const foo = document.querySelector("#foo");

function onClick(e) {
  navigation.navigate("./foo");
}

foo.addEventListener("click", onClick);
