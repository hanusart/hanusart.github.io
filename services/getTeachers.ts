export async function getTeachers() {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/teachers?populate=*`;
  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
      //   headers: { Authorization: `bearer ${token.slice(6, token.length)}` },
    });
    return res.json();
  } catch (error) {
    console.log("something went wrong ", error);
  }
}
