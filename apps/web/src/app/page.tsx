import Navbar from "@/components/shared/Navbar";
import WEMartScrollExperience from "./sections/Jumbotron/WEMartScrollExperience";
// import About from "./sections/About/About";
import Sponsor from "./sections/Sponsor/Sponsor";
import MLHBadge from "@/components/landing/MLHBadge";
// import Footer from "./sections/Footer/Footer";
// import FAQ from "./sections/FAQ/FAQ";
import StandAndList from "@/components/wemart/StandAndList";
// import Testimonials from "@/app/sections/Testimonials/Testimonials";
// import Countdown from "./sections/Countdown/Countdown";
// import FilmStrip from "@/components/FilmStrip/FilmStrip";
// import Stats from "@/components/Stats/Stats";
// import Donations from "./sections/Donations/Donations";
import TeamComingSoon from "./sections/Team/TeamComingSoon";
import CursorZones from "@/components/shared/CursorZones";
import Freezer from "./sections/Freezer/Freezer";
import Livestream from "./sections/Livestream/Livestream";
// import Team from "./sections/Team/Team";
// import Schedule from "./sections/Schedule/Schedule";
// import Menu from "./sections/Menu/Menu";

export default function Home() {
  return (
    <div className="App">
      <Navbar />
      <CursorZones />
      <MLHBadge />
      <WEMartScrollExperience>
        {/* <Schedule/> */}
        {/* <Menu /> */}
        {/* <Countdown/> */}
        {/* <About /> */}
        <Freezer />
        {/* <FilmStrip/> */}
        {/* <Stats /> */}
        <Sponsor />
        {/* <Donations /> */}
        <Livestream />
        <StandAndList />
        <TeamComingSoon />
        {/* <Team/> */}
        {/* <Footer /> */}
      </WEMartScrollExperience>
    </div>
  );
}

export const runtime = "edge";
export const revalidate = 30;