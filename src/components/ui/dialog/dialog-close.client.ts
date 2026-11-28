if (
  typeof HTMLButtonElement !== "undefined" &&
  !("commandForElement" in HTMLButtonElement.prototype)
) {
  void import("invokers-polyfill");
}
