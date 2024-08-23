export async function getMenuMajors() {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/major-introductions?fields[0]=id&fields[1]=title&sort=id`;
  try {
    const res = await fetch(url, {
      method: "GET",
      next: { revalidate: 60 },
    });
    return res.json();
  } catch (error) {
    console.log("something went wrong ", error);
  }
}