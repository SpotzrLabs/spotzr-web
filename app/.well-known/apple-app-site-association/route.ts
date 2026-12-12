// Lets iOS open https://spotzr.com/join/... and /spot/... links in the app (ios.associatedDomains in spotzr-mobile).
// 404 until APPLE_TEAM_ID is set in Vercel.
export function GET() {
  const team = process.env.APPLE_TEAM_ID;
  if (!team) return new Response(null, { status: 404 });
  return Response.json({
    applinks: { details: [{ appIDs: [`${team}.com.spotzr.app`], components: [{ "/": "/join/*" }, { "/": "/spot/*" }] }] },
  });
}
