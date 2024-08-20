export async function getAdvisors() {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/advisors?populate=*`;
  try {
    const res = await fetch(url, {
      method: "GET",
      //   headers: { Authorization: `bearer ${token.slice(6, token.length)}` },
      next: { revalidate: 60 },
    });
    return res.json();
  } catch (error) {
    console.log("something went wrong ", error);
  }
}
