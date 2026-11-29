import { LazyDemo } from "../components/LazyDemo";
import { Reveal } from "../components/Reveal";

const loadSocial = () => import("../demos/screens/SocialDemo").then((m) => ({ default: m.SocialDemo }));

export function SocialBand() {
  return (
    <section id="social" className="social">
      <div className="wrap social__grid">
        <Reveal className="social__copy">
          <span className="eyebrow eyebrow--ink">Social</span>
          <h2 className="section__title">
            Treinar junto
            <br />
            rende mais.
          </h2>
          <p className="social__lead">
            Adicione amigos pelo @username e veja quem está na frente no ranking por XP. Quando alguém te
            chama para treinar, o pedido chega como notificação no celular.
          </p>
        </Reveal>
        <div className="social__phone">
          <LazyDemo load={loadSocial} />
        </div>
      </div>
    </section>
  );
}
