const API_URL = "http://localhost:5000/api";

export async function fetchIntroAndQuestions(roleTitle, roleDescription) {
  const res = await fetch(`${API_URL}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roleTitle, roleDescription })
  });
  return res.json();
}

export async function sendAnswer(videoBlob) {
  const formData = new FormData();
  formData.append("video", videoBlob, "answer.webm");

  const res = await fetch(`${API_URL}/answer`, {
    method: "POST",
    body: formData
  });
  return res.json();
}
