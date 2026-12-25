// Only the public GitHub Pages origin should contribute page views.
if (location.origin === "https://ztx2021.github.io") {
  const measurementId = "G-61LKLQ7KVX";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(script);
}
