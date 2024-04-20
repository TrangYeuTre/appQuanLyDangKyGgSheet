import { google } from "googleapis";
import keys from "@/keys/test-gg-sheet-api-420710-eb4239489970.json";

// eslint-disable-next-line import/no-anonymous-default-export
export default async (req, res) => {
  const { sheetId, range } = req.body;
  if (req.method === "POST") {
    const client = createClient(google);
    try {
      await client.authorize();
      const sheets = google.sheets({ version: "v4", auth: client });
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range, // Example range, adjust as needed
      });
      const rows = response.data.values;
      res.status(200).json({ data: rows });
    } catch (error) {
      console.error("Error retrieving data from Google Sheet:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
};

const createClient = (google) => {
  const client = new google.auth.JWT(
    keys.client_email,
    null,
    keys.private_key,
    ["https://www.googleapis.com/auth/spreadsheets"]
  );
  return client;
};
