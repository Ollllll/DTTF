const requestOptionsPOST = {
  method: "POST",
  headers: { "Content-Type": "application/json" },
};

export function DTSsetValue(
  nodeName: string,
  value: string,
): Promise<Response> {
  const url = `/api/external/digitaltwinservice/Database/SetValue?NodeName=${encodeURIComponent(
    nodeName,
  )}&value=${encodeURIComponent(value)}`;
  return fetch(url, requestOptionsPOST);
}
