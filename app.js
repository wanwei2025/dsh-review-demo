export function greet(name) {
  const who = name && name.trim() ? name.trim() : "world";
  return `Hello, ${who}!`;
}

export function add(a, b) {
  return a + b;
}

export function farewell(name) {
  return `Bye, ${name || "world"}!`;
}
