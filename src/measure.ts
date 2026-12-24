// Only predefined action labels leave the app. Missing or blocked analytics is harmless.
export function measure(name: string) {
  window.dispatchEvent(new CustomEvent("gsme:action", { detail: name }));
}
