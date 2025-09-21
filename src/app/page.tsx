import Image from "next/image";

export default function HomePage() {
  return (
    <section>
      <h1>👋 Welcome to My Portfolio</h1>
      <p>I am a web developer specializing in Next.js and React.</p>
      <Image 
        src="/khurram.jpg" 
        alt="Profile Picture" 
        width={100} 
        height={100} 
        className="profile-pic"
      />
    </section>
  );
}
