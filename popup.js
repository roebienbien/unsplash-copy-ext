document.getElementById("copy").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return;

  const match = tab.url.match(/photo-([a-zA-Z0-9\-]+)/);
  const photoId = match ? match[1] : null;

  const status = document.getElementById("status");
  if (photoId) {
    await navigator.clipboard.writeText(photoId);
    status.textContent = `Copied: ${photoId}`;
  } else {
    status.textContent = "Photo ID not found.";
  }
});

