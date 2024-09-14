export async function getBlogPosts(id?: string) {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/blogs`;
  if (id) {
    url = `${url}/${id}?populate=*`;
  } else {
    url = `${url}?populate=*`;
  }
  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.json();
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}
