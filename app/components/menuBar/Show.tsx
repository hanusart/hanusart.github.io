import { useState } from "react";
export default function Show(sit: any) {
  const [showNav, setNav] = useState(false);
  setNav(sit);
  return showNav;
}
