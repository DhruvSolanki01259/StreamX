import Recommended from "@/components/home/Recommended";
import Trending from "@/components/home/Trending";
import Popular from "@/components/home/Popular";
import TVShow from "@/components/home/TVShow";
import Hero from "@/components/home/Hero";

const App = async () => {
  return (
    <div className="flex flex-col p-5">
      <Hero />
      <Trending />
      <Popular />
      <TVShow />
      <Recommended />
    </div>
  );
};

export default App;
