import { siteOrigin } from "@/lib/site-config";
import ballonnenclown from "@/assets/acts/ballonnenclown-0-share.webp.asset.json";
import butler_piet_positief from "@/assets/acts/butler-piet-positief-0-share.webp.asset.json";
import clochard from "@/assets/acts/clochard-0-share.webp.asset.json";
import freek_flits from "@/assets/acts/freek-flits-0-share.webp.asset.json";
import gladde_gerrit from "@/assets/acts/gladde-gerrit-0-share.webp.asset.json";
import kees_kniep from "@/assets/acts/kees-kniep-0-share.webp.asset.json";
import kerstfiets from "@/assets/acts/kerstfiets-0-share.webp.asset.json";
import kerstman_op_stelten from "@/assets/acts/kerstman-op-stelten-0-share.webp.asset.json";
import lopende_kerstboom from "@/assets/acts/lopende-kerstboom-0-share.webp.asset.json";
import ober_stuntel from "@/assets/acts/ober-stuntel-0-share.webp.asset.json";
import piraat from "@/assets/acts/piraat-0-share.webp.asset.json";
import steltenballonnenclown from "@/assets/acts/steltenballonnenclown-0-share.webp.asset.json";
import steltenlakei from "@/assets/acts/steltenlakei-0-share.webp.asset.json";
import steltenmagier from "@/assets/acts/steltenmagier-0-share.webp.asset.json";
export const actShareImages: Record<string, string> = {
  ballonnenclown: new URL(ballonnenclown.url, siteOrigin).href,
  "butler-piet-positief": new URL(butler_piet_positief.url, siteOrigin).href,
  clochard: new URL(clochard.url, siteOrigin).href,
  "fotograaf-freek-flits": new URL(freek_flits.url, siteOrigin).href,
  "gladde-gerrit": new URL(gladde_gerrit.url, siteOrigin).href,
  "allesverkoper-kees-kniep": new URL(kees_kniep.url, siteOrigin).href,
  kerstfiets: new URL(kerstfiets.url, siteOrigin).href,
  "kerstman-op-stelten": new URL(kerstman_op_stelten.url, siteOrigin).href,
  "lopende-kerstboom": new URL(lopende_kerstboom.url, siteOrigin).href,
  "ober-stuntel": new URL(ober_stuntel.url, siteOrigin).href,
  piraat: new URL(piraat.url, siteOrigin).href,
  steltenballonnenclown: new URL(steltenballonnenclown.url, siteOrigin).href,
  steltenlakei: new URL(steltenlakei.url, siteOrigin).href,
  steltenmagier: new URL(steltenmagier.url, siteOrigin).href,
};
