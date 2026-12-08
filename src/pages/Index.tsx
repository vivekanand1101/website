import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Writing from "@/components/Writing";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="wrap"><Hero /><Writing /></main>
      <Footer />
    </div>
  );
};

export default Index;
