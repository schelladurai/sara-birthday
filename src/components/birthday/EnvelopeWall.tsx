import { messages } from "@/data/messages";
import { Envelope } from "./Envelope";

export const EnvelopeWall = () => (
  <section className="relative px-6 py-16 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mb-12 text-center sm:mb-16">
        <p className="font-hand text-2xl text-nyhavn-sage">five envelopes</p>
        <h2 className="font-display text-4xl font-medium text-ink sm:text-6xl">
          A little stack of <span className="italic">letters</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Each one sealed with wax, each one waiting for you. Click to unfold.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {messages.map((m, i) => (
          <Envelope key={m.from} msg={m} index={i} />
        ))}
      </div>
    </div>
  </section>
);