import "./Home.css";

export default function Home() {
    return (
        <section className="home">
            <div className="home-glow"></div>

            <p className="home-tag">CREATIVE DEVELOPER</p>

            <h1 className="home-title glow-text">
                Crafting <span className="animated-gradient">Modern</span><br />
                Digital Experiences
            </h1>

            <p className="home-description">
                I specialize in designing and developing high-performance,
                visually immersive web applications. My focus lies in
                combining clean architecture, modern UI systems, and
                efficient engineering to deliver experiences that feel
                smooth, intentional, and refined.
            </p>
        </section>
    );
}
