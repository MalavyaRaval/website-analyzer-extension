function analyzePage() {
    const images = document.querySelectorAll("img").length;
    const links = document.querySelectorAll("a").length;
    const words = document.body.innerText.split(/\s+/).length;

    return { images, links, words };
}

// Send data to popup when requested
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "GET_ANALYSIS") {
        sendResponse(analyzePage());
    }
});

// Add floating badge
const badge = document.createElement("div");
badge.id = "analyzer-badge";
badge.innerText = "Analyzing...";
document.body.appendChild(badge);

const results = analyzePage();
badge.innerText = `Imgs: ${results.images} | Links: ${results.links}`;
