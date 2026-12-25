import type { ReactNode } from "react";

type Props = { title: string; text: string; photo: string; alt: string; children?: ReactNode };

const PageIntro = ({ title, text, photo, alt, children }: Props) => (
  <header className="ia-wrap ia-intro">
    <img src={photo} alt={alt} fetchPriority="high" />
    <div className="ia-label">
      <h1>{title}</h1>
      <p>{text}</p>
      {children && <div className="ia-actions">{children}</div>}
    </div>
  </header>
);

export default PageIntro;
