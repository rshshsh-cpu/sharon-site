// Send visitors and Google from the old address (and www) to the clinic's own domain.
const CANONICAL_HOST = "sharon-rahamim.co.il";
const OLD_HOSTS = new Set(["sharon-rahamim.pages.dev", "www.sharon-rahamim.co.il"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (OLD_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
