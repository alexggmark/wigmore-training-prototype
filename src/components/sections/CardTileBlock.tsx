import CardTile from "@/components/ui/CardTile";

export default function CardTileBlock() {
  return (
    <section className="mt-8 mb-24">
      <div className="container">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-10">
          <CardTile />
          <CardTile />
        </div>
      </div>
    </section>
  );
}
