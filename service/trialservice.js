const BASE_URL = "https://clinicaltrials.gov/api/v2/studies";

export async function getTrials(pageSize = 10, pageToken) {
  const params = new URLSearchParams({ pageSize });
  if (pageToken) {
    params.set("pageToken", pageToken);
  }

  const response = await fetch(`${BASE_URL}?${params}`);
  if (!response.ok) {
    const error = new Error("Unable to retrieve trials");
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function getTrialById(id) {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`);
  if (!response.ok) {
    const error = new Error("Trial not found");
    error.status = response.status;
    throw error;
  }
  return response.json();
}
