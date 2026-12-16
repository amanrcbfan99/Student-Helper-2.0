
import "./DashboardSections.css";
import StatsAndTagline from "./Stats";
import FeaturesSection from "./FeaturesSection";
import StudyResources from "./StudyResources";
import DigitalLibrary from "./DigitalLibrary";
import StudyMarketPlace from "./StudyMarketPlace";
import MockTest from "./MockTests";
import LeaderboardAndPointsSystem from "./LeaderboardAndPointsSystem";
import MyLibrary from "./MyLibrary";
import Reviews from "./Reviews";
import FinalCta from "./LastBaner";
import Footer from "./Footer";
function DashboardPreview() {

    return (

        <section className="home-section">

            {/* INTRO */}

            <div className="wrapper">

                {/*Stats And Tagline*/}

                <StatsAndTagline/>

                {/* FEATURES */}

                <FeaturesSection/>


                {/* PYQ AND NOTES */}

                <StudyResources/>


                {/* EBOOK LIBRARY */}

                <DigitalLibrary/>


                {/* BUY AND SELL MARKETPLACE */}

                <StudyMarketPlace/>


                {/* MOCK TESTS */}

                <MockTest/>

                {/* LEADERBOARD */}

                <LeaderboardAndPointsSystem/>


                {/* MY LIBRARY */}

                <MyLibrary/>



                {/* REVIEWS */}

                <Reviews/>

                {/* FINAL CTA */}

                <FinalCta/>


                {/* FOOTER */}

                <Footer/>

            </div>

        </section>
    );
}

export default DashboardPreview;