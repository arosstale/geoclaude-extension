chrome.storage.local.get(['apiKey'], (result) => {
  if (result.apiKey) document.getElementById('apiKey').value = result.apiKey;
});

document.getElementById('saveKey').addEventListener('click', () => {
  const key = document.getElementById('apiKey').value;
  chrome.storage.local.set({apiKey: key});
  alert('API Key saved!');
});
