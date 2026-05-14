// Redirect fandom.com URLs to antifandom.com
// Replaces "fandom" with "antifandom" in the hostname, keeping everything else identical

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // Only handle top-level page navigations
  if (details.frameId !== 0) return;

  const url = new URL(details.url);

  // Check if the hostname contains "fandom.com" but NOT "antifandom.com"
  if (url.hostname.includes("fandom.com") && !url.hostname.includes("antifandom.com")) {
    // Replace "fandom" with "antifandom" in the hostname
    const newHostname = url.hostname.replace("fandom.com", "antifandom.com");
    url.hostname = newHostname;

    const newUrl = url.toString();

    // Redirect the tab to the antifandom URL
    chrome.tabs.update(details.tabId, { url: newUrl });
  }
});
