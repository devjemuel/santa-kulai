import { useState } from "react";
import Snowfall from "@/components/Snowfall";
import Header from "@/components/Header";
import PersonCard from "@/components/PersonCard";
import ChristmasModal from "@/components/ChristmasModal";
import { niceList, naughtyList, Person } from "@/data/christmasData";

const Index = () => {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [selectedType, setSelectedType] = useState<"nice" | "naughty">("nice");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (person: Person, type: "nice" | "naughty") => {
    setSelectedPerson(person);
    setSelectedType(type);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPerson(null), 300);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--christmas-green)/0.1)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(var(--christmas-red)/0.1)_0%,_transparent_50%)]" />

      {/* Snowfall effect */}
      <Snowfall />

      <div className="relative z-10 container mx-auto px-4 pb-12">
        {/* Header */}
        <Header />

        {/* Lists container */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Nice List */}
          <section className="relative">
            <div className="sticky top-4 z-20 mb-6 flex items-center justify-center gap-3 rounded-full bg-christmas-green/20 py-3 backdrop-blur-sm border border-christmas-green/30">
              <span className="text-2xl">🌟</span>
              <h2 className="font-display text-2xl font-bold text-christmas-green-light sm:text-3xl">
                Nice List
              </h2>
              <span className="text-2xl">🌟</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {niceList.map((person, index) => (
                <div
                  key={person.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <PersonCard
                    name={person.name}
                    photo={person.photo}
                    type="nice"
                    onClick={() => handleCardClick(person, "nice")}
                  />
                </div>
              ))}
            </div>

            {/* Decorative candy cane */}
            <div className="mt-6 flex justify-center text-4xl">
              🍬
            </div>
          </section>

          {/* Naughty List */}
          <section className="relative">
            <div className="sticky top-4 z-20 mb-6 flex items-center justify-center gap-3 rounded-full bg-christmas-red/20 py-3 backdrop-blur-sm border border-christmas-red/30">
              <span className="text-2xl">🔥</span>
              <h2 className="font-display text-2xl font-bold text-christmas-red-light sm:text-3xl">
                Naughty List
              </h2>
              <span className="text-2xl">🔥</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {naughtyList.map((person, index) => (
                <div
                  key={person.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                >
                  <PersonCard
                    name={person.name}
                    photo={person.photo}
                    type="naughty"
                    onClick={() => handleCardClick(person, "naughty")}
                  />
                </div>
              ))}
            </div>

            {/* Decorative coal */}
            <div className="mt-6 flex justify-center text-4xl">
              🪨
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span>🎄</span>
            <p className="font-body text-sm">
              Made with love from the North Pole
            </p>
            <span>🎄</span>
          </div>
          <p className="mt-2 font-display text-lg text-christmas-gold">
            Merry Christmas! 🎅🎁
          </p>
        </footer>
      </div>

      {/* Modal */}
      {selectedPerson && (
        <ChristmasModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          name={selectedPerson.name}
          transformedPhoto={selectedPerson.transformedPhoto}
          type={selectedType}
        />
      )}
    </div>
  );
};

export default Index;
