import sgMail from "@sendgrid/mail";

import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();
dotenv.config({
  path: path.resolve(__dirname, "../.env.local"), // go UP one folder from utils
  override: true,
  debug: true,
});


sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const FROM_EMAIL = process.env.FROM_EMAIL;
const NASA_API_KEY = process.env.API_KEY;

export const sendApodLetterEmail = async (to) => {
  try {
    const nasaRes = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`
    );
    const apod = await nasaRes.json();

    const msg = {
      to,
      from: FROM_EMAIL,
      subject: `Apod: ${apod.title}`,
      text: `${apod.title}`,
      html: `<h4>${apod.title}</h4>
             <img src="${
               apod.url
             }" alt="APOD" style="max-width:100%;border-radius:10px;" />
        <p>${apod.explanation}</p>
        <p><a href="${apod.hdurl || apod.url}" target="_blank">View HD</a></p>`,
    };

    await sgMail.send(msg);
    console.log(`Apod mail sant to ${to}`);
    return true;
  } catch (e) {
    console.log(e.message);
    return false;
  }
};
