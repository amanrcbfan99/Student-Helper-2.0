
import "./LandingSections.css";
import StatsAndTagline from "./StatsAndTagline";
import FeaturesSection from "./FeaturesSection";
import StudyResources from "./StudyResources";
import DigitalLibrary from "./DigitalLibrary";
import StudyMarketPlace from "./StudyMarketPlace";
import MockTest from "./MockTests";
import LeaderboardAndPointsSystem from "./LeaderboardAndPointsSystem";
import MyLibrary from "./MyLibrary";
import Reviews from "./Reviews";
import FinalCta from "./FinalCta";
import Footer from "./Footer";
function LandingSections({OpenEvent, SignUpMode}) {

    return (

        <section className="home-section">

            {/* INTRO */}

            <div className="wrapper">

                {/*Stats And Tagline*/}

                <StatsAndTagline/>

                {/* FEATURES */}

                <FeaturesSection/>


                {/* PYQ AND NOTES */}

                <StudyResources OpenEvent={OpenEvent} SignUpMode={SignUpMode}/>


                {/* EBOOK LIBRARY */}

                <DigitalLibrary OpenEvent={OpenEvent} SignUpMode={SignUpMode}/>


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

                <FinalCta OpenEvent={OpenEvent} SignUpMode={SignUpMode}/>


                {/* FOOTER */}

                <Footer/>

            </div>

        </section>
    );
}

export default LandingSections;