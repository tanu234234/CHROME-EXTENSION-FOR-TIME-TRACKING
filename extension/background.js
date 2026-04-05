let currentTab = "";
let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    trackTime(tab.url);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === "complete") {
        trackTime(tab.url);
    }
});

function trackTime(url) {

    if (!url) return;

    let domain = new URL(url).hostname;

    let endTime = Date.now();
    let timeSpent = endTime - startTime;

    if (currentTab) {

        fetch("http://localhost:5000/track", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                website: currentTab,
                time: timeSpent
            })
        });
    }

    currentTab = domain;
    startTime = Date.now();
}