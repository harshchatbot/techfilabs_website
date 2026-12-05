import { NOTE, HEADER, CONTACT, FOOTER, WIDGETS, GLOW } from "./markup";
import HomeClient from "./HomeClient";

/** Page frame shared by the homepage and the blog: header, contact band, footer and the Fi chat. */
export default function Shell({ html }: { html: string }) {
  return (
    <>
      {/* display: contents keeps the sticky header attached to the page, not to this wrapper */}
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: GLOW + NOTE + HEADER }} />
      <div id="main-content" tabIndex={-1} dangerouslySetInnerHTML={{ __html: html }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: CONTACT + FOOTER + WIDGETS }} />
      <HomeClient />
    </>
  );
}
