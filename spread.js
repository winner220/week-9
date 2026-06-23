const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];

const userProfile = {
  username: "coder_ade",
  email: "ade@example.com"
};

const fullStack = [...frontend, ...backend];

const updatedProfile = {
  ...userProfile,
  email: "newemail@example.com"
};

console.log(fullStack);

console.log("Original:", userProfile);
console.log("Updated:", updatedProfile);