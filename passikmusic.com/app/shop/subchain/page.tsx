import type { Metadata } from "next";
import Image from "next/image";
import AddToBasket from "@/components/shop/AddToBasket";
import Reveal from "@/components/shop/Reveal";
import Demo from "@/components/shop/subchain/Demo";
import LoopChart from "@/components/shop/subchain/LoopChart";
import Story from "@/components/shop/subchain/Story";
import { findProduct, money, shopOpen } from "@/lib/shop";
import { socials } from "@/lib/site";

const product = findProduct("subchain")!;
const spotify = socials.find((s) => s.name === "Spotify")!.url;

export const metadata: Metadata = {
  title: "Subchain, a multiband sidechain plugin for kick and bass | PASSIK",
  description:
    "Multiband sidechain for the Mac: three bands, each with its own ducking curve, and red where kick and bass still collide. AU and VST3 for Studio Pro, Ableton Live and Logic Pro.",
};

export default function Subchain() {
  return (
    <>
      <section className="hero-shop">
        <div className="hero-words">
          <div>
            <h1>Subchain</h1>
            <p className="statement">{product.kind}</p>
          </div>
          <div>
            <p className="lead">It splits your bass into three bands, each with its own ducking curve. The sub clears the kick while the mids keep rolling. What still collides turns red.</p>
            <div className="buy-row">
              <AddToBasket slug={product.slug} name={product.name} />
              <p className="price-line">{money(product.price)}</p>
            </div>
          </div>
        </div>
        <Demo />
        <p className="hero-note">A small browser version of the Duck page at 146 BPM. The kick is the one from my track Marsa Alam, the bass is a single saw in G at 49 Hz, so use headphones. The plugin does this with your own tracks, and there you can move both splits.</p>
      </section>

      <section className="maker">
        <Reveal className="maker-photo grain-photo">
          <Image src="/images/press-portrait.jpg" alt="PASSIK" fill sizes="(min-width: 864px) 40vw, 100vw" className="tone object-cover" />
        </Reveal>
        <Reveal className="maker-text" delay={150}>
          <h2>The bass plugin I always wanted</h2>
          <p className="lead">I produce trance and techno, with <a href={spotify} target="_blank" rel="noopener noreferrer">millions of streams on Spotify</a>. An ordinary sidechain turns down the whole bass. The kick gets its room, and the groove above the sub goes with it.</p>
          <p>I wanted to duck the sub for as long as my kick needs, leave the mids alone sooner, and see whether it worked. Subchain is that plugin. Switch the demo between One band and Three bands and listen to the second note of the roll.</p>
        </Reveal>
      </section>

      <section className="duck" id="duck">
        <Reveal><h2>A curve for every band</h2></Reveal>
        <Story />
      </section>

      <section className="low light" id="low-end">
        <Reveal className="low-head">
          <h2>Then fit the low end</h2>
          <p className="lead">The second page compares both below 150 Hz: how loud, how much overlap, adding up or cancelling.</p>
        </Reveal>
        <figure className="low-picture">
          <Image src="/shop/subchain/plugin-lowend.png" width={1960} height={1480} sizes="(min-width: 1088px) 58vw, 100vw" alt="The Low end page of Subchain: spectrum with the low shelf on top, the waveforms of kick and bass below, and controls for level, phase and shelf." />
          <figcaption>This bass does not need the shelf, and the plugin says so at the top right: no headroom gained, it can stay off.</figcaption>
        </figure>
  <div className="tools">
    <h3>What each tool does, and the delay it adds</h3>
    <dl>
      <div><dt>Fix level</dt><dd className="cost">no delay</dd><dd>Sets the low band so the sub peaks 4.5 dB below the kick.</dd></div>
      <div><dt>Even notes</dt><dd className="cost">no delay</dd><dd>Holds loud bass notes down to the level of the others, by 6 dB at most.</dd></div>
      <div><dt>Fix phase</dt><dd className="cost">no delay</dd><dd>Listens to the last kicks and turns the bass once, so both add up. Needs a bass that starts the same way on every kick.</dd></div>
      <div><dt>Every kick</dt><dd className="cost">141 ms</dd><dd>Sets the phase again for each kick. For changing notes and basses with a random start.</dd></div>
      <div><dt>Low shelf</dt><dd className="cost">no delay</dd><dd>Lowers everything below a point from 15 to 60 Hz. At 30 Hz and -12 dB, 40 Hz loses only 0.5 dB.</dd></div>
      <div><dt>Linear phase</dt><dd className="cost">100 ms</dd><dd>For the shelf, when the normal one raises the peak of the bass.</dd></div>
    </dl>
    <p>Your DAW is told about every delay and lines up the other tracks. While you play a bass live, leave the two slow ones off.</p>
  </div>
      </section>

      <section className="measured" id="measured">
        <Reveal className="measured-head">
          <h2>Measured on 365 bass loops</h2>
          <p>Each bar is one loop, played against a kick on every beat with the default curve. Its height shows how much louder kick and bass are together where they overlap, compared with the untouched bass.</p>
        </Reveal>
        <LoopChart />
  <div className="findings">
    <p className="figure"><strong>37 %</strong>of the loops gain more than 0.5 dB with Every kick. With Fix phase it is 8 %.</p>
    <p className="figure"><strong>+0.5 dB</strong>is the average with Every kick. The worst loop loses 0.2 dB.</p>
    <p>Half a decibel is hard to hear. Every kick is worth its delay when kick and bass overlap a lot and the bass starts at a random phase. It also has a price above 200 Hz, where the bass level moves briefly about 12 times a minute, against 5 with a fixed turn. These are measurements and say nothing about taste, so compare by ear.</p>
    <p>The low shelf was tested on 565 bass samples. Without delay it raised the peak of 43 % of them by more than 0.3 dB, with Linear phase it was 7 %. The Low end page shows what it does to the peak of your bass.</p>
  </div>
      </section>

      <section className="setup" id="setup">
        <Reveal><h2>Send it your kick</h2></Reveal>
  <div className="hosts">
    <article><h3>Studio Pro</h3><p>Put Subchain on the bass. Click Sidechain at the top of the plugin window and choose the kick track.</p></article>
    <article><h3>Ableton Live</h3><p>Rescan your plug-ins once in the settings. Put Subchain on the bass, unfold the device and choose the kick under Sidechain.</p></article>
    <article><h3>Logic Pro</h3><p>You find it under Audio Units, PASSIK. Choose the kick in the Side Chain menu at the top right of the plugin window.</p></article>
  </div>
  <p className="setup-note">Song sync also works without a sidechain. The red display, Fix level and Fix phase need the kick.</p>
      </section>

      <section className="price light" id="price">
        <Reveal><h2>Subchain for Mac</h2></Reveal>
        <dl className="facts">
          <div><dt>Type</dt><dd>Multiband sidechain, three bands</dd></div>
          <div><dt>Formats</dt><dd>Audio Unit and VST3</dd></div>
          <div><dt>System</dt><dd>macOS 11 or later, Apple silicon and Intel</dd></div>
          <div><dt>Version</dt><dd>{product.version}</dd></div>
          <div><dt>Contains</dt><dd>Both pages, twelve curves, your own presets shared between DAWs</dd></div>
          <div><dt>Checked with</dt><dd>Apple&apos;s auval and pluginval at level 10, its strictest</dd></div>
        </dl>
        <div className="price-side">
          <p className="amount">{money(product.price)}</p>
          <AddToBasket slug={product.slug} name={product.name} />
        </div>
      </section>

      <section className="questions" id="questions">
        <Reveal><h2>{shopOpen ? "Before you buy" : "Good to know"}</h2></Reveal>
  <div className="answers">
    <p><strong>Why not a normal sidechain compressor?</strong> It turns the whole bass down by the same amount. Here the sub can stay closed for half a beat while the mids open again after a sixteenth.</p>
    <p><strong>Does it have delay compensation?</strong> Yes. Subchain reports its delay and your DAW moves the other tracks to match. Song sync adds none, kick sidechain 12 ms, Linear phase 100 ms, Every kick 141 ms. If you use several, the times add up.</p>
    {shopOpen && <p><strong>Will macOS warn me?</strong> Yes. The installer is not notarised by Apple yet, so macOS stops it the first time. Click Done, open System Settings, Privacy &amp; Security, and choose Open Anyway next to the installer. Then restart your DAW.</p>}
    <p><strong>Is there a Windows version?</strong> No. Subchain runs on the Mac only.</p>
    <p><strong>Does it cope with changing bass notes?</strong> Each note may need its own phase. Fix phase tells you when one setting cannot fit and names the notes. Every kick then sets it anew each time, or you end the overlap with the curve and the question goes away.</p>
    <p><strong>My bass starts at a random phase. Does Fix phase help?</strong> No, and the plugin says so. Turn on phase retrigger in the synth (in Serum, RAND at 0) or use Every kick.</p>
    <p><strong>What if one kick triggers twice?</strong> Rumble kicks can do that. Raise Hold to about 250 ms for four to the floor, and send it a clean kick track instead of the drum bus.</p>
    <p><strong>Can I put it on pads and synths?</strong> Yes, on any track or bus. The Gentle curve ducks by half for pads and leads.</p>
    <p><strong>Where do my presets live?</strong> In one folder for all your DAWs, one small file each. You can copy them to a friend.</p>
    <p><strong>How much of my sub does the shelf remove?</strong> Less than you may fear. At 30 Hz and -12 dB, 20 Hz loses 11.9 dB, 40 Hz loses 0.5 dB and 50 Hz nothing. The page shows whether that gained you any headroom.</p>
  </div>
        <p className="small">Studio Pro, Ableton Live, Logic Pro and Serum are trademarks of their owners, who have nothing to do with this shop.</p>
      </section>
    </>
  );
}
