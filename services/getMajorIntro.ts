export async function getMajorIntro(id: string) {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/major-introductions/${id}?populate=*`;
  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });
    return res.json();
  } catch (error) {
    console.log("something went wrong ", error);
  }
}
