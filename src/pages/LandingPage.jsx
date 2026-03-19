import { Cta } from "../components/landing-page/Cta";
import { PreviewAbout } from "../components/landing-page/PreviewAbout";
import { PreviewBlog } from "../components/landing-page/PreviewBlog";
import { PreviewImpact } from "../components/landing-page/PreviewImpact";
import { PreviewServices } from "../components/landing-page/PreviewServices";
import { Hero } from "../components/landing-page/Hero";

export const LandingPage = () => {
  return (
    <>
      <Hero />
      <PreviewAbout />
      <PreviewServices />
      <PreviewImpact />
      <PreviewBlog />
      <Cta />
    </>
  );
};
