import "./index.css";
import kcdimg from "./kcd.jpg";

export const greeting = "hello from primordial";
const image = document.createElement("img");
image.src = kcdimg;

document.body.appendChild(image);
