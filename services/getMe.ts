async function getMe(token: string) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/users/me",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const me = await response.json();
  return me;
}

export { getMe };
