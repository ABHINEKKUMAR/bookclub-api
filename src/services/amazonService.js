const crypto = require("crypto");

const getConfig = () => ({
  accessKey: process.env.AMAZON_ACCESS_KEY,
  secretKey: process.env.AMAZON_SECRET_KEY,
  partnerTag: process.env.AMAZON_PARTNER_TAG,
  marketplace: process.env.AMAZON_MARKETPLACE || "www.amazon.com",
  host: process.env.AMAZON_API_HOST || "webservices.amazon.com",
  region: process.env.AMAZON_API_REGION || "us-east-1",
});

const hash = (value) => crypto.createHash("sha256").update(value, "utf8").digest("hex");
const hmac = (key, value, encoding) =>
  crypto.createHmac("sha256", key).update(value, "utf8").digest(encoding);

const signRequest = ({ body, target, config }) => {
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const canonicalHeaders =
    `content-encoding:amz-1.0\ncontent-type:application/json; charset=utf-8\n` +
    `host:${config.host}\nx-amz-date:${amzDate}\nx-amz-target:${target}\n`;
  const signedHeaders = "content-encoding;content-type;host;x-amz-date;x-amz-target";
  const canonicalRequest = [
    "POST",
    "/paapi5/searchitems",
    "",
    canonicalHeaders,
    signedHeaders,
    hash(body),
  ].join("\n");
  const scope = `${dateStamp}/${config.region}/ProductAdvertisingAPI/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, hash(canonicalRequest)].join("\n");
  const dateKey = hmac(`AWS4${config.secretKey}`, dateStamp);
  const regionKey = hmac(dateKey, config.region);
  const serviceKey = hmac(regionKey, "ProductAdvertisingAPI");
  const signingKey = hmac(serviceKey, "aws4_request");
  const signature = hmac(signingKey, stringToSign, "hex");

  return {
    "Content-Encoding": "amz-1.0",
    "Content-Type": "application/json; charset=utf-8",
    "X-Amz-Date": amzDate,
    "X-Amz-Target": target,
    Authorization:
      `AWS4-HMAC-SHA256 Credential=${config.accessKey}/${scope}, ` +
      `SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
};

const isConfigured = () => {
  const config = getConfig();
  return Boolean(config.accessKey && config.secretKey && config.partnerTag);
};

const searchAmazonBooks = async (keywords) => {
  const config = getConfig();
  if (!isConfigured()) {
    const error = new Error(
      "Amazon API is not configured. Add AMAZON_ACCESS_KEY, AMAZON_SECRET_KEY, and AMAZON_PARTNER_TAG."
    );
    error.statusCode = 503;
    throw error;
  }

  const target = "com.amazon.paapi5.v1.ProductAdvertisingAPIv1.SearchItems";
  const body = JSON.stringify({
    Keywords: keywords,
    SearchIndex: "Books",
    ItemCount: 10,
    PartnerTag: config.partnerTag,
    PartnerType: "Associates",
    Marketplace: config.marketplace,
    Resources: [
      "Images.Primary.Large",
      "ItemInfo.ByLineInfo",
      "ItemInfo.ContentInfo",
      "ItemInfo.ExternalIds",
      "ItemInfo.Title",
      "Offers.Listings.Price",
    ],
  });
  const response = await fetch(`https://${config.host}/paapi5/searchitems`, {
    method: "POST",
    headers: signRequest({ body, target, config }),
    body,
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.Errors?.[0]?.Message || "Amazon catalog search failed");
    error.statusCode = response.status;
    throw error;
  }

  return (data.SearchResult?.Items || []).map((item) => ({
    asin: item.ASIN,
    title: item.ItemInfo?.Title?.DisplayValue || "",
    author:
      item.ItemInfo?.ByLineInfo?.Contributors?.map((value) => value.Name).join(", ") ||
      "Unknown",
    isbn: item.ItemInfo?.ExternalIds?.ISBNs?.DisplayValues?.[0] || "",
    pages: item.ItemInfo?.ContentInfo?.PagesCount?.DisplayValue || 0,
    coverImage: item.Images?.Primary?.Large?.URL || "",
    detailUrl: item.DetailPageURL || "",
    price: item.Offers?.Listings?.[0]?.Price?.DisplayAmount || "",
  }));
};

module.exports = { isConfigured, searchAmazonBooks };
