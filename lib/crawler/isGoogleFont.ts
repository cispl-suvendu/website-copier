export function isGoogleFont(url: string) {
  return (
    url.includes("fonts.googleapis.com") ||
    url.includes("fonts.gstatic.com") ||
    url.includes("pro.fontawesome.com") || 
    url.includes("use.fontawesome.com") ||
    url.includes("kit.fontawesome.com") ||
    url.includes("cdnjs.cloudflare.com/ajax/libs/font-awesome/") ||
    url.includes("cdn.jsdelivr.net")
  );
}
