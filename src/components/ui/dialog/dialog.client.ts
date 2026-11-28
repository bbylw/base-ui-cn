import { mount } from "@cloudflare/nimbus-docs/client";

const isOutsideDialog = (e: PointerEvent, dialog: HTMLDialogElement) => {
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};

mount("[data-dialog]", (root) => {
  if (!(root instanceof HTMLDialogElement)) return () => {};
  const dialog = root;

  if ("closedBy" in HTMLDialogElement.prototype || dialog.getAttribute("closedby") !== "any") {
    return () => {};
  }

  let pressedOutside = false;
  const onPress = (e: PointerEvent) => {
    pressedOutside = isOutsideDialog(e, dialog);
  };
  const onRelease = (e: PointerEvent) => {
    if (pressedOutside && isOutsideDialog(e, dialog)) dialog.close();
    pressedOutside = false;
  };

  dialog.addEventListener("pointerdown", onPress);
  dialog.addEventListener("pointerup", onRelease);

  return () => {
    dialog.removeEventListener("pointerdown", onPress);
    dialog.removeEventListener("pointerup", onRelease);
  };
});
