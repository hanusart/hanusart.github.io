export async function getClassWithPoints() {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/class-with-points?populate=teacher.avatar,avatar`;
  console.log("url", url);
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
