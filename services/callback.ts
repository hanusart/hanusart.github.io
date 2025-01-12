async function verify(authority: string, token: string) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/payment/verify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        authority: authority,
      }),
    }
  );

  const data = await response.json();
  return data;
}

export { verify };
