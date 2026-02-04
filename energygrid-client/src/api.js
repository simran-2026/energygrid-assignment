import crypto from "crypto";
import http from "http";

const TOKEN = "interview_token_123";
const PATH = "/device/real/query";

export function generateSignature(path, token, timestamp) {
  return crypto
    .createHash("md5")
    .update(path + token + timestamp)
    .digest("hex");
}

export async function fetchDevices(snList) {
  const timestamp = Date.now().toString();
  const signature = generateSignature(PATH, TOKEN, timestamp);

  const body = JSON.stringify({
    sn_list: snList
  });

  const options = {
    hostname: "localhost",
    port: 3000,
    path: PATH,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "timestamp": timestamp,
      "signature": signature,
      "Content-Length": Buffer.byteLength(body)
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      let data = "";
      res.on("data", d => data += d);
      res.on("end", () => {
        if (res.statusCode === 429) reject("RATE_LIMIT");
        else resolve(JSON.parse(data));
      });
    });

    req.on("error", reject);
    req.write(body);
    req.end();
  });
}
