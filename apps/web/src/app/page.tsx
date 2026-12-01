import Navbar from "@/components/shared/Navbar";
import WEMartScrollExperience from "./sections/Jumbotron/WEMartScrollExperience";
// import About from "./sections/About/About";
import Sponsor from "./sections/Sponsor/Sponsor";
import MLHBadge from "@/components/landing/MLHBadge";
// import Footer from "./sections/Footer/Footer";
import FAQ from "./sections/FAQ/FAQ";
import Testimonials from "@/app/sections/Testimonials/Testimonials";
// import Countdown from "./sections/Countdown/Countdown";
import Gallery from "@/components/Gallery/Gallery";
// import FilmStrip from "@/components/FilmStrip/FilmStrip";
import Stats from "@/components/Stats/Stats";
import Donations from "./sections/Donations/Donations";
import TeamComingSoon from "./sections/Team/TeamComingSoon";
import CursorZones from "@/components/shared/CursorZones";
// import Team from "./sections/Team/Team";
// import Schedule from "./sections/Schedule/Schedule";
// import Livestream from "./sections/Livestream/Livestream";
// import Menu from "./sections/Menu/Menu";

export default function Home() {
  return (
    <div className="App">
      <Navbar />
      <CursorZones />
      <MLHBadge />
      <WEMartScrollExperience>
        {/* <Livestream/> */}
        {/* <Schedule/> */}
        {/* <Menu /> */}
        {/* <Countdown/> */}
        {/* <About /> */}
        {/* <FilmStrip/> */}
        <Gallery />
        <Stats />
        <Testimonials />
        <Sponsor />
        <Donations />
        <FAQ />
        <TeamComingSoon />
        {/* <Team/> */}
      </WEMartScrollExperience>
    </div>
  );
}

export const runtime = "edge";
export const revalidate = 30;