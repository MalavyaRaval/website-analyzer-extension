document.addEventListener("DOMContentLoaded", async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.tabs.sendMessage(tab.id, { type: "GET_ANALYSIS" }, (response) => {
        if (chrome.runtime.lastError) {
            document.getElementById("results").innerText =
                "Cannot analyze this page.";
            return;
        }

        document.getElementById("results").innerText =
            `Images: ${response.images}
  Links: ${response.links}
  Words: ${response.words}`;
    });
});
