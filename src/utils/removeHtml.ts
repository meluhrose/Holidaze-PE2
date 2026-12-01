export function removeHTML(value: string): string {
  const document = new DOMParser().parseFromString(value, "text/html");

  document.querySelectorAll("script, style").forEach((element) => {
    element.remove();
  });

  document.querySelectorAll("br").forEach((element) => {
    element.replaceWith(" ");
  });

  document
    .querySelectorAll("p, div, li, h1, h2, h3, h4, h5, h6")
    .forEach((element) => {
      element.append(" ");
    });

  return (document.body.textContent || "").replace(/\s+/g, " ").trim();
}
