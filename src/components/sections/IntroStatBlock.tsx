export default function IntroStatBlock() {
  return (
    <section className="pt-24 pb-16">
      <div className="container">
        <div className="grid md:grid-cols-2 grid-cols-1 pb-16 gap-6 border-b border-brand-tertiary">
          <div className="col-span-1">
            <h2 className="font-heading md:text-5xl text-4xl leading-tight text-brand-secondary">
              Guaranteed <em>Professional Training</em> with 30+ Years of Experience
            </h2>
          </div>
          <div className="col-span-1 font-body font-light md:text-lg text-base md:pt-2">
            Wigmore Training is a leading provider of CPD-certified medical aesthetics training, based in London with a longstanding reputation in the industry. We deliver expert-led, small-group aesthetics courses in our CQC-registered facility.
          </div>
        </div>

        <div className="grid md:grid-cols-4 grid-cols-1 md:gap-2 gap-8 pt-14">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="col-span-1" key={i}>
              <div className="flex flex-col md:max-w-[180px]">
                <span className="font-heading text-brand-secondary text-4xl pb-2">200+</span>
                <span className="font-body text-base">Young professionals went before you</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
