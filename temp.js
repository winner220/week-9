const role = "editor";
const cartItems = 0;

const access =
  role === "admin"
    ? "Full Access"
    : role === "editor"
    ? "Edit Access"
    : role === "viewer"
    ? "Read Only"
    : "No Access";

console.log(access);

console.log(cartItems && "View Cart");

// Because cartItems is 0 (a falsy value),
// JavaScript returns 0 instead of "View Cart".

console.log(cartItems > 0 && "View Cart");