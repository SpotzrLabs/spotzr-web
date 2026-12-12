// Lets Android open https://spotzr.com/join/... links in the app (android.intentFilters in spotzr-mobile).
// 404 until ANDROID_CERT_SHA256 (the EAS signing cert fingerprint) is set in Vercel.
export function GET() {
  const sha = process.env.ANDROID_CERT_SHA256;
  if (!sha) return new Response(null, { status: 404 });
  return Response.json([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: { namespace: "android_app", package_name: "com.spotzr.app", sha256_cert_fingerprints: [sha] },
    },
  ]);
}
