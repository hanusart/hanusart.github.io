async function getPayments(token: string) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/payments",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const payment = await response.json();
  return payment;
}

async function payClass(token: string, id: number) {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/api/payment/class",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
      }),
    }
  );

  const payment = await response.json();
  return payment;
}

export { getPayments, payClass };
